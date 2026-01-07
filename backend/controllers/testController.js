import { MCQTest } from '../models/MCQTest.js';
import { Submission } from '../models/Submission.js';
import { User } from '../models/User.js';
import { Trophy } from '../models/Trophy.js';
import { geminiService } from '../services/ai/geminiService.js';
import { notificationService } from '../services/notifications/notificationService.js';

export const createTest = async (req, res) => {
  try {
    const { title, description, topic, difficulty, grade, classroom, questions, duration } = req.body;

    const test = await MCQTest.create({
      title,
      description,
      topic,
      difficulty,
      grade,
      classroom,
      teacher: req.user._id,
      questions,
      duration
    });

    res.status(201).json({
      success: true,
      message: 'Test created successfully',
      data: { test }
    });
  } catch (error) {
    console.error('Create test error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create test'
    });
  }
};

export const generateAITest = async (req, res) => {
  try {
    const { topic, difficulty, grade, count = 10 } = req.body;

    const questions = await geminiService.generateMCQQuestions({
      topic,
      difficulty,
      grade,
      count
    });

    const test = await MCQTest.create({
      title: `${topic} - ${difficulty.toUpperCase()}`,
      description: `AI-generated test on ${topic}`,
      topic,
      difficulty,
      grade,
      teacher: req.user._id,
      questions,
      duration: count * 1, // 1 minute per question
      aiGenerated: true,
      generationPrompt: `Topic: ${topic}, Difficulty: ${difficulty}, Grade: ${grade}`
    });

    res.status(201).json({
      success: true,
      message: 'AI test generated successfully',
      data: { test }
    });
  } catch (error) {
    console.error('Generate AI test error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to generate AI test'
    });
  }
};

export const getTests = async (req, res) => {
  try {
    const { topic, difficulty, grade, classroom } = req.query;
    const query = { isActive: true };

    if (topic) query.topic = topic;
    if (difficulty) query.difficulty = difficulty;
    if (grade) query.grade = grade;
    if (classroom) query.classroom = classroom;

    // Students see all tests, teachers see their own
    if (req.user.role === 'teacher') {
      query.teacher = req.user._id;
    }

    const tests = await MCQTest.find(query)
      .populate('teacher', 'fullName email')
      .populate('classroom', 'name')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: { tests }
    });
  } catch (error) {
    console.error('Get tests error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get tests'
    });
  }
};

export const getTestById = async (req, res) => {
  try {
    const test = await MCQTest.findById(req.params.id)
      .populate('teacher', 'fullName email')
      .populate('classroom', 'name');

    if (!test) {
      return res.status(404).json({
        success: false,
        message: 'Test not found'
      });
    }

    // Don't send correct answers to students before submission
    if (req.user.role === 'student') {
      const testData = test.toObject();
      testData.questions = testData.questions.map(q => ({
        _id: q._id,
        question: q.question,
        options: q.options,
        points: q.points
      }));
      return res.json({
        success: true,
        data: { test: testData }
      });
    }

    res.json({
      success: true,
      data: { test }
    });
  } catch (error) {
    console.error('Get test error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get test'
    });
  }
};

export const submitTest = async (req, res) => {
  try {
    const { testId } = req.params;
    const { answers, startedAt, autoSubmitted = false } = req.body;

    const test = await MCQTest.findById(testId);
    if (!test) {
      return res.status(404).json({
        success: false,
        message: 'Test not found'
      });
    }

    // Check if already submitted
    const existingSubmission = await Submission.findOne({
      test: testId,
      student: req.user._id
    });

    if (existingSubmission) {
      return res.status(400).json({
        success: false,
        message: 'Test already submitted'
      });
    }

    // Calculate score
    const submittedAt = new Date();
    const timeTaken = Math.floor((submittedAt - new Date(startedAt)) / 1000);

    const processedAnswers = answers.map((answer, index) => {
      const question = test.questions[index];
      const isCorrect = answer.selectedAnswer === question.correctAnswer;
      
      return {
        questionId: question._id,
        selectedAnswer: answer.selectedAnswer,
        isCorrect,
        pointsEarned: isCorrect ? question.points : 0,
        timeTaken: answer.timeTaken || 0
      };
    });

    const totalScore = processedAnswers.reduce((sum, a) => sum + a.pointsEarned, 0);
    const percentage = (totalScore / test.totalPoints) * 100;
    const passed = percentage >= test.passingScore;

    // Calculate EcoPoints reward
    let ecoPointsEarned = Math.floor(totalScore * 2);
    if (passed) ecoPointsEarned += 50; // Bonus for passing

    // Create submission
    const submission = await Submission.create({
      test: testId,
      student: req.user._id,
      classroom: test.classroom,
      answers: processedAnswers,
      totalScore,
      percentage,
      passed,
      ecoPointsEarned,
      startedAt,
      submittedAt,
      timeTaken,
      autoSubmitted
    });

    // Update user EcoPoints
    const user = await User.findById(req.user._id);
    user.ecoPoints += ecoPointsEarned;
    
    // Check for level up
    const oldLevel = user.level;
    const newLevel = Math.floor(user.ecoPoints / 500) + 1;
    user.level = newLevel;

    await user.save();

    // Check for trophy unlocks
    const trophies = await checkTrophyUnlocks(user);
    if (trophies.length > 0) {
      submission.trophiesUnlocked = trophies.map(t => t._id);
      await submission.save();

      for (const trophy of trophies) {
        await notificationService.notifyTrophyEarned(user._id, trophy);
      }
    }

    // Level up notification
    if (newLevel > oldLevel) {
      await notificationService.notifyLevelUp(user._id, newLevel);
    }

    // Get AI feedback
    const feedback = await geminiService.verifySubmission(
      {
        correctAnswers: processedAnswers.filter(a => a.isCorrect).length,
        score: totalScore
      },
      {
        topic: test.topic,
        totalQuestions: test.questions.length,
        totalPoints: test.totalPoints
      }
    );

    submission.aiFeedback = feedback.feedback;
    submission.strengths = feedback.strengths;
    submission.improvements = feedback.improvements;
    await submission.save();

    // Update test analytics
    test.totalAttempts += 1;
    test.averageScore = ((test.averageScore * (test.totalAttempts - 1)) + percentage) / test.totalAttempts;
    await test.save();

    res.json({
      success: true,
      message: 'Test submitted successfully',
      data: {
        submission,
        ecoPointsEarned,
        trophiesUnlocked: trophies,
        levelUp: newLevel > oldLevel ? newLevel : null
      }
    });
  } catch (error) {
    console.error('Submit test error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit test'
    });
  }
};

const checkTrophyUnlocks = async (user) => {
  const trophies = await Trophy.find({ isActive: true });
  const unlockedTrophies = [];

  for (const trophy of trophies) {
    // Skip if already unlocked
    if (user.trophies.includes(trophy._id)) continue;

    let qualifies = false;

    switch (trophy.requirements.type) {
      case 'ecoPoints':
        qualifies = user.ecoPoints >= trophy.requirements.threshold;
        break;
      case 'testsCompleted':
        const testCount = await Submission.countDocuments({ student: user._id });
        qualifies = testCount >= trophy.requirements.threshold;
        break;
      // Add more trophy types as needed
    }

    if (qualifies) {
      user.trophies.push(trophy._id);
      user.ecoPoints += trophy.ecoPointsReward;
      unlockedTrophies.push(trophy);
    }
  }

  if (unlockedTrophies.length > 0) {
    await user.save();
  }

  return unlockedTrophies;
};

export const getSubmissions = async (req, res) => {
  try {
    const { testId } = req.params;
    
    const query = { test: testId };
    if (req.user.role === 'student') {
      query.student = req.user._id;
    }

    const submissions = await Submission.find(query)
      .populate('student', 'fullName email avatar')
      .sort({ submittedAt: -1 });

    res.json({
      success: true,
      data: { submissions }
    });
  } catch (error) {
    console.error('Get submissions error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to get submissions'
    });
  }
};

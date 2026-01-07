import { GoogleGenerativeAI } from '@google/generative-ai';
import { config } from '../../config/env.js';

class GeminiService {
  constructor() {
    if (!config.gemini.apiKey) {
      console.warn('⚠️  Gemini API key not configured');
      this.genAI = null;
      return;
    }
    this.genAI = new GoogleGenerativeAI(config.gemini.apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
  }

  async chat(prompt, history = []) {
    if (!this.genAI) {
      throw new Error('Gemini API not configured');
    }

    try {
      const chat = this.model.startChat({
        history: history.map(msg => ({
          role: msg.role,
          parts: [{ text: msg.content }]
        })),
        generationConfig: {
          maxOutputTokens: 1000,
          temperature: 0.7,
        }
      });

      const result = await chat.sendMessage(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Gemini chat error:', error);
      throw new Error('Failed to get AI response');
    }
  }

  async generateMCQQuestions({ topic, difficulty, grade, count = 10 }) {
    const prompt = `Generate ${count} multiple-choice questions about "${topic}" for grade ${grade} students at ${difficulty} difficulty level.

Requirements:
- Each question should have 4 options (A, B, C, D)
- Only one correct answer
- Include explanation for the correct answer
- Focus on environmental sustainability concepts
- Make questions engaging and educational
- Assign points based on difficulty: easy=5, medium=10, hard=15

Return the response in this exact JSON format:
{
  "questions": [
    {
      "question": "Question text here?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0,
      "explanation": "Explanation here",
      "points": 10
    }
  ]
}`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Extract JSON from response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Invalid response format');
      }
      
      const parsed = JSON.parse(jsonMatch[0]);
      return parsed.questions || [];
    } catch (error) {
      console.error('MCQ generation error:', error);
      throw new Error('Failed to generate MCQ questions');
    }
  }

  async verifySubmission(submission, questionData) {
    const prompt = `Analyze this student's test submission and provide constructive feedback:

Topic: ${questionData.topic}
Total Questions: ${questionData.totalQuestions}
Correct Answers: ${submission.correctAnswers}
Score: ${submission.score}/${questionData.totalPoints}

Provide:
1. Overall performance analysis (2-3 sentences)
2. 2-3 key strengths
3. 2-3 areas for improvement
4. Personalized study recommendations

Return as JSON:
{
  "feedback": "Overall analysis",
  "strengths": ["strength1", "strength2"],
  "improvements": ["area1", "area2"],
  "recommendations": ["rec1", "rec2"]
}`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        return {
          feedback: 'Great effort! Keep practicing to improve your score.',
          strengths: ['Completed the test'],
          improvements: ['Review incorrect answers'],
          recommendations: ['Practice more questions on this topic']
        };
      }
      
      return JSON.parse(jsonMatch[0]);
    } catch (error) {
      console.error('Submission verification error:', error);
      return {
        feedback: 'Good attempt! Continue learning.',
        strengths: ['Test completion'],
        improvements: ['Review challenging concepts'],
        recommendations: ['Practice regularly']
      };
    }
  }

  async generateLessonPlan({ topic, grade, duration, objectives }) {
    const prompt = `Create a comprehensive lesson plan for teaching "${topic}" to grade ${grade} students.

Duration: ${duration} minutes
Learning Objectives: ${objectives.join(', ')}

Include:
1. Introduction (engagement hook)
2. Main content (key concepts)
3. Activities (hands-on/interactive)
4. Assessment methods
5. Resources needed
6. Extension activities

Return as JSON with structured sections.`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Lesson plan generation error:', error);
      throw new Error('Failed to generate lesson plan');
    }
  }

  async generatePersonalizedPath(userProfile, completedTopics) {
    const prompt = `Create a personalized learning path for a student:

Profile:
- Grade: ${userProfile.grade}
- Current Level: ${userProfile.level}
- EcoPoints: ${userProfile.ecoPoints}
- Completed Topics: ${completedTopics.join(', ')}

Generate 5-7 next recommended topics with difficulty levels (easy/medium/hard) focusing on environmental sustainability.

Return as JSON:
{
  "path": [
    {
      "topic": "Topic name",
      "difficulty": "medium",
      "reason": "Why this topic is recommended",
      "estimatedTime": "2 hours"
    }
  ]
}`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Invalid response format');
      }
      
      return JSON.parse(jsonMatch[0]);
    } catch (error) {
      console.error('Learning path generation error:', error);
      throw new Error('Failed to generate personalized learning path');
    }
  }

  async generateMicroTasks({ topic, difficulty, count = 3 }) {
    const prompt = `Generate ${count} micro-tasks (quick actionable activities) for the topic "${topic}" at ${difficulty} difficulty.

Each task should:
- Be completable in 5-15 minutes
- Have clear success criteria
- Be verifiable
- Focus on real-world environmental action

Return as JSON:
{
  "tasks": [
    {
      "title": "Task title",
      "description": "What to do",
      "successCriteria": "How to verify completion",
      "estimatedTime": "10 minutes",
      "ecoPoints": 20
    }
  ]
}`;

    try {
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('Invalid response format');
      }
      
      return JSON.parse(jsonMatch[0]);
    } catch (error) {
      console.error('Micro-task generation error:', error);
      throw new Error('Failed to generate micro-tasks');
    }
  }
}

export const geminiService = new GeminiService();

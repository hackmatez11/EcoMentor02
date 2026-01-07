import mongoose from 'mongoose';

const answerSchema = new mongoose.Schema({
  questionId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  selectedAnswer: {
    type: Number,
    required: true
  },
  isCorrect: {
    type: Boolean,
    required: true
  },
  pointsEarned: {
    type: Number,
    default: 0
  },
  timeTaken: {
    type: Number // in seconds
  }
});

const submissionSchema = new mongoose.Schema({
  test: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MCQTest',
    required: true,
    index: true
  },
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  classroom: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Classroom',
    index: true
  },
  answers: [answerSchema],
  // Scores
  totalScore: {
    type: Number,
    default: 0
  },
  percentage: {
    type: Number,
    default: 0
  },
  passed: {
    type: Boolean,
    default: false
  },
  // Rewards
  ecoPointsEarned: {
    type: Number,
    default: 0
  },
  trophiesUnlocked: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Trophy'
  }],
  // Timing
  startedAt: {
    type: Date,
    required: true
  },
  submittedAt: {
    type: Date,
    default: Date.now
  },
  timeTaken: {
    type: Number // in seconds
  },
  autoSubmitted: {
    type: Boolean,
    default: false
  },
  // AI Feedback
  aiFeedback: {
    type: String
  },
  strengths: [String],
  improvements: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Calculate scores before saving
submissionSchema.pre('save', function(next) {
  if (this.answers && this.answers.length > 0) {
    this.totalScore = this.answers.reduce((sum, a) => sum + a.pointsEarned, 0);
  }
  next();
});

// Indexes
submissionSchema.index({ student: 1, test: 1 });
submissionSchema.index({ classroom: 1, createdAt: -1 });
submissionSchema.index({ test: 1, totalScore: -1 });

export const Submission = mongoose.model('Submission', submissionSchema);

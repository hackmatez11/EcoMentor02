import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  supabaseId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  fullName: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['student', 'teacher', 'admin'],
    required: true,
    index: true
  },
  // Student-specific fields
  school: {
    type: String
  },
  grade: {
    type: String
  },
  // Profile
  avatar: {
    type: String,
    default: null
  },
  bio: {
    type: String,
    maxlength: 500
  },
  // Gamification
  ecoPoints: {
    type: Number,
    default: 0,
    index: true
  },
  level: {
    type: Number,
    default: 1
  },
  trophies: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Trophy'
  }],
  badges: [{
    name: String,
    icon: String,
    earnedAt: Date
  }],
  // Learning Path
  learningPath: [{
    topic: String,
    difficulty: String,
    completed: {
      type: Boolean,
      default: false
    },
    completedAt: Date
  }],
  // Classrooms
  classrooms: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Classroom'
  }],
  // Notifications
  notificationSettings: {
    email: {
      type: Boolean,
      default: true
    },
    push: {
      type: Boolean,
      default: true
    },
    chat: {
      type: Boolean,
      default: true
    }
  },
  // Timestamps
  lastActive: {
    type: Date,
    default: Date.now
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Indexes for performance
userSchema.index({ role: 1, ecoPoints: -1 });
userSchema.index({ school: 1, grade: 1 });

// Virtual for rank
userSchema.virtual('rank').get(function() {
  return Math.floor(this.ecoPoints / 100) + 1;
});

export const User = mongoose.model('User', userSchema);

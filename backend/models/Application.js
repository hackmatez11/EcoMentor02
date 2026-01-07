import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  opportunity: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Opportunity',
    required: true,
    index: true
  },
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  coverLetter: {
    type: String,
    required: true,
    maxlength: 2000
  },
  motivation: {
    type: String,
    required: true,
    maxlength: 1000
  },
  experience: {
    type: String,
    maxlength: 1500
  },
  availability: {
    type: String,
    required: true
  },
  resumeUrl: {
    type: String
  },
  additionalDocuments: [{
    name: String,
    url: String
  }],
  status: {
    type: String,
    enum: ['pending', 'under_review', 'shortlisted', 'accepted', 'rejected'],
    default: 'pending',
    index: true
  },
  reviewNotes: {
    type: String
  },
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  reviewedAt: {
    type: Date
  },
  studentEcoPoints: {
    type: Number,
    required: true
  },
  studentLevel: {
    type: Number,
    required: true
  },
  appliedAt: {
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

// Compound index to prevent duplicate applications
applicationSchema.index({ opportunity: 1, student: 1 }, { unique: true });
applicationSchema.index({ status: 1, appliedAt: -1 });

export const Application = mongoose.model('Application', applicationSchema);

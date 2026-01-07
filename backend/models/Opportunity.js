import mongoose from 'mongoose';

const opportunitySchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  ngoName: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['volunteer', 'internship', 'project', 'competition', 'workshop'],
    required: true
  },
  category: {
    type: String,
    required: true // e.g., 'Climate Action', 'Waste Management', etc.
  },
  location: {
    type: String,
    required: true
  },
  isRemote: {
    type: Boolean,
    default: false
  },
  requirements: {
    minEcoPoints: {
      type: Number,
      default: 0
    },
    minGrade: {
      type: String
    },
    skills: [String],
    description: String
  },
  duration: {
    type: String // e.g., '2 weeks', '3 months'
  },
  applicationDeadline: {
    type: Date,
    required: true
  },
  startDate: {
    type: Date
  },
  endDate: {
    type: Date
  },
  maxApplications: {
    type: Number,
    default: 100
  },
  currentApplications: {
    type: Number,
    default: 0
  },
  contactEmail: {
    type: String,
    required: true
  },
  contactPhone: {
    type: String
  },
  websiteUrl: {
    type: String
  },
  imageUrl: {
    type: String
  },
  isActive: {
    type: Boolean,
    default: true
  },
  featured: {
    type: Boolean,
    default: false
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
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

opportunitySchema.index({ type: 1, isActive: 1, applicationDeadline: 1 });
opportunitySchema.index({ 'requirements.minEcoPoints': 1 });

export const Opportunity = mongoose.model('Opportunity', opportunitySchema);

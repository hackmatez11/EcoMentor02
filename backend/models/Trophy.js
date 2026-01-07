import mongoose from 'mongoose';

const trophySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String,
    required: true
  },
  icon: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['points', 'streak', 'tests', 'learning', 'community', 'special'],
    required: true
  },
  tier: {
    type: String,
    enum: ['bronze', 'silver', 'gold', 'platinum'],
    default: 'bronze'
  },
  requirements: {
    type: {
      type: String,
      enum: ['ecoPoints', 'testsCompleted', 'streakDays', 'topicsCompleted', 'communityPosts', 'custom'],
      required: true
    },
    threshold: {
      type: Number,
      required: true
    }
  },
  rarity: {
    type: String,
    enum: ['common', 'uncommon', 'rare', 'epic', 'legendary'],
    default: 'common'
  },
  ecoPointsReward: {
    type: Number,
    default: 50
  },
  isActive: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

trophySchema.index({ category: 1, tier: 1 });

export const Trophy = mongoose.model('Trophy', trophySchema);

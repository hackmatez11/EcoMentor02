import { Notification } from '../../models/Notification.js';

class NotificationService {
  async createNotification({
    recipient,
    type,
    title,
    message,
    icon = null,
    link = null,
    data = {},
    priority = 'medium'
  }) {
    try {
      const notification = await Notification.create({
        recipient,
        type,
        title,
        message,
        icon,
        link,
        data,
        priority
      });

      // Emit via Socket.IO if available
      if (global.io) {
        global.io.to(`user_${recipient}`).emit('notification', notification);
      }

      return notification;
    } catch (error) {
      console.error('Create notification error:', error);
      throw error;
    }
  }

  async getUserNotifications(userId, { limit = 20, skip = 0, unreadOnly = false }) {
    try {
      const query = { recipient: userId };
      if (unreadOnly) {
        query.isRead = false;
      }

      const notifications = await Notification.find(query)
        .sort({ createdAt: -1 })
        .limit(limit)
        .skip(skip);

      const unreadCount = await Notification.countDocuments({
        recipient: userId,
        isRead: false
      });

      return {
        notifications,
        unreadCount,
        hasMore: notifications.length === limit
      };
    } catch (error) {
      console.error('Get notifications error:', error);
      throw error;
    }
  }

  async markAsRead(notificationId, userId) {
    try {
      const notification = await Notification.findOneAndUpdate(
        { _id: notificationId, recipient: userId },
        { isRead: true, readAt: new Date() },
        { new: true }
      );

      return notification;
    } catch (error) {
      console.error('Mark notification as read error:', error);
      throw error;
    }
  }

  async markAllAsRead(userId) {
    try {
      await Notification.updateMany(
        { recipient: userId, isRead: false },
        { isRead: true, readAt: new Date() }
      );

      return true;
    } catch (error) {
      console.error('Mark all notifications as read error:', error);
      throw error;
    }
  }

  async deleteNotification(notificationId, userId) {
    try {
      await Notification.findOneAndDelete({
        _id: notificationId,
        recipient: userId
      });

      return true;
    } catch (error) {
      console.error('Delete notification error:', error);
      throw error;
    }
  }

  // Notification templates
  async notifyTrophyEarned(userId, trophy) {
    return this.createNotification({
      recipient: userId,
      type: 'trophy',
      title: '🏆 New Trophy Unlocked!',
      message: `Congratulations! You've earned the "${trophy.name}" trophy!`,
      icon: trophy.icon,
      link: '/profile/trophies',
      data: { trophyId: trophy._id },
      priority: 'high'
    });
  }

  async notifyTestAvailable(userId, test) {
    return this.createNotification({
      recipient: userId,
      type: 'test',
      title: '📝 New Test Available',
      message: `"${test.title}" is now available for you to take!`,
      link: `/tests/${test._id}`,
      data: { testId: test._id }
    });
  }

  async notifyClassroomInvite(userId, classroom) {
    return this.createNotification({
      recipient: userId,
      type: 'classroom',
      title: '🎓 Joined Classroom',
      message: `Welcome to "${classroom.name}"!`,
      link: `/classrooms/${classroom._id}`,
      data: { classroomId: classroom._id }
    });
  }

  async notifyOpportunityMatch(userId, opportunity) {
    return this.createNotification({
      recipient: userId,
      type: 'opportunity',
      title: '🌱 New Opportunity Available',
      message: `"${opportunity.title}" from ${opportunity.ngoName} might interest you!`,
      link: `/opportunities/${opportunity._id}`,
      data: { opportunityId: opportunity._id },
      priority: 'high'
    });
  }

  async notifyApplicationStatus(userId, application, status) {
    const statusMessages = {
      under_review: 'Your application is under review',
      shortlisted: 'Congratulations! You have been shortlisted',
      accepted: '🎉 Your application has been accepted!',
      rejected: 'Your application was not selected this time'
    };

    return this.createNotification({
      recipient: userId,
      type: 'opportunity',
      title: 'Application Update',
      message: statusMessages[status],
      link: `/applications/${application._id}`,
      data: { applicationId: application._id },
      priority: status === 'accepted' ? 'high' : 'medium'
    });
  }

  async notifyLevelUp(userId, newLevel) {
    return this.createNotification({
      recipient: userId,
      type: 'achievement',
      title: '⬆️ Level Up!',
      message: `Amazing! You've reached Level ${newLevel}!`,
      icon: '⬆️',
      link: '/profile',
      priority: 'high'
    });
  }
}

export const notificationService = new NotificationService();

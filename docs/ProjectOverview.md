# EcoMentor - Gamified Environmental Learning Platform

## 📋 Project Overview

### Problem Statement

In today's world, environmental education is often delivered through traditional methods that fail to engage students meaningfully. Students lack motivation to learn sustainability concepts and rarely take real-world environmental action. There is a critical need for an interactive, engaging platform that:

1. Makes environmental education fun and rewarding
2. Provides personalized learning experiences
3. Connects students with real NGO opportunities
4. Tracks progress through measurable achievements
5. Creates a supportive community for environmental enthusiasts

### Objectives

**Primary Objectives:**
- Create an engaging gamified platform for environmental education
- Implement AI-driven personalized learning paths for each student
- Provide timed MCQ tests with instant feedback and scoring
- Connect students with real-world NGO opportunities
- Build a supportive community through real-time chat features
- Track student progress through comprehensive analytics

**Secondary Objectives:**
- Enable teachers to create and manage classrooms efficiently
- Provide AI-powered tools for lesson planning and content generation
- Offer administrative tools for platform oversight and content moderation
- Ensure scalable, secure, and performant system architecture

### Existing System vs Proposed System

#### Existing Systems
**Limitations:**
- Static, non-interactive learning content
- No personalization or adaptive learning
- Limited or no gamification elements
- No connection to real-world opportunities
- Lack of community engagement features
- No AI-powered assistance
- Manual grading and feedback processes
- Limited analytics and progress tracking

#### Proposed System (EcoMentor)
**Advantages:**
- **Gamification**: EcoPoints, trophies, badges, leaderboards, sound effects
- **AI-Powered**: Personalized learning paths, MCQ generation, submission verification, EcoBot assistant
- **Real-World Connection**: NGO opportunity listings and application system
- **Community Features**: Real-time chat, in-app notifications
- **Role-Based Access**: Distinct interfaces for Students, Teachers, and Admins
- **Automated Assessment**: Timed MCQ tests with auto-submission and instant scoring
- **Comprehensive Analytics**: Student progress tracking, engagement metrics
- **Modern Tech Stack**: React, Node.js, MongoDB, Supabase, Google Gemini AI

### Scope of the Project

#### Included Features
1. **User Management**
   - Multi-role authentication (Student, Teacher, Admin)
   - Profile management
   - School/College selection for students

2. **Learning System**
   - AI-personalized learning paths
   - Topic-wise and class-wise MCQ tests
   - Timed assessments with auto-submission
   - Instant scoring and feedback

3. **Gamification**
   - EcoPoints reward system
   - Trophy and badge unlocking
   - Sound effects for achievements
   - Real-time leaderboards
   - Level progression system

4. **Classroom Management**
   - Teacher-created classrooms
   - Invite code system
   - Student progress monitoring
   - Class-specific analytics

5. **AI Features**
   - EcoBot chat assistant
   - Personalized micro-task generation
   - Difficulty-adaptive MCQ generator
   - AI submission verification
   - AI lesson planner for teachers

6. **Opportunities**
   - NGO opportunity listings
   - Student application system
   - Admin review and management

7. **Community**
   - Global real-time chat
   - In-app notifications
   - User engagement tracking

#### Out of Scope
- Video conferencing features
- Direct payment processing
- Mobile native applications (web-responsive only)
- Offline mode
- Multi-language support (English only in v1.0)

### Technology Justification

#### Frontend: React + ShadCN UI + Tailwind CSS
**Justification:**
- **React**: Component-based architecture enables reusable UI elements, virtual DOM ensures high performance
- **ShadCN UI**: Accessible, customizable components following best practices
- **Tailwind CSS**: Utility-first approach speeds development, ensures consistency
- **TypeScript**: Type safety reduces bugs, improves developer experience

#### Backend: Node.js + Express
**Justification:**
- **Node.js**: Non-blocking I/O perfect for real-time features, large ecosystem
- **Express**: Minimalist, flexible, widely adopted framework
- **JavaScript ecosystem**: Same language as frontend reduces context switching

#### Database: MongoDB Atlas
**Justification:**
- **Schema flexibility**: Accommodates evolving data models (trophies, badges, etc.)
- **Scalability**: Horizontal scaling for growing user base
- **JSON-like documents**: Natural fit for Node.js applications
- **Cloud-hosted**: Automated backups, monitoring, and maintenance

#### Authentication: Supabase
**Justification:**
- **Built-in authentication**: Reduces development time
- **Row-level security**: Fine-grained access control
- **Real-time capabilities**: Syncs well with our requirements
- **OAuth support**: Easy third-party login integration

#### AI: Google Gemini API
**Justification:**
- **Advanced capabilities**: Excellent text generation and understanding
- **Cost-effective**: Competitive pricing for educational use
- **Reliable**: Google's infrastructure ensures uptime
- **Multimodal**: Future support for image/video analysis

#### Storage: Cloudinary
**Justification:**
- **Media optimization**: Automatic image/video optimization
- **CDN delivery**: Fast global content delivery
- **Transformation API**: On-the-fly media manipulation
- **Free tier**: Sufficient for initial deployment

#### Real-time: Socket.IO
**Justification:**
- **Bidirectional**: Full-duplex communication for chat
- **Fallback support**: Works even without WebSocket support
- **Room management**: Easy user grouping for notifications
- **Battle-tested**: Widely used in production

### User Roles Summary

#### 1. Student
**Capabilities:**
- Sign up with school/college selection
- Access AI-personalized learning paths
- Take timed MCQ tests with instant results
- Earn EcoPoints, unlock trophies and badges
- Join classrooms via invite codes
- Apply for NGO opportunities
- Participate in community chat
- Manage profile and notification settings

#### 2. Teacher
**Capabilities:**
- Create and manage classrooms
- Generate invite codes
- Create custom MCQ tests
- Use AI to generate tests and lesson plans
- Monitor student progress
- Review AI-flagged submissions
- Access class-specific analytics
- Receive notifications on student activities

#### 3. Admin
**Capabilities:**
- Platform-wide dashboard access
- View engagement analytics (time-series)
- Add and manage NGO opportunities
- Review student applications
- Content moderation tools
- User management and oversight
- System configuration
- Generate platform reports

### Expected Outcomes

#### For Students
- **Increased Engagement**: 70%+ active participation rate
- **Improved Learning**: Measurable improvement in sustainability knowledge
- **Real-World Impact**: 30%+ students apply for NGO opportunities
- **Community Building**: Active participation in discussions

#### For Teachers
- **Time Savings**: 50% reduction in lesson planning time with AI tools
- **Better Insights**: Real-time visibility into student performance
- **Efficiency**: Automated grading and instant feedback
- **Engagement**: Higher classroom participation rates

#### For Platform
- **Scalability**: Support 10,000+ concurrent users
- **Performance**: <2s page load times
- **Reliability**: 99.9% uptime
- **Security**: Zero data breaches, compliant with best practices

### Key Metrics for Success
1. **User Engagement**: Daily Active Users (DAU), Session Duration
2. **Learning Outcomes**: Test completion rates, average scores
3. **Gamification**: Trophy unlock rates, EcoPoints earned
4. **Community**: Chat messages, user interactions
5. **Opportunities**: Application submission rate, acceptance rate
6. **Technical**: API response times, error rates, system uptime

---

## 🚀 Getting Started

See README.md for installation and setup instructions.

## 📊 Architecture

See Architecture_Diagram.png for system architecture visualization.

## 🎯 Development Roadmap

### Phase 1: Core Features (Current)
- User authentication
- Basic MCQ system
- Gamification foundation
- Classroom management

### Phase 2: AI Integration
- EcoBot implementation
- AI test generation
- Personalized learning paths
- Submission verification

### Phase 3: Community & Opportunities
- Real-time chat
- Notification system
- NGO opportunities
- Application workflow

### Phase 4: Analytics & Polish
- Advanced analytics dashboard
- Performance optimization
- Comprehensive testing
- Documentation completion

---

**Document Version:** 1.0
**Last Updated:** January 2026
**Project Status:** In Development

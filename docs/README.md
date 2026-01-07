# 🌱 EcoMentor - Gamified Environmental Learning Platform

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-1.0.0-green.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)

EcoMentor is a comprehensive gamified environmental learning platform that motivates students to learn sustainability concepts and take real-world environmental action through AI-powered personalized learning, interactive assessments, and NGO opportunity connections.

## ✨ Features

### 🎮 Gamification System
- **EcoPoints**: Earn points for completing tests and activities
- **Trophies & Badges**: Unlock achievements based on progress
- **Sound Effects**: Audio feedback for achievements and milestones
- **Leaderboards**: Real-time ranking system
- **Level Progression**: Advance through levels as you learn

### 🤖 AI-Powered Learning
- **EcoBot Assistant**: Get instant help with environmental concepts
- **Personalized Learning Paths**: AI-adapted content based on your progress
- **MCQ Generator**: Auto-generate difficulty-adaptive questions
- **Submission Verification**: AI-powered feedback on your performance
- **Lesson Planner**: AI-generated lesson plans for teachers

### 📝 Assessment System
- **Timed MCQ Tests**: Class-wise and topic-wise assessments
- **Auto-Submission**: Automatic submission when time expires
- **Instant Scoring**: Immediate results and feedback
- **Attempt History**: Track your progress over time
- **AI Feedback**: Personalized strengths and improvement areas

### 👥 Multi-Role System
- **Students**: Personalized dashboard, learning paths, test taking
- **Teachers**: Classroom management, content creation, analytics
- **Admins**: Platform oversight, NGO management, user moderation

### 🌍 Real-World Opportunities
- **NGO Listings**: Browse environmental opportunities
- **Application System**: Apply directly through the platform
- **Eligibility Tracking**: See requirements and match percentage
- **Status Updates**: Track application progress

### 💬 Community Features
- **Real-Time Chat**: Global community discussion
- **In-App Notifications**: Stay updated on activities
- **Classroom Communities**: Connect with classmates

## 🏗️ Architecture

### Tech Stack

#### Frontend
- **Framework**: React 18.3 with TypeScript
- **UI Library**: ShadCN UI components
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Routing**: React Router DOM v6
- **State Management**: React Query (TanStack Query)
- **Forms**: React Hook Form + Zod validation
- **Real-time**: Socket.IO Client

#### Backend
- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **Database**: MongoDB Atlas
- **Authentication**: Supabase Auth
- **AI**: Google Gemini API
- **Storage**: Cloudinary
- **Real-time**: Socket.IO
- **Validation**: Express Validator

#### DevOps
- **Version Control**: Git/GitHub
- **Package Manager**: npm
- **Build Tool**: Vite
- **Deployment**: (TBD - Vercel/Render/Railway)

## 📁 Project Structure

```
/ecomentor
├── /frontend                 # React frontend application
│   ├── /src
│   │   ├── /components      # Reusable UI components
│   │   ├── /pages           # Page components
│   │   ├── /layouts         # Layout components
│   │   ├── /hooks           # Custom React hooks
│   │   ├── /context         # React context providers
│   │   ├── /services        # API services
│   │   ├── /assets          # Static assets
│   │   │   ├── /sounds      # Achievement sound effects
│   │   │   └── /trophies    # Trophy images
│   │   ├── /styles          # Global styles
│   │   ├── /utils           # Utility functions
│   │   └── main.jsx         # Application entry point
│   ├── index.html
│   ├── vite.config.ts
│   └── package.json
│
├── /backend                  # Node.js backend application
│   ├── /controllers         # Request handlers
│   ├── /routes              # API routes
│   ├── /models              # MongoDB schemas
│   ├── /middlewares         # Express middleware
│   ├── /services
│   │   ├── /ai              # AI service integrations
│   │   └── /notifications   # Notification service
│   ├── /config              # Configuration files
│   ├── /utils               # Utility functions
│   ├── server.js            # Server entry point
│   ├── .env.example         # Environment variables template
│   └── package.json
│
├── /docs                     # Project documentation
│   ├── ProjectOverview.md   # Detailed project overview
│   ├── README.md            # This file
│   ├── Architecture_Diagram.png
│   ├── Class_Diagram.png
│   └── Viva_Preparation.md
│
├── package.json             # Root package.json
├── .gitignore
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites

- Node.js v18 or higher
- npm or yarn
- MongoDB Atlas account
- Supabase account
- Google Gemini API key
- Cloudinary account

### 1. Clone the Repository

```bash
git clone https://github.com/hackmatez11/EcoMentor02.git
cd EcoMentor02
```

### 2. Install Dependencies

#### Frontend Dependencies
```bash
npm install
```

#### Backend Dependencies
```bash
npm run backend:install
```

### 3. Environment Configuration

#### Backend Environment (.env)

Create `/backend/.env` file:

```env
# MongoDB
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecomentor?retryWrites=true&w=majority

# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Google Gemini AI
GEMINI_API_KEY=your-gemini-api-key

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# JWT
JWT_SECRET=your-jwt-secret-key

# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:5173

# Socket.io
SOCKET_CORS_ORIGIN=http://localhost:5173
```

#### Frontend Environment (Optional)

Create `/frontend/.env` if needed for frontend-specific configs.

### 4. Run the Application

#### Development Mode

**Terminal 1 - Backend:**
```bash
npm run backend
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

#### Production Build

```bash
# Build frontend
npm run build

# Start backend
cd backend && npm start
```

## 🗄️ Database Setup

### MongoDB Collections

The application will automatically create the following collections:

- `users` - User profiles and authentication data
- `classrooms` - Classroom information
- `mcqtests` - Test questions and metadata
- `submissions` - Student test submissions
- `trophies` - Trophy definitions
- `notifications` - User notifications
- `opportunities` - NGO opportunities
- `applications` - Opportunity applications
- `chatmessages` - Community chat messages

### Initial Data Seeding

```bash
cd backend
node utils/seedDatabase.js
```

## 🔐 Authentication Flow

1. User signs up with email/password via Supabase
2. User profile created in MongoDB with role assignment
3. JWT token issued for subsequent requests
4. Role-based middleware protects routes
5. Socket.IO authenticated with same token for real-time features

## 🧪 Testing

### Run Frontend Tests
```bash
npm run test
```

### Run Backend Tests
```bash
cd backend && npm run test
```

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile

### Tests
- `GET /api/tests` - List all tests
- `GET /api/tests/:id` - Get specific test
- `POST /api/tests` - Create test (Teacher)
- `POST /api/tests/generate-ai` - Generate AI test (Teacher)
- `POST /api/tests/:testId/submit` - Submit test (Student)
- `GET /api/tests/:testId/submissions` - Get submissions

### Classrooms
- `GET /api/classrooms` - List classrooms
- `POST /api/classrooms` - Create classroom (Teacher)
- `GET /api/classrooms/:id` - Get classroom details
- `POST /api/classrooms/:id/join` - Join via invite code (Student)
- `GET /api/classrooms/:id/students` - Get classroom students

### Opportunities
- `GET /api/opportunities` - List opportunities
- `GET /api/opportunities/:id` - Get opportunity details
- `POST /api/opportunities` - Create opportunity (Admin)
- `POST /api/opportunities/:id/apply` - Apply for opportunity (Student)

### Notifications
- `GET /api/notifications` - Get user notifications
- `PUT /api/notifications/:id/read` - Mark as read
- `PUT /api/notifications/read-all` - Mark all as read

## 🎨 UI Components

Key UI components from ShadCN:
- `Button`, `Input`, `Select` - Form controls
- `Card`, `Badge`, `Avatar` - Display components
- `Dialog`, `Sheet`, `Toast` - Overlays and feedback
- `Progress`, `Tabs`, `Accordion` - Navigation and display
- `Chart` (Recharts) - Analytics visualizations

## 📱 Screenshots

(Add screenshots here once UI is complete)

## 🔮 Future Enhancements

### Phase 2
- [ ] Mobile app (React Native)
- [ ] Video lessons integration
- [ ] Peer-to-peer tutoring
- [ ] Parent dashboard
- [ ] Advanced analytics with ML insights

### Phase 3
- [ ] Gamification marketplace (spend EcoPoints)
- [ ] Virtual environmental challenges
- [ ] Integration with smart devices (IoT)
- [ ] Multi-language support
- [ ] Blockchain-based achievement NFTs

### Phase 4
- [ ] VR/AR environmental simulations
- [ ] Global competitions and events
- [ ] Partnership with international NGOs
- [ ] Carbon footprint tracking integration
- [ ] AI mentor avatar customization

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Team

- **Project Lead**: [Your Name]
- **Frontend Developer**: [Name]
- **Backend Developer**: [Name]
- **UI/UX Designer**: [Name]

## 📞 Support

For support, email support@ecomentor.com or join our Slack channel.

## 🙏 Acknowledgments

- ShadCN UI for beautiful components
- Google Gemini for AI capabilities
- Supabase for authentication infrastructure
- MongoDB for flexible data storage
- The open-source community

---

**Built with ❤️ for a sustainable future**

**Version**: 1.0.0
**Last Updated**: January 2026
**Repository**: https://github.com/hackmatez11/EcoMentor02

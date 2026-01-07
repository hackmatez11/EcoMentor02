# 🌱 EcoMentor - Gamified Environmental Learning Platform

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](package.json)
[![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)](package.json)

> A comprehensive gamified environmental learning platform that motivates students to learn sustainability concepts and take real-world environmental action.

## ✨ Key Features

🎮 **Gamification** - EcoPoints, trophies, badges, leaderboards, sound effects
🤖 **AI-Powered** - Personalized learning paths, MCQ generation, EcoBot assistant
📝 **Smart Assessments** - Timed MCQ tests with auto-submission and instant scoring
👥 **Multi-Role System** - Distinct dashboards for Students, Teachers, and Admins
🌍 **Real Opportunities** - Connect with NGOs and apply for environmental work
💬 **Community** - Real-time chat and in-app notifications

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/hackmatez11/EcoMentor02.git
cd EcoMentor02

# Install frontend dependencies
npm install

# Install backend dependencies
npm run backend:install

# Set up environment variables (see docs/README.md)
cp backend/.env.example backend/.env
# Edit backend/.env with your API keys

# Start backend server (Terminal 1)
npm run backend

# Start frontend dev server (Terminal 2)
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:5000

## 🏗️ Tech Stack

### Frontend
- **React 18** + TypeScript
- **ShadCN UI** + Tailwind CSS
- **React Router** + React Query
- **Socket.IO Client**

### Backend
- **Node.js** + Express
- **MongoDB Atlas**
- **Supabase Auth**
- **Google Gemini AI**
- **Socket.IO**
- **Cloudinary**

## 📁 Project Structure

```
/ecomentor
├── /frontend          # React application
│   ├── /src
│   │   ├── /components
│   │   ├── /pages
│   │   ├── /services
│   │   └── /assets
│   └── vite.config.ts
├── /backend           # Node.js API
│   ├── /controllers
│   ├── /routes
│   ├── /models
│   ├── /services
│   └── server.js
└── /docs             # Documentation
    ├── ProjectOverview.md
    ├── README.md
    ├── Viva_Preparation.md
    ├── Architecture_Diagram.md
    └── Class_Diagram.md
```

## 📚 Documentation

Comprehensive documentation available in `/docs`:

- **[ProjectOverview.md](docs/ProjectOverview.md)** - Detailed project overview, objectives, and scope
- **[README.md](docs/README.md)** - Complete installation guide and API documentation
- **[Viva_Preparation.md](docs/Viva_Preparation.md)** - Academic defense preparation guide
- **[Architecture_Diagram.md](docs/Architecture_Diagram.md)** - System architecture explanation
- **[Class_Diagram.md](docs/Class_Diagram.md)** - Database schema and relationships

## 🔑 Environment Setup

Create `backend/.env` file with:

```env
MONGODB_URI=your_mongodb_connection_string
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
GEMINI_API_KEY=your_gemini_api_key
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
JWT_SECRET=your_jwt_secret
PORT=5000
FRONTEND_URL=http://localhost:5173
```

## 🎯 User Roles

### Student
- Take personalized MCQ tests
- Earn EcoPoints and unlock trophies
- Join classrooms via invite codes
- Apply for NGO opportunities
- Participate in community chat

### Teacher
- Create and manage classrooms
- Generate AI-powered tests
- Monitor student progress
- Access class analytics
- Review submissions

### Admin
- Platform-wide dashboard
- Manage NGO opportunities
- Review applications
- Content moderation
- User management

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Team

**Repository**: https://github.com/hackmatez11/EcoMentor02

---

**Built with ❤️ for a sustainable future** 🌍



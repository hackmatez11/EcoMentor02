# EcoMentor System Architecture Diagram

## Note: This is a text representation. Create the actual diagram using tools like:
- draw.io (diagrams.net)
- Lucidchart
- Figma
- PlantUML
- Microsoft Visio

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                          CLIENT LAYER                                │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │  React 18 + TypeScript                                          │ │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐           │ │
│  │  │   Student   │  │   Teacher   │  │    Admin    │           │ │
│  │  │  Dashboard  │  │  Dashboard  │  │   Dashboard │           │ │
│  │  └─────────────┘  └─────────────┘  └─────────────┘           │ │
│  │                                                                  │ │
│  │  ShadCN UI Components + Tailwind CSS + Lucide Icons            │ │
│  └────────────────────────────────────────────────────────────────┘ │
│                                                                       │
│  Port: 5173                                                          │
└────────────────────────────┬──────────────────────────────────────┘
                             │
                ┌────────────┼────────────┐
                │            │            │
                │      HTTP/REST          │
                │      (Axios)            │
                │            │            │
                │      WebSocket          │
                │    (Socket.IO)          │
                │            │            │
                ▼            ▼            ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      APPLICATION LAYER                               │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │  Node.js + Express.js                                           │ │
│  │  ┌─────────────────────────────────────────────────────────┐  │ │
│  │  │  Middleware Layer                                         │  │ │
│  │  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐ │  │ │
│  │  │  │   Auth   │  │   CORS   │  │  Error   │  │  Rate   │ │  │ │
│  │  │  │Validation│  │  Config  │  │ Handler  │  │ Limit   │ │  │ │
│  │  │  └──────────┘  └──────────┘  └──────────┘  └─────────┘ │  │ │
│  │  └─────────────────────────────────────────────────────────┘  │ │
│  │  ┌─────────────────────────────────────────────────────────┐  │ │
│  │  │  Route Layer                                              │  │ │
│  │  │  /api/auth   /api/tests   /api/classrooms               │  │ │
│  │  │  /api/opportunities   /api/notifications                 │  │ │
│  │  └─────────────────────────────────────────────────────────┘  │ │
│  │  ┌─────────────────────────────────────────────────────────┐  │ │
│  │  │  Controller Layer                                         │  │ │
│  │  │  Business Logic + Validation + Data Processing           │  │ │
│  │  └─────────────────────────────────────────────────────────┘  │ │
│  │  ┌─────────────────────────────────────────────────────────┐  │ │
│  │  │  Socket.IO Server                                         │  │ │
│  │  │  Real-time Events: Chat, Notifications, Leaderboard      │  │ │
│  │  └─────────────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────────────┘ │
│  Port: 5000                                                          │
└──────┬──────────┬──────────┬──────────┬──────────────────────────┘
       │          │          │          │
       │          │          │          │
       ▼          ▼          ▼          ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      INTEGRATION LAYER                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐             │
│  │              │  │              │  │              │             │
│  │  Supabase    │  │   Google     │  │  Cloudinary  │             │
│  │  Auth        │  │   Gemini AI  │  │  Storage     │             │
│  │              │  │              │  │              │             │
│  │ • User Auth  │  │ • EcoBot     │  │ • Images     │             │
│  │ • JWT Tokens │  │ • MCQ Gen    │  │ • Trophies   │             │
│  │ • OAuth      │  │ • Feedback   │  │ • Avatars    │             │
│  │ • Sessions   │  │ • Learning   │  │ • Documents  │             │
│  │              │  │   Path       │  │ • CDN        │             │
│  └──────────────┘  └──────────────┘  └──────────────┘             │
└─────────────────────────────────────────────────────────────────────┘
                             │
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        DATA LAYER                                    │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │  MongoDB Atlas (Cloud Database)                                 │ │
│  │                                                                  │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐      │ │
│  │  │  users   │  │mcqtests  │  │classroom │  │trophies  │      │ │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘      │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐      │ │
│  │  │submission│  │opportun- │  │applicat- │  │  notif-  │      │ │
│  │  │    s     │  │  ities   │  │   ions   │  │ ications │      │ │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘      │ │
│  │  ┌──────────┐                                                  │ │
│  │  │   chat   │                                                  │ │
│  │  │ messages │                                                  │ │
│  │  └──────────┘                                                  │ │
│  │                                                                  │ │
│  │  Features:                                                       │ │
│  │  • Replication for high availability                            │ │
│  │  • Automated backups                                            │ │
│  │  • Indexed queries for performance                              │ │
│  │  • Mongoose ODM for schema validation                           │ │
│  └────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘

## Data Flow Examples

### Authentication Flow
1. User enters credentials → Frontend
2. Frontend → Supabase Auth API
3. Supabase validates → Returns JWT + User data
4. Frontend → Backend with JWT in header
5. Backend validates JWT with Supabase
6. Backend → MongoDB to fetch/create user profile
7. Response → Frontend with user data

### MCQ Test Submission Flow
1. Student completes test → Frontend
2. Frontend → POST /api/tests/:id/submit
3. Backend → Validates submission
4. Backend → Calculates score
5. Backend → Google Gemini for AI feedback
6. Backend → Updates user EcoPoints in MongoDB
7. Backend → Checks trophy unlocks
8. Backend → Socket.IO notification to user
9. Response → Frontend with results + trophies

### Real-Time Chat Flow
1. User sends message → Socket.IO client
2. Socket.IO client → Socket.IO server
3. Server validates & saves → MongoDB
4. Server broadcasts → All connected clients
5. Clients receive → Update UI

## Security Layers

```
┌─────────────────────────────────────────┐
│  Frontend Security                       │
│  • Input validation                      │
│  • XSS prevention                        │
│  • Secure token storage                  │
└────────────┬────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────┐
│  Transport Security                      │
│  • HTTPS/TLS encryption                  │
│  • Secure WebSocket (WSS)                │
│  • CORS policy                           │
└────────────┬────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────┐
│  Backend Security                        │
│  • JWT validation                        │
│  • Role-based access control             │
│  • Rate limiting                         │
│  • Error sanitization                    │
└────────────┬────────────────────────────┘
             │
             ▼
┌─────────────────────────────────────────┐
│  Database Security                       │
│  • Encrypted connections                 │
│  • IP whitelisting                       │
│  • Access control lists                  │
│  • Automated backups                     │
└─────────────────────────────────────────┘
```

## Scalability Strategy

### Horizontal Scaling
- Load balancer (Nginx) distributes requests
- Multiple Node.js server instances
- Socket.IO with Redis adapter for multi-server support
- MongoDB sharding for data distribution

### Caching Strategy
- Redis for frequently accessed data (leaderboards)
- CDN for static assets (Cloudinary)
- Browser caching with proper headers
- API response caching for read-heavy endpoints

### Performance Optimization
- Database indexing on frequently queried fields
- Lazy loading of components
- Code splitting in React
- Image optimization via Cloudinary
- Pagination for large datasets
- WebSocket for reduced HTTP overhead

---

**Tools to Create Actual Diagram:**
1. **draw.io**: Free, web-based, exports to PNG/SVG
2. **Lucidchart**: Professional, collaborative
3. **Figma**: Modern, design-focused
4. **PlantUML**: Code-based diagrams
5. **Mermaid**: Markdown-based diagrams

**Recommended**: Use draw.io for quick, professional results.

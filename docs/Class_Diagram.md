# EcoMentor Class Diagram

## Note: Create actual UML diagram using:
- draw.io (diagrams.net) - Recommended
- PlantUML
- Lucidchart
- Visual Paradigm

## Class Definitions

### User Class
```
┌─────────────────────────────────────────────┐
│              User                           │
├─────────────────────────────────────────────┤
│ Attributes:                                 │
│ - _id: ObjectId                             │
│ - supabaseId: String [unique, indexed]      │
│ - email: String [unique]                    │
│ - fullName: String                          │
│ - role: Enum(student|teacher|admin)         │
│ - school: String                            │
│ - grade: String                             │
│ - avatar: String (URL)                      │
│ - bio: String                               │
│ - ecoPoints: Number [indexed]               │
│ - level: Number                             │
│ - trophies: [ObjectId] → Trophy             │
│ - badges: [Badge]                           │
│ - learningPath: [LearningPathItem]          │
│ - classrooms: [ObjectId] → Classroom        │
│ - notificationSettings: Object              │
│ - lastActive: Date                          │
│ - createdAt: Date                           │
├─────────────────────────────────────────────┤
│ Methods:                                    │
│ + getRank(): Number                         │
│ + updateEcoPoints(points: Number): void     │
│ + unlockTrophy(trophy: Trophy): void        │
│ + joinClassroom(classroom: Classroom): void │
│ + updateLastActive(): void                  │
└─────────────────────────────────────────────┘
```

### Classroom Class
```
┌─────────────────────────────────────────────┐
│            Classroom                        │
├─────────────────────────────────────────────┤
│ Attributes:                                 │
│ - _id: ObjectId                             │
│ - name: String                              │
│ - description: String                       │
│ - subject: String                           │
│ - grade: String                             │
│ - inviteCode: String [unique, indexed]      │
│ - teacher: ObjectId → User [indexed]        │
│ - students: [ObjectId] → User               │
│ - coverImage: String (URL)                  │
│ - isActive: Boolean                         │
│ - maxStudents: Number                       │
│ - totalTests: Number                        │
│ - totalSubmissions: Number                  │
│ - averageScore: Number                      │
│ - createdAt: Date                           │
├─────────────────────────────────────────────┤
│ Methods:                                    │
│ + generateInviteCode(): String              │
│ + addStudent(student: User): void           │
│ + removeStudent(student: User): void        │
│ + getAnalytics(): Object                    │
│ + isStudentEnrolled(student: User): Boolean │
└─────────────────────────────────────────────┘
```

### MCQTest Class
```
┌─────────────────────────────────────────────┐
│              MCQTest                        │
├─────────────────────────────────────────────┤
│ Attributes:                                 │
│ - _id: ObjectId                             │
│ - title: String                             │
│ - description: String                       │
│ - topic: String [indexed]                   │
│ - difficulty: Enum(easy|medium|hard)        │
│   [indexed]                                 │
│ - grade: String [indexed]                   │
│ - classroom: ObjectId → Classroom           │
│ - teacher: ObjectId → User                  │
│ - questions: [Question]                     │
│ - duration: Number (minutes)                │
│ - totalPoints: Number                       │
│ - passingScore: Number (percentage)         │
│ - startDate: Date                           │
│ - endDate: Date                             │
│ - isActive: Boolean                         │
│ - aiGenerated: Boolean                      │
│ - generationPrompt: String                  │
│ - totalAttempts: Number                     │
│ - averageScore: Number                      │
│ - createdAt: Date                           │
├─────────────────────────────────────────────┤
│ Methods:                                    │
│ + calculateTotalPoints(): Number            │
│ + isAvailableFor(user: User): Boolean       │
│ + updateAnalytics(score: Number): void      │
│ + getLeaderboard(): [Submission]            │
└─────────────────────────────────────────────┘
```

### Question Class (Embedded in MCQTest)
```
┌─────────────────────────────────────────────┐
│             Question                        │
├─────────────────────────────────────────────┤
│ Attributes:                                 │
│ - _id: ObjectId                             │
│ - question: String                          │
│ - options: [String] (4 options)             │
│ - correctAnswer: Number (0-3)               │
│ - explanation: String                       │
│ - points: Number                            │
├─────────────────────────────────────────────┤
│ Methods:                                    │
│ + isCorrect(answer: Number): Boolean        │
│ + getPoints(): Number                       │
└─────────────────────────────────────────────┘
```

### Submission Class
```
┌─────────────────────────────────────────────┐
│            Submission                       │
├─────────────────────────────────────────────┤
│ Attributes:                                 │
│ - _id: ObjectId                             │
│ - test: ObjectId → MCQTest [indexed]        │
│ - student: ObjectId → User [indexed]        │
│ - classroom: ObjectId → Classroom           │
│ - answers: [Answer]                         │
│ - totalScore: Number                        │
│ - percentage: Number                        │
│ - passed: Boolean                           │
│ - ecoPointsEarned: Number                   │
│ - trophiesUnlocked: [ObjectId] → Trophy     │
│ - aiFeedback: String                        │
│ - strengths: [String]                       │
│ - improvements: [String]                    │
│ - startedAt: Date                           │
│ - submittedAt: Date                         │
│ - timeTaken: Number (seconds)               │
│ - autoSubmitted: Boolean                    │
├─────────────────────────────────────────────┤
│ Methods:                                    │
│ + calculateScore(): Number                  │
│ + calculatePercentage(): Number             │
│ + hasPassed(passingScore: Number): Boolean  │
│ + getTimeTaken(): Number                    │
└─────────────────────────────────────────────┘
```

### Answer Class (Embedded in Submission)
```
┌─────────────────────────────────────────────┐
│              Answer                         │
├─────────────────────────────────────────────┤
│ Attributes:                                 │
│ - questionId: ObjectId                      │
│ - selectedAnswer: Number                    │
│ - isCorrect: Boolean                        │
│ - pointsEarned: Number                      │
│ - timeTaken: Number (seconds)               │
├─────────────────────────────────────────────┤
│ Methods:                                    │
│ + validate(question: Question): Boolean     │
└─────────────────────────────────────────────┘
```

### Trophy Class
```
┌─────────────────────────────────────────────┐
│              Trophy                         │
├─────────────────────────────────────────────┤
│ Attributes:                                 │
│ - _id: ObjectId                             │
│ - name: String [unique]                     │
│ - description: String                       │
│ - icon: String (URL)                        │
│ - category: Enum(points|streak|tests|...)   │
│ - tier: Enum(bronze|silver|gold|platinum)   │
│ - requirements: {                           │
│     type: String,                           │
│     threshold: Number                       │
│   }                                         │
│ - rarity: Enum(common|uncommon|rare|...)    │
│ - ecoPointsReward: Number                   │
│ - isActive: Boolean                         │
│ - createdAt: Date                           │
├─────────────────────────────────────────────┤
│ Methods:                                    │
│ + checkEligibility(user: User): Boolean     │
│ + unlock(user: User): void                  │
└─────────────────────────────────────────────┘
```

### Notification Class
```
┌─────────────────────────────────────────────┐
│           Notification                      │
├─────────────────────────────────────────────┤
│ Attributes:                                 │
│ - _id: ObjectId                             │
│ - recipient: ObjectId → User [indexed]      │
│ - type: Enum(trophy|test|classroom|...)     │
│ - title: String                             │
│ - message: String                           │
│ - icon: String                              │
│ - link: String                              │
│ - data: Object (flexible)                   │
│ - isRead: Boolean [indexed]                 │
│ - readAt: Date                              │
│ - priority: Enum(low|medium|high)           │
│ - createdAt: Date [TTL: 30 days]            │
├─────────────────────────────────────────────┤
│ Methods:                                    │
│ + markAsRead(): void                        │
│ + send(): void                              │
└─────────────────────────────────────────────┘
```

### Opportunity Class
```
┌─────────────────────────────────────────────┐
│            Opportunity                      │
├─────────────────────────────────────────────┤
│ Attributes:                                 │
│ - _id: ObjectId                             │
│ - title: String                             │
│ - ngoName: String                           │
│ - description: String                       │
│ - type: Enum(volunteer|internship|...)      │
│ - category: String                          │
│ - location: String                          │
│ - isRemote: Boolean                         │
│ - requirements: {                           │
│     minEcoPoints: Number,                   │
│     minGrade: String,                       │
│     skills: [String],                       │
│     description: String                     │
│   }                                         │
│ - duration: String                          │
│ - applicationDeadline: Date [indexed]       │
│ - startDate: Date                           │
│ - endDate: Date                             │
│ - maxApplications: Number                   │
│ - currentApplications: Number               │
│ - contactEmail: String                      │
│ - contactPhone: String                      │
│ - websiteUrl: String                        │
│ - imageUrl: String (URL)                    │
│ - isActive: Boolean                         │
│ - featured: Boolean                         │
│ - createdBy: ObjectId → User                │
│ - createdAt: Date                           │
├─────────────────────────────────────────────┤
│ Methods:                                    │
│ + checkEligibility(user: User): Boolean     │
│ + incrementApplications(): void             │
│ + isFull(): Boolean                         │
│ + isExpired(): Boolean                      │
└─────────────────────────────────────────────┘
```

### Application Class
```
┌─────────────────────────────────────────────┐
│            Application                      │
├─────────────────────────────────────────────┤
│ Attributes:                                 │
│ - _id: ObjectId                             │
│ - opportunity: ObjectId → Opportunity       │
│   [indexed]                                 │
│ - student: ObjectId → User [indexed]        │
│ - coverLetter: String                       │
│ - motivation: String                        │
│ - experience: String                        │
│ - availability: String                      │
│ - resumeUrl: String (URL)                   │
│ - additionalDocuments: [{                   │
│     name: String,                           │
│     url: String                             │
│   }]                                        │
│ - status: Enum(pending|under_review|...)    │
│   [indexed]                                 │
│ - reviewNotes: String                       │
│ - reviewedBy: ObjectId → User               │
│ - reviewedAt: Date                          │
│ - studentEcoPoints: Number                  │
│ - studentLevel: Number                      │
│ - appliedAt: Date                           │
│ - createdAt: Date                           │
├─────────────────────────────────────────────┤
│ Methods:                                    │
│ + updateStatus(status: String): void        │
│ + review(admin: User, notes: String): void  │
│ + notify(status: String): void              │
└─────────────────────────────────────────────┘
```

### ChatMessage Class
```
┌─────────────────────────────────────────────┐
│            ChatMessage                      │
├─────────────────────────────────────────────┤
│ Attributes:                                 │
│ - _id: ObjectId                             │
│ - sender: ObjectId → User [indexed]         │
│ - content: String                           │
│ - type: Enum(text|image|file)               │
│ - fileUrl: String (URL)                     │
│ - fileName: String                          │
│ - flagged: Boolean                          │
│ - flagReason: String                        │
│ - reactions: [{                             │
│     emoji: String,                          │
│     users: [ObjectId] → User                │
│   }]                                        │
│ - replyTo: ObjectId → ChatMessage           │
│ - createdAt: Date [indexed]                 │
├─────────────────────────────────────────────┤
│ Methods:                                    │
│ + flag(reason: String): void                │
│ + addReaction(emoji: String, user: User): void │
│ + reply(message: ChatMessage): void         │
└─────────────────────────────────────────────┘
```

## Relationships

### One-to-Many Relationships

1. **User (Teacher) → Classrooms**
   - One teacher can create many classrooms
   - `Classroom.teacher` references `User._id`

2. **User (Teacher) → MCQTests**
   - One teacher can create many tests
   - `MCQTest.teacher` references `User._id`

3. **User (Student) → Submissions**
   - One student can have many submissions
   - `Submission.student` references `User._id`

4. **MCQTest → Submissions**
   - One test can have many submissions
   - `Submission.test` references `MCQTest._id`

5. **User → Notifications**
   - One user can receive many notifications
   - `Notification.recipient` references `User._id`

6. **User (Admin) → Opportunities**
   - One admin can create many opportunities
   - `Opportunity.createdBy` references `User._id`

7. **User → Applications**
   - One student can apply to many opportunities
   - `Application.student` references `User._id`

8. **Opportunity → Applications**
   - One opportunity can have many applications
   - `Application.opportunity` references `Opportunity._id`

9. **User → ChatMessages**
   - One user can send many messages
   - `ChatMessage.sender` references `User._id`

### Many-to-Many Relationships

1. **Students ↔ Classrooms**
   - Many students can join many classrooms
   - Implemented via array: `User.classrooms: [ObjectId]`
   - Inverse: `Classroom.students: [ObjectId]`

2. **Users ↔ Trophies**
   - Many users can earn many trophies
   - Implemented via array: `User.trophies: [ObjectId]`

### Embedded Relationships

1. **MCQTest embeds Questions**
   - Questions are embedded documents within MCQTest
   - No separate collection for questions

2. **Submission embeds Answers**
   - Answers are embedded documents within Submission
   - No separate collection for answers

3. **User embeds Badges**
   - Simple badge objects embedded in User
   - `User.badges: [{ name, icon, earnedAt }]`

4. **User embeds LearningPath**
   - Learning path items embedded in User
   - `User.learningPath: [{ topic, difficulty, completed }]`

## Inheritance

While MongoDB doesn't have true inheritance, we use role-based differentiation:

```
                    User
                     │
        ┌────────────┼────────────┐
        │            │            │
     Student      Teacher       Admin
        │            │            │
    • school     • creates    • manages
    • grade      classrooms   platform
    • learning   • creates    • reviews
      path       tests        applications
    • applies    • reviews    • moderates
      for NGOs   submissions  content
```

## Service Classes (Non-Database)

### GeminiService
```
┌─────────────────────────────────────────────┐
│           GeminiService                     │
├─────────────────────────────────────────────┤
│ Attributes:                                 │
│ - genAI: GoogleGenerativeAI                 │
│ - model: GenerativeModel                    │
├─────────────────────────────────────────────┤
│ Methods:                                    │
│ + chat(prompt, history): String             │
│ + generateMCQQuestions(params): [Question]  │
│ + verifySubmission(submission): Feedback    │
│ + generateLessonPlan(params): String        │
│ + generatePersonalizedPath(user): Path      │
│ + generateMicroTasks(params): [Task]        │
└─────────────────────────────────────────────┘
```

### NotificationService
```
┌─────────────────────────────────────────────┐
│         NotificationService                 │
├─────────────────────────────────────────────┤
│ Methods:                                    │
│ + createNotification(params): Notification  │
│ + getUserNotifications(userId): [Notif]     │
│ + markAsRead(notifId, userId): void         │
│ + markAllAsRead(userId): void               │
│ + deleteNotification(notifId, userId): void │
│ + notifyTrophyEarned(userId, trophy): void  │
│ + notifyTestAvailable(userId, test): void   │
│ + notifyClassroomInvite(userId, class): void│
│ + notifyOpportunityMatch(userId, opp): void │
│ + notifyApplicationStatus(userId, app): void│
│ + notifyLevelUp(userId, level): void        │
└─────────────────────────────────────────────┘
```

## Key Indexes (Performance Optimization)

1. `users.supabaseId` - Unique index for auth lookups
2. `users.role, users.ecoPoints` - Compound for leaderboards
3. `mcqtests.topic, difficulty, grade` - Compound for filtering
4. `submissions.student, test` - Compound for history queries
5. `classrooms.inviteCode` - Unique for join operations
6. `notifications.recipient, isRead, createdAt` - Compound for fetching
7. `opportunities.type, isActive, applicationDeadline` - Compound
8. `applications.opportunity, student` - Unique compound (prevent duplicates)
9. `chatmessages.createdAt` - For chronological queries

---

**To Create UML Diagram:**

1. **Using draw.io:**
   - Open draw.io (https://app.diagrams.net/)
   - Choose "Blank Diagram"
   - Use "UML" shape library
   - Create class boxes with attributes and methods
   - Connect with relationship lines (arrows)
   - Export as PNG or SVG

2. **Using PlantUML:**
```plantuml
@startuml
class User {
  -_id: ObjectId
  -supabaseId: String
  -email: String
  -role: Enum
  +getRank(): Number
  +updateEcoPoints(): void
}

class MCQTest {
  -_id: ObjectId
  -title: String
  -questions: Question[]
  +calculateTotalPoints(): Number
}

User "1" --> "*" MCQTest : creates
@enduml
```

3. **Tips:**
   - Use different colors for different entity types
   - Show cardinality on relationship lines (1, *, 1..*)
   - Group related classes together
   - Use clear, readable fonts
   - Add a legend explaining symbols

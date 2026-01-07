// Mock data for EcoMentor UI

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
  avatar?: string;
  ecoPoints: number;
  grade?: string;
  bio?: string;
}

export interface LearningPath {
  id: string;
  title: string;
  description: string;
  progress: number;
  totalModules: number;
  completedModules: number;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface EcoTask {
  id: string;
  title: string;
  description: string;
  points: number;
  category: string;
  difficulty: string;
  deadline?: string;
  status: 'pending' | 'in-progress' | 'completed' | 'verified';
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  avatar?: string;
  ecoPoints: number;
  tasksCompleted: number;
}

export interface NGOOpportunity {
  id: string;
  ngoName: string;
  title: string;
  description: string;
  location: string;
  type: 'volunteer' | 'internship' | 'project';
  deadline: string;
  pointsReward: number;
}

// Mock current user
export const mockCurrentUser: User = {
  id: '1',
  name: 'Alex Rivera',
  email: 'alex.rivera@ecomentor.edu',
  role: 'student',
  ecoPoints: 2450,
  grade: '10th Grade',
  bio: 'Passionate about climate action and sustainable living',
};

// Mock learning paths
export const mockLearningPaths: LearningPath[] = [
  {
    id: '1',
    title: 'Climate Change Fundamentals',
    description: 'Understanding the science behind climate change and its global impact',
    progress: 65,
    totalModules: 8,
    completedModules: 5,
    category: 'Climate Science',
    difficulty: 'beginner',
  },
  {
    id: '2',
    title: 'Renewable Energy Solutions',
    description: 'Explore solar, wind, and other renewable energy technologies',
    progress: 40,
    totalModules: 10,
    completedModules: 4,
    category: 'Energy',
    difficulty: 'intermediate',
  },
  {
    id: '3',
    title: 'Sustainable Agriculture',
    description: 'Learn about eco-friendly farming and food systems',
    progress: 20,
    totalModules: 6,
    completedModules: 1,
    category: 'Agriculture',
    difficulty: 'beginner',
  },
  {
    id: '4',
    title: 'Circular Economy Principles',
    description: 'Master the concepts of waste reduction and resource efficiency',
    progress: 85,
    totalModules: 5,
    completedModules: 4,
    category: 'Economics',
    difficulty: 'advanced',
  },
];

// Mock eco tasks
export const mockEcoTasks: EcoTask[] = [
  {
    id: '1',
    title: 'Calculate Your Carbon Footprint',
    description: 'Use our tool to measure your monthly carbon emissions',
    points: 50,
    category: 'Assessment',
    difficulty: 'beginner',
    status: 'pending',
  },
  {
    id: '2',
    title: 'Start a Community Garden',
    description: 'Document the process of creating a community garden in your area',
    points: 200,
    category: 'Action',
    difficulty: 'advanced',
    deadline: '2025-01-15',
    status: 'in-progress',
  },
  {
    id: '3',
    title: 'Plastic-Free Week Challenge',
    description: 'Go one week without using single-use plastics and share your experience',
    points: 150,
    category: 'Challenge',
    difficulty: 'intermediate',
    deadline: '2025-01-10',
    status: 'completed',
  },
];

// Mock leaderboard
export const mockLeaderboard: LeaderboardEntry[] = [
  {
    rank: 1,
    userId: '101',
    name: 'Sarah Chen',
    ecoPoints: 4850,
    tasksCompleted: 47,
  },
  {
    rank: 2,
    userId: '102',
    name: 'Marcus Johnson',
    ecoPoints: 4200,
    tasksCompleted: 42,
  },
  {
    rank: 3,
    userId: '1',
    name: 'Alex Rivera',
    ecoPoints: 2450,
    tasksCompleted: 28,
  },
  {
    rank: 4,
    userId: '103',
    name: 'Emma Wilson',
    ecoPoints: 2100,
    tasksCompleted: 24,
  },
  {
    rank: 5,
    userId: '104',
    name: 'David Park',
    ecoPoints: 1850,
    tasksCompleted: 21,
  },
];

// Mock NGO opportunities
export const mockNGOOpportunities: NGOOpportunity[] = [
  {
    id: '1',
    ngoName: 'Green Earth Alliance',
    title: 'Youth Climate Ambassador',
    description: 'Lead climate awareness campaigns in local schools',
    location: 'Remote',
    type: 'volunteer',
    deadline: '2025-02-01',
    pointsReward: 500,
  },
  {
    id: '2',
    ngoName: 'Ocean Conservation Project',
    title: 'Marine Research Intern',
    description: 'Assist with data collection and analysis for ocean health studies',
    location: 'Coastal Region',
    type: 'internship',
    deadline: '2025-01-20',
    pointsReward: 800,
  },
  {
    id: '3',
    ngoName: 'Urban Forest Initiative',
    title: 'Tree Planting Coordinator',
    description: 'Organize and lead community tree planting events',
    location: 'City Center',
    type: 'project',
    deadline: '2025-01-25',
    pointsReward: 350,
  },
];

// Teacher-specific data
export interface Classroom {
  id: string;
  name: string;
  grade: string;
  studentCount: number;
  averagePoints: number;
  topPerformer: string;
}

export interface StudentSubmission {
  id: string;
  studentName: string;
  taskTitle: string;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
  points: number;
  evidenceUrl?: string;
}

export const mockClassrooms: Classroom[] = [
  {
    id: '1',
    name: 'Environmental Science A',
    grade: '10th Grade',
    studentCount: 28,
    averagePoints: 1850,
    topPerformer: 'Emma Wilson',
  },
  {
    id: '2',
    name: 'Climate Action 101',
    grade: '11th Grade',
    studentCount: 24,
    averagePoints: 2100,
    topPerformer: 'Marcus Johnson',
  },
  {
    id: '3',
    name: 'Sustainable Living',
    grade: '9th Grade',
    studentCount: 30,
    averagePoints: 1450,
    topPerformer: 'Sarah Chen',
  },
];

export const mockSubmissions: StudentSubmission[] = [
  {
    id: '1',
    studentName: 'Alex Rivera',
    taskTitle: 'Plastic-Free Week Challenge',
    submittedAt: '2025-01-08',
    status: 'pending',
    points: 150,
  },
  {
    id: '2',
    studentName: 'Emma Wilson',
    taskTitle: 'Community Garden Documentation',
    submittedAt: '2025-01-07',
    status: 'pending',
    points: 200,
  },
  {
    id: '3',
    studentName: 'David Park',
    taskTitle: 'Carbon Footprint Analysis',
    submittedAt: '2025-01-06',
    status: 'approved',
    points: 100,
  },
];

// Admin-specific data
export interface PlatformStats {
  totalUsers: number;
  activeStudents: number;
  totalTasks: number;
  totalPoints: number;
  growthRate: number;
}

export const mockPlatformStats: PlatformStats = {
  totalUsers: 1248,
  activeStudents: 892,
  totalTasks: 3456,
  totalPoints: 2847650,
  growthRate: 23.5,
};

// Community data
export interface CommunityMessage {
  id: string;
  author: string;
  avatar?: string;
  message: string;
  timestamp: string;
  likes: number;
}

export const mockCommunityMessages: CommunityMessage[] = [
  {
    id: '1',
    author: 'Sarah Chen',
    message: 'Just completed my first community garden project! 🌱',
    timestamp: '2 hours ago',
    likes: 24,
  },
  {
    id: '2',
    author: 'Marcus Johnson',
    message: 'Anyone interested in joining a beach cleanup this weekend?',
    timestamp: '4 hours ago',
    likes: 18,
  },
  {
    id: '3',
    author: 'Emma Wilson',
    message: 'Check out this amazing renewable energy documentary!',
    timestamp: '1 day ago',
    likes: 35,
  },
];

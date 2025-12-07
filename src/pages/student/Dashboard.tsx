import { AppLayout } from '@/components/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import {
  Award,
  BookOpen,
  MessageSquare,
  Target,
  TrendingUp,
  Zap,
  Trophy,
  ArrowRight,
} from 'lucide-react';
import {
  mockLearningPaths,
  mockEcoTasks,
  mockLeaderboard,
  mockNGOOpportunities,
} from '@/lib/mockData';

export default function StudentDashboard() {
  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, Alex! 🌱</h1>
            <p className="text-muted-foreground">
              Continue your journey to make a positive environmental impact
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 eco-glow">
            <MessageSquare className="mr-2 h-4 w-4" />
            Chat with EcoBot
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-border/50 card-hover">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total EcoPoints
              </CardTitle>
              <Award className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">2,450</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-success">+125</span> this week
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 card-hover">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Learning Paths
              </CardTitle>
              <BookOpen className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">4</div>
              <p className="text-xs text-muted-foreground mt-1">
                2 in progress
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 card-hover">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Tasks Completed
              </CardTitle>
              <Target className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">28</div>
              <p className="text-xs text-muted-foreground mt-1">
                3 pending review
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 card-hover">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Global Rank
              </CardTitle>
              <Trophy className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">#3</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-success">↑ 2</span> positions
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Learning Paths */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Your Learning Paths</h2>
            <Button variant="ghost" className="text-primary hover:text-primary/80">
              View All <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockLearningPaths.slice(0, 2).map((path) => (
              <Card key={path.id} className="border-border/50 card-hover">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2">{path.title}</CardTitle>
                      <CardDescription>{path.description}</CardDescription>
                    </div>
                    <Badge variant="secondary" className="ml-2">
                      {path.difficulty}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium text-primary">{path.progress}%</span>
                    </div>
                    <Progress value={path.progress} className="h-2" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {path.completedModules} / {path.totalModules} modules
                    </span>
                    <Button size="sm" className="bg-primary hover:bg-primary/90">
                      Continue
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Active Tasks & EcoBot */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Active Tasks */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold mb-4">Active Tasks</h2>
            <div className="space-y-3">
              {mockEcoTasks.map((task) => (
                <Card key={task.id} className="border-border/50 card-hover">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold">{task.title}</h3>
                          <Badge
                            variant={
                              task.status === 'completed'
                                ? 'default'
                                : task.status === 'in-progress'
                                ? 'secondary'
                                : 'outline'
                            }
                            className="text-xs"
                          >
                            {task.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {task.description}
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Zap className="h-3 w-3 text-primary" />
                            {task.points} points
                          </span>
                          <span>{task.category}</span>
                          {task.deadline && <span>Due {task.deadline}</span>}
                        </div>
                      </div>
                      <Button size="sm" variant="ghost">
                        View
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* EcoBot & Leaderboard Preview */}
          <div className="space-y-4">
            {/* EcoBot Quick Access */}
            <Card className="border-primary/30 card-hover bg-gradient-to-br from-card to-eco-dark/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  EcoBot Assistant
                </CardTitle>
                <CardDescription>Your AI-powered sustainability guide</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  "Based on your progress, I recommend exploring renewable energy
                  solutions next!"
                </p>
                <Button className="w-full bg-primary hover:bg-primary/90 eco-glow">
                  Start Conversation
                </Button>
              </CardContent>
            </Card>

            {/* Leaderboard Preview */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-primary" />
                  Top Performers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {mockLeaderboard.slice(0, 3).map((entry) => (
                  <div
                    key={entry.userId}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-sm ${
                          entry.rank === 1
                            ? 'bg-primary/20 text-primary'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {entry.rank}
                      </div>
                      <span className="font-medium">{entry.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-primary">
                      {entry.ecoPoints}
                    </span>
                  </div>
                ))}
                <Button variant="outline" className="w-full mt-2">
                  View Full Leaderboard
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* NGO Opportunities */}
        <div>
          <h2 className="text-2xl font-bold mb-4">NGO Opportunities</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {mockNGOOpportunities.map((opportunity) => (
              <Card key={opportunity.id} className="border-border/50 card-hover">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{opportunity.type}</Badge>
                    <span className="text-xs text-muted-foreground">
                      +{opportunity.pointsReward} pts
                    </span>
                  </div>
                  <CardTitle className="text-lg">{opportunity.title}</CardTitle>
                  <CardDescription className="text-sm">
                    {opportunity.ngoName}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">
                    {opportunity.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{opportunity.location}</span>
                    <span>Due {opportunity.deadline}</span>
                  </div>
                  <Button className="w-full mt-4" variant="outline">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

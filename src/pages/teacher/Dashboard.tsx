import { AppLayout } from '@/components/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import {
  BookOpen,
  Users,
  ClipboardCheck,
  TrendingUp,
  Plus,
  Search,
  FileCheck,
  Clock,
  CheckCircle,
  XCircle,
  Sparkles,
} from 'lucide-react';
import { mockClassrooms, mockSubmissions } from '@/lib/mockData';

export default function TeacherDashboard() {
  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Teacher Dashboard 📚</h1>
            <p className="text-muted-foreground">
              Manage your classrooms and guide students on their eco-journey
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              AI Lesson Planner
            </Button>
            <Button className="bg-primary hover:bg-primary/90 eco-glow gap-2">
              <Plus className="h-4 w-4" />
              Create Classroom
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-border/50 card-hover">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Students
              </CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">82</div>
              <p className="text-xs text-muted-foreground mt-1">
                Across 3 classrooms
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 card-hover">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Pending Reviews
              </CardTitle>
              <ClipboardCheck className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-warning">12</div>
              <p className="text-xs text-muted-foreground mt-1">
                Awaiting verification
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 card-hover">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Avg Class Points
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">1,800</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-success">+15%</span> this month
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 card-hover">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Lessons
              </CardTitle>
              <BookOpen className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground mt-1">
                2 created this week
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Classrooms */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Your Classrooms</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search classrooms..."
                className="pl-10 w-[250px]"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {mockClassrooms.map((classroom) => (
              <Card key={classroom.id} className="border-border/50 card-hover">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg mb-1">{classroom.name}</CardTitle>
                      <CardDescription>{classroom.grade}</CardDescription>
                    </div>
                    <Badge variant="secondary">{classroom.studentCount} students</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Avg Points</span>
                      <span className="font-semibold text-primary">
                        {classroom.averagePoints}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Top Performer</span>
                      <span className="font-medium">{classroom.topPerformer}</span>
                    </div>
                  </div>
                  <Button className="w-full" variant="outline">
                    View Classroom
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Submissions & AI Tools */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Pending Submissions */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Review Queue</h2>
              <Badge variant="outline" className="text-warning border-warning">
                {mockSubmissions.filter((s) => s.status === 'pending').length} pending
              </Badge>
            </div>
            <div className="space-y-3">
              {mockSubmissions.map((submission) => (
                <Card key={submission.id} className="border-border/50 card-hover">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold">{submission.taskTitle}</h3>
                          <Badge
                            variant={
                              submission.status === 'approved'
                                ? 'default'
                                : submission.status === 'pending'
                                ? 'secondary'
                                : 'destructive'
                            }
                            className="text-xs"
                          >
                            {submission.status === 'pending' && (
                              <Clock className="h-3 w-3 mr-1" />
                            )}
                            {submission.status === 'approved' && (
                              <CheckCircle className="h-3 w-3 mr-1" />
                            )}
                            {submission.status === 'rejected' && (
                              <XCircle className="h-3 w-3 mr-1" />
                            )}
                            {submission.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          Submitted by <span className="font-medium">{submission.studentName}</span>
                        </p>
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>{submission.submittedAt}</span>
                          <span className="text-primary font-semibold">
                            {submission.points} points
                          </span>
                        </div>
                      </div>
                      {submission.status === 'pending' && (
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="gap-1">
                            <CheckCircle className="h-3 w-3" />
                            Approve
                          </Button>
                          <Button size="sm" variant="ghost" className="gap-1">
                            <XCircle className="h-3 w-3" />
                            Reject
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* AI Tools */}
          <div className="space-y-4">
            {/* AI Lesson Planner */}
            <Card className="border-primary/30 card-hover bg-gradient-to-br from-card to-eco-dark/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  AI Lesson Planner
                </CardTitle>
                <CardDescription>Create personalized lesson plans</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Generate custom climate curriculum based on your students' interests
                  and learning pace.
                </p>
                <Button className="w-full bg-primary hover:bg-primary/90 eco-glow">
                  Create Lesson Plan
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileCheck className="h-5 w-5 text-primary" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="h-4 w-4 mr-2" />
                  Student Roster
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Assign Tasks
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  View Analytics
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

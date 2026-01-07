import { AppLayout } from '@/components/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Users,
  Target,
  TrendingUp,
  Award,
  Settings,
  Building2,
  FileText,
  BarChart3,
  Plus,
  Edit,
  Trash2,
} from 'lucide-react';
import { mockPlatformStats, mockNGOOpportunities } from '@/lib/mockData';

export default function AdminDashboard() {
  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Welcome Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Admin Dashboard ⚙️</h1>
            <p className="text-muted-foreground">
              Platform overview and management controls
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 eco-glow gap-2">
            <Settings className="h-4 w-4" />
            Platform Settings
          </Button>
        </div>

        {/* Platform Stats */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card className="border-border/50 card-hover">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Users
              </CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockPlatformStats.totalUsers}</div>
              <p className="text-xs text-muted-foreground mt-1">
                <span className="text-success">+{mockPlatformStats.growthRate}%</span> growth
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 card-hover">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Active Students
              </CardTitle>
              <Users className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockPlatformStats.activeStudents}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {((mockPlatformStats.activeStudents / mockPlatformStats.totalUsers) * 100).toFixed(1)}% of total
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 card-hover">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Tasks
              </CardTitle>
              <Target className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockPlatformStats.totalTasks}</div>
              <p className="text-xs text-muted-foreground mt-1">
                Platform-wide
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 card-hover">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Points
              </CardTitle>
              <Award className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">
                {(mockPlatformStats.totalPoints / 1000000).toFixed(1)}M
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                EcoPoints awarded
              </p>
            </CardContent>
          </Card>

          <Card className="border-border/50 card-hover">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                NGO Partners
              </CardTitle>
              <Building2 className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">47</div>
              <p className="text-xs text-muted-foreground mt-1">
                Active partnerships
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Activity Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-primary" />
                User Growth
              </CardTitle>
              <CardDescription>Monthly active users</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[250px] flex items-center justify-center border border-dashed border-border/50 rounded-lg">
                <div className="text-center text-muted-foreground">
                  <BarChart3 className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Chart visualization placeholder</p>
                  <p className="text-xs mt-1">Connected to analytics service</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Engagement Metrics
              </CardTitle>
              <CardDescription>Task completion trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[250px] flex items-center justify-center border border-dashed border-border/50 rounded-lg">
                <div className="text-center text-muted-foreground">
                  <TrendingUp className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Chart visualization placeholder</p>
                  <p className="text-xs mt-1">Real-time engagement data</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* NGO Management */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">NGO Opportunities Management</h2>
            <Button className="bg-primary hover:bg-primary/90 gap-2">
              <Plus className="h-4 w-4" />
              Add NGO Opportunity
            </Button>
          </div>
          <div className="space-y-3">
            {mockNGOOpportunities.map((opportunity) => (
              <Card key={opportunity.id} className="border-border/50 card-hover">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-lg">{opportunity.title}</h3>
                        <Badge variant="secondary">{opportunity.type}</Badge>
                        <Badge variant="outline" className="text-primary border-primary">
                          +{opportunity.pointsReward} pts
                        </Badge>
                      </div>
                      <p className="text-sm font-medium text-muted-foreground mb-2">
                        {opportunity.ngoName}
                      </p>
                      <p className="text-sm text-muted-foreground mb-3">
                        {opportunity.description}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span>📍 {opportunity.location}</span>
                        <span>📅 Deadline: {opportunity.deadline}</span>
                        <span className="text-success">✓ Active</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="gap-1">
                        <Edit className="h-3 w-3" />
                        Edit
                      </Button>
                      <Button size="sm" variant="ghost" className="gap-1 text-destructive">
                        <Trash2 className="h-3 w-3" />
                        Remove
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent Applications */}
        <Card className="border-border/50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Recent Student Applications
                </CardTitle>
                <CardDescription>Review and approve student submissions</CardDescription>
              </div>
              <Button variant="outline">View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:bg-muted/30 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="text-sm font-bold text-primary">
                        {String.fromCharCode(64 + i)}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium">Student Name {i}</p>
                      <p className="text-xs text-muted-foreground">
                        Applied for Climate Ambassador Program
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">Pending</Badge>
                    <Button size="sm" variant="outline">
                      Review
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}

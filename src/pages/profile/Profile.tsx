import { AppLayout } from '@/components/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  User,
  Award,
  Settings,
  Camera,
  Save,
  Trophy,
  Target,
  BookOpen,
  TrendingUp,
} from 'lucide-react';
import { mockCurrentUser, mockEcoTasks, mockLearningPaths } from '@/lib/mockData';

export default function Profile() {
  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Profile Header */}
        <div className="relative">
          <div className="h-32 bg-gradient-to-r from-eco-dark to-primary/20 rounded-lg" />
          <div className="absolute -bottom-12 left-8 flex items-end gap-6">
            <div className="relative group">
              <div className="h-24 w-24 rounded-full bg-primary/20 border-4 border-card flex items-center justify-center">
                <span className="text-3xl font-bold text-primary">
                  {mockCurrentUser.name.split(' ').map((n) => n[0]).join('')}
                </span>
              </div>
              <Button
                size="sm"
                className="absolute bottom-0 right-0 h-8 w-8 rounded-full p-0 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Camera className="h-4 w-4" />
              </Button>
            </div>
            <div className="mb-2">
              <h1 className="text-2xl font-bold">{mockCurrentUser.name}</h1>
              <p className="text-muted-foreground">{mockCurrentUser.email}</p>
            </div>
          </div>
        </div>

        <div className="pt-14">
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList>
              <TabsTrigger value="overview" className="gap-2">
                <User className="h-4 w-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="edit" className="gap-2">
                <Settings className="h-4 w-4" />
                Edit Profile
              </TabsTrigger>
              <TabsTrigger value="achievements" className="gap-2">
                <Award className="h-4 w-4" />
                Achievements
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="border-border/50 card-hover">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      EcoPoints
                    </CardTitle>
                    <Award className="h-4 w-4 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-primary">
                      {mockCurrentUser.ecoPoints}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Rank #3 globally</p>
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
                    <p className="text-xs text-muted-foreground mt-1">3 in progress</p>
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
                    <p className="text-xs text-muted-foreground mt-1">2 active</p>
                  </CardContent>
                </Card>

                <Card className="border-border/50 card-hover">
                  <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Streak
                    </CardTitle>
                    <TrendingUp className="h-4 w-4 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">12</div>
                    <p className="text-xs text-muted-foreground mt-1">days active</p>
                  </CardContent>
                </Card>
              </div>

              {/* Bio & Info */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 border-border/50">
                  <CardHeader>
                    <CardTitle>About</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label className="text-muted-foreground">Bio</Label>
                      <p className="mt-2">{mockCurrentUser.bio}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-muted-foreground">Role</Label>
                        <p className="mt-1 capitalize font-medium">{mockCurrentUser.role}</p>
                      </div>
                      <div>
                        <Label className="text-muted-foreground">Grade</Label>
                        <p className="mt-1 font-medium">{mockCurrentUser.grade}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-primary/30 bg-gradient-to-br from-card to-eco-dark/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Trophy className="h-5 w-5 text-primary" />
                      Recent Badges
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      { name: 'Climate Champion', date: 'Jan 2025' },
                      { name: 'Task Master', date: 'Dec 2024' },
                      { name: 'Community Leader', date: 'Dec 2024' },
                    ].map((badge) => (
                      <div
                        key={badge.name}
                        className="flex items-center justify-between p-2 rounded-lg bg-muted/30"
                      >
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                            <Award className="h-4 w-4 text-primary" />
                          </div>
                          <span className="text-sm font-medium">{badge.name}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">{badge.date}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Your latest contributions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {mockEcoTasks.map((task) => (
                      <div
                        key={task.id}
                        className="flex items-center justify-between p-3 rounded-lg border border-border/50"
                      >
                        <div className="flex-1">
                          <p className="font-medium">{task.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {task.category} • {task.points} points
                          </p>
                        </div>
                        <Badge
                          variant={
                            task.status === 'completed' ? 'default' : 'secondary'
                          }
                        >
                          {task.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Edit Profile Tab */}
            <TabsContent value="edit" className="space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Edit Profile Information</CardTitle>
                  <CardDescription>Update your personal details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" defaultValue={mockCurrentUser.name} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" defaultValue={mockCurrentUser.email} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="grade">Grade Level</Label>
                    <Input id="grade" defaultValue={mockCurrentUser.grade} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      defaultValue={mockCurrentUser.bio}
                      rows={4}
                      className="resize-none"
                    />
                  </div>
                  <div className="flex justify-end gap-3">
                    <Button variant="outline">Cancel</Button>
                    <Button className="bg-primary hover:bg-primary/90 eco-glow gap-2">
                      <Save className="h-4 w-4" />
                      Save Changes
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle>Profile Avatar</CardTitle>
                  <CardDescription>Upload a profile picture (Cloudinary integration placeholder)</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-6">
                    <div className="h-20 w-20 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="text-2xl font-bold text-primary">
                        {mockCurrentUser.name.split(' ').map((n) => n[0]).join('')}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <Button variant="outline" className="gap-2">
                        <Camera className="h-4 w-4" />
                        Upload Photo
                      </Button>
                      <p className="text-xs text-muted-foreground">
                        JPG, PNG or GIF. Max size 5MB.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Achievements Tab */}
            <TabsContent value="achievements" className="space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-primary" />
                    Your Achievements
                  </CardTitle>
                  <CardDescription>Badges and milestones you've earned</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      {
                        name: 'First Steps',
                        description: 'Complete your first task',
                        earned: true,
                        date: 'Dec 2024',
                      },
                      {
                        name: 'Climate Champion',
                        description: 'Earn 2,000 EcoPoints',
                        earned: true,
                        date: 'Jan 2025',
                      },
                      {
                        name: 'Task Master',
                        description: 'Complete 25 tasks',
                        earned: true,
                        date: 'Dec 2024',
                      },
                      {
                        name: 'Sustainability Expert',
                        description: 'Finish all beginner paths',
                        earned: false,
                      },
                      {
                        name: 'Community Hero',
                        description: 'Help 50 community members',
                        earned: false,
                      },
                      {
                        name: 'NGO Partner',
                        description: 'Complete an NGO opportunity',
                        earned: false,
                      },
                    ].map((achievement) => (
                      <Card
                        key={achievement.name}
                        className={`${
                          achievement.earned
                            ? 'border-primary/50 bg-primary/5'
                            : 'border-border/30 opacity-60'
                        }`}
                      >
                        <CardContent className="p-6 text-center">
                          <div
                            className={`h-16 w-16 mx-auto mb-3 rounded-full flex items-center justify-center ${
                              achievement.earned
                                ? 'bg-primary/20'
                                : 'bg-muted'
                            }`}
                          >
                            <Award
                              className={`h-8 w-8 ${
                                achievement.earned ? 'text-primary' : 'text-muted-foreground'
                              }`}
                            />
                          </div>
                          <h3 className="font-semibold mb-1">{achievement.name}</h3>
                          <p className="text-xs text-muted-foreground mb-2">
                            {achievement.description}
                          </p>
                          {achievement.earned && achievement.date && (
                            <Badge variant="secondary" className="text-xs">
                              Earned {achievement.date}
                            </Badge>
                          )}
                          {!achievement.earned && (
                            <Badge variant="outline" className="text-xs">
                              Locked
                            </Badge>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AppLayout>
  );
}

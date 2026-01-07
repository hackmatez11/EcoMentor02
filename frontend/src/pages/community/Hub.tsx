import { AppLayout } from '@/components/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  MessageSquare,
  Trophy,
  Megaphone,
  ThumbsUp,
  Send,
  Users,
  Award,
  TrendingUp,
} from 'lucide-react';
import { mockLeaderboard, mockCommunityMessages } from '@/lib/mockData';

export default function CommunityHub() {
  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Welcome Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">Community Hub 🌍</h1>
          <p className="text-muted-foreground">
            Connect with fellow eco-warriors and share your journey
          </p>
        </div>

        <Tabs defaultValue="chat" className="space-y-6">
          <TabsList className="grid w-full max-w-[500px] grid-cols-3">
            <TabsTrigger value="chat" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              Chat
            </TabsTrigger>
            <TabsTrigger value="leaderboard" className="gap-2">
              <Trophy className="h-4 w-4" />
              Leaderboard
            </TabsTrigger>
            <TabsTrigger value="announcements" className="gap-2">
              <Megaphone className="h-4 w-4" />
              Announcements
            </TabsTrigger>
          </TabsList>

          {/* Chat Tab */}
          <TabsContent value="chat" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Chat Feed */}
              <div className="lg:col-span-2 space-y-4">
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="h-5 w-5 text-primary" />
                      Community Chat
                    </CardTitle>
                    <CardDescription>Share your thoughts and achievements</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* New Message Input */}
                    <div className="space-y-3">
                      <Textarea
                        placeholder="Share something with the community..."
                        className="min-h-[100px] resize-none"
                      />
                      <div className="flex justify-end">
                        <Button className="bg-primary hover:bg-primary/90 eco-glow gap-2">
                          <Send className="h-4 w-4" />
                          Post Message
                        </Button>
                      </div>
                    </div>

                    <div className="border-t border-border pt-4" />

                    {/* Messages Feed */}
                    <div className="space-y-3">
                      {mockCommunityMessages.map((msg) => (
                        <div
                          key={msg.id}
                          className="p-4 rounded-lg border border-border/50 hover:bg-muted/30 transition-colors"
                        >
                          <div className="flex items-start gap-3">
                            <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center">
                              <span className="text-sm font-bold text-primary">
                                {msg.author.charAt(0)}
                              </span>
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-semibold">{msg.author}</span>
                                <span className="text-xs text-muted-foreground">
                                  {msg.timestamp}
                                </span>
                              </div>
                              <p className="text-sm text-foreground mb-2">{msg.message}</p>
                              <div className="flex items-center gap-4">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-7 gap-1 text-muted-foreground hover:text-primary"
                                >
                                  <ThumbsUp className="h-3 w-3" />
                                  <span className="text-xs">{msg.likes}</span>
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="h-7 gap-1 text-muted-foreground"
                                >
                                  <MessageSquare className="h-3 w-3" />
                                  <span className="text-xs">Reply</span>
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Active Users Sidebar */}
              <div className="space-y-4">
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Users className="h-5 w-5 text-primary" />
                      Online Now
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {mockLeaderboard.slice(0, 5).map((user) => (
                      <div key={user.userId} className="flex items-center gap-3">
                        <div className="relative">
                          <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                            <span className="text-xs font-bold text-primary">
                              {user.name.charAt(0)}
                            </span>
                          </div>
                          <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 bg-success rounded-full border-2 border-card" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{user.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {user.ecoPoints} pts
                          </p>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-primary/30 bg-gradient-to-br from-card to-eco-dark/20">
                  <CardHeader>
                    <CardTitle className="text-lg">Community Stats</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Total Members</span>
                      <span className="text-lg font-bold text-primary">1,248</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Active Today</span>
                      <span className="text-lg font-bold">342</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Messages</span>
                      <span className="text-lg font-bold">8,456</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Leaderboard Tab */}
          <TabsContent value="leaderboard" className="space-y-4">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-primary" />
                  Global Leaderboard
                </CardTitle>
                <CardDescription>Top eco-warriors making a difference</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockLeaderboard.map((entry) => (
                    <div
                      key={entry.userId}
                      className={`flex items-center justify-between p-4 rounded-lg border transition-colors ${
                        entry.rank <= 3
                          ? 'border-primary/50 bg-primary/5'
                          : 'border-border/50 hover:bg-muted/30'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`h-12 w-12 rounded-full flex items-center justify-center font-bold ${
                            entry.rank === 1
                              ? 'bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 text-yellow-500 text-xl'
                              : entry.rank === 2
                              ? 'bg-gradient-to-br from-gray-400/20 to-gray-500/20 text-gray-400 text-lg'
                              : entry.rank === 3
                              ? 'bg-gradient-to-br from-orange-600/20 to-orange-700/20 text-orange-600 text-lg'
                              : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          {entry.rank}
                        </div>
                        <div>
                          <p className="font-semibold text-lg">{entry.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {entry.tasksCompleted} tasks completed
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 text-2xl font-bold text-primary">
                          <Award className="h-5 w-5" />
                          {entry.ecoPoints}
                        </div>
                        <p className="text-xs text-muted-foreground">EcoPoints</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Announcements Tab */}
          <TabsContent value="announcements" className="space-y-4">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Megaphone className="h-5 w-5 text-primary" />
                  Platform Announcements
                </CardTitle>
                <CardDescription>Latest updates and news</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    id: '1',
                    title: 'New NGO Partnership: Ocean Conservation Project',
                    content: 'Exciting news! We\'ve partnered with Ocean Conservation Project to bring you exclusive marine research opportunities.',
                    date: '2025-01-10',
                    badge: 'Partnership',
                  },
                  {
                    id: '2',
                    title: 'EcoMentor Reaches 1,000 Students Milestone',
                    content: 'We\'re thrilled to announce that over 1,000 students have joined our platform to make a positive environmental impact!',
                    date: '2025-01-08',
                    badge: 'Milestone',
                  },
                  {
                    id: '3',
                    title: 'New Feature: AI-Powered Lesson Planner for Teachers',
                    content: 'Teachers can now use our new AI lesson planner to create personalized climate education content.',
                    date: '2025-01-05',
                    badge: 'Feature',
                  },
                ].map((announcement) => (
                  <div
                    key={announcement.id}
                    className="p-4 rounded-lg border border-border/50 hover:bg-muted/30 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-lg">{announcement.title}</h3>
                      <Badge variant="secondary">{announcement.badge}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      {announcement.content}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {announcement.date}
                      </span>
                      <Button size="sm" variant="ghost" className="gap-1">
                        Read More
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}

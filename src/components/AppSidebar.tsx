import { NavLink } from '@/components/NavLink';
import { useLocation } from 'react-router-dom';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  BookOpen,
  Trophy,
  MessageSquare,
  Users,
  Target,
  Award,
  User,
} from 'lucide-react';

const studentMenuItems = [
  { title: 'Dashboard', url: '/student/dashboard', icon: LayoutDashboard },
  { title: 'Learning Paths', url: '/student/learning', icon: BookOpen },
  { title: 'EcoBot', url: '/student/ecobot', icon: MessageSquare },
  { title: 'Leaderboard', url: '/student/leaderboard', icon: Trophy },
  { title: 'Opportunities', url: '/student/opportunities', icon: Target },
  { title: 'Community', url: '/student/community', icon: Users },
  { title: 'Profile', url: '/student/profile', icon: User },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const isCollapsed = state === 'collapsed';

  const isActive = (path: string) => location.pathname === path;

  return (
    <Sidebar collapsible="icon" className="border-r border-border">
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-muted-foreground">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {studentMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink
                      to={item.url}
                      className="flex items-center gap-3 transition-colors"
                      activeClassName="bg-sidebar-accent text-sidebar-accent-foreground"
                    >
                      <item.icon className="h-4 w-4" />
                      {!isCollapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* EcoPoints Display */}
        {!isCollapsed && (
          <div className="mt-auto p-4">
            <div className="bg-card border border-border rounded-lg p-4 space-y-2">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">EcoPoints</span>
              </div>
              <div className="text-2xl font-bold text-primary">2,450</div>
              <div className="text-xs text-muted-foreground">
                Rank #3 globally
              </div>
            </div>
          </div>
        )}
      </SidebarContent>
    </Sidebar>
  );
}

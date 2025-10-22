import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, FileText, AlertCircle, Shield, Settings, Activity } from "lucide-react";
import { Link } from "wouter";

export default function AdminDashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ["/api/admin/stats"],
  });

  const { data: pendingQueue = [] } = useQuery<any[]>({
    queryKey: ["/api/admin/moderation/queue", "pending"],
  });

  const { data: recentActions = [] } = useQuery<any[]>({
    queryKey: ["/api/admin/actions"],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold" data-testid="heading-admin-dashboard">Admin Dashboard</h1>
          <p className="text-muted-foreground">Platform moderation and management</p>
        </div>
        <Link href="/admin/settings">
          <Button variant="outline" data-testid="button-settings">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card data-testid="card-total-users">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-users">{stats?.totalUsers || 0}</div>
            <p className="text-xs text-muted-foreground">
              Active platform users
            </p>
          </CardContent>
        </Card>

        <Card data-testid="card-total-profiles">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Creator Profiles</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-profiles">{stats?.totalProfiles || 0}</div>
            <p className="text-xs text-muted-foreground">
              Total creator profiles
            </p>
          </CardContent>
        </Card>

        <Card data-testid="card-total-posts">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Posts</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-posts">{stats?.totalPosts || 0}</div>
            <p className="text-xs text-muted-foreground">
              Platform-wide posts
            </p>
          </CardContent>
        </Card>

        <Card data-testid="card-pending-moderation">
          <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Moderation</CardTitle>
            <AlertCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive" data-testid="text-pending-moderation">
              {stats?.pendingModeration || 0}
            </div>
            <p className="text-xs text-muted-foreground">
              Requires review
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card data-testid="card-quick-actions">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link href="/admin/moderation">
              <Button className="w-full" variant="outline" data-testid="button-moderation-queue">
                <Shield className="w-4 h-4 mr-2" />
                Moderation Queue ({pendingQueue.length || 0})
              </Button>
            </Link>
            <Link href="/admin/users">
              <Button className="w-full" variant="outline" data-testid="button-user-management">
                <Users className="w-4 h-4 mr-2" />
                User Management
              </Button>
            </Link>
            <Link href="/admin/creator-applications">
              <Button className="w-full" variant="outline" data-testid="button-creator-applications">
                <FileText className="w-4 h-4 mr-2" />
                Creator Applications
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card data-testid="card-recent-actions">
          <CardHeader>
            <CardTitle>Recent Admin Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {recentActions.length > 0 ? recentActions.slice(0, 5).map((action: any) => (
                <div key={action.id} className="flex items-center justify-between border-b pb-2">
                  <div>
                    <p className="text-sm font-medium">{action.action}</p>
                    <p className="text-xs text-muted-foreground">
                      {action.admin?.firstName} {action.admin?.lastName}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {new Date(action.createdAt).toLocaleDateString()}
                  </p>
                </div>
              )) : (
                <p className="text-sm text-muted-foreground" data-testid="text-no-actions">No recent actions</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
          <TabsTrigger value="analytics" data-testid="tab-analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Platform Health</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                All systems operational. Monitor moderation queue for flagged content.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Platform Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Analytics dashboard coming soon.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

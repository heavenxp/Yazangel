import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Shield, Users, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function AdminUsers() {
  const [filter, setFilter] = useState<'all' | 'creators' | 'regular'>('all');

  const { data: suspensions = [] } = useQuery<any[]>({
    queryKey: ["/api/admin/suspensions"],
  });

  return (
    <div className="container mx-auto p-4 space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin">
          <Button variant="ghost" size="icon" data-testid="button-back-to-admin">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold" data-testid="heading-user-management">User Management</h1>
          <p className="text-muted-foreground">Manage platform users and suspensions</p>
        </div>
      </div>

      <div className="flex gap-2">
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          onClick={() => setFilter('all')}
          data-testid="filter-all"
        >
          <Users className="w-4 h-4 mr-2" />
          All Users
        </Button>
        <Button
          variant={filter === 'creators' ? 'default' : 'outline'}
          onClick={() => setFilter('creators')}
          data-testid="filter-creators"
        >
          <Shield className="w-4 h-4 mr-2" />
          Creators
        </Button>
        <Button
          variant={filter === 'regular' ? 'default' : 'outline'}
          onClick={() => setFilter('regular')}
          data-testid="filter-regular"
        >
          Regular Users
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active Suspensions ({suspensions.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {suspensions.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4" data-testid="text-no-suspensions">
              No active suspensions
            </p>
          ) : (
            <div className="space-y-3">
              {suspensions.map((suspension: any) => (
                <div
                  key={suspension.id}
                  className="flex items-center justify-between p-3 border rounded-md"
                  data-testid={`suspension-${suspension.id}`}
                >
                  <div>
                    <p className="font-medium">
                      {suspension.user?.firstName} {suspension.user?.lastName}
                    </p>
                    <p className="text-sm text-muted-foreground">{suspension.reason}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={suspension.isActive ? 'destructive' : 'secondary'}>
                      {suspension.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                    {suspension.expiresAt && (
                      <span className="text-xs text-muted-foreground">
                        Expires: {new Date(suspension.expiresAt).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>User Search & Management</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            User search and advanced management features coming soon.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

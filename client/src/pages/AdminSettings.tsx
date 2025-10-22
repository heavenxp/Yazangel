import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useState } from "react";
import { Save, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

export default function AdminSettings() {
  const { toast } = useToast();
  const [localSettings, setLocalSettings] = useState<any>(null);

  const { data: settings, isLoading } = useQuery({
    queryKey: ['/api/admin/moderation/settings'],
  });

  const updateSettingsMutation = useMutation({
    mutationFn: async (newSettings: any) => {
      return await apiRequest('/api/admin/moderation/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSettings),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/admin/moderation/settings'] });
      toast({
        title: "Settings Updated",
        description: "Moderation settings have been saved successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update moderation settings.",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-muted-foreground">Loading settings...</div>
      </div>
    );
  }

  const currentSettings = localSettings || settings;

  const handleSave = () => {
    if (localSettings) {
      updateSettingsMutation.mutate(localSettings);
    }
  };

  const updateSetting = (key: string, value: any) => {
    setLocalSettings({
      ...(localSettings || settings),
      [key]: value,
    });
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/admin">
              <Button variant="ghost" size="icon" data-testid="button-back-to-admin">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-3xl font-bold" data-testid="text-page-title">Moderation Settings</h1>
              <p className="text-muted-foreground mt-1">Configure AI moderation thresholds and automated actions</p>
            </div>
          </div>
          <Button
            onClick={handleSave}
            disabled={!localSettings || updateSettingsMutation.isPending}
            data-testid="button-save-settings"
          >
            <Save className="w-4 h-4 mr-2" />
            {updateSettingsMutation.isPending ? "Saving..." : "Save Changes"}
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>OpenAI Moderation Thresholds</CardTitle>
            <CardDescription>
              Set sensitivity levels for content moderation. Lower values are more strict.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4">
              <div className="space-y-2">
                <Label htmlFor="hate-threshold">Hate Speech Threshold (0-1)</Label>
                <Input
                  id="hate-threshold"
                  type="number"
                  step="0.01"
                  min="0"
                  max="1"
                  value={currentSettings?.hateThreshold ?? 0.5}
                  onChange={(e) => updateSetting('hateThreshold', parseFloat(e.target.value))}
                  data-testid="input-hate-threshold"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="sexual-threshold">Sexual Content Threshold (0-1)</Label>
                <Input
                  id="sexual-threshold"
                  type="number"
                  step="0.01"
                  min="0"
                  max="1"
                  value={currentSettings?.sexualThreshold ?? 0.7}
                  onChange={(e) => updateSetting('sexualThreshold', parseFloat(e.target.value))}
                  data-testid="input-sexual-threshold"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="violence-threshold">Violence Threshold (0-1)</Label>
                <Input
                  id="violence-threshold"
                  type="number"
                  step="0.01"
                  min="0"
                  max="1"
                  value={currentSettings?.violenceThreshold ?? 0.5}
                  onChange={(e) => updateSetting('violenceThreshold', parseFloat(e.target.value))}
                  data-testid="input-violence-threshold"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="harassment-threshold">Harassment Threshold (0-1)</Label>
                <Input
                  id="harassment-threshold"
                  type="number"
                  step="0.01"
                  min="0"
                  max="1"
                  value={currentSettings?.harassmentThreshold ?? 0.5}
                  onChange={(e) => updateSetting('harassmentThreshold', parseFloat(e.target.value))}
                  data-testid="input-harassment-threshold"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Automated Actions</CardTitle>
            <CardDescription>
              Configure what happens when content is flagged by AI
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto-Hide Flagged Content</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically hide content that exceeds thresholds
                </p>
              </div>
              <Switch
                checked={currentSettings?.autoHide ?? true}
                onCheckedChange={(checked) => updateSetting('autoHide', checked)}
                data-testid="switch-auto-hide"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Notify Admins</Label>
                <p className="text-sm text-muted-foreground">
                  Send notifications when content is flagged
                </p>
              </div>
              <Switch
                checked={currentSettings?.notifyAdmins ?? true}
                onCheckedChange={(checked) => updateSetting('notifyAdmins', checked)}
                data-testid="switch-notify-admins"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Auto-Suspend Users</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically suspend users after multiple violations
                </p>
              </div>
              <Switch
                checked={currentSettings?.autoSuspend ?? false}
                onCheckedChange={(checked) => updateSetting('autoSuspend', checked)}
                data-testid="switch-auto-suspend"
              />
            </div>

            {currentSettings?.autoSuspend && (
              <div className="space-y-2 ml-6">
                <Label htmlFor="violation-limit">Violations Before Auto-Suspend</Label>
                <Input
                  id="violation-limit"
                  type="number"
                  min="1"
                  max="10"
                  value={currentSettings?.violationLimit ?? 3}
                  onChange={(e) => updateSetting('violationLimit', parseInt(e.target.value))}
                  data-testid="input-violation-limit"
                />
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Content Monitoring</CardTitle>
            <CardDescription>
              Select which content types to automatically moderate
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Monitor Posts</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically scan all new posts
                </p>
              </div>
              <Switch
                checked={currentSettings?.monitorPosts ?? true}
                onCheckedChange={(checked) => updateSetting('monitorPosts', checked)}
                data-testid="switch-monitor-posts"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Monitor Profile Updates</Label>
                <p className="text-sm text-muted-foreground">
                  Scan profile descriptions and bios
                </p>
              </div>
              <Switch
                checked={currentSettings?.monitorProfiles ?? true}
                onCheckedChange={(checked) => updateSetting('monitorProfiles', checked)}
                data-testid="switch-monitor-profiles"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Monitor Comments</Label>
                <p className="text-sm text-muted-foreground">
                  Automatically scan all new comments
                </p>
              </div>
              <Switch
                checked={currentSettings?.monitorComments ?? true}
                onCheckedChange={(checked) => updateSetting('monitorComments', checked)}
                data-testid="switch-monitor-comments"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Monitor Messages</Label>
                <p className="text-sm text-muted-foreground">
                  Scan direct messages for harmful content
                </p>
              </div>
              <Switch
                checked={currentSettings?.monitorMessages ?? false}
                onCheckedChange={(checked) => updateSetting('monitorMessages', checked)}
                data-testid="switch-monitor-messages"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { User, Bell, LogOut } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Settings = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out successfully");
    navigate("/auth");
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="px-4 py-4">
          <h1 className="text-xl font-bold">Settings</h1>
          <p className="text-sm text-muted-foreground">Manage your preferences</p>
        </div>
      </header>

      <main className="p-4 space-y-4">
        <Card className="p-4 bg-card border-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-primary/20 p-2 rounded-full">
              <User className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="font-semibold">Security Officer</p>
              <p className="text-sm text-muted-foreground">security@campus.edu</p>
            </div>
          </div>
        </Card>

        <div>
          <h2 className="text-sm font-semibold mb-3 px-1">Notifications</h2>
          <Card className="p-4 bg-card border-border space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <div>
                  <Label htmlFor="fire-alerts">Fire Alerts</Label>
                  <p className="text-xs text-muted-foreground">
                    Get notified about fire detection
                  </p>
                </div>
              </div>
              <Switch id="fire-alerts" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <div>
                  <Label htmlFor="smoke-alerts">Smoke Alerts</Label>
                  <p className="text-xs text-muted-foreground">
                    Get notified about smoke detection
                  </p>
                </div>
              </div>
              <Switch id="smoke-alerts" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <div>
                  <Label htmlFor="fight-alerts">Fight Alerts</Label>
                  <p className="text-xs text-muted-foreground">
                    Get notified about fight detection
                  </p>
                </div>
              </div>
              <Switch id="fight-alerts" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-muted-foreground" />
                <div>
                  <Label htmlFor="fall-alerts">Fall Alerts</Label>
                  <p className="text-xs text-muted-foreground">
                    Get notified about fall detection
                  </p>
                </div>
              </div>
              <Switch id="fall-alerts" defaultChecked />
            </div>
          </Card>
        </div>

        <Button
          variant="destructive"
          className="w-full"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4 mr-2" />
          Sign Out
        </Button>
      </main>

      <BottomNav />
    </div>
  );
};

export default Settings;

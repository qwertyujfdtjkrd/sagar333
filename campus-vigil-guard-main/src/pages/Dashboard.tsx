import { Card } from "@/components/ui/card";
import { Camera, AlertCircle, CheckCircle } from "lucide-react";
import { IncidentBadge } from "@/components/IncidentBadge";
import { Link } from "react-router-dom";
import { BottomNav } from "@/components/BottomNav";

// Mock data
const stats = {
  cameras: 24,
  todayIncidents: 3,
  activeAlerts: 1,
};

const recentIncidents = [
  {
    id: 1,
    type: "fire" as const,
    location: "Block A - Corridor 3",
    time: "14:32",
    status: "new" as const,
  },
  {
    id: 2,
    type: "fight" as const,
    location: "Ground Floor - Main Entrance",
    time: "12:15",
    status: "in_progress" as const,
  },
  {
    id: 3,
    type: "smoke" as const,
    location: "Lab Block B",
    time: "09:45",
    status: "resolved" as const,
  },
];

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="px-4 py-4">
          <h1 className="text-xl font-bold">Campus Safety Monitor</h1>
          <p className="text-sm text-muted-foreground">Real-time CCTV anomaly detection</p>
        </div>
      </header>

      <main className="p-4 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-4 bg-card border-border">
            <div className="flex flex-col items-center text-center">
              <Camera className="h-6 w-6 text-primary mb-2" />
              <p className="text-2xl font-bold">{stats.cameras}</p>
              <p className="text-xs text-muted-foreground">Cameras</p>
            </div>
          </Card>
          <Card className="p-4 bg-card border-border">
            <div className="flex flex-col items-center text-center">
              <AlertCircle className="h-6 w-6 text-warning mb-2" />
              <p className="text-2xl font-bold">{stats.todayIncidents}</p>
              <p className="text-xs text-muted-foreground">Today</p>
            </div>
          </Card>
          <Card className="p-4 bg-card border-border">
            <div className="flex flex-col items-center text-center">
              <div className="relative">
                <AlertCircle className="h-6 w-6 text-danger mb-2" />
                {stats.activeAlerts > 0 && (
                  <div className="absolute -top-1 -right-1 h-3 w-3 bg-danger rounded-full animate-pulse" />
                )}
              </div>
              <p className="text-2xl font-bold">{stats.activeAlerts}</p>
              <p className="text-xs text-muted-foreground">Active</p>
            </div>
          </Card>
        </div>

        {/* Recent Incidents */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold">Recent Incidents</h2>
            <Link to="/history" className="text-sm text-primary hover:underline">
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {recentIncidents.map((incident) => (
              <Link key={incident.id} to={`/incident/${incident.id}`}>
                <Card className="p-4 bg-card border-border hover:border-primary/50 transition-colors">
                  <div className="flex items-start justify-between mb-2">
                    <IncidentBadge type={incident.type} />
                    <span className="text-xs text-muted-foreground">{incident.time}</span>
                  </div>
                  <p className="text-sm font-medium mb-2">{incident.location}</p>
                  <div className="flex items-center gap-2">
                    {incident.status === "resolved" && (
                      <CheckCircle className="h-4 w-4 text-success" />
                    )}
                    <span className="text-xs text-muted-foreground capitalize">
                      {incident.status.replace("_", " ")}
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Link to="/live">
            <Card className="p-4 bg-primary/10 border-primary/30 hover:bg-primary/20 transition-colors">
              <div className="text-center">
                <Camera className="h-8 w-8 text-primary mx-auto mb-2" />
                <p className="font-medium text-sm">Live Monitoring</p>
              </div>
            </Card>
          </Link>
          <Link to="/upload">
            <Card className="p-4 bg-secondary border-border hover:bg-secondary/80 transition-colors">
              <div className="text-center">
                <AlertCircle className="h-8 w-8 text-foreground mx-auto mb-2" />
                <p className="font-medium text-sm">Test Video</p>
              </div>
            </Card>
          </Link>
        </div>
      </main>

      <BottomNav />
    </div>
  );
};

export default Dashboard;

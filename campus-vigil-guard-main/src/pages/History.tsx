import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { IncidentBadge } from "@/components/IncidentBadge";
import { CheckCircle, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import { BottomNav } from "@/components/BottomNav";

const incidents = [
  {
    id: 1,
    type: "fire" as const,
    location: "Block A - Corridor 3",
    date: "2025-01-20",
    time: "14:32",
    status: "new" as const,
  },
  {
    id: 2,
    type: "fight" as const,
    location: "Ground Floor - Main Entrance",
    date: "2025-01-20",
    time: "12:15",
    status: "in_progress" as const,
  },
  {
    id: 3,
    type: "smoke" as const,
    location: "Lab Block B",
    date: "2025-01-20",
    time: "09:45",
    status: "resolved" as const,
  },
  {
    id: 4,
    type: "fall" as const,
    location: "Staircase C",
    date: "2025-01-19",
    time: "16:20",
    status: "resolved" as const,
  },
];

const History = () => {
  const [filter] = useState("all");

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="px-4 py-4">
          <h1 className="text-xl font-bold">Incident History</h1>
          <p className="text-sm text-muted-foreground">All detected events</p>
        </div>
      </header>

      <main className="p-4 space-y-4">
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>

        <div className="space-y-3">
          {incidents.map((incident) => (
            <Link key={incident.id} to={`/incident/${incident.id}`}>
              <Card className="p-4 bg-card border-border hover:border-primary/50 transition-colors">
                <div className="flex items-start justify-between mb-2">
                  <IncidentBadge type={incident.type} />
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground">{incident.date}</p>
                    <p className="text-xs text-muted-foreground">{incident.time}</p>
                  </div>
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
      </main>

      <BottomNav />
    </div>
  );
};

export default History;

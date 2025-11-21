import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { IncidentBadge } from "@/components/IncidentBadge";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";

const IncidentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState("new");
  const [remarks, setRemarks] = useState("");

  // Mock data
  const incident = {
    id: 1,
    type: "fire" as const,
    location: "Block A - Corridor 3",
    date: "2025-01-20",
    time: "14:32",
    description: "Model detected fire with high confidence near Lab Block. Multiple heat signatures detected in the corridor area.",
    confidence: 85,
  };

  const handleSave = () => {
    toast.success("Incident updated successfully");
    navigate("/history");
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="px-4 py-4 flex items-center gap-3">
          <button onClick={() => navigate(-1)}>
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold">Incident Details</h1>
            <p className="text-sm text-muted-foreground">Review and update</p>
          </div>
        </div>
      </header>

      <main className="p-4 space-y-4">
        <Card className="p-4 bg-card border-border">
          <div className="flex items-start justify-between mb-4">
            <IncidentBadge type={incident.type} />
            <div className="text-right">
              <p className="text-xs text-muted-foreground">{incident.date}</p>
              <p className="text-xs text-muted-foreground">{incident.time}</p>
            </div>
          </div>
          
          <h3 className="font-semibold mb-2">{incident.location}</h3>
          <p className="text-sm text-muted-foreground mb-3">
            {incident.description}
          </p>
          
          <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground">Confidence:</span>
            <span className="font-semibold">{incident.confidence}%</span>
          </div>
        </Card>

        <Card className="p-4 bg-card border-border space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Status</label>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger className="bg-background border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="in_progress">In Progress</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Remarks</label>
            <Textarea
              placeholder="Add your notes here..."
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="bg-background border-border min-h-[100px]"
            />
          </div>

          <Button onClick={handleSave} className="w-full">
            Save Changes
          </Button>
        </Card>
      </main>
    </div>
  );
};

export default IncidentDetail;

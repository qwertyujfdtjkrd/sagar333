import { cn } from "@/lib/utils";
import { Flame, Wind, Zap, AlertTriangle } from "lucide-react";

type IncidentType = "fire" | "smoke" | "fight" | "fall";

interface IncidentBadgeProps {
  type: IncidentType;
  className?: string;
}

const incidentConfig = {
  fire: {
    icon: Flame,
    label: "Fire",
    className: "bg-danger/20 text-danger border-danger/50",
  },
  smoke: {
    icon: Wind,
    label: "Smoke",
    className: "bg-warning/20 text-warning border-warning/50",
  },
  fight: {
    icon: Zap,
    label: "Fight",
    className: "bg-danger/20 text-danger border-danger/50",
  },
  fall: {
    icon: AlertTriangle,
    label: "Fall",
    className: "bg-danger/20 text-danger border-danger/50",
  },
};

export const IncidentBadge = ({ type, className }: IncidentBadgeProps) => {
  const config = incidentConfig[type];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium",
        config.className,
        className
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {config.label}
    </div>
  );
};

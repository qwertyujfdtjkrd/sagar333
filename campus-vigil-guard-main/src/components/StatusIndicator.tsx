import { cn } from "@/lib/utils";

type StatusType = "normal" | "warning" | "danger";

interface StatusIndicatorProps {
  status: StatusType;
  label: string;
  className?: string;
}

const statusConfig = {
  normal: {
    className: "bg-success/20 text-success border-success/50",
    dot: "bg-success",
  },
  warning: {
    className: "bg-warning/20 text-warning border-warning/50",
    dot: "bg-warning",
  },
  danger: {
    className: "bg-danger/20 text-danger border-danger/50",
    dot: "bg-danger",
  },
};

export const StatusIndicator = ({
  status,
  label,
  className,
}: StatusIndicatorProps) => {
  const config = statusConfig[status];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border",
        config.className,
        className
      )}
    >
      <div className={cn("h-2 w-2 rounded-full animate-pulse", config.dot)} />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
};

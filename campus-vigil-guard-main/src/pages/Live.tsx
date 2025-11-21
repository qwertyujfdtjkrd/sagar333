import { WebcamDetector } from "@/components/WebcamDetector";
import { BottomNav } from "@/components/BottomNav";

const Live = () => {
  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="px-4 py-4">
          <h1 className="text-xl font-bold">Live Monitoring</h1>
          <p className="text-sm text-muted-foreground">Real-time anomaly detection</p>
        </div>
      </header>

      <main className="p-4">
        <WebcamDetector />
      </main>

      <BottomNav />
    </div>
  );
};

export default Live;

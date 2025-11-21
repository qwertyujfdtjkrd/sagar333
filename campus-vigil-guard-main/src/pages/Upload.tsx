import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload as UploadIcon, Play } from "lucide-react";
import { IncidentBadge } from "@/components/IncidentBadge";
import { BottomNav } from "@/components/BottomNav";
import { toast } from "sonner";

const Upload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<any>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResults(null);
    }
  };

const handleAnalyze = async () => {
  if (!file) {
    toast.error("Please select a video file first");
    return;
  }

  setAnalyzing(true);
  setResults(null);

  try {
    const formData = new FormData();
    formData.append("video", file);

    const response = await fetch("http://localhost:5000/api/analyze-video", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Failed to analyze video");
    }

    const data = await response.json();
    setResults(data);
    toast.success("Analysis complete!");
  } catch (error) {
    console.error(error);
    toast.error("Error analyzing video");
  } finally {
    setAnalyzing(false);
  }
};

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="px-4 py-4">
          <h1 className="text-xl font-bold">Test Video Analysis</h1>
          <p className="text-sm text-muted-foreground">Upload and analyze video files</p>
        </div>
      </header>

      <main className="p-4 space-y-6">
        <Card className="p-6 bg-card border-border">
          <div className="text-center">
            <div className="bg-primary/20 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
              <UploadIcon className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Upload Video</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Select a video file to analyze for anomalies
            </p>
            <input
              type="file"
              accept="video/*"
              onChange={handleFileChange}
              className="hidden"
              id="video-upload"
            />
            <label htmlFor="video-upload">
              <Button variant="outline" asChild>
                <span>Choose File</span>
              </Button>
            </label>
            {file && (
              <p className="text-sm text-muted-foreground mt-2">
                Selected: {file.name}
              </p>
            )}
          </div>
        </Card>

        {file && !results && (
          <Button
            onClick={handleAnalyze}
            disabled={analyzing}
            className="w-full"
          >
            <Play className="h-4 w-4 mr-2" />
            {analyzing ? "Analyzing..." : "Analyze Video"}
          </Button>
        )}

        {analyzing && (
          <Card className="p-6 bg-card border-border">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mx-auto mb-4" />
              <p className="text-sm text-muted-foreground">
                Processing video... This may take a moment
              </p>
            </div>
          </Card>
        )}

        {results && (
          <div className="space-y-4">
            <Card className="p-4 bg-card border-border">
              <h3 className="font-semibold mb-3">Analysis Results</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {results.summary}
              </p>
              <div className="space-y-3">
                {results.events.map((event: any, idx: number) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-background rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <IncidentBadge type={event.type} />
                      <span className="text-sm">at {event.timestamp}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {event.confidence}%
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <Button
              variant="outline"
              onClick={() => {
                setFile(null);
                setResults(null);
              }}
              className="w-full"
            >
              Analyze Another Video
            </Button>
          </div>
        )}
      </main>

      <BottomNav />
    </div>
  );
};

export default Upload;

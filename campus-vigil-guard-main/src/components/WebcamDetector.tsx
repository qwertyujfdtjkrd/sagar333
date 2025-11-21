import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Camera, CameraOff } from "lucide-react";
import { StatusIndicator } from "@/components/StatusIndicator";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

type DetectionStatus = "normal" | "warning" | "danger";

interface DetectionResult {
  status: DetectionStatus;
  type?: string;
  confidence?: number;
  message: string;
}

export const WebcamDetector = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isActive, setIsActive] = useState(false);
  const [detection, setDetection] = useState<DetectionResult>({
    status: "normal",
    message: "Normal",
  });
  const streamRef = useRef<MediaStream | null>(null);
  const intervalRef = useRef<number | null>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480 },
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setIsActive(true);
        startDetection();
        toast.success("Camera started");
      }
    } catch (error) {
      console.error("Error accessing camera:", error);
      toast.error("Failed to access camera");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsActive(false);
    setDetection({ status: "normal", message: "Normal" });
    toast.info("Camera stopped");
  };

  const captureFrame = (): string | null => {
    if (!videoRef.current || !canvasRef.current) return null;
    
    const canvas = canvasRef.current;
    const video = videoRef.current;
    const ctx = canvas.getContext("2d");
    
    if (!ctx) return null;
    
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0);
    
    return canvas.toDataURL("image/jpeg", 0.8);
  };

  const analyzeFrame = async () => {
    const frame = captureFrame();
    if (!frame) return;

    try {
      const { data, error } = await supabase.functions.invoke("analyze-frame", {
        body: { frame },
      });

      if (error) throw error;

      if (data) {
        setDetection(data);
      }
    } catch (error) {
      console.error("Error analyzing frame:", error);
    }
  };

  const startDetection = () => {
    // Analyze every 2 seconds
    intervalRef.current = window.setInterval(analyzeFrame, 2000);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  return (
    <Card className="p-4 bg-card border-border">
      <div className="space-y-4">
        <div className="relative aspect-video bg-secondary rounded-lg overflow-hidden">
          {isActive ? (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Camera className="h-16 w-16 text-muted-foreground" />
            </div>
          )}
          <canvas ref={canvasRef} className="hidden" />
        </div>

        <div className="flex items-center justify-between">
          <StatusIndicator status={detection.status} label={detection.message} />
          
          <Button
            onClick={isActive ? stopCamera : startCamera}
            variant={isActive ? "destructive" : "default"}
          >
            {isActive ? (
              <>
                <CameraOff className="h-4 w-4 mr-2" />
                Stop
              </>
            ) : (
              <>
                <Camera className="h-4 w-4 mr-2" />
                Start Camera
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
};

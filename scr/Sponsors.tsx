import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const InstallApp = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Check if app is already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    // Listen for install prompt
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handler);

    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) {
      toast({
        title: "Already Installed",
        description: "The app is already installed or installation is not available on this device.",
      });
      return;
    }

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setIsInstalled(true);
      toast({
        title: "App Installed!",
        description: "TrimoO has been installed on your device.",
      });
    }
    
    setDeferredPrompt(null);
  };


  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent font-heading">
          Install TrimoO App
        </h1>

        <div className="space-y-6">
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="w-5 h-5" />
                Install App
              </CardTitle>
              <CardDescription>
                Add TrimoO to your home screen for quick access
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isInstalled ? (
                <div className="flex items-center gap-2 text-green-500">
                  <Check className="w-5 h-5" />
                  <span>App is installed!</span>
                </div>
              ) : (
                <Button onClick={handleInstall} className="w-full" disabled={!deferredPrompt}>
                  {deferredPrompt ? 'Install Now' : 'Installation Available Soon'}
                </Button>
              )}
            </CardContent>
          </Card>

          <div className="text-center text-sm text-muted-foreground">
            <p className="mb-2">Installation instructions:</p>
            <ul className="space-y-1">
              <li>📱 iOS: Tap Share → Add to Home Screen</li>
              <li>🤖 Android: Tap menu → Install App</li>
              <li>💻 Desktop: Click install icon in address bar</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstallApp;

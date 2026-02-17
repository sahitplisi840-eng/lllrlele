import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ExternalLink, Radio, Clock, Users, Gamepad2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface StreamStatus {
  isLive: boolean;
  status: 'online' | 'offline';
  platform?: string;
  title?: string;
  category?: string;
  liveDuration?: string;
  viewers?: number;
  startedAt?: string;
  thumbnailUrl?: string;
  streamUrl?: string;
  lastLive?: string;
  lastLiveDuration?: string;
}

export default function LiveStreamStatus() {
  const [streamStatus, setStreamStatus] = useState<StreamStatus | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchStreamStatus = async () => {
    try {
      const { data, error } = await supabase.functions.invoke('stream-status');
      
      if (error) {
        console.error('Error fetching stream status:', error);
        return;
      }
      
      console.log('Stream status received:', data);
      setStreamStatus(data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStreamStatus();
    
    // Refresh every 60 seconds
    const interval = setInterval(fetchStreamStatus, 60000);
    
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <section className="pt-2 pb-4 px-4">
        <div className="max-w-3xl mx-auto">
          <Card className="p-8 bg-card/50 backdrop-blur-sm">
            <div className="text-center text-muted-foreground">Loading stream status...</div>
          </Card>
        </div>
      </section>
    );
  }

  if (!streamStatus) return null;

  return (
    <section className="pt-2 pb-3 px-4">
      <div className="max-w-2xl mx-auto">
        <motion.h2 
          className="text-3xl md:text-4xl font-bold mb-4 text-center bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent font-heading"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Stream Status
        </motion.h2>

        {streamStatus.isLive ? (
          <>
            <motion.a
              href={streamStatus.streamUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="hover:scale-[1.02] transition-all duration-300 hover:shadow-xl bg-card/80 backdrop-blur-sm border border-primary/20 hover:border-primary/40 group cursor-pointer">
                <div className="p-5">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Radio className="w-5 h-5 text-primary" />
                        <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                      </div>
                      <div>
                        <div className="text-lg font-bold text-primary font-heading">LIVE NOW</div>
                        <div className="text-xs text-muted-foreground">on {streamStatus.platform}</div>
                      </div>
                    </div>
                    <ExternalLink className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <div className="text-xs text-muted-foreground pt-0.5 min-w-[60px]">Status:</div>
                      <div className="text-sm font-semibold text-foreground">Online</div>
                    </div>

                    <div className="flex items-start gap-2">
                      <div className="text-xs text-muted-foreground pt-0.5 min-w-[60px]">Title:</div>
                      <div className="text-sm font-medium text-foreground line-clamp-2 flex-1">{streamStatus.title}</div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-2 border-t border-border/50">
                      <div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                          <Gamepad2 className="w-3 h-3" />
                          <span>Category</span>
                        </div>
                        <div className="text-sm font-medium text-foreground truncate">{streamStatus.category}</div>
                      </div>

                      <div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                          <Clock className="w-3 h-3" />
                          <span>Duration</span>
                        </div>
                        <div className="text-sm font-medium text-foreground">{streamStatus.liveDuration}</div>
                      </div>

                      <div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-1">
                          <Users className="w-3 h-3" />
                          <span>Viewers</span>
                        </div>
                        <div className="text-sm font-medium text-foreground">{streamStatus.viewers?.toLocaleString()}</div>
                      </div>
                    </div>
                </div>
              </div>
            </Card>
          </motion.a>
          </>
        ) : (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card className="p-5 bg-card/80 backdrop-blur-sm border border-border/30">
              <div className="space-y-3">
                <div className="flex items-center gap-2 mb-3">
                  <Radio className="w-5 h-5 text-muted-foreground" />
                  <div className="text-lg font-bold text-muted-foreground font-heading">OFFLINE</div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="text-xs text-muted-foreground min-w-[60px]">Status:</div>
                  <div className="text-sm font-semibold text-foreground">Offline</div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border/50">
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Last Live</div>
                    <div className="text-sm font-medium text-foreground">{streamStatus.lastLive}</div>
                  </div>

                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Last Duration</div>
                    <div className="text-sm font-medium text-foreground">{streamStatus.lastLiveDuration}</div>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground pt-2 text-center">
                  Check back soon for the next stream!
                </p>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </section>
  );
}

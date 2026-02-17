import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { SiTwitch, SiYoutube, SiTiktok, SiKick, SiDiscord } from "react-icons/si";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import profileImage from "@/assets/profile.png";
import eagleBackground from "@/assets/eagle-background.png";
import LiveStreamStatus from "@/components/LiveStreamStatus";

const platforms = [
  { 
    name: "Kick", 
    icon: SiKick, 
    url: "https://kick.com/trimoo",
    color: "from-green-600 to-green-800",
    hoverGlow: "hover:shadow-green-500/50"
  },
  { 
    name: "YouTube", 
    icon: SiYoutube, 
    url: "https://youtube.com/@trimoo",
    color: "from-red-600 to-red-800",
    hoverGlow: "hover:shadow-red-500/50"
  },
  { 
    name: "TikTok", 
    icon: SiTiktok, 
    url: "https://www.tiktok.com/@xtrimoo?_t=ZM-90eMpsI750y&_r=1",
    color: "from-pink-600 to-pink-800",
    hoverGlow: "hover:shadow-pink-500/50"
  },
  { 
    name: "Twitch", 
    icon: SiTwitch, 
    url: "https://twitch.tv/trimoo7",
    color: "from-purple-600 to-purple-800",
    hoverGlow: "hover:shadow-purple-500/50"
  },
];

import { useQuery } from "@tanstack/react-query";
import { Sponsor } from "../../shared/schema";

export default function Home() {
  const { data: sponsors = [] } = useQuery<Sponsor[]>({
    queryKey: ["/api/sponsors"]
  });

  return (
    <div className="min-h-screen relative">
      {/* Background */}
      <div className="fixed inset-0 z-0 bg-black"></div>
      
      {/* Content */}
      <div className="relative z-10">

      {/* Hero Section */}
      <section className="flex items-center justify-center px-4 pt-8 pb-4">
        <div className="max-w-4xl w-full text-center">
          <motion.div 
            className="mb-6 flex justify-center"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-chart-2 rounded-full blur-xl opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative w-32 h-32 md:w-48 md:h-48 rounded-full bg-gradient-to-br from-primary to-chart-2 p-1">
                <img 
                  src={profileImage} 
                  alt="TrimoO Profile" 
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 bg-gradient-to-r from-primary via-chart-2 to-primary bg-clip-text text-transparent tracking-tight font-heading"
            data-testid="text-hero-title"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            TrimoO
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl lg:text-3xl text-muted-foreground mb-3 font-medium"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Professional Streamer & Content Creator
          </motion.p>
          <motion.p 
            className="text-base md:text-lg text-muted-foreground/80 max-w-2xl mx-auto"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            Join the community and catch the latest streams, highlights, and exclusive content across all platforms
          </motion.p>
        </div>
      </section>

      {/* Live Stream Status */}
      <LiveStreamStatus />

      {/* Channels Section */}
      <section className="pt-0 pb-2 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6 text-center bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent font-heading"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            data-testid="text-channels-title"
          >
            My Channels
          </motion.h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {platforms.map((platform, index) => (
              <motion.a
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`link-platform-${platform.name.toLowerCase()}`}
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className={`aspect-square p-6 flex flex-col items-center justify-center gap-4 bg-gradient-to-br ${platform.color} border-0 hover:scale-105 transition-all duration-300 hover:shadow-2xl ${platform.hoverGlow} cursor-pointer group`}>
                  <platform.icon className="w-12 h-12 md:w-16 md:h-16 text-white group-hover:scale-110 transition-transform" />
                  <span className="text-base md:text-lg font-semibold text-white">{platform.name}</span>
                  <ExternalLink className="w-4 h-4 text-white/80 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Card>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Discord Community Section */}
      <section className="pt-2 pb-4 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6 text-center bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent font-heading"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Join the Community
          </motion.h2>
          
          <motion.a
            href="https://discord.gg/DGhk6sXeXE"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="link-discord-community"
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="p-12 md:p-16 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-500/30 bg-gradient-to-br from-indigo-600 to-indigo-800 border-0 group cursor-pointer">
              <div className="flex flex-col items-center gap-6">
                <SiDiscord className="w-16 h-16 md:w-24 md:h-24 text-white group-hover:scale-110 transition-transform" />
                <div className="text-4xl md:text-6xl font-bold text-white font-heading">
                  Discord
                </div>
                <p className="text-white/90 text-lg md:text-xl text-center">Connect, chat, and stay updated with the community</p>
                <ExternalLink className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </Card>
          </motion.a>
        </div>
      </section>

      {/* Sponsors Section */}
      <section className="pt-2 pb-4 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6 text-center bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent font-heading"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            data-testid="text-sponsors-title"
          >
            Proudly Sponsored By
          </motion.h2>
          
          <div className="grid gap-6">
            {sponsors.map((sponsor, index) => (
              <motion.a
                key={sponsor.id}
                href={sponsor.url}
                target="_blank"
                rel="noopener noreferrer"
                data-testid={`link-sponsor-${sponsor.name.toLowerCase()}`}
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="p-12 md:p-16 hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 bg-card/50 backdrop-blur-sm border-2 border-primary/10 hover:border-primary/30 group cursor-pointer">
                  <div className="flex flex-col items-center gap-6 text-center">
                    <div className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent font-heading">
                      {sponsor.name}
                    </div>
                    {sponsor.description && (
                      <p className="text-muted-foreground text-lg md:text-xl max-w-lg mx-auto leading-relaxed">
                        {sponsor.description}
                      </p>
                    )}
                    <ExternalLink className="w-8 h-8 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </Card>
              </motion.a>
            ))}
          </div>
          <footer className="mt-20 pb-10 text-center text-muted-foreground/60">
            <p className="text-sm">© 2026 TrimoO. All rights reserved.</p>
          </footer>
        </div>
      </section>
      </div>
    </div>
  );
}

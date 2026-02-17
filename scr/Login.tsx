import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import profileImage from "@/assets/profile.png";

export default function AboutMe() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-16">
      <div className="max-w-4xl w-full">
        <motion.h1 
          className="text-4xl md:text-6xl font-bold mb-12 text-center bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent font-heading"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          data-testid="text-about-title"
        >
          About Me
        </motion.h1>
        
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Card className="p-8 md:p-16 bg-card/50 backdrop-blur-md border-2 border-primary/20">
            <div className="flex justify-center mb-8">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-chart-2 rounded-full blur-xl opacity-75 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-primary to-chart-2 p-1">
                  <img 
                    src={profileImage} 
                    alt="TrimoO Profile" 
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
              </div>
            </div>
            <CardContent className="p-0 space-y-6 text-lg md:text-xl text-foreground/90 leading-relaxed">
              <p>
                Hello, I'm <span className="font-bold text-primary">TrimoO</span> - a passionate gamer and content creator dedicated to delivering engaging and unforgettable experiences. Through my streams, I aim to combine skill, creativity, and entertainment to build a welcoming and vibrant community.
              </p>
              <p>
                Here, it's not just about games; it's about connection, excitement, and shared moments that keep every session fresh and inspiring. Join the journey, be part of the community, and let's turn every stream into an adventure.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

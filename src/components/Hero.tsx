import { Button } from "@/components/ui/button";
import { MapPin } from "lucide-react";
import heroImage from "@/assets/hero-travel.jpg";

export const Hero = ({ onExploreClick }: { onExploreClick: () => void }) => {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        <div className="animate-fade-in space-y-6 max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-background/10 backdrop-blur-md px-4 py-2 text-sm text-white border border-white/20">
            <MapPin className="h-4 w-4" />
            <span>Explore Incredible India</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Discover India's
            <br />
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Hidden Treasures
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
            Experience iconic monuments in stunning 3D, plan your perfect itinerary, and manage your budget—all in one place
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button 
              size="lg" 
              onClick={onExploreClick}
              className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all text-lg px-8"
            >
              Start Exploring
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="bg-background/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20 text-lg px-8"
            >
              View 3D Models
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

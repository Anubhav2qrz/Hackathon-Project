import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Rocket, Satellite, Globe, BarChart3 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import spaceHeroImage from "@/assets/space-hero.jpg";

const SpaceHero = () => {
  const navigate = useNavigate();
  return (
    <div className="relative min-h-screen bg-nebula overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
        style={{ backgroundImage: `url(${spaceHeroImage})` }}
      />
      
      {/* Animated Stars */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-accent rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="relative">
              <Satellite className="w-16 h-16 text-primary animate-orbit" />
              <div className="absolute inset-0 w-16 h-16 border-2 border-accent/30 rounded-full animate-pulse" />
            </div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold bg-stellar bg-clip-text text-transparent mb-6">
            Space Data Platform
          </h1>
          
          <p className="text-xl md:text-2xl text-foreground/80 mb-8 max-w-3xl mx-auto">
            Explore, analyze, and visualize space missions, satellite data, and astronomical observations 
            in one unified platform
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="bg-cosmic text-primary-foreground shadow-glow-primary hover:shadow-glow-orbital transition-all duration-300"
              onClick={() => navigate("/dashboard")}
            >
              <Rocket className="w-5 h-5 mr-2" />
              Launch Dashboard
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-accent text-accent hover:bg-accent/10 shadow-glow-accent"
              onClick={() => navigate("/database")}
            >
              <BarChart3 className="w-5 h-5 mr-2" />
              View Data
            </Button>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card className="p-6 bg-card/20 backdrop-blur-sm border-primary/20 hover:border-accent/40 transition-all duration-300 hover:shadow-glow-primary">
            <div className="text-center">
              <Globe className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Mission Tracking</h3>
              <p className="text-muted-foreground">
                Track active space missions, launch schedules, and mission objectives in real-time
              </p>
            </div>
          </Card>
          
          <Card className="p-6 bg-card/20 backdrop-blur-sm border-primary/20 hover:border-accent/40 transition-all duration-300 hover:shadow-glow-primary">
            <div className="text-center">
              <Satellite className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Satellite Data</h3>
              <p className="text-muted-foreground">
                Access comprehensive satellite telemetry, orbital parameters, and tracking information
              </p>
            </div>
          </Card>
          
          <Card className="p-6 bg-card/20 backdrop-blur-sm border-primary/20 hover:border-accent/40 transition-all duration-300 hover:shadow-glow-primary">
            <div className="text-center">
              <BarChart3 className="w-12 h-12 text-secondary mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Visualization</h3>
              <p className="text-muted-foreground">
                Interactive charts, orbital simulations, and data analytics for space research
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SpaceHero;
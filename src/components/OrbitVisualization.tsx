import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Satellite, Globe, Zap } from "lucide-react";
import { useEffect, useState } from "react";

const OrbitVisualization = () => {
  const [activeOrbits, setActiveOrbits] = useState(true);

  // Mock orbital data
  const orbitingObjects = [
    { name: "ISS", distance: 80, speed: 4, color: "text-primary" },
    { name: "Hubble", distance: 120, speed: 3, color: "text-accent" },
    { name: "GPS-III", distance: 200, speed: 1, color: "text-secondary" },
    { name: "Starlink", distance: 100, speed: 5, color: "text-primary" },
  ];

  return (
    <Card className="bg-card/50 border-primary/20 overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-accent" />
            Orbital Visualization
          </div>
          <Badge 
            variant="secondary" 
            className="bg-accent/10 text-accent border-accent/20"
          >
            Live Tracking
          </Badge>
        </CardTitle>
        <CardDescription>Real-time satellite positions and orbital paths</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative w-full h-80 flex items-center justify-center bg-background/20 rounded-lg border border-border/30 overflow-hidden">
          {/* Earth */}
          <div className="relative">
            <div className="w-20 h-20 bg-stellar rounded-full shadow-glow-orbital animate-pulse">
              <div className="w-full h-full bg-cosmic rounded-full opacity-60 animate-pulse" />
            </div>
            
            {/* Orbital Paths */}
            {orbitingObjects.map((obj, index) => (
              <div key={index} className="absolute inset-0 flex items-center justify-center">
                {/* Orbital Ring */}
                <div 
                  className={`absolute border border-${obj.color.split('-')[1]}/20 rounded-full`}
                  style={{
                    width: `${obj.distance * 2}px`,
                    height: `${obj.distance * 2}px`,
                  }}
                />
                
                {/* Orbiting Satellite */}
                <div 
                  className="absolute animate-orbit"
                  style={{
                    animationDuration: `${20 / obj.speed}s`,
                    transform: `rotate(${index * 90}deg) translateX(${obj.distance}px) rotate(-${index * 90}deg)`,
                  }}
                >
                  <div className={`relative ${obj.color}`}>
                    <Satellite className="w-4 h-4" />
                    <div className="absolute -top-1 -left-1 w-6 h-6 border border-current rounded-full opacity-30 animate-ping" />
                  </div>
                </div>
              </div>
            ))}
            
            {/* Center Earth Label */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xs font-medium text-foreground/60">Earth</span>
            </div>
          </div>
          
          {/* Legend */}
          <div className="absolute bottom-4 left-4 space-y-2">
            {orbitingObjects.map((obj, index) => (
              <div key={index} className="flex items-center gap-2 text-xs">
                <Satellite className={`w-3 h-3 ${obj.color}`} />
                <span className="text-muted-foreground">{obj.name}</span>
              </div>
            ))}
          </div>
          
          {/* Status Indicator */}
          <div className="absolute top-4 right-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-accent animate-pulse" />
            <span className="text-xs text-accent">Live</span>
          </div>
        </div>
        
        {/* Orbital Data Table */}
        <div className="mt-6 space-y-3">
          <h4 className="text-sm font-medium flex items-center gap-2">
            <Satellite className="w-4 h-4" />
            Tracking Data
          </h4>
          {orbitingObjects.map((obj, index) => (
            <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/10 border border-border/30">
              <div className="flex items-center gap-3">
                <Satellite className={`w-4 h-4 ${obj.color}`} />
                <span className="font-medium">{obj.name}</span>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div>Alt: {(obj.distance * 5).toFixed(0)} km</div>
                <div>Speed: {(obj.speed * 7).toFixed(1)} km/s</div>
                <Badge variant="outline" className="text-xs">
                  Operational
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default OrbitVisualization;
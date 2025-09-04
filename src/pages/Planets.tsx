import SpaceNavigation from "@/components/SpaceNavigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Globe, Thermometer, Wind, Orbit, Moon, Star } from "lucide-react";

const Planets = () => {
  const planets = [
    {
      id: 1,
      name: "Mercury",
      type: "Rocky Planet",
      distanceFromSun: 57.9,
      diameter: 4879,
      temperature: { min: -173, max: 427 },
      atmosphere: "None",
      moons: 0,
      dayLength: "59 Earth days",
      yearLength: "88 Earth days",
      description: "The smallest planet and closest to the Sun"
    },
    {
      id: 2,
      name: "Venus",
      type: "Rocky Planet",
      distanceFromSun: 108.2,
      diameter: 12104,
      temperature: { min: 462, max: 462 },
      atmosphere: "Thick CO2",
      moons: 0,
      dayLength: "243 Earth days",
      yearLength: "225 Earth days",
      description: "The hottest planet with a toxic atmosphere"
    },
    {
      id: 3,
      name: "Earth",
      type: "Rocky Planet",
      distanceFromSun: 149.6,
      diameter: 12756,
      temperature: { min: -89, max: 58 },
      atmosphere: "Nitrogen, Oxygen",
      moons: 1,
      dayLength: "24 hours",
      yearLength: "365 days",
      description: "Our home planet, the only known planet with life"
    },
    {
      id: 4,
      name: "Mars",
      type: "Rocky Planet",
      distanceFromSun: 227.9,
      diameter: 6792,
      temperature: { min: -87, max: -5 },
      atmosphere: "Thin CO2",
      moons: 2,
      dayLength: "24.6 hours",
      yearLength: "687 Earth days",
      description: "The Red Planet, target for human exploration"
    },
    {
      id: 5,
      name: "Jupiter",
      type: "Gas Giant",
      distanceFromSun: 778.5,
      diameter: 142984,
      temperature: { min: -108, max: -108 },
      atmosphere: "Hydrogen, Helium",
      moons: 95,
      dayLength: "9.9 hours",
      yearLength: "12 Earth years",
      description: "The largest planet with a Great Red Spot storm"
    },
    {
      id: 6,
      name: "Saturn",
      type: "Gas Giant",
      distanceFromSun: 1432.0,
      diameter: 120536,
      temperature: { min: -139, max: -139 },
      atmosphere: "Hydrogen, Helium",
      moons: 146,
      dayLength: "10.7 hours",
      yearLength: "29 Earth years",
      description: "Famous for its spectacular ring system"
    }
  ];

  const getPlanetColor = (name: string) => {
    switch (name) {
      case "Mercury": return "bg-gray-500";
      case "Venus": return "bg-yellow-600";
      case "Earth": return "bg-blue-500";
      case "Mars": return "bg-red-500";
      case "Jupiter": return "bg-orange-500";
      case "Saturn": return "bg-yellow-500";
      default: return "bg-purple-500";
    }
  };

  return (
    <div className="min-h-screen bg-nebula">
      <SpaceNavigation />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-stellar bg-clip-text text-transparent mb-2">
            Planetary Data
          </h1>
          <p className="text-muted-foreground">
            Explore detailed information about planets in our solar system
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {planets.map((planet) => (
            <Card key={planet.id} className="bg-card/80 backdrop-blur-sm border-primary/20 hover:border-accent/40 transition-all duration-300 hover:shadow-glow-primary">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className={`w-5 h-5 rounded-full ${getPlanetColor(planet.name)}`} />
                    <CardTitle className="text-lg">{planet.name}</CardTitle>
                  </div>
                  <Badge variant="secondary">{planet.type}</Badge>
                </div>
                <CardDescription>{planet.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-accent" />
                      <span>{planet.distanceFromSun} million km</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Globe className="w-4 h-4 text-accent" />
                      <span>{planet.diameter.toLocaleString()} km</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Moon className="w-4 h-4 text-accent" />
                      <span>{planet.moons} moon{planet.moons !== 1 ? 's' : ''}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Thermometer className="w-4 h-4 text-accent" />
                      <span>{planet.temperature.min}°C to {planet.temperature.max}°C</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Wind className="w-4 h-4 text-accent" />
                      <span>{planet.atmosphere}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Orbit className="w-4 h-4 text-accent" />
                      <span>Day: {planet.dayLength}</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-muted/20 border border-accent/20">
                  <p className="text-sm font-medium text-accent mb-1">Orbital Period</p>
                  <p className="text-sm text-muted-foreground">{planet.yearLength}</p>
                </div>

                <div className="flex space-x-2">
                  <Button className="flex-1" variant="outline" size="sm">
                    View 3D Model
                  </Button>
                  <Button className="flex-1" variant="outline" size="sm">
                    Explore Moons
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Planets;
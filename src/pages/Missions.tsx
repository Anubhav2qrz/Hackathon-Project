import SpaceNavigation from "@/components/SpaceNavigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Rocket, Calendar, Users, Target, MapPin } from "lucide-react";

const Missions = () => {
  const missions = [
    {
      id: 1,
      name: "Artemis III",
      agency: "NASA",
      status: "Active",
      progress: 45,
      launchDate: "2026-09-01",
      destination: "Moon",
      crew: 4,
      description: "Crewed lunar landing mission to establish sustainable presence on the Moon"
    },
    {
      id: 2,
      name: "Mars Sample Return",
      agency: "NASA/ESA",
      status: "Planning",
      progress: 25,
      launchDate: "2028-07-15",
      destination: "Mars",
      crew: 0,
      description: "Retrieve samples collected by Perseverance rover from Mars surface"
    },
    {
      id: 3,
      name: "Europa Clipper",
      agency: "NASA",
      status: "En Route",
      progress: 15,
      launchDate: "2024-10-14",
      destination: "Jupiter's Europa",
      crew: 0,
      description: "Study Europa's subsurface ocean and assess habitability"
    },
    {
      id: 4,
      name: "Gateway Station",
      agency: "NASA/ESA/CSA/JAXA",
      status: "Development",
      progress: 60,
      launchDate: "2025-11-01",
      destination: "Lunar Orbit",
      crew: 0,
      description: "Lunar Gateway space station for deep space exploration"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "bg-green-500";
      case "Planning": return "bg-blue-500";
      case "En Route": return "bg-yellow-500";
      case "Development": return "bg-purple-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-nebula">
      <SpaceNavigation />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-stellar bg-clip-text text-transparent mb-2">
            Space Missions
          </h1>
          <p className="text-muted-foreground">
            Track active and upcoming space missions from agencies worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {missions.map((mission) => (
            <Card key={mission.id} className="bg-card/80 backdrop-blur-sm border-primary/20 hover:border-accent/40 transition-all duration-300 hover:shadow-glow-primary">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Rocket className="w-5 h-5 text-primary" />
                    <CardTitle className="text-lg">{mission.name}</CardTitle>
                  </div>
                  <Badge className={`${getStatusColor(mission.status)} text-white`}>
                    {mission.status}
                  </Badge>
                </div>
                <CardDescription>{mission.agency}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{mission.description}</p>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Mission Progress</span>
                    <span>{mission.progress}%</span>
                  </div>
                  <Progress value={mission.progress} className="h-2" />
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-accent" />
                    <span>Launch: {new Date(mission.launchDate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-accent" />
                    <span>Destination: {mission.destination}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="w-4 h-4 text-accent" />
                    <span>Crew: {mission.crew > 0 ? `${mission.crew} astronauts` : "Unmanned"}</span>
                  </div>
                </div>

                <Button className="w-full mt-4" variant="outline">
                  <Target className="w-4 h-4 mr-2" />
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Missions;
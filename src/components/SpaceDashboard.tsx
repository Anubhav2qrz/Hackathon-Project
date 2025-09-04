import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Satellite, 
  Rocket, 
  Globe, 
  Activity,
  TrendingUp,
  Zap,
  Timer,
  MapPin
} from "lucide-react";

const SpaceDashboard = () => {
  // Mock data for the dashboard
  const activeMissions = [
    { name: "Artemis III", status: "Active", progress: 75, eta: "2026" },
    { name: "Mars Sample Return", status: "Planning", progress: 45, eta: "2028" },
    { name: "Europa Clipper", status: "Transit", progress: 90, eta: "2030" },
    { name: "JWST Operations", status: "Active", progress: 100, eta: "Ongoing" },
  ];

  const satellites = [
    { name: "ISS", altitude: "408 km", status: "Operational" },
    { name: "Hubble", altitude: "547 km", status: "Operational" },
    { name: "Starlink-4829", altitude: "550 km", status: "Active" },
    { name: "GPS III-5", altitude: "20,200 km", status: "Operational" },
  ];

  const spaceStats = {
    activeMissions: 24,
    satellites: 8432,
    countries: 78,
    dataPoints: "2.4M"
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-card/50 border-primary/20 hover:shadow-glow-primary transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Active Missions</CardTitle>
            <Rocket className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{spaceStats.activeMissions}</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="w-3 h-3 mr-1" />
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-accent/20 hover:shadow-glow-accent transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Satellites</CardTitle>
            <Satellite className="w-4 h-4 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{spaceStats.satellites}</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <Activity className="w-3 h-3 mr-1" />
              Currently tracking
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-secondary/20 hover:shadow-glow-orbital transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Countries</CardTitle>
            <Globe className="w-4 h-4 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{spaceStats.countries}</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <Zap className="w-3 h-3 mr-1" />
              Space programs active
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-primary/20 hover:shadow-glow-primary transition-all duration-300">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Data Points</CardTitle>
            <Activity className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{spaceStats.dataPoints}</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="w-3 h-3 mr-1" />
              Live telemetry
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Active Missions */}
        <Card className="bg-card/50 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Rocket className="w-5 h-5 text-primary" />
              Active Missions
            </CardTitle>
            <CardDescription>Current space missions and their progress</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeMissions.map((mission, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{mission.name}</span>
                    <Badge 
                      variant={mission.status === "Active" ? "default" : "secondary"}
                      className={mission.status === "Active" ? "bg-primary" : ""}
                    >
                      {mission.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Timer className="w-3 h-3" />
                    {mission.eta}
                  </div>
                </div>
                <Progress value={mission.progress} className="h-2" />
                <div className="text-xs text-muted-foreground text-right">
                  {mission.progress}% complete
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Satellite Tracking */}
        <Card className="bg-card/50 border-accent/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Satellite className="w-5 h-5 text-accent" />
              Satellite Tracking
            </CardTitle>
            <CardDescription>Currently monitored satellites and their status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {satellites.map((satellite, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/20 border border-border/50">
                <div className="space-y-1">
                  <div className="font-medium">{satellite.name}</div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="w-3 h-3" />
                    {satellite.altitude}
                  </div>
                </div>
                <Badge 
                  variant="secondary"
                  className="bg-accent/10 text-accent border-accent/20"
                >
                  {satellite.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SpaceDashboard;
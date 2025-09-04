import SpaceNavigation from "@/components/SpaceNavigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Satellite, Radio, Battery, Orbit, MapPin, Activity } from "lucide-react";

const Satellites = () => {
  const satellites = [
    {
      id: 1,
      name: "International Space Station",
      type: "Space Station",
      status: "Operational",
      altitude: 408,
      speed: 27580,
      country: "International",
      purpose: "Research Laboratory",
      launchYear: 1998,
      batteryLevel: 85,
      signalStrength: 92
    },
    {
      id: 2,
      name: "Hubble Space Telescope",
      type: "Observatory",
      status: "Operational",
      altitude: 547,
      speed: 27300,
      country: "USA",
      purpose: "Space Observation",
      launchYear: 1990,
      batteryLevel: 78,
      signalStrength: 88
    },
    {
      id: 3,
      name: "Starlink-4682",
      type: "Communication",
      status: "Operational",
      altitude: 550,
      speed: 27200,
      country: "USA",
      purpose: "Internet Services",
      launchYear: 2023,
      batteryLevel: 94,
      signalStrength: 96
    },
    {
      id: 4,
      name: "Sentinel-2A",
      type: "Earth Observation",
      status: "Operational",
      altitude: 786,
      speed: 26400,
      country: "ESA",
      purpose: "Earth Monitoring",
      launchYear: 2015,
      batteryLevel: 71,
      signalStrength: 84
    },
    {
      id: 5,
      name: "GPS Block III-5",
      type: "Navigation",
      status: "Operational",
      altitude: 20200,
      speed: 14000,
      country: "USA",
      purpose: "Global Positioning",
      launchYear: 2022,
      batteryLevel: 89,
      signalStrength: 91
    },
    {
      id: 6,
      name: "GOES-18",
      type: "Weather",
      status: "Operational",
      altitude: 35786,
      speed: 11070,
      country: "USA",
      purpose: "Weather Monitoring",
      launchYear: 2022,
      batteryLevel: 82,
      signalStrength: 87
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Operational": return "bg-green-500";
      case "Maintenance": return "bg-yellow-500";
      case "Inactive": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  const getBatteryColor = (level: number) => {
    if (level >= 80) return "text-green-500";
    if (level >= 60) return "text-yellow-500";
    return "text-red-500";
  };

  return (
    <div className="min-h-screen bg-nebula">
      <SpaceNavigation />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-stellar bg-clip-text text-transparent mb-2">
            Satellite Tracking
          </h1>
          <p className="text-muted-foreground">
            Monitor satellites, space stations, and orbital objects in real-time
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {satellites.map((satellite) => (
            <Card key={satellite.id} className="bg-card/80 backdrop-blur-sm border-primary/20 hover:border-accent/40 transition-all duration-300 hover:shadow-glow-primary">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Satellite className="w-5 h-5 text-primary animate-pulse" />
                    <CardTitle className="text-lg">{satellite.name}</CardTitle>
                  </div>
                  <Badge className={`${getStatusColor(satellite.status)} text-white`}>
                    {satellite.status}
                  </Badge>
                </div>
                <CardDescription>{satellite.type} • {satellite.country}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-accent" />
                      <span>Alt: {satellite.altitude.toLocaleString()} km</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Orbit className="w-4 h-4 text-accent" />
                      <span>Speed: {satellite.speed.toLocaleString()} km/h</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Activity className="w-4 h-4 text-accent" />
                      <span>Launch: {satellite.launchYear}</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Battery className={`w-4 h-4 ${getBatteryColor(satellite.batteryLevel)}`} />
                      <span>Battery: {satellite.batteryLevel}%</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Radio className="w-4 h-4 text-accent" />
                      <span>Signal: {satellite.signalStrength}%</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-muted/20 border border-accent/20">
                  <p className="text-sm font-medium text-accent mb-1">Mission Purpose</p>
                  <p className="text-sm text-muted-foreground">{satellite.purpose}</p>
                </div>

                <div className="flex space-x-2">
                  <Button className="flex-1" variant="outline" size="sm">
                    Track Orbit
                  </Button>
                  <Button className="flex-1" variant="outline" size="sm">
                    View Telemetry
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

export default Satellites;
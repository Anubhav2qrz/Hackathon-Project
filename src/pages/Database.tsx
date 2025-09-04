import SpaceNavigation from "@/components/SpaceNavigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Database as DatabaseIcon, Search, Download, Filter, Table, BarChart3 } from "lucide-react";
import { useState } from "react";

const Database = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const datasets = [
    {
      id: 1,
      name: "NASA Mission Archive",
      type: "Missions",
      records: 2847,
      lastUpdated: "2024-01-15",
      size: "125 MB",
      description: "Complete historical data of NASA space missions from 1958 to present"
    },
    {
      id: 2,
      name: "Satellite Orbital Parameters",
      type: "Satellites",
      records: 15432,
      lastUpdated: "2024-01-14",
      size: "89 MB",
      description: "Real-time orbital elements for active satellites and space debris"
    },
    {
      id: 3,
      name: "Exoplanet Discoveries",
      type: "Planets",
      records: 5634,
      lastUpdated: "2024-01-13",
      size: "67 MB",
      description: "Confirmed exoplanets with detailed characteristics and discovery data"
    },
    {
      id: 4,
      name: "Asteroid Tracking Data",
      type: "Asteroids",
      records: 28974,
      lastUpdated: "2024-01-16",
      size: "234 MB",
      description: "Near-Earth objects and asteroid belt tracking information"
    },
    {
      id: 5,
      name: "Space Weather Events",
      type: "Weather",
      records: 8765,
      lastUpdated: "2024-01-15",
      size: "45 MB",
      description: "Solar flares, geomagnetic storms, and space weather phenomena"
    },
    {
      id: 6,
      name: "Deep Space Network",
      type: "Communication",
      records: 3421,
      lastUpdated: "2024-01-14",
      size: "32 MB",
      description: "Ground station data and deep space communication logs"
    }
  ];

  const apiEndpoints = [
    {
      endpoint: "/api/missions",
      method: "GET",
      description: "Retrieve space mission data",
      example: "/api/missions?year=2024&agency=NASA"
    },
    {
      endpoint: "/api/satellites",
      method: "GET", 
      description: "Get satellite tracking information",
      example: "/api/satellites?type=communication&status=active"
    },
    {
      endpoint: "/api/planets",
      method: "GET",
      description: "Access planetary and exoplanet data",
      example: "/api/planets?habitable=true&distance_max=100"
    },
    {
      endpoint: "/api/asteroids",
      method: "GET",
      description: "Query asteroid and NEO database",
      example: "/api/asteroids?dangerous=true&date_range=30"
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Missions": return "bg-blue-500";
      case "Satellites": return "bg-green-500";
      case "Planets": return "bg-purple-500";
      case "Asteroids": return "bg-orange-500";
      case "Weather": return "bg-red-500";
      case "Communication": return "bg-cyan-500";
      default: return "bg-gray-500";
    }
  };

  const filteredDatasets = datasets.filter(dataset =>
    dataset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    dataset.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-nebula">
      <SpaceNavigation />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-stellar bg-clip-text text-transparent mb-2">
            Space Database
          </h1>
          <p className="text-muted-foreground">
            Access comprehensive space datasets and API endpoints for research and development
          </p>
        </div>

        <Tabs defaultValue="datasets" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="datasets" className="flex items-center space-x-2">
              <Table className="w-4 h-4" />
              <span>Datasets</span>
            </TabsTrigger>
            <TabsTrigger value="api" className="flex items-center space-x-2">
              <DatabaseIcon className="w-4 h-4" />
              <span>API Endpoints</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4" />
              <span>Analytics</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="datasets" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search datasets..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" className="flex items-center space-x-2">
                <Filter className="w-4 h-4" />
                <span>Filter</span>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDatasets.map((dataset) => (
                <Card key={dataset.id} className="bg-card/80 backdrop-blur-sm border-primary/20 hover:border-accent/40 transition-all duration-300 hover:shadow-glow-primary">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{dataset.name}</CardTitle>
                      <Badge className={`${getTypeColor(dataset.type)} text-white`}>
                        {dataset.type}
                      </Badge>
                    </div>
                    <CardDescription>{dataset.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="font-medium text-accent">Records</p>
                        <p className="text-muted-foreground">{dataset.records.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="font-medium text-accent">Size</p>
                        <p className="text-muted-foreground">{dataset.size}</p>
                      </div>
                    </div>
                    
                    <div>
                      <p className="font-medium text-accent text-sm">Last Updated</p>
                      <p className="text-muted-foreground text-sm">{new Date(dataset.lastUpdated).toLocaleDateString()}</p>
                    </div>

                    <div className="flex space-x-2">
                      <Button className="flex-1" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Export CSV
                      </Button>
                      <Button variant="outline" className="flex-1" size="sm">
                        View Schema
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="api" className="space-y-6">
            <div className="grid gap-6">
              {apiEndpoints.map((api, index) => (
                <Card key={index} className="bg-card/80 backdrop-blur-sm border-primary/20">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="flex items-center space-x-2">
                        <Badge variant="secondary" className="text-xs font-mono">
                          {api.method}
                        </Badge>
                        <code className="text-sm bg-muted px-2 py-1 rounded">{api.endpoint}</code>
                      </CardTitle>
                    </div>
                    <CardDescription>{api.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <p className="font-medium text-accent text-sm mb-1">Example Usage:</p>
                        <code className="block bg-muted/50 p-3 rounded text-sm border">
                          {api.example}
                        </code>
                      </div>
                      <Button variant="outline" size="sm">
                        Test API
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Total Records</p>
                      <p className="text-2xl font-bold">65,073</p>
                    </div>
                    <DatabaseIcon className="w-8 h-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">API Calls Today</p>
                      <p className="text-2xl font-bold">1,247</p>
                    </div>
                    <BarChart3 className="w-8 h-8 text-accent" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Data Sources</p>
                      <p className="text-2xl font-bold">24</p>
                    </div>
                    <Table className="w-8 h-8 text-secondary" />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/80 backdrop-blur-sm border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Storage Used</p>
                      <p className="text-2xl font-bold">592 MB</p>
                    </div>
                    <Download className="w-8 h-8 text-primary" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Database;
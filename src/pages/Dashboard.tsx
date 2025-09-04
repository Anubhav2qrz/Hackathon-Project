import SpaceNavigation from "@/components/SpaceNavigation";
import SpaceDashboard from "@/components/SpaceDashboard";
import OrbitVisualization from "@/components/OrbitVisualization";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-nebula">
      <SpaceNavigation />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-stellar bg-clip-text text-transparent mb-2">
            Mission Control Dashboard
          </h1>
          <p className="text-muted-foreground">
            Real-time space data monitoring and visualization
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <SpaceDashboard />
          </div>
          <div className="lg:col-span-1">
            <OrbitVisualization />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
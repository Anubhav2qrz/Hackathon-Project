import SpaceHero from "@/components/SpaceHero";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      <SpaceHero />
      
      {/* Call to Action to navigate to dashboard */}
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Ready to Explore Space Data?</h2>
          <p className="text-muted-foreground mb-8">
            Access comprehensive space missions, satellite tracking, and astronomical data visualization tools.
          </p>
          <button
            onClick={() => navigate("/dashboard")}
            className="bg-cosmic text-primary-foreground px-8 py-3 rounded-lg shadow-glow-primary hover:shadow-glow-orbital transition-all duration-300 font-semibold"
          >
            Enter Mission Control
          </button>
        </div>
      </div>
    </div>
  );
};

export default Index;

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  Satellite, 
  Globe, 
  BarChart3, 
  Rocket, 
  Database, 
  Settings,
  Search,
  Menu
} from "lucide-react";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const SpaceNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeSection, setActiveSection] = useState("dashboard");

  const navigationItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3, path: "/dashboard" },
    { id: "missions", label: "Missions", icon: Rocket, path: "/missions" },
    { id: "satellites", label: "Satellites", icon: Satellite, path: "/satellites" },
    { id: "planets", label: "Planets", icon: Globe, path: "/planets" },
    { id: "database", label: "Database", icon: Database, path: "/database" },
  ];

  const handleNavigation = (item: typeof navigationItems[0]) => {
    setActiveSection(item.id);
    navigate(item.path);
  };

  return (
    <nav className="bg-card/90 backdrop-blur-sm border-b border-border/50 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Satellite className="w-8 h-8 text-primary" />
              <div className="absolute inset-0 w-8 h-8 border border-accent/30 rounded-full animate-pulse" />
            </div>
            <span className="text-xl font-bold bg-stellar bg-clip-text text-transparent">
              SpaceDataHub
            </span>
          </div>

          {/* Navigation Items */}
          <div className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              return (
                <Button
                  key={item.id}
                  variant={activeSection === item.id ? "default" : "ghost"}
                  size="sm"
                  className={`transition-all duration-200 ${
                    activeSection === item.id 
                      ? "bg-primary shadow-glow-primary" 
                      : "hover:bg-accent/10 hover:text-accent"
                  }`}
                  onClick={() => handleNavigation(item)}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {item.label}
                </Button>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="hover:bg-accent/10 hover:text-accent">
              <Search className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="hover:bg-accent/10 hover:text-accent">
              <Settings className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="md:hidden hover:bg-accent/10 hover:text-accent">
              <Menu className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default SpaceNavigation;
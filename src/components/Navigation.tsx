import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

export const Navigation = () => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-primary">
            Smart Parking
          </Link>
          
          <div className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className={`hover:text-primary transition-colors ${isActive('/') ? 'text-primary font-medium' : 'text-muted-foreground'}`}
            >
              Home
            </Link>
            <Link 
              to="/features" 
              className={`hover:text-primary transition-colors ${isActive('/features') ? 'text-primary font-medium' : 'text-muted-foreground'}`}
            >
              Features
            </Link>
            <Link 
              to="/booking" 
              className={`hover:text-primary transition-colors ${isActive('/booking') ? 'text-primary font-medium' : 'text-muted-foreground'}`}
            >
              Book Parking
            </Link>
            <Link 
              to="/admin" 
              className={`hover:text-primary transition-colors ${isActive('/admin') ? 'text-primary font-medium' : 'text-muted-foreground'}`}
            >
              Admin
            </Link>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button asChild variant="ghost" size="sm">
              <Link to="/booking">Book Now</Link>
            </Button>
            <Button asChild variant="default" size="sm">
              <Link to="/admin">Dashboard</Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};
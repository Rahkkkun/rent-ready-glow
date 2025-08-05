import { Car, Menu, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Navigation = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Car className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold">RentFlow</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8">
          <a href="#cars" className="text-foreground hover:text-primary transition-colors">
            Browse Cars
          </a>
          <a href="#how-it-works" className="text-foreground hover:text-primary transition-colors">
            How It Works
          </a>
          <a href="#reviews" className="text-foreground hover:text-primary transition-colors">
            Reviews
          </a>
          <a href="#contact" className="text-foreground hover:text-primary transition-colors">
            Contact
          </a>
        </div>

        <div className="flex items-center space-x-4">
          
          <Link to="/list-car">
            <Button size="sm" className="bg-accent-gradient">
              List Your Car
            </Button>
          </Link>
          <Button variant="ghost" size="sm" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
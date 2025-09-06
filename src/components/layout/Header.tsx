import { Button } from "@/components/ui/button";
import { Brain } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

interface HeaderProps {
  variant?: "landing" | "app";
}

export const Header = ({ variant = "landing" }: HeaderProps) => {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-card-border bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 focus-ring rounded-md p-1">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-hero">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold gradient-text">Synapse AI</span>
        </Link>

        {variant === "landing" ? (
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              onClick={() => navigate("/login")}
              className="focus-ring"
            >
              Login
            </Button>
            <Button 
              onClick={() => navigate("/signup")}
              className="bg-gradient-hero text-white hover:opacity-90 focus-ring"
            >
              Sign Up
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Button 
              variant="outline" 
              onClick={() => navigate("/")}
              className="focus-ring"
            >
              Back to Home
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};
import { Link } from "react-router-dom";
import { Brain, Mail, Phone, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-card-border bg-card-soft/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-hero">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">Synapse AI</span>
            </div>
            <p className="text-sm text-foreground-muted">
              Organize your studies with AI-powered tools designed for CEFET-MG students.
            </p>
          </div>

          {/* Product Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Product</h3>
            <div className="flex flex-col space-y-2">
              <Link to="/features" className="text-sm text-foreground-muted hover:text-primary transition-colors">
                Features
              </Link>
              <Link to="/pricing" className="text-sm text-foreground-muted hover:text-primary transition-colors">
                Pricing
              </Link>
              <Link to="/help" className="text-sm text-foreground-muted hover:text-primary transition-colors">
                Help Center
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold">Contact</h3>
            <div className="flex flex-col space-y-3">
              <div className="flex items-center gap-2 text-sm text-foreground-muted">
                <Mail className="h-4 w-4" />
                support@synapseai.edu
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground-muted">
                <Phone className="h-4 w-4" />
                (31) 3319-7000
              </div>
              <div className="flex items-center gap-2 text-sm text-foreground-muted">
                <MapPin className="h-4 w-4" />
                CEFET-MG, Belo Horizonte
              </div>
            </div>
          </div>

          {/* Legal Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Legal</h3>
            <div className="flex flex-col space-y-2">
              <Link to="/privacy" className="text-sm text-foreground-muted hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-sm text-foreground-muted hover:text-primary transition-colors">
                Terms of Service
              </Link>
              <Link to="/cookies" className="text-sm text-foreground-muted hover:text-primary transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-card-border pt-8 text-center text-sm text-foreground-muted">
          <p>&copy; 2024 Synapse AI. All rights reserved. Built for CEFET-MG students.</p>
        </div>
      </div>
    </footer>
  );
};
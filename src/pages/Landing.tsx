import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { 
  Calendar, 
  BookOpen, 
  Brain, 
  Bell, 
  Users, 
  ChevronRight,
  CheckCircle,
  Star
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

const benefits = [
  {
    icon: Calendar,
    title: "Smart Calendar",
    description: "AI-powered scheduling that adapts to your study patterns and deadlines."
  },
  {
    icon: BookOpen,
    title: "Organized Notes",
    description: "Keep all your study materials organized by subject with smart categorization."
  },
  {
    icon: Brain,
    title: "AI Flashcards",
    description: "Generate flashcards automatically from your notes and study more efficiently."
  },
  {
    icon: Bell,
    title: "Smart Reminders",
    description: "Never miss an assignment or exam with intelligent notification system."
  }
];

const features = [
  "Course schedule management",
  "Assessment tracking",
  "Interactive calendar",
  "Content repository",
  "AI-powered study tools",
  "Progress analytics"
];

const testimonials = [
  {
    name: "Maria Silva",
    course: "Engenharia Elétrica",
    text: "Synapse AI transformed how I organize my studies. My grades improved significantly!",
    rating: 5
  },
  {
    name: "João Santos", 
    course: "Ciência da Computação",
    text: "The AI flashcards feature is incredible. It saves me hours of manual work.",
    rating: 5
  }
];

export const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Header variant="landing" />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-10" />
        <div className="container mx-auto px-4 py-20">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold leading-tight lg:text-6xl">
                  Organize your studies with{" "}
                  <span className="gradient-text">Synapse AI</span>
                </h1>
                <p className="text-lg text-foreground-muted lg:text-xl">
                  The ultimate study organization platform designed specifically for CEFET-MG students. 
                  Boost your academic performance with AI-powered tools.
                </p>
              </div>
              
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button 
                  size="lg" 
                  onClick={() => navigate("/signup")}
                  className="bg-gradient-hero text-white hover:opacity-90 focus-ring floating"
                >
                  Get Started
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={() => navigate("/login")}
                  className="focus-ring floating"
                >
                  Sign In
                </Button>
              </div>

              <div className="flex items-center gap-4 text-sm text-foreground-muted">
                <div className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-success" />
                  Free to start
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-success" />
                  Made for CEFET-MG
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-success" />
                  No credit card required
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-hero opacity-20 blur-2xl rounded-3xl" />
              <img
                src={heroImage}
                alt="Synapse AI Dashboard Preview"
                className="relative rounded-2xl shadow-large"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold lg:text-4xl">
              Everything you need to <span className="gradient-text">excel</span>
            </h2>
            <p className="text-lg text-foreground-muted max-w-2xl mx-auto">
              Powerful features designed to help CEFET-MG students stay organized and achieve better results.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <Card key={benefit.title} className="glass-card floating focus-ring">
                <CardContent className="p-6 text-center space-y-4">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary-muted">
                    <benefit.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">{benefit.title}</h3>
                  <p className="text-sm text-foreground-muted">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features List */}
      <section className="py-20 bg-card-soft/30">
        <div className="container mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold lg:text-4xl">
                  Built for <span className="gradient-text">student success</span>
                </h2>
                <p className="text-lg text-foreground-muted">
                  Every feature is designed with the unique needs of CEFET-MG students in mind.
                </p>
              </div>

              <div className="grid gap-3">
                {features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-success flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {testimonials.map((testimonial) => (
                <Card key={testimonial.name} className="glass-card">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-warning text-warning" />
                      ))}
                    </div>
                    <p className="text-foreground-muted mb-4">"{testimonial.text}"</p>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-foreground-muted">{testimonial.course}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="glass-card bg-gradient-accent border-none">
            <CardContent className="p-12 text-center space-y-6">
              <h2 className="text-3xl font-bold lg:text-4xl">
                Ready to transform your studies?
              </h2>
              <p className="text-lg text-foreground-muted max-w-2xl mx-auto">
                Join hundreds of CEFET-MG students who are already using Synapse AI to achieve better results.
              </p>
              
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Button 
                  size="lg" 
                  onClick={() => navigate("/signup")}
                  className="bg-gradient-hero text-white hover:opacity-90 focus-ring floating"
                >
                  Start Free Today
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

              <div className="flex items-center justify-center gap-6 text-sm text-foreground-muted">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  500+ students
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-warning text-warning" />
                  4.9/5 rating
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};
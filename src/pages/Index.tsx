import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import parkingHero from "@/assets/parking-hero.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${parkingHero})` }}
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-80" />
        
        <div className="relative z-10 container mx-auto px-6 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            AI-Powered Smart Parking<br />
            Management System
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-white/90">
            for Mahakumbh 2028
          </p>
          <p className="text-lg mb-8 text-white/80 max-w-2xl mx-auto">
            Smart Mobility & Access Management Hackathon Project – Team Diamond
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="hero" size="lg">
              <Link to="/booking">Register for Parking</Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link to="/admin">Admin Dashboard</Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* Quick Features Preview */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Smart Parking Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience seamless parking with AI-powered slot management, QR-based entry, and real-time monitoring.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="shadow-secondary hover:shadow-primary transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl text-white">📱</span>
                </div>
                <h3 className="text-xl font-semibold mb-4">QR-Based Entry</h3>
                <p className="text-muted-foreground">Secure and contactless entry with QR code verification at parking gates.</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-secondary hover:shadow-primary transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl text-white">🤖</span>
                </div>
                <h3 className="text-xl font-semibold mb-4">AI Slot Management</h3>
                <p className="text-muted-foreground">Intelligent allocation and optimization of parking slots in real-time.</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-secondary hover:shadow-primary transition-shadow duration-300">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl text-white">📊</span>
                </div>
                <h3 className="text-xl font-semibold mb-4">Live Analytics</h3>
                <p className="text-muted-foreground">Real-time monitoring and comprehensive analytics dashboard.</p>
              </CardContent>
            </Card>
          </div>
          
          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
              <Link to="/features">View All Features</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
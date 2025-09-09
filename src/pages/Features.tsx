import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Features = () => {
  const features = [
    {
      icon: "🗺️",
      title: "Digital Parking Layout",
      description: "Interactive digital maps showing real-time parking availability across all zones with color-coded status indicators.",
      details: ["Zone-based organization", "Visual slot indicators", "Real-time updates", "Mobile-optimized interface"]
    },
    {
      icon: "📅",
      title: "Pre-booking System",
      description: "Advanced booking system allowing users to reserve parking slots ahead of time with flexible time slot selection.",
      details: ["Time slot selection", "Zone preference", "Vehicle type support", "Instant confirmation"]
    },
    {
      icon: "🤖",
      title: "AI Slot Management",
      description: "Intelligent algorithms optimize parking allocation based on vehicle size, duration, and zone capacity.",
      details: ["Smart allocation", "Predictive analysis", "Load balancing", "Auto-optimization"]
    },
    {
      icon: "📡",
      title: "Live Monitoring",
      description: "Real-time monitoring system tracking entry, exit, and occupancy status across all parking zones.",
      details: ["Real-time tracking", "Occupancy monitoring", "Entry/exit logs", "Status notifications"]
    },
    {
      icon: "🧭",
      title: "Navigation Support",
      description: "Integrated navigation assistance guiding users directly to their assigned parking slots.",
      details: ["Turn-by-turn directions", "Google Maps integration", "Offline support", "Walking directions"]
    },
    {
      icon: "📊",
      title: "Analytics Dashboard",
      description: "Comprehensive analytics providing insights into parking patterns, utilization rates, and operational efficiency.",
      details: ["Usage statistics", "Revenue tracking", "Performance metrics", "Predictive insights"]
    },
    {
      icon: "📱",
      title: "QR-based Secure Entry",
      description: "Contactless entry system using QR codes for secure and efficient vehicle access control.",
      details: ["Contactless entry", "Secure authentication", "Time-limited codes", "Instant verification"]
    },
    {
      icon: "⚡",
      title: "Real-time Notifications",
      description: "Instant notifications for booking confirmations, slot assignments, and time-sensitive alerts.",
      details: ["Booking confirmations", "Time reminders", "Status updates", "Emergency alerts"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Advanced Parking Features
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover the comprehensive suite of features that make our AI-powered parking management system 
              the perfect solution for Mahakumbh 2028's massive scale requirements.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => (
              <Card key={index} className="shadow-secondary hover:shadow-primary transition-all duration-300 transform hover:-translate-y-1">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl">{feature.icon}</span>
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{feature.description}</p>
                  <ul className="space-y-2">
                    {feature.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-center text-sm">
                        <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center bg-gradient-primary rounded-2xl p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">Ready to Experience Smart Parking?</h2>
            <p className="text-xl mb-8 text-white/90">
              Join thousands of users who trust our AI-powered parking management system.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="secondary" size="lg">
                <Link to="/booking">Book Your Slot Now</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-white/10 border-white/30 text-white hover:bg-white/20">
                <Link to="/admin">View Demo Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
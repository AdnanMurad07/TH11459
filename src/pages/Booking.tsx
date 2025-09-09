import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const Booking = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    vehicleNo: "",
    vehicleType: "",
    timeSlot: "",
    zone: ""
  });

  const zones = [
    { id: "zone-a", name: "Zone A - Main Entrance", available: 45 },
    { id: "zone-b", name: "Zone B - North Gate", available: 23 },
    { id: "zone-c", name: "Zone C - East Gate", available: 67 },
    { id: "zone-d", name: "Zone D - VIP Area", available: 12 }
  ];

  const timeSlots = [
    "06:00 - 08:00", "08:00 - 10:00", "10:00 - 12:00",
    "12:00 - 14:00", "14:00 - 16:00", "16:00 - 18:00",
    "18:00 - 20:00", "20:00 - 22:00"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.vehicleNo || !formData.vehicleType || !formData.timeSlot || !formData.zone) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    // Generate booking data
    const bookingId = `PK${Date.now().toString().slice(-6)}`;
    const selectedZone = zones.find(z => z.id === formData.zone);
    const assignedSlot = Math.floor(Math.random() * 100) + 1;
    
    const bookingData = {
      bookingId,
      ...formData,
      zoneName: selectedZone?.name,
      assignedSlot,
      qrData: JSON.stringify({
        bookingId,
        zone: formData.zone,
        slot: assignedSlot,
        time: formData.timeSlot,
        vehicle: formData.vehicleNo
      }),
      timestamp: Date.now()
    };

    // Store booking data
    localStorage.setItem('currentBooking', JSON.stringify(bookingData));
    
    // Store in bookings list
    const existingBookings = JSON.parse(localStorage.getItem('parkingBookings') || '[]');
    existingBookings.push(bookingData);
    localStorage.setItem('parkingBookings', JSON.stringify(existingBookings));

    toast({
      title: "Booking Successful!",
      description: `Slot ${assignedSlot} assigned in ${selectedZone?.name}`,
      variant: "default"
    });

    navigate('/booking-confirmation');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Register for Parking</h1>
            <p className="text-xl text-muted-foreground">
              Book your parking slot for Mahakumbh 2028
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Booking Form */}
            <Card className="shadow-secondary">
              <CardHeader>
                <CardTitle>Booking Details</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="vehicleNo">Vehicle Number *</Label>
                    <Input
                      id="vehicleNo"
                      value={formData.vehicleNo}
                      onChange={(e) => setFormData({...formData, vehicleNo: e.target.value.toUpperCase()})}
                      placeholder="e.g., UP 32 AB 1234"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="vehicleType">Vehicle Type *</Label>
                    <Select 
                      value={formData.vehicleType} 
                      onValueChange={(value) => setFormData({...formData, vehicleType: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select vehicle type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="car">Car</SelectItem>
                        <SelectItem value="suv">SUV</SelectItem>
                        <SelectItem value="van">Van</SelectItem>
                        <SelectItem value="bus">Bus</SelectItem>
                        <SelectItem value="motorcycle">Motorcycle</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="timeSlot">Time Slot *</Label>
                    <Select 
                      value={formData.timeSlot} 
                      onValueChange={(value) => setFormData({...formData, timeSlot: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select time slot" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((slot) => (
                          <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="zone">Preferred Zone *</Label>
                    <Select 
                      value={formData.zone} 
                      onValueChange={(value) => setFormData({...formData, zone: value})}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select parking zone" />
                      </SelectTrigger>
                      <SelectContent>
                        {zones.map((zone) => (
                          <SelectItem key={zone.id} value={zone.id}>
                            {zone.name} ({zone.available} slots available)
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <Button type="submit" variant="hero" className="w-full" size="lg">
                    Book Parking Slot
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Zone Information */}
            <div className="space-y-6">
              <Card className="shadow-secondary">
                <CardHeader>
                  <CardTitle>Available Zones</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {zones.map((zone) => (
                      <div 
                        key={zone.id} 
                        className={`p-4 rounded-lg border-2 transition-colors ${
                          formData.zone === zone.id 
                            ? 'border-primary bg-primary/5' 
                            : 'border-border hover:border-primary/50'
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <h3 className="font-semibold">{zone.name}</h3>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                            zone.available > 30 
                              ? 'bg-success text-success-foreground' 
                              : zone.available > 10 
                              ? 'bg-warning text-warning-foreground'
                              : 'bg-danger text-danger-foreground'
                          }`}>
                            {zone.available} available
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-secondary bg-gradient-primary text-white">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Important Notes</h3>
                  <ul className="space-y-2 text-sm text-white/90">
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mr-3 mt-2 flex-shrink-0"></span>
                      QR code must be scanned within 15 minutes of your slot time
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mr-3 mt-2 flex-shrink-0"></span>
                      Late arrivals will result in automatic booking cancellation
                    </li>
                    <li className="flex items-start">
                      <span className="w-2 h-2 bg-white rounded-full mr-3 mt-2 flex-shrink-0"></span>
                      Navigation assistance available after successful booking
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
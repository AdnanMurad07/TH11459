import { useState, useEffect } from "react";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

interface ParkingSlot {
  id: number;
  status: 'free' | 'occupied' | 'reserved';
  bookingId?: string;
  vehicle?: string;
  timeSlot?: string;
}

interface ZoneData {
  id: string;
  name: string;
  totalSlots: number;
  slots: ParkingSlot[];
}

const AdminDashboard = () => {
  const { toast } = useToast();
  const [qrInput, setQrInput] = useState("");
  const [zones, setZones] = useState<ZoneData[]>([]);
  const [stats, setStats] = useState({
    totalSlots: 0,
    occupiedSlots: 0,
    reservedSlots: 0,
    availableSlots: 0
  });

  // Initialize zones and mock data
  useEffect(() => {
    const initializeZones = () => {
      const zoneConfigs = [
        { id: "zone-a", name: "Zone A - Main Entrance", totalSlots: 50 },
        { id: "zone-b", name: "Zone B - North Gate", totalSlots: 40 },
        { id: "zone-c", name: "Zone C - East Gate", totalSlots: 60 },
        { id: "zone-d", name: "Zone D - VIP Area", totalSlots: 30 }
      ];

      const initialZones = zoneConfigs.map(config => ({
        ...config,
        slots: Array.from({ length: config.totalSlots }, (_, i) => ({
          id: i + 1,
          status: (Math.random() > 0.7 ? 'occupied' : Math.random() > 0.5 ? 'reserved' : 'free') as 'free' | 'occupied' | 'reserved'
        }))
      }));

      setZones(initialZones);
    };

    initializeZones();
  }, []);

  // Calculate stats
  useEffect(() => {
    const totalSlots = zones.reduce((sum, zone) => sum + zone.totalSlots, 0);
    const occupiedSlots = zones.reduce((sum, zone) => 
      sum + zone.slots.filter(slot => slot.status === 'occupied').length, 0);
    const reservedSlots = zones.reduce((sum, zone) => 
      sum + zone.slots.filter(slot => slot.status === 'reserved').length, 0);
    const availableSlots = totalSlots - occupiedSlots - reservedSlots;

    setStats({ totalSlots, occupiedSlots, reservedSlots, availableSlots });
  }, [zones]);

  const handleQRVerification = () => {
    if (!qrInput.trim()) {
      toast({
        title: "Invalid QR Code",
        description: "Please enter a valid QR code.",
        variant: "destructive"
      });
      return;
    }

    try {
      const qrData = JSON.parse(qrInput);
      const { bookingId, zone, slot } = qrData;

      // Find and update the slot
      setZones(prev => prev.map(z => {
        if (z.id === zone) {
          return {
            ...z,
            slots: z.slots.map(s => 
              s.id === parseInt(slot) 
                ? { ...s, status: 'occupied' as const, bookingId }
                : s
            )
          };
        }
        return z;
      }));

      toast({
        title: "Entry Verified",
        description: `Vehicle granted access to ${zone.toUpperCase()} - Slot #${slot}`,
        variant: "default"
      });

      setQrInput("");
    } catch (error) {
      toast({
        title: "Invalid QR Code",
        description: "Could not parse QR code data.",
        variant: "destructive"
      });
    }
  };

  const getSlotColor = (status: string) => {
    switch (status) {
      case 'free': return 'bg-success hover:bg-success/80';
      case 'occupied': return 'bg-danger hover:bg-danger/80';
      case 'reserved': return 'bg-warning hover:bg-warning/80';
      default: return 'bg-muted';
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      free: 'bg-success text-success-foreground',
      occupied: 'bg-danger text-danger-foreground',
      reserved: 'bg-warning text-warning-foreground'
    };
    return variants[status as keyof typeof variants] || 'bg-muted';
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
              <p className="text-xl text-muted-foreground">Smart Parking Management System</p>
            </div>
            <Button asChild variant="outline">
              <Link to="/analytics">View Analytics</Link>
            </Button>
          </div>

          {/* Overview Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="shadow-secondary">
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-bold text-primary">{stats.totalSlots}</h3>
                <p className="text-muted-foreground">Total Slots</p>
              </CardContent>
            </Card>
            <Card className="shadow-secondary">
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-bold text-danger">{stats.occupiedSlots}</h3>
                <p className="text-muted-foreground">Occupied</p>
              </CardContent>
            </Card>
            <Card className="shadow-secondary">
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-bold text-warning">{stats.reservedSlots}</h3>
                <p className="text-muted-foreground">Reserved</p>
              </CardContent>
            </Card>
            <Card className="shadow-secondary">
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-bold text-success">{stats.availableSlots}</h3>
                <p className="text-muted-foreground">Available</p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="zones" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="zones">Zone Management</TabsTrigger>
              <TabsTrigger value="qr-verification">QR Verification</TabsTrigger>
            </TabsList>

            <TabsContent value="zones" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {zones.map((zone) => (
                  <Card key={zone.id} className="shadow-secondary">
                    <CardHeader>
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-lg">{zone.name}</CardTitle>
                        <div className="flex space-x-2">
                          <Badge className={getStatusBadge('free')}>
                            {zone.slots.filter(s => s.status === 'free').length} Free
                          </Badge>
                          <Badge className={getStatusBadge('reserved')}>
                            {zone.slots.filter(s => s.status === 'reserved').length} Reserved
                          </Badge>
                          <Badge className={getStatusBadge('occupied')}>
                            {zone.slots.filter(s => s.status === 'occupied').length} Occupied
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-10 gap-1">
                        {zone.slots.map((slot) => (
                          <div
                            key={slot.id}
                            className={`
                              w-8 h-8 rounded text-xs flex items-center justify-center text-white font-medium
                              transition-colors cursor-pointer ${getSlotColor(slot.status)}
                            `}
                            title={`Slot ${slot.id} - ${slot.status}`}
                          >
                            {slot.id}
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 flex justify-between text-sm text-muted-foreground">
                        <span>🟢 Free</span>
                        <span>🟡 Reserved</span>
                        <span>🔴 Occupied</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="qr-verification">
              <Card className="shadow-secondary max-w-2xl mx-auto">
                <CardHeader>
                  <CardTitle>QR Code Verification</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <p className="text-muted-foreground mb-4">
                      Scan or enter QR code data to verify entry and update slot status.
                    </p>
                    
                    <div className="flex space-x-4">
                      <Input
                        placeholder="Paste QR code data here..."
                        value={qrInput}
                        onChange={(e) => setQrInput(e.target.value)}
                        className="flex-1"
                      />
                      <Button onClick={handleQRVerification} variant="success">
                        Verify Entry
                      </Button>
                    </div>
                  </div>

                  <div className="bg-muted/30 p-4 rounded-lg">
                    <h4 className="font-semibold mb-2">Sample QR Code for Testing:</h4>
                    <code className="text-sm bg-background p-2 rounded block">
                      {`{"bookingId":"PK123456","zone":"zone-a","slot":15,"time":"10:00 - 12:00","vehicle":"UP 32 AB 1234"}`}
                    </code>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold">Recent Verifications:</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-3 bg-success/10 rounded">
                        <span className="text-sm">Zone A - Slot #23</span>
                        <span className="text-xs text-muted-foreground">2 mins ago</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-success/10 rounded">
                        <span className="text-sm">Zone C - Slot #45</span>
                        <span className="text-xs text-muted-foreground">5 mins ago</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
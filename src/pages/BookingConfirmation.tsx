import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { QRCodeSVG } from "qrcode.react";

interface BookingData {
  bookingId: string;
  name: string;
  vehicleNo: string;
  vehicleType: string;
  timeSlot: string;
  zone: string;
  zoneName: string;
  assignedSlot: number;
  qrData: string;
  timestamp: number;
}

const BookingConfirmation = () => {
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState<BookingData | null>(null);

  useEffect(() => {
    const currentBooking = localStorage.getItem('currentBooking');
    if (currentBooking) {
      setBookingData(JSON.parse(currentBooking));
    } else {
      navigate('/booking');
    }
  }, [navigate]);

  if (!bookingData) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-24 flex items-center justify-center">
          <Card>
            <CardContent className="p-8 text-center">
              <p>Loading booking details...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const handleGetDirections = () => {
    const destination = encodeURIComponent(`${bookingData.zoneName}, Mahakumbh 2028, Prayagraj`);
    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
    window.open(googleMapsUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-2xl text-white">✓</span>
            </div>
            <h1 className="text-4xl font-bold mb-4">Booking Confirmed!</h1>
            <p className="text-xl text-muted-foreground">
              Your parking slot has been successfully reserved
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Booking Details */}
            <Card className="shadow-secondary">
              <CardHeader>
                <CardTitle>Booking Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Booking ID</p>
                    <p className="font-semibold text-lg">{bookingData.bookingId}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Name</p>
                    <p className="font-semibold">{bookingData.name}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Vehicle Number</p>
                    <p className="font-semibold">{bookingData.vehicleNo}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Vehicle Type</p>
                    <p className="font-semibold capitalize">{bookingData.vehicleType}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Time Slot</p>
                    <p className="font-semibold">{bookingData.timeSlot}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Assigned Zone</p>
                    <p className="font-semibold">{bookingData.zoneName}</p>
                  </div>
                </div>

                <div className="bg-gradient-primary p-4 rounded-lg text-white">
                  <div className="text-center">
                    <p className="text-sm text-white/80">Assigned Slot</p>
                    <p className="text-3xl font-bold">#{bookingData.assignedSlot}</p>
                  </div>
                </div>

                <Button onClick={handleGetDirections} variant="success" className="w-full" size="lg">
                  Get Navigation Directions
                </Button>
              </CardContent>
            </Card>

            {/* QR Code */}
            <Card className="shadow-secondary">
              <CardHeader>
                <CardTitle>Entry QR Code</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="bg-white p-8 rounded-lg inline-block mb-6 shadow-secondary">
                  <QRCodeSVG 
                    value={bookingData.qrData}
                    size={200}
                    level="H"
                    includeMargin={true}
                  />
                </div>
                
                <div className="bg-warning/10 border border-warning p-4 rounded-lg mb-6">
                  <p className="text-warning-foreground font-semibold mb-2">⚠️ Important Notice</p>
                  <p className="text-sm text-muted-foreground">
                    Must scan at entry within 15 minutes of your slot time ({bookingData.timeSlot}).
                    Late arrivals will result in automatic cancellation.
                  </p>
                </div>

                <div className="space-y-3">
                  <Button variant="outline" className="w-full">
                    Download QR Code
                  </Button>
                  <Button variant="ghost" className="w-full">
                    Share Booking Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Actions */}
          <div className="mt-12 text-center space-x-4">
            <Button asChild variant="hero">
              <Link to="/booking">Book Another Slot</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;
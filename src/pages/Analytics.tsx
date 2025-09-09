import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const Analytics = () => {
  // Mock data for charts
  const hourlyData = [
    { hour: '06:00', entries: 45, exits: 12 },
    { hour: '08:00', entries: 120, exits: 35 },
    { hour: '10:00', entries: 200, exits: 80 },
    { hour: '12:00', entries: 150, exits: 120 },
    { hour: '14:00', entries: 180, exits: 100 },
    { hour: '16:00', entries: 220, exits: 160 },
    { hour: '18:00', entries: 95, exits: 200 },
    { hour: '20:00', entries: 60, exits: 180 }
  ];

  const utilizationData = [
    { zone: 'Zone A', utilization: 85 },
    { zone: 'Zone B', utilization: 92 },
    { zone: 'Zone C', utilization: 78 },
    { zone: 'Zone D', utilization: 95 }
  ];

  const vehicleTypeData = [
    { type: 'Cars', value: 65, color: '#3b82f6' },
    { type: 'SUVs', value: 20, color: '#10b981' },
    { type: 'Vans', value: 10, color: '#f59e0b' },
    { type: 'Buses', value: 3, color: '#ef4444' },
    { type: 'Motorcycles', value: 2, color: '#8b5cf6' }
  ];

  const revenueData = [
    { day: 'Mon', revenue: 12500 },
    { day: 'Tue', revenue: 15600 },
    { day: 'Wed', revenue: 18200 },
    { day: 'Thu', revenue: 14800 },
    { day: 'Fri', revenue: 22100 },
    { day: 'Sat', revenue: 25400 },
    { day: 'Sun', revenue: 19800 }
  ];

  const summaryStats = [
    { title: "Today's Revenue", value: "₹25,400", change: "+12.5%", positive: true },
    { title: "Total Vehicles", value: "1,248", change: "+8.2%", positive: true },
    { title: "Average Duration", value: "3.2 hrs", change: "-5.1%", positive: false },
    { title: "Peak Utilization", value: "95%", change: "+2.1%", positive: true }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Analytics Dashboard</h1>
              <p className="text-xl text-muted-foreground">Comprehensive parking insights and metrics</p>
            </div>
            <Button asChild variant="outline">
              <Link to="/admin">Back to Dashboard</Link>
            </Button>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {summaryStats.map((stat, index) => (
              <Card key={index} className="shadow-secondary">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.title}</p>
                      <p className="text-2xl font-bold">{stat.value}</p>
                    </div>
                    <span className={`text-sm font-medium px-2 py-1 rounded ${
                      stat.positive ? 'text-success bg-success/10' : 'text-danger bg-danger/10'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="utilization">Utilization</TabsTrigger>
              <TabsTrigger value="revenue">Revenue</TabsTrigger>
              <TabsTrigger value="vehicles">Vehicles</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="shadow-secondary">
                  <CardHeader>
                    <CardTitle>Hourly Entry/Exit Patterns</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={hourlyData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="hour" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="entries" fill="hsl(var(--primary))" name="Entries" />
                        <Bar dataKey="exits" fill="hsl(var(--success))" name="Exits" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="shadow-secondary">
                  <CardHeader>
                    <CardTitle>Zone Utilization Rates</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={utilizationData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="zone" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`${value}%`, 'Utilization']} />
                        <Bar 
                          dataKey="utilization" 
                          fill="hsl(var(--primary))"
                          name="Utilization %"
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="utilization" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                <Card className="shadow-secondary lg:col-span-2">
                  <CardHeader>
                    <CardTitle>Daily Utilization Trend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={350}>
                      <LineChart data={hourlyData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="hour" />
                        <YAxis />
                        <Tooltip />
                        <Line 
                          type="monotone" 
                          dataKey="entries" 
                          stroke="hsl(var(--primary))" 
                          strokeWidth={2}
                          name="Entries"
                        />
                        <Line 
                          type="monotone" 
                          dataKey="exits" 
                          stroke="hsl(var(--success))" 
                          strokeWidth={2}
                          name="Exits"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="shadow-secondary">
                  <CardHeader>
                    <CardTitle>Peak Hours Analysis</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="bg-primary/10 p-4 rounded-lg">
                        <p className="text-sm text-muted-foreground">Peak Entry Time</p>
                        <p className="text-xl font-bold">16:00 - 18:00</p>
                        <p className="text-sm text-primary">220 vehicles/hour</p>
                      </div>
                      <div className="bg-success/10 p-4 rounded-lg">
                        <p className="text-sm text-muted-foreground">Peak Exit Time</p>
                        <p className="text-xl font-bold">18:00 - 20:00</p>
                        <p className="text-sm text-success">200 vehicles/hour</p>
                      </div>
                      <div className="bg-warning/10 p-4 rounded-lg">
                        <p className="text-sm text-muted-foreground">Avg. Stay Duration</p>
                        <p className="text-xl font-bold">3.2 hours</p>
                        <p className="text-sm text-warning">-5.1% from yesterday</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="revenue" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="shadow-secondary">
                  <CardHeader>
                    <CardTitle>Weekly Revenue Trend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={revenueData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="day" />
                        <YAxis />
                        <Tooltip formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']} />
                        <Line 
                          type="monotone" 
                          dataKey="revenue" 
                          stroke="hsl(var(--primary))" 
                          strokeWidth={3}
                          name="Revenue"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="shadow-secondary">
                  <CardHeader>
                    <CardTitle>Revenue Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-muted/30 rounded">
                        <span>Hourly Rates</span>
                        <span className="font-semibold">₹18,200 (72%)</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-muted/30 rounded">
                        <span>Premium Slots</span>
                        <span className="font-semibold">₹5,400 (21%)</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-muted/30 rounded">
                        <span>Pre-bookings</span>
                        <span className="font-semibold">₹1,800 (7%)</span>
                      </div>
                      <div className="border-t pt-4">
                        <div className="flex justify-between items-center font-bold text-lg">
                          <span>Total Today</span>
                          <span>₹25,400</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="vehicles" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="shadow-secondary">
                  <CardHeader>
                    <CardTitle>Vehicle Type Distribution</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={vehicleTypeData}
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          dataKey="value"
                          label={({ type, value }) => `${type}: ${value}%`}
                        >
                          {vehicleTypeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card className="shadow-secondary">
                  <CardHeader>
                    <CardTitle>Vehicle Statistics</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {vehicleTypeData.map((vehicle, index) => (
                        <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                          <div className="flex items-center space-x-3">
                            <div 
                              className="w-4 h-4 rounded-full" 
                              style={{ backgroundColor: vehicle.color }}
                            ></div>
                            <span className="font-medium">{vehicle.type}</span>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">{vehicle.value}%</p>
                            <p className="text-xs text-muted-foreground">
                              {Math.round((vehicle.value / 100) * 1248)} vehicles
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
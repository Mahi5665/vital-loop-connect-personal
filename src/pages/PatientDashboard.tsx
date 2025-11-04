import { useState } from "react";
import Navbar from "@/components/Navbar";
import StatCard from "@/components/StatCard";
import RiskBadge from "@/components/RiskBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Activity, Heart, Droplet, Wind, Calendar, TrendingUp, FileText, Pill } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const PatientDashboard = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("overview");

  const handleVitalsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Vitals Recorded",
      description: "Your health data has been saved successfully.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar userRole="patient" userName="John Doe" />
      
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold mb-2">Welcome back, John!</h1>
          <p className="text-muted-foreground">Here's your health overview for today</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Days Tracked"
            value="7"
            icon={Calendar}
            trend={{ value: "+2 from last week", positive: true }}
          />
          <StatCard
            title="Current Risk Level"
            value="Low"
            icon={Activity}
          />
          <StatCard
            title="Next Appointment"
            value="3 days"
            icon={FileText}
          />
          <StatCard
            title="Active Medications"
            value="2"
            icon={Pill}
          />
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="vitals">Enter Vitals</TabsTrigger>
            <TabsTrigger value="history">Health History</TabsTrigger>
            <TabsTrigger value="ai-results">AI Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Latest AI Analysis */}
              <Card>
                <CardHeader>
                  <CardTitle>Latest AI Assessment</CardTitle>
                  <CardDescription>Last updated 2 hours ago</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Risk Level</span>
                      <RiskBadge level="low" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Confidence Score</span>
                      <span className="text-sm font-bold text-primary">92%</span>
                    </div>
                    <div className="pt-4 border-t">
                      <p className="text-sm text-muted-foreground mb-3">
                        Your vitals are within normal range. Continue current medication regimen.
                      </p>
                      <Button variant="outline" size="sm" className="w-full">
                        View Full Analysis
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Vitals */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Vitals</CardTitle>
                  <CardDescription>Last recorded today at 8:00 AM</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-2">
                        <Heart className="h-4 w-4 text-destructive" />
                        <span className="text-sm font-medium">Blood Pressure</span>
                      </div>
                      <span className="text-sm font-bold">120/80</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-2">
                        <Activity className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium">Heart Rate</span>
                      </div>
                      <span className="text-sm font-bold">72 bpm</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-2">
                        <Droplet className="h-4 w-4 text-secondary" />
                        <span className="text-sm font-medium">Blood Glucose</span>
                      </div>
                      <span className="text-sm font-bold">95 mg/dL</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Active Treatment Plan */}
            <Card>
              <CardHeader>
                <CardTitle>Active Treatment Plan</CardTitle>
                <CardDescription>Prescribed by Dr. Sarah Chen</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg border border-border">
                    <h4 className="font-medium mb-2">Medications</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Lisinopril 10mg - Once daily</li>
                      <li>• Metformin 500mg - Twice daily with meals</li>
                    </ul>
                  </div>
                  <div className="p-4 rounded-lg border border-border">
                    <h4 className="font-medium mb-2">Lifestyle Recommendations</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• 30 minutes of moderate exercise daily</li>
                      <li>• Limit sodium intake to 2000mg per day</li>
                      <li>• Monitor blood pressure twice weekly</li>
                    </ul>
                  </div>
                  <Button variant="outline" className="w-full">Download Full Report</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="vitals">
            <Card>
              <CardHeader>
                <CardTitle>Enter Your Vitals</CardTitle>
                <CardDescription>Record your daily health measurements</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleVitalsSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="systolic">Blood Pressure (Systolic)</Label>
                      <Input id="systolic" type="number" placeholder="120" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="diastolic">Blood Pressure (Diastolic)</Label>
                      <Input id="diastolic" type="number" placeholder="80" />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="heartRate">Heart Rate (bpm)</Label>
                      <Input id="heartRate" type="number" placeholder="72" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="temperature">Temperature (°F)</Label>
                      <Input id="temperature" type="number" step="0.1" placeholder="98.6" />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="oxygen">Oxygen Saturation (%)</Label>
                      <Input id="oxygen" type="number" placeholder="98" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="glucose">Blood Glucose (mg/dL)</Label>
                      <Input id="glucose" type="number" placeholder="95" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight (lbs)</Label>
                    <Input id="weight" type="number" placeholder="150" />
                  </div>

                  <Button type="submit" className="w-full">Save Vitals</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history">
            <Card>
              <CardHeader>
                <CardTitle>Health History</CardTitle>
                <CardDescription>Track your vitals over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                    <Heart className="h-8 w-8 text-destructive" />
                    <div className="flex-1">
                      <h4 className="font-medium">Blood Pressure Trends</h4>
                      <p className="text-sm text-muted-foreground">7-day average: 122/78</p>
                    </div>
                    <TrendingUp className="h-5 w-5 text-secondary" />
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                    <Droplet className="h-8 w-8 text-secondary" />
                    <div className="flex-1">
                      <h4 className="font-medium">Glucose Levels</h4>
                      <p className="text-sm text-muted-foreground">30-day average: 98 mg/dL</p>
                    </div>
                    <TrendingUp className="h-5 w-5 text-secondary" />
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors">
                    <Activity className="h-8 w-8 text-primary" />
                    <div className="flex-1">
                      <h4 className="font-medium">Heart Rate</h4>
                      <p className="text-sm text-muted-foreground">Resting average: 68 bpm</p>
                    </div>
                    <TrendingUp className="h-5 w-5 text-secondary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ai-results">
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>AI Analysis Results</CardTitle>
                      <CardDescription>Latest assessment from 2 hours ago</CardDescription>
                    </div>
                    <RiskBadge level="low" />
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Confidence Score</h4>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: "92%" }} />
                      </div>
                      <span className="text-sm font-bold">92%</span>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Key Findings</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>✓ Blood pressure readings consistently within normal range</li>
                      <li>✓ Glucose levels well-controlled</li>
                      <li>✓ Heart rate variability indicates good cardiovascular health</li>
                      <li>✓ Medication adherence excellent</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-medium mb-2">Recommendations</h4>
                    <p className="text-sm text-muted-foreground">
                      Continue current treatment plan. Your health metrics show positive trends. 
                      Maintain regular monitoring and follow up with your doctor as scheduled.
                    </p>
                  </div>

                  <Button variant="outline" className="w-full">View Detailed Analysis</Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Previous Analyses</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { date: "Jan 15, 2025", risk: "low" as const, status: "Reviewed" },
                      { date: "Jan 10, 2025", risk: "low" as const, status: "Reviewed" },
                      { date: "Jan 5, 2025", risk: "moderate" as const, status: "Reviewed" },
                    ].map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border">
                        <div>
                          <p className="text-sm font-medium">{item.date}</p>
                          <p className="text-xs text-muted-foreground">{item.status}</p>
                        </div>
                        <RiskBadge level={item.risk} />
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
  );
};

export default PatientDashboard;

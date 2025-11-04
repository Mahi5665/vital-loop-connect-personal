import { useParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import RiskBadge from "@/components/RiskBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Heart, Activity, Droplet, MessageSquare, FileText, Pill } from "lucide-react";

const PatientDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock patient data - will come from backend later
  const patient = {
    id: id,
    name: "Michael Chen",
    age: 38,
    gender: "Male",
    condition: "Cardiac Arrhythmia",
    riskLevel: "high" as const,
    aiStatus: "Pending",
    email: "michael.chen@email.com",
    phone: "+1 (555) 123-4567",
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar userRole="doctor" userName="Dr. Sarah Chen" />
      
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate("/doctor")}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Button>

        {/* Patient Header */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">
                    {patient.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold">{patient.name}</h1>
                  <p className="text-muted-foreground">
                    {patient.age} years old • {patient.gender} • {patient.condition}
                  </p>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="outline">{patient.email}</Badge>
                    <Badge variant="outline">{patient.phone}</Badge>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <RiskBadge level={patient.riskLevel} />
                <Badge variant={patient.aiStatus === "Pending" ? "default" : "secondary"}>
                  AI Status: {patient.aiStatus}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs defaultValue="vitals" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="vitals">Health Data</TabsTrigger>
            <TabsTrigger value="ai-analysis">AI Analysis</TabsTrigger>
            <TabsTrigger value="collaboration">Collaboration</TabsTrigger>
            <TabsTrigger value="treatment">Treatment Plan</TabsTrigger>
          </TabsList>

          <TabsContent value="vitals" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Latest Vitals */}
              <Card>
                <CardHeader>
                  <CardTitle>Latest Vitals</CardTitle>
                  <CardDescription>Last recorded 5 hours ago</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-2">
                        <Heart className="h-4 w-4 text-destructive" />
                        <span className="text-sm font-medium">Blood Pressure</span>
                      </div>
                      <span className="text-sm font-bold">145/95</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-2">
                        <Activity className="h-4 w-4 text-primary" />
                        <span className="text-sm font-medium">Heart Rate</span>
                      </div>
                      <span className="text-sm font-bold">88 bpm</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-2">
                        <Droplet className="h-4 w-4 text-secondary" />
                        <span className="text-sm font-medium">SpO2</span>
                      </div>
                      <span className="text-sm font-bold">96%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Medical History */}
              <Card>
                <CardHeader>
                  <CardTitle>Medical History Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div>
                      <h4 className="font-medium mb-1">Conditions</h4>
                      <p className="text-muted-foreground">Cardiac Arrhythmia (diagnosed 2 years ago)</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Allergies</h4>
                      <p className="text-muted-foreground">Penicillin</p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Family History</h4>
                      <p className="text-muted-foreground">Father had heart disease</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Symptom Logs */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Symptoms</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { date: "5 hours ago", symptom: "Palpitations", severity: 7 },
                    { date: "1 day ago", symptom: "Chest discomfort", severity: 5 },
                    { date: "2 days ago", symptom: "Fatigue", severity: 6 },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-3 rounded-lg border border-border">
                      <div>
                        <p className="font-medium">{item.symptom}</p>
                        <p className="text-sm text-muted-foreground">{item.date}</p>
                      </div>
                      <Badge variant={item.severity > 6 ? "destructive" : "secondary"}>
                        Severity: {item.severity}/10
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ai-analysis">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>AI Analysis Report</CardTitle>
                    <CardDescription>Generated 5 hours ago</CardDescription>
                  </div>
                  <RiskBadge level="high" />
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-medium mb-2">Confidence Score</h4>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: "85%" }} />
                    </div>
                    <span className="text-sm font-bold">85%</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Clinical Findings</h4>
                  <div className="space-y-2 text-sm">
                    <div className="p-3 rounded-lg bg-risk-high/10 border border-risk-high/20">
                      <p className="font-medium text-risk-high mb-1">⚠️ Elevated Heart Rate</p>
                      <p className="text-muted-foreground">
                        Sustained tachycardia detected with readings averaging 88 bpm over the past 48 hours
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-risk-high/10 border border-risk-high/20">
                      <p className="font-medium text-risk-high mb-1">⚠️ Blood Pressure Concerns</p>
                      <p className="text-muted-foreground">
                        BP readings show upward trend, currently at 145/95 (Stage 1 Hypertension)
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">AI Recommendations</h4>
                  <div className="space-y-2 text-sm bg-ai-message border border-ai-border rounded-lg p-4">
                    <p className="font-medium mb-2">Proposed Treatment Adjustments:</p>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>• Consider increasing beta-blocker dosage to control heart rate</li>
                      <li>• Add ACE inhibitor for blood pressure management</li>
                      <li>• Schedule ECG to assess arrhythmia patterns</li>
                      <li>• Recommend 24-hour Holter monitor</li>
                    </ul>
                    <p className="text-xs mt-3 pt-3 border-t border-ai-border">
                      <strong>Evidence:</strong> Based on AHA/ACC guidelines for arrhythmia management and current vitals trends
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Questions for Physician</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Any recent changes in patient's stress levels or physical activity?</li>
                    <li>• Current medication adherence status?</li>
                    <li>• Any contraindications for proposed medications?</li>
                  </ul>
                </div>

                <Button className="w-full" onClick={() => navigate(`/doctor/collaborate/${patient.id}`)}>
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Start AI Collaboration
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="collaboration">
            <Card>
              <CardHeader>
                <CardTitle>AI Collaboration History</CardTitle>
                <CardDescription>Previous discussions and decisions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">
                    No active collaboration session yet
                  </p>
                  <Button onClick={() => navigate(`/doctor/collaborate/${patient.id}`)}>
                    Start New Collaboration
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="treatment">
            <Card>
              <CardHeader>
                <CardTitle>Current Treatment Plan</CardTitle>
                <CardDescription>Last updated 2 weeks ago</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="p-4 rounded-lg border border-border">
                    <div className="flex items-center gap-2 mb-3">
                      <Pill className="h-5 w-5 text-primary" />
                      <h4 className="font-medium">Medications</h4>
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Metoprolol 50mg - Twice daily</li>
                      <li>• Aspirin 81mg - Once daily</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-lg border border-border">
                    <div className="flex items-center gap-2 mb-3">
                      <FileText className="h-5 w-5 text-primary" />
                      <h4 className="font-medium">Lifestyle Modifications</h4>
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li>• Reduce caffeine intake</li>
                      <li>• Stress management techniques</li>
                      <li>• Regular light exercise (30 min/day)</li>
                      <li>• Monitor heart rate daily</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-lg border border-border">
                    <h4 className="font-medium mb-2">Follow-up Schedule</h4>
                    <p className="text-sm text-muted-foreground">
                      Next appointment: 2 weeks (In-office consultation + ECG)
                    </p>
                  </div>

                  <Button variant="outline" className="w-full">
                    <FileText className="mr-2 h-4 w-4" />
                    Download Treatment Plan
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default PatientDetail;

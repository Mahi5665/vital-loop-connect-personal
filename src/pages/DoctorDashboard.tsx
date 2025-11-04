import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import StatCard from "@/components/StatCard";
import RiskBadge from "@/components/RiskBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Users, AlertTriangle, Brain, CheckCircle2, Search, Filter } from "lucide-react";

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const patients = [
    {
      id: 1,
      name: "John Doe",
      age: 45,
      gender: "Male",
      condition: "Hypertension",
      lastUpdate: "2 hours ago",
      riskLevel: "low" as const,
      aiStatus: "Reviewed",
    },
    {
      id: 2,
      name: "Sarah Wilson",
      age: 62,
      gender: "Female",
      condition: "Type 2 Diabetes",
      lastUpdate: "5 hours ago",
      riskLevel: "moderate" as const,
      aiStatus: "Pending",
    },
    {
      id: 3,
      name: "Michael Chen",
      age: 38,
      gender: "Male",
      condition: "Cardiac Arrhythmia",
      lastUpdate: "1 day ago",
      riskLevel: "high" as const,
      aiStatus: "Pending",
    },
    {
      id: 4,
      name: "Emily Rodriguez",
      age: 55,
      gender: "Female",
      condition: "Chronic Pain",
      lastUpdate: "3 hours ago",
      riskLevel: "low" as const,
      aiStatus: "Reviewed",
    },
  ];

  const priorityPatients = patients.filter(p => 
    p.riskLevel === "high" || p.riskLevel === "moderate" || p.aiStatus === "Pending"
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar userRole="doctor" userName="Dr. Sarah Chen" />
      
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold mb-2">Welcome back, Dr. Chen!</h1>
          <p className="text-muted-foreground">Here's your patient overview for today</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Patients"
            value={patients.length}
            icon={Users}
          />
          <StatCard
            title="Requiring Attention"
            value={priorityPatients.length}
            icon={AlertTriangle}
            className="border-risk-high/20"
          />
          <StatCard
            title="Pending AI Analyses"
            value={patients.filter(p => p.aiStatus === "Pending").length}
            icon={Brain}
          />
          <StatCard
            title="Decisions This Week"
            value="12"
            icon={CheckCircle2}
          />
        </div>

        {/* Priority Queue */}
        {priorityPatients.length > 0 && (
          <Card className="mb-8 border-risk-high/20 bg-risk-high/5">
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-risk-high" />
                <CardTitle>Priority Queue</CardTitle>
              </div>
              <CardDescription>Patients requiring immediate attention</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {priorityPatients.map((patient) => (
                  <div
                    key={patient.id}
                    className="flex items-center justify-between p-4 rounded-lg bg-card border border-border hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => navigate(`/doctor/patient/${patient.id}`)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="font-medium text-primary">
                          {patient.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium">{patient.name}</p>
                        <p className="text-sm text-muted-foreground">{patient.condition}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <RiskBadge level={patient.riskLevel} />
                      <Badge variant={patient.aiStatus === "Pending" ? "default" : "secondary"}>
                        {patient.aiStatus}
                      </Badge>
                      <Button size="sm">Review</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Patient List */}
        <Card>
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <CardTitle>All Patients</CardTitle>
                <CardDescription>Manage and review patient records</CardDescription>
              </div>
              <div className="flex gap-2">
                <div className="relative flex-1 md:flex-initial">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search patients..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 w-full md:w-64"
                  />
                </div>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Patient</TableHead>
                    <TableHead>Condition</TableHead>
                    <TableHead>Last Update</TableHead>
                    <TableHead>Risk Level</TableHead>
                    <TableHead>AI Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {patients.map((patient) => (
                    <TableRow key={patient.id} className="cursor-pointer hover:bg-muted/50">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-sm font-medium text-primary">
                              {patient.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium">{patient.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {patient.age}y, {patient.gender}
                            </p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>{patient.condition}</TableCell>
                      <TableCell className="text-muted-foreground">{patient.lastUpdate}</TableCell>
                      <TableCell>
                        <RiskBadge level={patient.riskLevel} />
                      </TableCell>
                      <TableCell>
                        <Badge variant={patient.aiStatus === "Pending" ? "default" : "secondary"}>
                          {patient.aiStatus}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => navigate(`/doctor/patient/${patient.id}`)}
                        >
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DoctorDashboard;

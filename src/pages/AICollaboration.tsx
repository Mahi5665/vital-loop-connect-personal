import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import RiskBadge from "@/components/RiskBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Brain, User, Send, ThumbsUp, ThumbsDown, FileCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Message = {
  id: number;
  type: "ai" | "doctor";
  content: string;
  timestamp: string;
  round: number;
};

const AICollaboration = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: "ai",
      content: `Based on my analysis of Michael Chen's health data, I recommend the following treatment adjustments:

**Medications:**
- Increase Metoprolol to 75mg twice daily (from 50mg)
- Add Lisinopril 10mg once daily for blood pressure control

**Diagnostic Tests:**
- Schedule 24-hour Holter monitor
- Order ECG to assess arrhythmia patterns

**Rationale:**
The sustained tachycardia and elevated BP readings indicate inadequate rate control. AHA/ACC guidelines support beta-blocker dose optimization combined with ACE inhibitor therapy for patients with this profile.

**Questions for you:**
1. Any recent changes in patient's stress levels or lifestyle?
2. Current medication adherence?
3. Any contraindications I should be aware of?`,
      timestamp: "10:30 AM",
      round: 1,
    },
  ]);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    const newMessage: Message = {
      id: messages.length + 1,
      type: "doctor",
      content: message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      round: Math.ceil((messages.length + 1) / 2),
    };

    setMessages([...messages, newMessage]);
    setMessage("");

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: messages.length + 2,
        type: "ai",
        content: "Thank you for providing that context. Let me reconsider my recommendations based on this new information...",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        round: Math.ceil((messages.length + 2) / 2),
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1500);
  };

  const handleFinalizeDecision = () => {
    toast({
      title: "Decision Finalized",
      description: "Collaborative treatment plan has been created and saved.",
    });
    navigate(`/doctor/patient/${id}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar userRole="doctor" userName="Dr. Sarah Chen" />
      
      <div className="container mx-auto px-4 py-8">
        <Button
          variant="ghost"
          onClick={() => navigate(`/doctor/patient/${id}`)}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Patient
        </Button>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Sidebar - Patient Context */}
          <div className="lg:col-span-1 space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Patient Context</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm font-medium mb-1">Michael Chen</p>
                  <p className="text-xs text-muted-foreground">38 years • Male • Cardiac Arrhythmia</p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Risk Level</span>
                  <RiskBadge level="high" />
                </div>
                <div className="pt-3 border-t space-y-2 text-sm">
                  <p className="font-medium">Latest Vitals:</p>
                  <div className="space-y-1 text-muted-foreground">
                    <p>• BP: 145/95</p>
                    <p>• HR: 88 bpm</p>
                    <p>• SpO2: 96%</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Discussion Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-sm">Round 1: Initial Proposal</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <div className="h-2 w-2 rounded-full bg-muted" />
                    <span className="text-sm">Round 2: Refinement</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <div className="h-2 w-2 rounded-full bg-muted" />
                    <span className="text-sm">Round 3: Consensus</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t">
                  <Badge>Status: Ongoing</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <ThumbsUp className="mr-2 h-4 w-4" />
                  I Fully Agree
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <ThumbsDown className="mr-2 h-4 w-4" />
                  I Have Concerns
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  Request More Evidence
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Chat Area */}
          <div className="lg:col-span-2">
            <Card className="h-[calc(100vh-12rem)] flex flex-col">
              <CardHeader>
                <CardTitle>AI-Doctor Collaboration</CardTitle>
                <CardDescription>
                  Collaborative decision-making for Michael Chen's treatment plan
                </CardDescription>
              </CardHeader>
              
              <CardContent className="flex-1 flex flex-col overflow-hidden">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`flex gap-3 ${msg.type === 'doctor' ? 'flex-row-reverse' : ''}`}
                    >
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                        msg.type === 'ai' ? 'bg-ai-message border border-ai-border' : 'bg-doctor-message border border-doctor-border'
                      }`}>
                        {msg.type === 'ai' ? (
                          <Brain className="h-5 w-5 text-primary" />
                        ) : (
                          <User className="h-5 w-5 text-secondary" />
                        )}
                      </div>
                      <div className={`flex-1 max-w-[80%] ${msg.type === 'doctor' ? 'items-end' : ''}`}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium">
                            {msg.type === 'ai' ? 'AI Analysis' : 'Dr. Chen'}
                          </span>
                          <span className="text-xs text-muted-foreground">{msg.timestamp}</span>
                          <Badge variant="outline" className="text-xs">Round {msg.round}</Badge>
                        </div>
                        <div className={`rounded-lg p-4 ${
                          msg.type === 'ai' 
                            ? 'bg-ai-message border border-ai-border' 
                            : 'bg-doctor-message border border-doctor-border'
                        }`}>
                          <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Input Area */}
                <div className="border-t pt-4 space-y-3">
                  <Textarea
                    placeholder="Share your clinical assessment, patient context, or alternative proposals..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="min-h-[100px] resize-none"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                  />
                  <div className="flex justify-between items-center">
                    <Button variant="outline" size="sm">
                      Save Draft
                    </Button>
                    <div className="flex gap-2">
                      <Button onClick={handleFinalizeDecision} variant="default" size="sm">
                        <FileCheck className="mr-2 h-4 w-4" />
                        Finalize Decision
                      </Button>
                      <Button onClick={handleSendMessage} size="sm">
                        <Send className="mr-2 h-4 w-4" />
                        Send
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AICollaboration;

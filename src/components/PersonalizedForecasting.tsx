import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Brain, User, Activity, AlertTriangle } from "lucide-react";

interface StudentProfile {
  id: string;
  name: string;
  age: number;
  grade: string;
  allergies: string[];
  chronicConditions: string[];
  riskLevel: 'low' | 'medium' | 'high';
}

interface MedicationRecommendation {
  medication: string;
  dosage: string;
  quantity: number;
  priority: 'low' | 'medium' | 'high';
  reason: string;
}

const PersonalizedForecasting = () => {
  const [selectedStudent, setSelectedStudent] = useState<string>("");
  const [recommendations, setRecommendations] = useState<MedicationRecommendation[]>([]);
  const [loading, setLoading] = useState(false);

  // Mock student data
  const students: StudentProfile[] = [
    {
      id: "1",
      name: "Emma Johnson",
      age: 12,
      grade: "7th",
      allergies: ["Penicillin", "Nuts"],
      chronicConditions: ["Asthma"],
      riskLevel: "high"
    },
    {
      id: "2",
      name: "Michael Chen",
      age: 10,
      grade: "5th",
      allergies: ["Dairy"],
      chronicConditions: [],
      riskLevel: "low"
    },
    {
      id: "3",
      name: "Sofia Rodriguez",
      age: 14,
      grade: "9th",
      allergies: [],
      chronicConditions: ["Type 1 Diabetes"],
      riskLevel: "high"
    }
  ];

  const generateRecommendations = async (studentId: string) => {
    setLoading(true);
    const student = students.find(s => s.id === studentId);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (student) {
      const mockRecommendations: MedicationRecommendation[] = [];
      
      // Add basic medications
      mockRecommendations.push({
        medication: "Children's Acetaminophen",
        dosage: "160mg",
        quantity: 30,
        priority: "medium",
        reason: "General pain relief and fever reduction"
      });
      
      // Add condition-specific medications
      if (student.chronicConditions.includes("Asthma")) {
        mockRecommendations.push({
          medication: "Albuterol Inhaler",
          dosage: "90mcg",
          quantity: 2,
          priority: "high",
          reason: "Emergency asthma treatment"
        });
        mockRecommendations.push({
          medication: "Budesonide Inhaler",
          dosage: "160mcg",
          quantity: 1,
          priority: "high",
          reason: "Daily asthma maintenance"
        });
      }
      
      if (student.chronicConditions.includes("Type 1 Diabetes")) {
        mockRecommendations.push({
          medication: "Glucose Tablets",
          dosage: "4g",
          quantity: 50,
          priority: "high",
          reason: "Hypoglycemia emergency treatment"
        });
        mockRecommendations.push({
          medication: "Glucagon Kit",
          dosage: "1mg",
          quantity: 2,
          priority: "high",
          reason: "Severe hypoglycemia emergency"
        });
      }
      
      // Add allergy considerations
      if (!student.allergies.includes("Penicillin")) {
        mockRecommendations.push({
          medication: "Amoxicillin",
          dosage: "250mg",
          quantity: 20,
          priority: "low",
          reason: "Common bacterial infection treatment"
        });
      }
      
      setRecommendations(mockRecommendations);
    }
    setLoading(false);
  };

  const selectedStudentData = students.find(s => s.id === selectedStudent);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'default';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <section id="forecasting" className="py-24 bg-medical-light">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <Brain className="w-12 h-12 text-primary mr-4" />
            <h2 className="text-4xl font-bold text-foreground">Personalized Medication Forecasting</h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            AI-powered analysis of individual student health profiles to generate tailored medication recommendations 
            based on health history, allergies, and risk factors.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Student Selection */}
          <Card className="bg-card shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="w-5 h-5 mr-2 text-primary" />
                Student Selection
              </CardTitle>
              <CardDescription>
                Select a student to generate personalized medication recommendations
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="student">Select Student</Label>
                <Select value={selectedStudent} onValueChange={setSelectedStudent}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a student..." />
                  </SelectTrigger>
                  <SelectContent>
                    {students.map((student) => (
                      <SelectItem key={student.id} value={student.id}>
                        {student.name} - Grade {student.grade}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedStudentData && (
                <div className="space-y-4 p-4 bg-medical-light rounded-lg">
                  <h4 className="font-semibold text-foreground">Student Profile</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Age:</span>
                      <span className="ml-2 font-medium">{selectedStudentData.age}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Grade:</span>
                      <span className="ml-2 font-medium">{selectedStudentData.grade}</span>
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-muted-foreground text-sm">Risk Level:</span>
                    <div className="flex items-center mt-1">
                      <AlertTriangle className={`w-4 h-4 mr-2 ${getRiskColor(selectedStudentData.riskLevel)}`} />
                      <span className={`font-medium capitalize ${getRiskColor(selectedStudentData.riskLevel)}`}>
                        {selectedStudentData.riskLevel}
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="text-muted-foreground text-sm">Allergies:</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {selectedStudentData.allergies.length > 0 ? (
                        selectedStudentData.allergies.map((allergy, index) => (
                          <Badge key={index} variant="destructive" className="text-xs">
                            {allergy}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-sm text-muted-foreground">None reported</span>
                      )}
                    </div>
                  </div>

                  <div>
                    <span className="text-muted-foreground text-sm">Chronic Conditions:</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {selectedStudentData.chronicConditions.length > 0 ? (
                        selectedStudentData.chronicConditions.map((condition, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {condition}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-sm text-muted-foreground">None reported</span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <Button 
                onClick={() => generateRecommendations(selectedStudent)}
                disabled={!selectedStudent || loading}
                className="w-full bg-primary hover:bg-primary/90"
              >
                {loading ? (
                  <div className="flex items-center">
                    <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2"></div>
                    Analyzing...
                  </div>
                ) : (
                  'Generate AI Recommendations'
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Recommendations */}
          <Card className="bg-card shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="w-5 h-5 mr-2 text-accent" />
                Medication Recommendations
              </CardTitle>
              <CardDescription>
                AI-generated personalized medication list based on student profile
              </CardDescription>
            </CardHeader>
            <CardContent>
              {recommendations.length > 0 ? (
                <div className="space-y-4">
                  {recommendations.map((rec, index) => (
                    <div key={index} className="p-4 border border-border rounded-lg bg-background">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold text-foreground">{rec.medication}</h4>
                        <Badge variant={getPriorityColor(rec.priority)} className="text-xs">
                          {rec.priority} priority
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground space-y-1">
                        <p><span className="font-medium">Dosage:</span> {rec.dosage}</p>
                        <p><span className="font-medium">Quantity:</span> {rec.quantity} units</p>
                        <p><span className="font-medium">Reason:</span> {rec.reason}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground">
                  <Activity className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Select a student and click "Generate AI Recommendations" to see personalized medication forecasting.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PersonalizedForecasting;
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Users, MapPin, Calendar, DollarSign, Package } from "lucide-react";

interface SchoolData {
  totalStudents: number;
  ageGroups: { [key: string]: number };
  location: string;
  season: string;
}

interface BudgetItem {
  category: string;
  amount: number;
  percentage: number;
  color: string;
}

interface ForecastData {
  medication: string;
  quantity: number;
  cost: number;
  priority: 'high' | 'medium' | 'low';
  category: string;
}

const PopulationLogistics = () => {
  const [schoolData, setSchoolData] = useState<SchoolData>({
    totalStudents: 850,
    ageGroups: {
      "5-8 years": 250,
      "9-12 years": 320,
      "13-16 years": 280
    },
    location: "Northeast US",
    season: "Fall"
  });
  
  const [forecast, setForecast] = useState<ForecastData[]>([]);
  const [budget, setBudget] = useState<BudgetItem[]>([]);
  const [loading, setLoading] = useState(false);

  const generatePopulationForecast = async () => {
    setLoading(true);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    // Generate mock forecast data based on school parameters
    const mockForecast: ForecastData[] = [
      {
        medication: "Children's Acetaminophen",
        quantity: 200,
        cost: 450,
        priority: "high",
        category: "Pain Relief"
      },
      {
        medication: "Ibuprofen",
        quantity: 150,
        cost: 320,
        priority: "high",
        category: "Pain Relief"
      },
      {
        medication: "Albuterol Inhalers",
        quantity: 25,
        cost: 1250,
        priority: "high",
        category: "Respiratory"
      },
      {
        medication: "Antihistamines",
        quantity: 100,
        cost: 180,
        priority: "medium",
        category: "Allergy"
      },
      {
        medication: "Glucose Tablets",
        quantity: 50,
        cost: 120,
        priority: "high",
        category: "Diabetes"
      },
      {
        medication: "Band-aids & Gauze",
        quantity: 500,
        cost: 85,
        priority: "medium",
        category: "First Aid"
      },
      {
        medication: "Antiseptic Wipes",
        quantity: 300,
        cost: 65,
        priority: "medium",
        category: "First Aid"
      },
      {
        medication: "Thermometers",
        quantity: 15,
        cost: 225,
        priority: "high",
        category: "Diagnostics"
      }
    ];
    
    const budgetData: BudgetItem[] = [
      { category: "Pain Relief", amount: 770, percentage: 28, color: "#0ea5e9" },
      { category: "Respiratory", amount: 1250, percentage: 46, color: "#10b981" },
      { category: "Emergency", amount: 345, percentage: 13, color: "#f59e0b" },
      { category: "First Aid", amount: 150, percentage: 6, color: "#8b5cf6" },
      { category: "Diagnostics", amount: 225, percentage: 8, color: "#ef4444" }
    ];
    
    setForecast(mockForecast);
    setBudget(budgetData);
    setLoading(false);
  };

  const chartData = forecast.map(item => ({
    name: item.medication.split(' ')[0],
    quantity: item.quantity,
    cost: item.cost
  }));

  const totalBudget = budget.reduce((sum, item) => sum + item.amount, 0);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'default';
    }
  };

  return (
    <section id="logistics" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center mb-6">
            <TrendingUp className="w-12 h-12 text-accent mr-4" />
            <h2 className="text-4xl font-bold text-foreground">Population-Level Logistics Planning</h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive medication forecasting and budget optimization for entire school populations 
            based on demographics, seasonal patterns, and regional health data.
          </p>
        </div>

        <div className="max-w-7xl mx-auto space-y-8">
          {/* School Parameters */}
          <Card className="bg-card shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="w-5 h-5 mr-2 text-primary" />
                School Population Parameters
              </CardTitle>
              <CardDescription>
                Configure your school's demographic and location data for accurate forecasting
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="space-y-2">
                  <Label htmlFor="students">Total Students</Label>
                  <Input 
                    id="students"
                    type="number" 
                    value={schoolData.totalStudents}
                    onChange={(e) => setSchoolData({...schoolData, totalStudents: parseInt(e.target.value)})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Select value={schoolData.location} onValueChange={(value) => setSchoolData({...schoolData, location: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Northeast US">Northeast US</SelectItem>
                      <SelectItem value="Southeast US">Southeast US</SelectItem>
                      <SelectItem value="Midwest US">Midwest US</SelectItem>
                      <SelectItem value="Southwest US">Southwest US</SelectItem>
                      <SelectItem value="West Coast">West Coast</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="season">Season</Label>
                  <Select value={schoolData.season} onValueChange={(value) => setSchoolData({...schoolData, season: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Fall">Fall</SelectItem>
                      <SelectItem value="Winter">Winter</SelectItem>
                      <SelectItem value="Spring">Spring</SelectItem>
                      <SelectItem value="Summer">Summer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-end">
                  <Button 
                    onClick={generatePopulationForecast}
                    disabled={loading}
                    className="w-full bg-accent hover:bg-accent/90"
                  >
                    {loading ? (
                      <div className="flex items-center">
                        <div className="w-4 h-4 border-2 border-accent-foreground border-t-transparent rounded-full animate-spin mr-2"></div>
                        Analyzing...
                      </div>
                    ) : (
                      'Generate Forecast'
                    )}
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {Object.entries(schoolData.ageGroups).map(([ageGroup, count]) => (
                  <div key={ageGroup} className="flex items-center justify-between p-3 bg-medical-light rounded-lg">
                    <span className="text-sm font-medium text-foreground">{ageGroup}</span>
                    <Badge variant="secondary">{count} students</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {forecast.length > 0 && (
            <>
              {/* Budget Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card className="bg-card shadow-card">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <DollarSign className="w-5 h-5 mr-2 text-accent" />
                      Budget Allocation
                    </CardTitle>
                    <CardDescription>
                      Recommended budget distribution across medication categories
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 mb-4">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={budget}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={100}
                            paddingAngle={5}
                            dataKey="amount"
                          >
                            {budget.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => [`$${value}`, 'Amount']} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="space-y-2">
                      <div className="text-center mb-4">
                        <span className="text-2xl font-bold text-foreground">${totalBudget.toLocaleString()}</span>
                        <p className="text-sm text-muted-foreground">Total Annual Budget</p>
                      </div>
                      {budget.map((item, index) => (
                        <div key={index} className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div 
                              className="w-3 h-3 rounded-full mr-2" 
                              style={{ backgroundColor: item.color }}
                            ></div>
                            <span className="text-sm text-foreground">{item.category}</span>
                          </div>
                          <span className="text-sm font-medium text-foreground">${item.amount}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card shadow-card">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Package className="w-5 h-5 mr-2 text-primary" />
                      Quantity vs Cost Analysis
                    </CardTitle>
                    <CardDescription>
                      Medication quantities and associated costs for optimal stocking
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                          <YAxis tick={{ fontSize: 12 }} />
                          <Tooltip />
                          <Bar dataKey="quantity" fill="hsl(var(--primary))" name="Quantity" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Detailed Forecast */}
              <Card className="bg-card shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2 text-primary" />
                    Detailed Medication Forecast
                  </CardTitle>
                  <CardDescription>
                    Complete medication stocking plan with quantities, costs, and priorities
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {forecast.map((item, index) => (
                      <div key={index} className="p-4 border border-border rounded-lg bg-medical-light">
                        <div className="flex justify-between items-start mb-3">
                          <h4 className="font-semibold text-foreground">{item.medication}</h4>
                          <Badge variant={getPriorityColor(item.priority)} className="text-xs">
                            {item.priority}
                          </Badge>
                        </div>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Quantity:</span>
                            <span className="font-medium text-foreground">{item.quantity}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Cost:</span>
                            <span className="font-medium text-foreground">${item.cost}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Category:</span>
                            <span className="font-medium text-foreground">{item.category}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default PopulationLogistics;
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, Users, Shield, BarChart3, Activity, Zap } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analytics",
      description: "Advanced machine learning algorithms analyze blockchain health records to provide intelligent medication forecasting and risk assessment.",
      color: "text-primary"
    },
    {
      icon: Users,
      title: "Population Health Insights",
      description: "Comprehensive analysis of school-wide health patterns, seasonal trends, and demographic-specific health needs for optimal planning.",
      color: "text-accent"
    },
    {
      icon: Shield,
      title: "Blockchain Security",
      description: "Secure, immutable student health records stored on blockchain ensure data integrity while maintaining privacy compliance.",
      color: "text-medical-teal"
    },
    {
      icon: BarChart3,
      title: "Predictive Forecasting",
      description: "Forecast medication needs up to 12 months in advance using historical data, seasonal patterns, and population demographics.",
      color: "text-primary"
    },
    {
      icon: Activity,
      title: "Real-Time Monitoring",
      description: "Live dashboard tracking inventory levels, medication usage patterns, and emergency supply status with automated alerts.",
      color: "text-accent"
    },
    {
      icon: Zap,
      title: "Cost Optimization",
      description: "Intelligent budget allocation and vendor management to minimize waste, reduce costs, and maximize medicinal effectiveness.",
      color: "text-medical-teal"
    }
  ];

  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-6">
            Transforming School Health Management
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our comprehensive platform combines artificial intelligence with blockchain technology 
            to deliver unprecedented insights into school health logistics and student care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card shadow-card hover:shadow-feature transition-shadow duration-300 border-border">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto mb-4 p-3 bg-medical-light rounded-full w-fit">
                  <feature.icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <CardTitle className="text-xl font-semibold text-foreground">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-muted-foreground leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
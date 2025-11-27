import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Brain, BarChart3, Shield, TrendingUp, Mail, Phone } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen" style={{ background: "var(--gradient-hero)" }}>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent" />
        <div className="container mx-auto px-4 py-20 relative">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="p-4 rounded-2xl bg-primary/10 backdrop-blur-sm" style={{ boxShadow: "var(--shadow-glow)" }}>
                <GraduationCap className="h-16 w-16 text-primary" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
              Student Performance Analysis
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Harness the power of machine learning to predict student outcomes, visualize performance trends, and make data-driven educational decisions.
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <Button size="lg" onClick={() => navigate("/auth")} className="px-8">
                Get Started
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/auth")}>
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Powerful Features</h2>
          <p className="text-muted-foreground">Everything you need to analyze and predict student performance</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card style={{ background: "var(--gradient-card)" }} className="border-border/50">
            <CardHeader>
              <div className="p-2 rounded-lg bg-primary/10 w-fit mb-2">
                <Brain className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>ML Predictions</CardTitle>
              <CardDescription>
                Advanced machine learning models predict student performance with high accuracy
              </CardDescription>
            </CardHeader>
          </Card>

          <Card style={{ background: "var(--gradient-card)" }} className="border-border/50">
            <CardHeader>
              <div className="p-2 rounded-lg bg-accent/10 w-fit mb-2">
                <BarChart3 className="h-6 w-6 text-accent" />
              </div>
              <CardTitle>Visual Analytics</CardTitle>
              <CardDescription>
                Interactive charts and graphs to visualize performance trends and patterns
              </CardDescription>
            </CardHeader>
          </Card>

          <Card style={{ background: "var(--gradient-card)" }} className="border-border/50">
            <CardHeader>
              <div className="p-2 rounded-lg bg-primary/10 w-fit mb-2">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>CSV Upload</CardTitle>
              <CardDescription>
                Easily import student data in bulk via CSV files for instant analysis
              </CardDescription>
            </CardHeader>
          </Card>

          <Card style={{ background: "var(--gradient-card)" }} className="border-border/50">
            <CardHeader>
              <div className="p-2 rounded-lg bg-accent/10 w-fit mb-2">
                <Shield className="h-6 w-6 text-accent" />
              </div>
              <CardTitle>Secure Platform</CardTitle>
              <CardDescription>
                Enterprise-grade security with role-based access control and data encryption
              </CardDescription>
            </CardHeader>
          </Card>

          <Card style={{ background: "var(--gradient-card)" }} className="border-border/50">
            <CardHeader>
              <div className="p-2 rounded-lg bg-primary/10 w-fit mb-2">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Student Tracking</CardTitle>
              <CardDescription>
                Comprehensive tracking of individual student performance across multiple metrics
              </CardDescription>
            </CardHeader>
          </Card>

          <Card style={{ background: "var(--gradient-card)" }} className="border-border/50">
            <CardHeader>
              <div className="p-2 rounded-lg bg-accent/10 w-fit mb-2">
                <Shield className="h-6 w-6 text-accent" />
              </div>
              <CardTitle>Admin Dashboard</CardTitle>
              <CardDescription>
                Powerful admin tools to manage users, view system-wide analytics, and more
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="border-primary/20" style={{ background: "var(--gradient-card)" }}>
          <CardContent className="text-center py-12">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Education?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join educators and administrators using ML-powered insights to improve student outcomes
            </p>
            <Button size="lg" onClick={() => navigate("/auth")}>
              Start Free Today
            </Button>
          </CardContent>
        </Card>
      </section>

      {/* Contact Section */}
      <section className="container mx-auto px-4 pb-20">
        <Card style={{ background: "var(--gradient-card)" }} className="border-border/50">
          <CardHeader>
            <CardTitle className="text-center text-2xl">Contact Details</CardTitle>
            <CardDescription className="text-center">For any queries, visit us below:</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4">
            <div className="flex items-center gap-3 text-foreground">
              <Mail className="h-5 w-5 text-primary" />
              <a href="mailto:Mizanurrahmansabbir75@gmail.com" className="hover:text-primary transition-colors">
                Mizanurrahmansabbir75@gmail.com
              </a>
            </div>
            <div className="flex items-center gap-3 text-foreground">
              <Phone className="h-5 w-5 text-primary" />
              <a href="tel:7670082140" className="hover:text-primary transition-colors">
                Mobile: 7670082140
              </a>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default Index;

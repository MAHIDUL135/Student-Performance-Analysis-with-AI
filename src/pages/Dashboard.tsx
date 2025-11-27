import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { User } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { GraduationCap, BarChart3, Upload, LogOut, Shield } from "lucide-react";
import CSVUpload from "@/components/CSVUpload";
import PerformanceChart from "@/components/PerformanceChart";
import PredictionInterface from "@/components/PredictionInterface";
import ManualStudentAdd from "@/components/ManualStudentAdd";
import TeacherFeedback from "@/components/TeacherFeedback";

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/auth");
        return;
      }
      setUser(session.user);
      checkAdminStatus(session.user.id);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      if (!session) {
        navigate("/auth");
      } else {
        setUser(session.user);
        checkAdminStatus(session.user.id);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const checkAdminStatus = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId)
        .eq("role", "admin")
        .single();

      if (!error && data) {
        setIsAdmin(true);
      }
    } catch (error) {
      console.error("Error checking admin status:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6" style={{ background: "var(--gradient-hero)" }}>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 backdrop-blur-sm">
              <GraduationCap className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Performance Dashboard</h1>
              <p className="text-sm text-muted-foreground">Welcome back, {user?.email}</p>
            </div>
          </div>
          <div className="flex gap-2">
            {isAdmin && (
              <Button variant="outline" onClick={() => navigate("/admin")}>
                <Shield className="h-4 w-4 mr-2" />
                Admin Panel
              </Button>
            )}
            <Button variant="outline" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card style={{ background: "var(--gradient-card)" }}>
            <CardHeader>
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Upload className="h-4 w-4 text-primary" />
                Upload CSV
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CSVUpload userId={user?.id || ""} />
            </CardContent>
          </Card>

          <Card style={{ background: "var(--gradient-card)" }}>
            <CardHeader>
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-primary" />
                Add Student Manually
              </CardTitle>
            </CardHeader>
            <CardContent className="max-h-[400px] overflow-y-auto">
              <ManualStudentAdd userId={user?.id || ""} />
            </CardContent>
          </Card>
        </div>


        {/* Performance Overview - Full Width */}
        <Card style={{ background: "var(--gradient-card)" }}>
          <CardHeader>
            <CardTitle>Performance Overview</CardTitle>
            <CardDescription>Student scores across subjects with search and delete options</CardDescription>
          </CardHeader>
          <CardContent>
            <PerformanceChart userId={user?.id || ""} />
          </CardContent>
        </Card>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card style={{ background: "var(--gradient-card)" }}>
            <CardHeader>
              <CardTitle>ML Prediction</CardTitle>
              <CardDescription>Get AI-powered performance predictions</CardDescription>
            </CardHeader>
            <CardContent>
              <PredictionInterface userId={user?.id || ""} />
            </CardContent>
          </Card>

          <Card style={{ background: "var(--gradient-card)" }}>
            <CardHeader>
              <CardTitle>Teacher Feedback</CardTitle>
              <CardDescription>Provide feedback for your students</CardDescription>
            </CardHeader>
            <CardContent>
              <TeacherFeedback userId={user?.id || ""} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

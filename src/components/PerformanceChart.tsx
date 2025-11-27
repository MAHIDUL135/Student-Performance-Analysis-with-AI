import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Trash2, Search } from "lucide-react";
import { toast } from "sonner";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface PerformanceChartProps {
  userId: string;
}

interface Student {
  id: string;
  student_name: string;
  math_score: number;
  reading_score: number;
  writing_score: number;
  english_score: number;
  history_score: number;
}

const PerformanceChart = ({ userId }: PerformanceChartProps) => {
  const [data, setData] = useState<Student[]>([]);
  const [filteredData, setFilteredData] = useState<Student[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [userId]);

  useEffect(() => {
    const filtered = data.filter((student) =>
      student.student_name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredData(filtered);
  }, [searchQuery, data]);

  const fetchData = async () => {
    try {
      const { data: students, error } = await supabase
        .from("students")
        .select("id, student_name, math_score, reading_score, writing_score, english_score, history_score")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })
        .limit(100);

      if (error) throw error;

      if (students) {
        setData(students);
        setFilteredData(students);
      }
    } catch (error) {
      console.error("Error fetching chart data:", error);
      toast.error("Failed to load student data");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (studentId: string, studentName: string) => {
    if (!confirm(`Are you sure you want to delete ${studentName}?`)) {
      return;
    }

    try {
      const { error } = await supabase
        .from("students")
        .delete()
        .eq("id", studentId);

      if (error) throw error;

      toast.success(`${studentName} deleted successfully`);
      fetchData();
    } catch (error) {
      console.error("Error deleting student:", error);
      toast.error("Failed to delete student");
    }
  };

  if (loading) {
    return <div className="h-64 flex items-center justify-center">Loading chart...</div>;
  }

  if (data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-muted-foreground">
        No data available. Upload CSV to see charts.
      </div>
    );
  }

  const chartData = filteredData.map((student) => ({
    name: student.student_name,
    Math: student.math_score,
    Reading: student.reading_score,
    Writing: student.writing_score,
    English: student.english_score,
    History: student.history_score,
  }));

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search student by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {filteredData.length} of {data.length} student{data.length !== 1 ? 's' : ''}
        </p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis 
            dataKey="name" 
            stroke="hsl(var(--foreground))"
            angle={-45}
            textAnchor="end"
            height={100}
            interval={Math.floor(chartData.length / 20)}
          />
          <YAxis stroke="hsl(var(--foreground))" />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
            }}
          />
          <Legend />
          <Bar dataKey="Math" fill="hsl(var(--primary))" />
          <Bar dataKey="Reading" fill="hsl(var(--accent))" />
          <Bar dataKey="Writing" fill="hsl(var(--secondary))" />
          <Bar dataKey="English" fill="#10b981" />
          <Bar dataKey="History" fill="#f59e0b" />
        </BarChart>
      </ResponsiveContainer>

      <div className="border rounded-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student Name</TableHead>
              <TableHead className="text-center">Math</TableHead>
              <TableHead className="text-center">Reading</TableHead>
              <TableHead className="text-center">Writing</TableHead>
              <TableHead className="text-center">English</TableHead>
              <TableHead className="text-center">History</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.map((student) => (
              <TableRow key={student.id}>
                <TableCell className="font-medium">{student.student_name}</TableCell>
                <TableCell className="text-center">{student.math_score}</TableCell>
                <TableCell className="text-center">{student.reading_score}</TableCell>
                <TableCell className="text-center">{student.writing_score}</TableCell>
                <TableCell className="text-center">{student.english_score}</TableCell>
                <TableCell className="text-center">{student.history_score}</TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(student.id, student.student_name)}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default PerformanceChart;

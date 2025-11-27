import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { MessageSquare, Check, ChevronsUpDown } from "lucide-react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface TeacherFeedbackProps {
  userId: string;
}

interface Student {
  id: string;
  student_name: string;
}

interface Feedback {
  id: string;
  student_id: string;
  feedback: string;
  rating: number;
  teacher_email: string | null;
  created_at: string;
  students: { student_name: string };
}

const TeacherFeedback = ({ userId }: TeacherFeedbackProps) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<string>("");
  const [feedback, setFeedback] = useState("");
  const [rating, setRating] = useState<string>("3");
  const [teacherEmail, setTeacherEmail] = useState("");
  const [feedbackList, setFeedbackList] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchStudents();
    fetchFeedback();
  }, [userId]);

  const fetchStudents = async () => {
    try {
      const { data, error } = await supabase
        .from("students")
        .select("id, student_name")
        .eq("user_id", userId)
        .order("student_name");

      if (error) throw error;
      
      // Filter out invalid entries - keep it simple and permissive
      const validStudents = (data || []).filter((student) => {
        const name = student.student_name;
        if (!name) return false;
        
        // Convert to string
        const nameStr = String(name).trim();
        if (!nameStr) return false;
        
        // Remove quotes and clean up
        const cleanName = nameStr.replace(/^["']|["']$/g, '').trim().toLowerCase();
        
        // Filter out obvious invalid values
        if (cleanName === "female" || cleanName === "male") return false;
        if (cleanName === "0" || cleanName === "1") return false;
        if (/^\d+$/.test(cleanName)) return false;
        
        // Must have at least 2 characters and contain at least one letter
        if (cleanName.length < 2) return false;
        if (!/[a-zA-Z]/.test(cleanName)) return false;
        
        return true;
      });
      
      console.log("Valid students loaded:", validStudents.length, "from total:", data?.length);
      setStudents(validStudents);
    } catch (error) {
      console.error("Error fetching students:", error);
      toast.error("Failed to load students");
    }
  };

  const fetchFeedback = async () => {
    try {
      const { data, error } = await supabase
        .from("teacher_feedback")
        .select(`
          id,
          student_id,
          feedback,
          rating,
          teacher_email,
          created_at,
          students(student_name)
        `)
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setFeedbackList(data || []);
    } catch (error) {
      console.error("Error fetching feedback:", error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedStudent || !feedback.trim()) {
      toast.error("Please select a student and enter feedback");
      return;
    }

    // Validate email if provided
    if (teacherEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(teacherEmail.trim())) {
      toast.error("Please enter a valid email address");
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase
        .from("teacher_feedback")
        .insert({
          student_id: selectedStudent,
          user_id: userId,
          feedback: feedback.trim(),
          rating: parseInt(rating),
          teacher_email: teacherEmail.trim() || null,
        });

      if (error) throw error;

      toast.success("Feedback added successfully!");
      setFeedback("");
      setTeacherEmail("");
      setSelectedStudent("");
      setRating("3");
      setOpen(false);
      fetchFeedback();
    } catch (error) {
      console.error("Error adding feedback:", error);
      toast.error("Failed to add feedback");
    } finally {
      setLoading(false);
    }
  };

  const selectedStudentName = students.find((s) => s.id === selectedStudent)?.student_name || "";

  // Filter students based on search query
  const filteredStudents = students.filter((student) => 
    student.student_name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {students.length === 0 ? (
        <Card style={{ background: "var(--gradient-card)" }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              Add Teacher Feedback
            </CardTitle>
            <CardDescription>Provide feedback for your students</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-2">
                No valid students found in your records.
              </p>
              <p className="text-sm text-muted-foreground">
                Please add students with valid names first using the "Add Student" section.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card style={{ background: "var(--gradient-card)" }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" />
              Add Teacher Feedback
            </CardTitle>
            <CardDescription>Provide feedback for your students</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="student">Select Student ({students.length} available)</Label>
                <Popover open={open} onOpenChange={setOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      role="combobox"
                      aria-expanded={open}
                      className="w-full justify-between"
                    >
                      {selectedStudentName || "Search and select student..."}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0 bg-popover z-50" align="start">
                    <Command className="bg-popover" shouldFilter={false}>
                      <CommandInput 
                        placeholder="Type student name to search..." 
                        className="h-9"
                        value={searchQuery}
                        onValueChange={setSearchQuery}
                      />
                      <CommandList>
                        <CommandEmpty>
                          {searchQuery 
                            ? `No student found matching "${searchQuery}"`
                            : "Start typing to search students..."}
                        </CommandEmpty>
                        <CommandGroup>
                          {filteredStudents.map((student) => (
                            <CommandItem
                              key={student.id}
                              value={student.id}
                              onSelect={() => {
                                console.log("Selected:", student.student_name, "ID:", student.id);
                                setSelectedStudent(student.id);
                                setSearchQuery("");
                                setOpen(false);
                              }}
                            >
                              <Check
                                className={cn(
                                  "mr-2 h-4 w-4",
                                  selectedStudent === student.id ? "opacity-100" : "opacity-0"
                                )}
                              />
                              {student.student_name}
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>

              <div className="space-y-2">
                <Label htmlFor="rating">Rating (1-5)</Label>
                <Select value={rating} onValueChange={setRating}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 - Needs Improvement</SelectItem>
                    <SelectItem value="2">2 - Below Average</SelectItem>
                    <SelectItem value="3">3 - Average</SelectItem>
                    <SelectItem value="4">4 - Good</SelectItem>
                    <SelectItem value="5">5 - Excellent</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Teacher Email (Optional)</Label>
                <input
                  id="email"
                  type="email"
                  value={teacherEmail}
                  onChange={(e) => setTeacherEmail(e.target.value)}
                  placeholder="teacher@example.com"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="feedback">Feedback</Label>
                <Textarea
                  id="feedback"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Enter your feedback here..."
                  rows={4}
                />
              </div>

              <Button type="submit" disabled={loading} className="w-full">
                {loading ? "Submitting..." : "Submit Feedback"}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {feedbackList.length > 0 && (
        <Card style={{ background: "var(--gradient-card)" }}>
          <CardHeader>
            <CardTitle>Recent Feedback</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 max-h-[400px] overflow-y-auto">
            {feedbackList.map((item) => (
              <div key={item.id} className="border-b border-border pb-3 last:border-0">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold">{item.students?.student_name}</p>
                    {item.teacher_email && (
                      <p className="text-xs text-muted-foreground">{item.teacher_email}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < item.rating ? "text-yellow-500" : "text-muted-foreground"}>
                        ★
                      </span>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground">{item.feedback}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date(item.created_at).toLocaleDateString()}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default TeacherFeedback;

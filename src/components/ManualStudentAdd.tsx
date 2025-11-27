import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Plus } from "lucide-react";

interface ManualStudentAddProps {
  userId: string;
  onSuccess?: () => void;
}

const ManualStudentAdd = ({ userId, onSuccess }: ManualStudentAddProps) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    studentName: "",
    gender: "",
    ethnicity: "",
    parentalEducation: "",
    lunchType: "",
    testPrep: "",
    mathScore: "",
    readingScore: "",
    writingScore: "",
    englishScore: "",
    historyScore: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAdding(true);

    try {
      const { error } = await supabase.from("students").insert({
        user_id: userId,
        student_name: formData.studentName || "Unknown",
        gender: formData.gender,
        ethnicity: formData.ethnicity,
        parental_education: formData.parentalEducation,
        lunch_type: formData.lunchType,
        test_prep: formData.testPrep,
        math_score: parseInt(formData.mathScore) || 0,
        reading_score: parseInt(formData.readingScore) || 0,
        writing_score: parseInt(formData.writingScore) || 0,
        english_score: parseInt(formData.englishScore) || 0,
        history_score: parseInt(formData.historyScore) || 0,
      });

      if (error) throw error;

      toast.success("Student added successfully!");
      
      // Reset form
      setFormData({
        studentName: "",
        gender: "",
        ethnicity: "",
        parentalEducation: "",
        lunchType: "",
        testPrep: "",
        mathScore: "",
        readingScore: "",
        writingScore: "",
        englishScore: "",
        historyScore: "",
      });

      if (onSuccess) onSuccess();
    } catch (error: any) {
      toast.error(error.message || "Failed to add student");
      console.error("Manual add error:", error);
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <Label>Student Name *</Label>
          <Input
            value={formData.studentName}
            onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
            placeholder="Enter student name"
            required
          />
        </div>

        <div>
          <Label>Gender</Label>
          <Input
            value={formData.gender}
            onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
            placeholder="Male/Female"
          />
        </div>

        <div>
          <Label>Ethnicity</Label>
          <Input
            value={formData.ethnicity}
            onChange={(e) => setFormData({ ...formData, ethnicity: e.target.value })}
            placeholder="Ethnicity"
          />
        </div>

        <div>
          <Label>Parental Education</Label>
          <Input
            value={formData.parentalEducation}
            onChange={(e) => setFormData({ ...formData, parentalEducation: e.target.value })}
            placeholder="Education level"
          />
        </div>

        <div>
          <Label>Lunch Type</Label>
          <Input
            value={formData.lunchType}
            onChange={(e) => setFormData({ ...formData, lunchType: e.target.value })}
            placeholder="Standard/Free"
          />
        </div>

        <div>
          <Label>Test Prep</Label>
          <Input
            value={formData.testPrep}
            onChange={(e) => setFormData({ ...formData, testPrep: e.target.value })}
            placeholder="None/Completed"
          />
        </div>

        <div>
          <Label>Math Score</Label>
          <Input
            type="number"
            value={formData.mathScore}
            onChange={(e) => setFormData({ ...formData, mathScore: e.target.value })}
            placeholder="0-100"
          />
        </div>

        <div>
          <Label>Reading Score</Label>
          <Input
            type="number"
            value={formData.readingScore}
            onChange={(e) => setFormData({ ...formData, readingScore: e.target.value })}
            placeholder="0-100"
          />
        </div>

        <div>
          <Label>Writing Score</Label>
          <Input
            type="number"
            value={formData.writingScore}
            onChange={(e) => setFormData({ ...formData, writingScore: e.target.value })}
            placeholder="0-100"
          />
        </div>

        <div>
          <Label>English Score</Label>
          <Input
            type="number"
            value={formData.englishScore}
            onChange={(e) => setFormData({ ...formData, englishScore: e.target.value })}
            placeholder="0-100"
          />
        </div>

        <div>
          <Label>History Score</Label>
          <Input
            type="number"
            value={formData.historyScore}
            onChange={(e) => setFormData({ ...formData, historyScore: e.target.value })}
            placeholder="0-100"
          />
        </div>
      </div>

      <Button type="submit" disabled={isAdding} className="w-full">
        <Plus className="h-4 w-4 mr-2" />
        {isAdding ? "Adding..." : "Add Student"}
      </Button>
    </form>
  );
};

export default ManualStudentAdd;

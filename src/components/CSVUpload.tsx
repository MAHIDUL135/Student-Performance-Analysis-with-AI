import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Upload } from "lucide-react";

interface CSVUploadProps {
  userId: string;
}

const CSVUpload = ({ userId }: CSVUploadProps) => {
  const [isUploading, setIsUploading] = useState(false);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);

    try {
      const text = await file.text();
      const lines = text.split("\n").filter(line => line.trim());
      
      if (lines.length < 2) {
        throw new Error("CSV file must have at least a header and one data row");
      }

      const header = lines[0].toLowerCase().split(",").map(col => col.trim());
      console.log("CSV Header detected:", header);

      // Map header columns to indices
      const getColumnIndex = (possibleNames: string[]) => {
        for (const name of possibleNames) {
          const index = header.findIndex(h => h.includes(name));
          if (index !== -1) return index;
        }
        return -1;
      };

      const nameIdx = getColumnIndex(["name", "student"]);
      const genderIdx = getColumnIndex(["gender", "sex"]);
      const ethnicityIdx = getColumnIndex(["ethnicity", "race"]);
      const parentalEdIdx = getColumnIndex(["parental", "parent", "education"]);
      const lunchIdx = getColumnIndex(["lunch"]);
      const testPrepIdx = getColumnIndex(["test", "prep"]);
      const mathIdx = getColumnIndex(["math"]);
      const readingIdx = getColumnIndex(["reading", "read"]);
      const writingIdx = getColumnIndex(["writing", "write"]);
      const englishIdx = getColumnIndex(["english"]);
      const historyIdx = getColumnIndex(["history"]);

      if (nameIdx === -1) {
        throw new Error("CSV must have a 'name' column");
      }

      const students = lines.slice(1).map((row, idx) => {
        const columns = row.split(",").map(col => col.trim());
        
        const student = {
          user_id: userId,
          student_name: columns[nameIdx] || `Student ${idx + 1}`,
          gender: genderIdx !== -1 ? columns[genderIdx] : "",
          ethnicity: ethnicityIdx !== -1 ? columns[ethnicityIdx] : "",
          parental_education: parentalEdIdx !== -1 ? columns[parentalEdIdx] : "",
          lunch_type: lunchIdx !== -1 ? columns[lunchIdx] : "",
          test_prep: testPrepIdx !== -1 ? columns[testPrepIdx] : "",
          math_score: mathIdx !== -1 ? parseInt(columns[mathIdx]) || 0 : 0,
          reading_score: readingIdx !== -1 ? parseInt(columns[readingIdx]) || 0 : 0,
          writing_score: writingIdx !== -1 ? parseInt(columns[writingIdx]) || 0 : 0,
          english_score: englishIdx !== -1 ? parseInt(columns[englishIdx]) || 0 : 0,
          history_score: historyIdx !== -1 ? parseInt(columns[historyIdx]) || 0 : 0,
        };

        console.log(`Parsed student ${idx + 1}:`, student);
        return student;
      });

      const { error } = await supabase.from("students").insert(students);

      if (error) throw error;

      toast.success(`Successfully uploaded ${students.length} student records!`);
      window.location.reload(); // Refresh to show new data
      event.target.value = "";
    } catch (error: any) {
      toast.error(error.message || "Failed to upload CSV");
      console.error("CSV upload error:", error);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center w-full">
        <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors">
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <Upload className="h-8 w-8 text-primary mb-2" />
            <p className="mb-2 text-sm text-muted-foreground">
              <span className="font-semibold">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-muted-foreground">CSV files only</p>
          </div>
          <input
            type="file"
            accept=".csv"
            className="hidden"
            onChange={handleFileUpload}
            disabled={isUploading}
          />
        </label>
      </div>
      {isUploading && <p className="text-sm text-center text-muted-foreground">Uploading...</p>}
      
      <div className="text-xs text-muted-foreground space-y-1 p-3 bg-muted/30 rounded-lg">
        <p className="font-semibold">Expected CSV format:</p>
        <p className="font-mono text-[10px]">name,gender,ethnicity,parental_education,lunch_type,test_prep,math,reading,writing,english,history</p>
        <p className="mt-2">Or with email:</p>
        <p className="font-mono text-[10px]">name,email,gender,ethnicity,parental_education,lunch_type,test_prep,math,reading,writing,english,history</p>
      </div>
    </div>
  );
};

export default CSVUpload;

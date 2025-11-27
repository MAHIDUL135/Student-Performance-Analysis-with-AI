import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Brain } from "lucide-react";

interface PredictionInterfaceProps {
  userId: string;
}

const PredictionInterface = ({ userId }: PredictionInterfaceProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [formData, setFormData] = useState({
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

  const handlePredict = async () => {
    setIsLoading(true);
    setPrediction(null);

    try {
      // Call ML prediction edge function
      const { data, error } = await supabase.functions.invoke("predict-performance", {
        body: {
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
        },
      });

      if (error) throw error;

      setPrediction(data.prediction);
      toast.success("Prediction generated successfully!");
    } catch (error: any) {
      toast.error(error.message || "Failed to generate prediction");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Gender</Label>
          <Select value={formData.gender} onValueChange={(v) => setFormData({ ...formData, gender: v })}>
            <SelectTrigger>
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Test Prep</Label>
          <Select value={formData.testPrep} onValueChange={(v) => setFormData({ ...formData, testPrep: v })}>
            <SelectTrigger>
              <SelectValue placeholder="Select" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label>Math Score</Label>
          <Input
            type="number"
            placeholder="0-100"
            value={formData.mathScore}
            onChange={(e) => setFormData({ ...formData, mathScore: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label>Reading Score</Label>
          <Input
            type="number"
            placeholder="0-100"
            value={formData.readingScore}
            onChange={(e) => setFormData({ ...formData, readingScore: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label>Writing Score</Label>
          <Input
            type="number"
            placeholder="0-100"
            value={formData.writingScore}
            onChange={(e) => setFormData({ ...formData, writingScore: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label>English Score</Label>
          <Input
            type="number"
            placeholder="0-100"
            value={formData.englishScore}
            onChange={(e) => setFormData({ ...formData, englishScore: e.target.value })}
          />
        </div>

        <div className="space-y-2 col-span-2">
          <Label>History Score</Label>
          <Input
            type="number"
            placeholder="0-100"
            value={formData.historyScore}
            onChange={(e) => setFormData({ ...formData, historyScore: e.target.value })}
          />
        </div>
      </div>

      <Button onClick={handlePredict} disabled={isLoading} className="w-full">
        <Brain className="h-4 w-4 mr-2" />
        {isLoading ? "Generating..." : "Generate Prediction"}
      </Button>

      {prediction && (
        <div className="mt-4 p-4 rounded-lg bg-primary/10 border border-primary/20">
          <p className="text-sm font-medium">Prediction Result:</p>
          <p className="text-lg font-bold text-primary mt-1">{prediction}</p>
        </div>
      )}
    </div>
  );
};

export default PredictionInterface;

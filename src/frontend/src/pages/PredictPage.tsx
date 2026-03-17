import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useSavePerformance } from "../hooks/useQueries";
import { predictPerformance } from "../utils/prediction";

type Page =
  | "home"
  | "predict"
  | "result"
  | "about"
  | "technologies"
  | "contact";

interface FormData {
  studentName: string;
  studyHours: string;
  attendance: string;
  assignmentMarks: string;
  internalMarks: string;
  previousMarks: string;
}

interface PredictPageProps {
  onResult: (data: {
    studentName: string;
    studyHours: number;
    attendance: number;
    assignmentMarks: number;
    internalMarks: number;
    previousMarks: number;
    score: number;
    level: string;
    color: string;
    emoji: string;
    description: string;
  }) => void;
  onNavigate: (page: Page) => void;
}

export default function PredictPage({ onResult }: PredictPageProps) {
  const [form, setForm] = useState<FormData>({
    studentName: "",
    studyHours: "",
    attendance: "",
    assignmentMarks: "",
    internalMarks: "",
    previousMarks: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const { mutateAsync: savePerformance, isPending } = useSavePerformance();

  const validate = (): boolean => {
    const errs: Partial<FormData> = {};
    if (!form.studentName.trim()) errs.studentName = "Name is required";
    const sh = Number.parseFloat(form.studyHours);
    if (Number.isNaN(sh) || sh < 0 || sh > 24) errs.studyHours = "Enter 0–24";
    const att = Number.parseFloat(form.attendance);
    if (Number.isNaN(att) || att < 0 || att > 100)
      errs.attendance = "Enter 0–100";
    const am = Number.parseFloat(form.assignmentMarks);
    if (Number.isNaN(am) || am < 0 || am > 100)
      errs.assignmentMarks = "Enter 0–100";
    const im = Number.parseFloat(form.internalMarks);
    if (Number.isNaN(im) || im < 0 || im > 100)
      errs.internalMarks = "Enter 0–100";
    const pm = Number.parseFloat(form.previousMarks);
    if (Number.isNaN(pm) || pm < 0 || pm > 100)
      errs.previousMarks = "Enter 0–100";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const studyHours = Number.parseFloat(form.studyHours);
    const attendance = Number.parseFloat(form.attendance);
    const assignmentMarks = Number.parseFloat(form.assignmentMarks);
    const internalMarks = Number.parseFloat(form.internalMarks);
    const previousMarks = Number.parseFloat(form.previousMarks);

    const result = predictPerformance({
      studyHours,
      attendance,
      assignmentMarks,
      internalMarks,
      previousMarks,
    });

    try {
      await savePerformance({
        studentName: form.studentName.trim(),
        studyHours,
        attendancePercentage: attendance,
        assignmentMarks,
        internalMarks,
        previousExamMarks: previousMarks,
        predictedFinalScore: result.score,
      });
    } catch {
      // Save failure is non-blocking
    }

    toast.success("Prediction complete!");
    onResult({
      studentName: form.studentName.trim(),
      studyHours,
      attendance,
      assignmentMarks,
      internalMarks,
      previousMarks,
      ...result,
    });
  };

  const fields = [
    {
      id: "studentName",
      label: "Student Name",
      placeholder: "e.g. Arjun Sharma",
      type: "text",
      ocid: "predict.name.input",
      hint: "",
    },
    {
      id: "studyHours",
      label: "Study Hours per Day",
      placeholder: "e.g. 6",
      type: "number",
      ocid: "predict.study_hours.input",
      hint: "0 – 24",
    },
    {
      id: "attendance",
      label: "Attendance Percentage",
      placeholder: "e.g. 85",
      type: "number",
      ocid: "predict.attendance.input",
      hint: "0 – 100",
    },
    {
      id: "assignmentMarks",
      label: "Assignment Marks",
      placeholder: "e.g. 78",
      type: "number",
      ocid: "predict.assignment_marks.input",
      hint: "0 – 100",
    },
    {
      id: "internalMarks",
      label: "Internal Exam Marks",
      placeholder: "e.g. 72",
      type: "number",
      ocid: "predict.internal_marks.input",
      hint: "0 – 100",
    },
    {
      id: "previousMarks",
      label: "Previous Exam Marks",
      placeholder: "e.g. 68",
      type: "number",
      ocid: "predict.previous_marks.input",
      hint: "0 – 100",
    },
  ] as const;

  return (
    <main className="flex-1 container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
            Predict <span className="gradient-text">Performance</span>
          </h1>
          <p className="text-muted-foreground">
            Fill in the student details below for an AI-powered prediction
          </p>
        </div>

        <Card className="shadow-card border border-border opacity-0 animate-scale-in">
          <CardHeader>
            <CardTitle className="text-lg font-display">
              Student Information
            </CardTitle>
            <CardDescription>
              All fields are required for accurate prediction
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} noValidate>
              <div className="grid gap-5">
                {fields.map((field) => (
                  <div key={field.id} className="space-y-1.5">
                    <Label htmlFor={field.id} className="text-sm font-medium">
                      {field.label}
                      {field.hint && (
                        <span className="text-muted-foreground ml-1.5 font-normal">
                          ({field.hint})
                        </span>
                      )}
                    </Label>
                    <Input
                      id={field.id}
                      data-ocid={field.ocid}
                      type={field.type}
                      placeholder={field.placeholder}
                      value={form[field.id as keyof FormData]}
                      min={field.type === "number" ? 0 : undefined}
                      max={
                        field.id === "studyHours"
                          ? 24
                          : field.type === "number"
                            ? 100
                            : undefined
                      }
                      onChange={(e) => {
                        setForm((prev) => ({
                          ...prev,
                          [field.id]: e.target.value,
                        }));
                        if (errors[field.id as keyof FormData]) {
                          setErrors((prev) => ({
                            ...prev,
                            [field.id]: undefined,
                          }));
                        }
                      }}
                      className={
                        errors[field.id as keyof FormData]
                          ? "border-destructive focus-visible:ring-destructive"
                          : ""
                      }
                    />
                    {errors[field.id as keyof FormData] && (
                      <p className="text-xs text-destructive">
                        {errors[field.id as keyof FormData]}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <Button
                type="submit"
                data-ocid="predict.submit_button"
                disabled={isPending}
                className="w-full mt-6 h-11 font-semibold text-base"
                size="lg"
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  "Predict Performance"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

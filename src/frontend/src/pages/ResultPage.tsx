import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  Clock,
  FileText,
  TrendingUp,
  User,
} from "lucide-react";

type Page =
  | "home"
  | "predict"
  | "result"
  | "about"
  | "technologies"
  | "contact";

interface ResultData {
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
}

interface ResultPageProps {
  data: ResultData;
  onNavigate: (page: Page) => void;
}

const colorMap: Record<
  string,
  { badge: string; bg: string; border: string; text: string; progress: string }
> = {
  excellent: {
    badge: "bg-excellent/10 text-excellent border-excellent/30",
    bg: "bg-excellent",
    border: "border-excellent",
    text: "text-excellent",
    progress: "[&>div]:bg-[oklch(0.6_0.18_145)]",
  },
  good: {
    badge: "bg-good/10 text-good border-good/30",
    bg: "bg-good",
    border: "border-good",
    text: "text-good",
    progress: "[&>div]:bg-[oklch(0.5_0.18_225)]",
  },
  average: {
    badge: "bg-average/10 text-average border-average/30",
    bg: "bg-average",
    border: "border-average",
    text: "text-average",
    progress: "[&>div]:bg-[oklch(0.7_0.18_55)]",
  },
  poor: {
    badge: "bg-poor/10 text-poor border-poor/30",
    bg: "bg-poor",
    border: "border-poor",
    text: "text-poor",
    progress: "[&>div]:bg-[oklch(0.55_0.22_25)]",
  },
};

const inputSummary = (data: ResultData) => [
  {
    icon: <Clock size={14} />,
    label: "Study Hours",
    value: `${data.studyHours}h / day`,
  },
  {
    icon: <TrendingUp size={14} />,
    label: "Attendance",
    value: `${data.attendance}%`,
  },
  {
    icon: <FileText size={14} />,
    label: "Assignment Marks",
    value: `${data.assignmentMarks}/100`,
  },
  {
    icon: <BookOpen size={14} />,
    label: "Internal Marks",
    value: `${data.internalMarks}/100`,
  },
  {
    icon: <BarChart3 size={14} />,
    label: "Previous Marks",
    value: `${data.previousMarks}/100`,
  },
];

export default function ResultPage({ data, onNavigate }: ResultPageProps) {
  const colors = colorMap[data.color] ?? colorMap.average;

  return (
    <main className="flex-1 container mx-auto px-4 py-12 md:py-16">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
            Prediction <span className="gradient-text">Result</span>
          </h1>
          <p className="text-muted-foreground">
            AI-powered performance analysis complete
          </p>
        </div>

        {/* Main result card */}
        <Card
          data-ocid="result.card"
          className={`shadow-card-hover border-2 ${colors.border} opacity-0 animate-scale-in mb-4`}
        >
          <CardContent className="p-6 md:p-8">
            {/* Student header */}
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-border">
              <div className="w-12 h-12 rounded-full hero-gradient flex items-center justify-center text-white">
                <User size={22} />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                  Student
                </p>
                <h2 className="text-xl font-display font-bold text-foreground">
                  {data.studentName}
                </h2>
              </div>
            </div>

            {/* Score */}
            <div className="text-center mb-6">
              <p className="text-sm font-medium text-muted-foreground mb-1">
                Predicted Final Score
              </p>
              <div
                className={`text-6xl font-display font-bold ${colors.text} mb-2`}
              >
                {data.score.toFixed(1)}
              </div>
              <p className="text-sm text-muted-foreground">out of 100</p>
            </div>

            {/* Progress bar */}
            <div className="mb-6">
              <Progress
                value={data.score}
                className={`h-3 rounded-full ${colors.progress}`}
              />
            </div>

            {/* Performance badge */}
            <div
              data-ocid="result.performance.card"
              className={`rounded-xl p-4 text-center mb-4 ${colors.badge} border`}
            >
              <p className="text-3xl mb-1">{data.emoji}</p>
              <Badge
                className={`text-sm font-semibold px-3 py-0.5 ${colors.badge} border-0 mb-2`}
              >
                {data.level}
              </Badge>
              <p className="text-sm">{data.description}</p>
            </div>
          </CardContent>
        </Card>

        {/* Input summary */}
        <Card className="shadow-card border border-border opacity-0 animate-fade-up-delay-1 mb-6">
          <CardContent className="p-5">
            <h3 className="text-sm font-semibold text-foreground mb-3">
              Input Summary
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {inputSummary(data).map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 text-sm"
                >
                  <span className="text-primary">{item.icon}</span>
                  <span className="text-muted-foreground">{item.label}:</span>
                  <span className="font-medium text-foreground">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            data-ocid="predict_again.button"
            onClick={() => onNavigate("predict")}
            className="flex-1 font-semibold"
            size="lg"
          >
            Predict Again
          </Button>
          <Button
            variant="outline"
            onClick={() => onNavigate("home")}
            className="flex-1"
            size="lg"
          >
            <ArrowLeft size={16} className="mr-2" />
            Back to Home
          </Button>
        </div>
      </div>
    </main>
  );
}

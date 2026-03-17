export interface PredictionInput {
  studyHours: number;
  attendance: number;
  assignmentMarks: number;
  internalMarks: number;
  previousMarks: number;
}

export interface PredictionResult {
  score: number;
  level: "Excellent" | "Good" | "Average" | "Poor";
  color: "excellent" | "good" | "average" | "poor";
  emoji: string;
  description: string;
}

export function predictPerformance(input: PredictionInput): PredictionResult {
  const raw =
    (input.studyHours / 10) * 20 +
    (input.attendance / 100) * 20 +
    (input.assignmentMarks / 100) * 20 +
    (input.internalMarks / 100) * 20 +
    (input.previousMarks / 100) * 20;

  const score = Math.min(100, Math.max(0, raw));

  if (score >= 85) {
    return {
      score,
      level: "Excellent",
      color: "excellent",
      emoji: "🏆",
      description: "Outstanding performance! Keep up the exceptional work.",
    };
  }
  if (score >= 70) {
    return {
      score,
      level: "Good",
      color: "good",
      emoji: "⭐",
      description:
        "Good performance! A little more effort can take you to excellence.",
    };
  }
  if (score >= 50) {
    return {
      score,
      level: "Average",
      color: "average",
      emoji: "📚",
      description:
        "Average performance. Focus on weak areas to improve significantly.",
    };
  }
  return {
    score,
    level: "Poor",
    color: "poor",
    emoji: "💪",
    description:
      "Needs improvement. Increase study hours and attendance for better results.",
  };
}

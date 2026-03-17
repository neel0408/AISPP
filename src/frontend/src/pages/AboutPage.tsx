import { Card, CardContent } from "@/components/ui/card";
import { Brain, CheckCircle2, Lightbulb, Target, Users } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Data Collection",
    description:
      "Student academic data is collected including study habits, attendance records, assignment completion, and internal exam scores.",
  },
  {
    step: "02",
    title: "Feature Engineering",
    description:
      "Five key features are extracted and normalized: study hours, attendance %, assignment marks, internal marks, and previous exam marks.",
  },
  {
    step: "03",
    title: "Linear Regression Model",
    description:
      "A weighted Linear Regression algorithm assigns equal importance (20% each) to all five features and computes a predicted final score.",
  },
  {
    step: "04",
    title: "Performance Classification",
    description:
      "The predicted score is classified into four categories: Excellent (≥85), Good (≥70), Average (≥50), or Poor (<50).",
  },
  {
    step: "05",
    title: "Results & Insights",
    description:
      "Detailed results with performance badges, color-coded indicators, and actionable feedback are presented to the student.",
  },
];

const goals = [
  "Demonstrate practical application of Machine Learning in education",
  "Help educators identify at-risk students early",
  "Provide students with data-driven self-assessment tools",
  "Showcase integration of AI with modern web technologies",
  "Create an accessible, easy-to-use prediction interface",
];

export default function AboutPage() {
  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="hero-gradient py-14 md:py-18">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 border border-white/20 rounded-full px-4 py-1.5 mb-4 text-white/90 text-sm">
            <Lightbulb size={14} />
            <span>About This Project</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-3">
            About the Project
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            An AI-powered college mini project demonstrating how Machine
            Learning can predict and improve student academic performance.
          </p>
        </div>
      </section>

      {/* Description */}
      <section className="container mx-auto px-4 py-14">
        <div className="max-w-3xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div>
              <div className="w-11 h-11 rounded-xl hero-gradient flex items-center justify-center text-white mb-4">
                <Brain size={20} />
              </div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-3">
                What is this project?
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                The AI Based Student Performance Prediction System is a college
                mini project that uses Linear Regression — a foundational
                supervised Machine Learning algorithm — to predict a student's
                final examination score based on five academic input parameters.
              </p>
            </div>
            <div>
              <div className="w-11 h-11 rounded-xl hero-gradient flex items-center justify-center text-white mb-4">
                <Target size={20} />
              </div>
              <h2 className="text-2xl font-display font-bold text-foreground mb-3">
                Why Linear Regression?
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Linear Regression is ideal for this use case because student
                performance has a fairly linear relationship with inputs like
                study hours and attendance. It is interpretable, computationally
                efficient, and perfect for a college-level AI demonstration.
              </p>
            </div>
          </div>

          {/* Steps */}
          <h2 className="text-2xl font-display font-bold text-foreground mb-6">
            How <span className="gradient-text">AI Prediction</span> Works
          </h2>
          <div className="space-y-4 mb-12">
            {steps.map((s) => (
              <Card
                key={s.step}
                className="card-hover border border-border shadow-card"
              >
                <CardContent className="p-5 flex gap-4">
                  <div className="shrink-0 w-10 h-10 rounded-lg hero-gradient flex items-center justify-center text-white text-xs font-bold">
                    {s.step}
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground mb-1">
                      {s.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {s.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Goals */}
          <Card className="border border-border shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg hero-gradient flex items-center justify-center text-white">
                  <Users size={16} />
                </div>
                <h2 className="text-xl font-display font-bold text-foreground">
                  Project Goals
                </h2>
              </div>
              <ul className="space-y-2.5">
                {goals.map((goal) => (
                  <li
                    key={goal}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <CheckCircle2
                      size={15}
                      className="text-primary shrink-0 mt-0.5"
                    />
                    {goal}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}

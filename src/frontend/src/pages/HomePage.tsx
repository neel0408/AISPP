import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  BarChart3,
  Brain,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

type Page =
  | "home"
  | "predict"
  | "result"
  | "about"
  | "technologies"
  | "contact";

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

const features = [
  {
    icon: <Target className="w-6 h-6" />,
    title: "Data Input",
    description:
      "Enter student's academic data including study hours, attendance, assignment scores, and internal exam marks.",
    delay: "animate-fade-up-delay-1",
  },
  {
    icon: <Brain className="w-6 h-6" />,
    title: "AI Analysis",
    description:
      "Our Linear Regression model processes the input data using weighted algorithms to compute a performance score.",
    delay: "animate-fade-up-delay-2",
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Performance Prediction",
    description:
      "Receive instant predictions categorized as Excellent, Good, Average, or Poor with actionable insights.",
    delay: "animate-fade-up-delay-3",
  },
];

const stats = [
  { value: "5", label: "Input Parameters", icon: <Zap size={16} /> },
  { value: "4", label: "Performance Levels", icon: <TrendingUp size={16} /> },
  { value: "100%", label: "Client-side ML", icon: <Brain size={16} /> },
  { value: "∞", label: "Predictions", icon: <Users size={16} /> },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white/5 -translate-x-1/3 translate-y-1/3" />
        <div className="absolute top-1/2 left-1/2 w-48 h-48 rounded-full bg-white/3 -translate-x-1/2 -translate-y-1/2" />

        <div className="container mx-auto px-4 py-20 md:py-28 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6 text-white/90 text-sm font-medium opacity-0 animate-fade-up">
            <Brain size={14} />
            <span>Machine Learning · Linear Regression</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-display font-bold text-white leading-tight mb-5 opacity-0 animate-fade-up-delay-1">
            AI Based Student
            <br />
            <span className="text-white/80">Performance Prediction</span>
          </h1>

          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed opacity-0 animate-fade-up-delay-2">
            Leverage the power of Artificial Intelligence and Machine Learning
            to accurately predict student academic performance and unlock
            personalized insights.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 opacity-0 animate-fade-up-delay-3">
            <Button
              size="lg"
              data-ocid="home.get_started.button"
              onClick={() => onNavigate("predict")}
              className="bg-white text-primary hover:bg-white/90 font-semibold px-8 shadow-lg"
            >
              Get Started
              <ArrowRight size={16} className="ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => onNavigate("about")}
              className="border-white/40 text-white hover:bg-white/10 hover:text-white bg-transparent"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-border bg-white">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex items-center justify-center gap-1.5 text-primary mb-1">
                  {stat.icon}
                  <span className="text-2xl font-display font-bold">
                    {stat.value}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-16 md:py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
            How It <span className="gradient-text">Works</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            A simple three-step process powered by Machine Learning
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <Card
              key={f.title}
              className={`card-hover shadow-card opacity-0 ${f.delay} border border-border`}
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl hero-gradient flex items-center justify-center text-white mb-4">
                  {f.icon}
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                    Step {i + 1}
                  </span>
                </div>
                <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {f.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA banner */}
      <section className="container mx-auto px-4 pb-16">
        <div className="hero-gradient rounded-2xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-white/5 translate-x-1/4 -translate-y-1/4" />
          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-3">
              Ready to predict performance?
            </h2>
            <p className="text-white/70 mb-6 max-w-md mx-auto">
              Enter student details and get an instant AI-powered performance
              prediction.
            </p>
            <Button
              size="lg"
              onClick={() => onNavigate("predict")}
              className="bg-white text-primary hover:bg-white/90 font-semibold"
            >
              Start Predicting
              <ArrowRight size={16} className="ml-2" />
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}

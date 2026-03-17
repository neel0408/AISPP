import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const technologies = [
  {
    emoji: "🐍",
    name: "Python",
    category: "Language",
    description:
      "The primary programming language for the backend. Python's rich ecosystem makes it ideal for data science and machine learning applications.",
    highlights: ["Simple syntax", "Rich ML libraries", "Widely used in AI"],
  },
  {
    emoji: "🤖",
    name: "Machine Learning",
    category: "AI/ML",
    description:
      "A subset of Artificial Intelligence that enables systems to learn from data and make predictions without being explicitly programmed.",
    highlights: [
      "Pattern recognition",
      "Data-driven insights",
      "Predictive modeling",
    ],
  },
  {
    emoji: "📈",
    name: "Linear Regression",
    category: "Algorithm",
    description:
      "A supervised ML algorithm that models the relationship between input variables and a continuous output by fitting a linear equation to the data.",
    highlights: ["Interpretable results", "Fast training", "Continuous output"],
  },
  {
    emoji: "🌶️",
    name: "Flask",
    category: "Backend Framework",
    description:
      "A lightweight Python web framework used to build the REST API backend that serves ML predictions to the frontend.",
    highlights: ["Minimal setup", "REST API support", "Python-native"],
  },
  {
    emoji: "⚛️",
    name: "React",
    category: "Frontend Framework",
    description:
      "A modern JavaScript library for building user interfaces using reusable components with efficient state management.",
    highlights: ["Component-based", "Virtual DOM", "Rich ecosystem"],
  },
  {
    emoji: "🎨",
    name: "Tailwind CSS",
    category: "Styling",
    description:
      "A utility-first CSS framework that enables rapid, responsive UI development with a consistent design system and minimal custom CSS.",
    highlights: ["Utility classes", "Responsive design", "OKLCH colors"],
  },
  {
    emoji: "📜",
    name: "TypeScript",
    category: "Language",
    description:
      "A strongly-typed superset of JavaScript that provides compile-time type checking, making code more robust and maintainable.",
    highlights: ["Type safety", "Better tooling", "Error prevention"],
  },
  {
    emoji: "🌐",
    name: "HTML5 & CSS3",
    category: "Web Standards",
    description:
      "The foundational technologies of the web - HTML5 provides semantic structure while CSS3 enables modern, animated styling.",
    highlights: ["Semantic markup", "CSS animations", "Web standards"],
  },
];

export default function TechnologiesPage() {
  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="hero-gradient py-14 md:py-18">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-3">
            Technologies Used
          </h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            The modern tech stack powering this AI prediction system
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 max-w-6xl mx-auto">
          {technologies.map((tech, i) => (
            <Card
              key={tech.name}
              className="card-hover shadow-card border border-border opacity-0 animate-fade-up"
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <CardContent className="p-5">
                <div
                  className="text-4xl mb-3 animate-float"
                  style={{ animationDelay: `${i * 0.3}s` }}
                >
                  {tech.emoji}
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-display font-semibold text-foreground">
                    {tech.name}
                  </h3>
                </div>
                <Badge variant="secondary" className="text-xs mb-3">
                  {tech.category}
                </Badge>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                  {tech.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {tech.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-xs bg-primary/8 text-primary px-2 py-0.5 rounded-full font-medium"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}

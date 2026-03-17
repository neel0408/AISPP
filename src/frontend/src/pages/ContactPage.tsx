import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BookOpen, Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const info = [
  {
    icon: <BookOpen size={18} />,
    label: "Project Type",
    value: "College AI Mini Project",
  },
  {
    icon: <Mail size={18} />,
    label: "Email",
    value: "student@college.edu",
  },
  {
    icon: <MapPin size={18} />,
    label: "Department",
    value: "Computer Science & Engineering",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all fields");
      return;
    }
    setSubmitted(true);
    toast.success("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <main className="flex-1">
      {/* Hero */}
      <section className="hero-gradient py-14">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-3">
            Contact Us
          </h1>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            Have questions about this project? Reach out to the development
            team.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-4 py-14">
        <div className="max-w-4xl mx-auto grid md:grid-cols-5 gap-8">
          {/* Info panel */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="text-xl font-display font-bold text-foreground">
              Project Info
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              This is a college mini project built to demonstrate practical AI
              and Machine Learning concepts. Feel free to reach out with
              feedback or questions.
            </p>
            <div className="space-y-3 mt-6">
              {info.map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg hero-gradient flex items-center justify-center text-white shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="text-sm font-medium text-foreground">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <Card className="md:col-span-3 shadow-card border border-border">
            <CardContent className="p-6">
              {submitted ? (
                <div
                  className="text-center py-8"
                  data-ocid="contact.success_state"
                >
                  <div className="text-5xl mb-3">✅</div>
                  <h3 className="text-lg font-display font-bold text-foreground mb-1">
                    Message Sent!
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Thank you for reaching out. We'll respond soon.
                  </p>
                  <Button
                    className="mt-4"
                    variant="outline"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-name">Your Name</Label>
                    <Input
                      id="contact-name"
                      data-ocid="contact.name.input"
                      placeholder="e.g. Priya Patel"
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-email">Email Address</Label>
                    <Input
                      id="contact-email"
                      data-ocid="contact.email.input"
                      type="email"
                      placeholder="e.g. priya@college.edu"
                      value={form.email}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, email: e.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="contact-message">Message</Label>
                    <Textarea
                      id="contact-message"
                      data-ocid="contact.message.textarea"
                      placeholder="Tell us your feedback or questions about the project..."
                      rows={4}
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                    />
                  </div>
                  <Button
                    type="submit"
                    data-ocid="contact.submit_button"
                    className="w-full font-semibold"
                    size="lg"
                  >
                    <Send size={15} className="mr-2" />
                    Send Message
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}

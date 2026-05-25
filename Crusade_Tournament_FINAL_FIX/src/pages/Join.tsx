import Navigation from "@/components/Navigation";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { toast } from "sonner";
import { Loader2, Mail, Users, Store } from "lucide-react";

export default function Join() {
  const { data: settings } = trpc.settings.get.useQuery();
  const submitApplication = trpc.applications.submit.useMutation();

  const [formData, setFormData] = useState({
    email: "",
    playerName: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.playerName.trim()) {
      toast.error("Please fill in all fields");
      return;
    }

    try {
      await submitApplication.mutateAsync({
        email: formData.email,
        playerName: formData.playerName,
      });

      setFormData({ email: "", playerName: "" });
      toast.success("Application submitted! Check your email for confirmation.");
    } catch (error: any) {
      if (error.code === "CONFLICT") {
        toast.error("An application with this email already exists");
      } else {
        toast.error("Failed to submit application");
      }
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground rust-texture">
      <Navigation />

      {/* Header */}
      <section className="bubble-section bg-gradient-to-b from-card/50 to-background border-b-2 border-accent/30">
        <div className="container text-center space-y-4 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold military-text text-accent">
            JOIN THE CRUSADE
          </h1>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            Register your team or join as a solo player. The tournament awaits.
          </p>
        </div>
      </section>

      {/* Registration Form */}
      <section className="bubble-section">
        <div className="container max-w-2xl">
          <div className="bubble-card space-y-6 animate-slide-up">
            <h2 className="text-2xl font-bold military-text text-accent">
              QUICK REGISTRATION
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-accent mb-2">
                  Player Name / Team Name
                </label>
                <Input
                  value={formData.playerName}
                  onChange={(e) =>
                    setFormData({ ...formData, playerName: e.target.value })
                  }
                  placeholder="Enter your name or team name"
                  className="bg-background border-border rounded-2xl"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-accent mb-2">
                  Email Address
                </label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="your@email.com"
                  className="bg-background border-border rounded-2xl"
                />
              </div>

              <Button
                type="submit"
                disabled={submitApplication.isPending}
                className="bubble-button-primary w-full"
              >
                {submitApplication.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "SUBMIT APPLICATION"
                )}
              </Button>
            </form>

            <div className="border-t border-border/50 pt-6">
              <p className="text-sm text-foreground/70 mb-4">
                For detailed registration and team management, use the official
                form below.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Join Options */}
      <section className="bubble-section bg-gradient-to-r from-accent/10 to-accent/5 border-y border-border">
        <div className="container">
          <h2 className="text-3xl font-bold military-text text-accent mb-8 text-center">
            WAYS TO JOIN
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Google Forms */}
            <a
              href={settings?.googleFormsUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="bubble-card space-y-4 text-center hover:shadow-xl hover:shadow-accent/30 transition-all duration-300 group cursor-pointer"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full mx-auto flex items-center justify-center group-hover:scale-110 transition-transform">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-accent">REGISTRATION FORM</h3>
              <p className="text-sm text-foreground/70">
                Complete detailed registration and team information
              </p>
              <Button className="bubble-button-primary w-full">
                OPEN FORM
              </Button>
            </a>

            {/* Discord */}
            <a
              href={settings?.discordUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="bubble-card space-y-4 text-center hover:shadow-xl hover:shadow-accent/30 transition-all duration-300 group cursor-pointer"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full mx-auto flex items-center justify-center group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-accent">JOIN DISCORD</h3>
              <p className="text-sm text-foreground/70">
                Connect with the community and get live updates
              </p>
              <Button className="bubble-button-primary w-full">
                JOIN SERVER
              </Button>
            </a>

            {/* Tebex Store */}
            <a
              href={settings?.tebexUrl || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="bubble-card space-y-4 text-center hover:shadow-xl hover:shadow-accent/30 transition-all duration-300 group cursor-pointer"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-full mx-auto flex items-center justify-center group-hover:scale-110 transition-transform">
                <Store className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-accent">TEBEX STORE</h3>
              <p className="text-sm text-foreground/70">
                Purchase cosmetics and tournament merchandise
              </p>
              <Button className="bubble-button-primary w-full">
                VISIT STORE
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="bubble-section">
        <div className="container max-w-3xl">
          <h2 className="text-3xl font-bold military-text text-accent mb-8 text-center">
            REQUIREMENTS
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bubble-card space-y-4">
              <h3 className="text-xl font-bold text-accent">FOR CLANS</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                  <span className="text-foreground/80">
                    Minimum 2 members, maximum {settings?.maxClanSize || 8}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                  <span className="text-foreground/80">
                    Clan leader must be 18+
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                  <span className="text-foreground/80">
                    All members must have valid Rust accounts
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                  <span className="text-foreground/80">
                    Agree to tournament rules and code of conduct
                  </span>
                </li>
              </ul>
            </div>

            <div className="bubble-card space-y-4">
              <h3 className="text-xl font-bold text-accent">FOR SOLO PLAYERS</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                  <span className="text-foreground/80">Must be 18+</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                  <span className="text-foreground/80">
                    Valid Rust account required
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                  <span className="text-foreground/80">
                    Can join clans during tournament
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                  <span className="text-foreground/80">
                    Agree to tournament rules and code of conduct
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/50 border-t border-border py-12">
        <div className="container text-center text-sm text-foreground/50">
          <p>
            © {new Date().getFullYear()} The Crusade Tournament. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

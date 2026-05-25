import Navigation from "@/components/Navigation";
import CountdownTimer from "@/components/CountdownTimer";
import HomeSection from "@/components/HomeSection";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Flame, Users, Trophy, Gift } from "lucide-react";

export default function Home() {
  const { data: settings } = trpc.settings.get.useQuery();
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground rust-texture">
      <Navigation />

      {/* Hero Section */}
      <section className="bubble-section bg-gradient-to-b from-card/50 via-background to-background border-b-2 border-accent/30">
        <div className="container text-center space-y-6 animate-fade-in">
          <div className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-accent/20 to-accent/10 border-2 border-accent/50">
            <div className="text-6xl md:text-7xl font-bold military-text text-accent drop-shadow-lg">
              {settings?.tournamentName || "THE CRUSADE"}
            </div>
          </div>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto">
            Compete in the ultimate Rust tournament. Form clans, battle rivals, and
            claim your place in gaming history.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              onClick={() => navigate("/join")}
              className="bubble-button-primary"
            >
              JOIN NOW
            </Button>
            <Button
              onClick={() => navigate("/players")}
              className="bubble-button-secondary"
            >
              VIEW TEAMS
            </Button>
          </div>
        </div>
      </section>

      {/* Countdown Timer */}
      <CountdownTimer />

      {/* Quick Stats */}
      <section className="bubble-section bg-gradient-to-b from-background to-card/20 border-y-2 border-accent/20">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bubble-card text-center space-y-3 animate-slide-up border-accent/40 hover:border-accent/60 transition-colors">
              <div className="text-4xl">⚔️</div>
              <h3 className="font-bold text-accent">BATTLE</h3>
              <p className="text-sm text-foreground/70">
                Intense competitive gameplay
              </p>
            </div>
            <div className="bubble-card text-center space-y-3 animate-slide-up border-accent/40 hover:border-accent/60 transition-colors" style={{ animationDelay: "0.1s" }}>
              <div className="text-4xl">👥</div>
              <h3 className="font-bold text-accent">CLANS</h3>
              <p className="text-sm text-foreground/70">
                Team up with friends
              </p>
            </div>
            <div className="bubble-card text-center space-y-3 animate-slide-up border-accent/40 hover:border-accent/60 transition-colors" style={{ animationDelay: "0.2s" }}>
              <div className="text-4xl">🏆</div>
              <h3 className="font-bold text-accent">GLORY</h3>
              <p className="text-sm text-foreground/70">
                Win prestigious rewards
              </p>
            </div>
            <div className="bubble-card text-center space-y-3 animate-slide-up border-accent/40 hover:border-accent/60 transition-colors" style={{ animationDelay: "0.3s" }}>
              <div className="text-4xl">💰</div>
              <h3 className="font-bold text-accent">PRIZES</h3>
              <p className="text-sm text-foreground/70">
                Compete for real rewards
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Home Section with Content Blocks */}
      <HomeSection />

      {/* CTA Section */}
      <section className="bubble-section bg-gradient-to-r from-accent/15 via-background to-accent/15 border-y-2 border-accent/40">
        <div className="container text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold military-text text-accent">
            Ready to Join the Crusade?
          </h2>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            Register your team or join as a solo player. The tournament awaits.
          </p>
          <Button
            onClick={() => navigate("/join")}
            className="bubble-button-primary mx-auto"
          >
            REGISTER NOW
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/50 border-t-2 border-accent/30 py-12">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="space-y-3">
              <h4 className="font-bold text-accent military-text">ABOUT</h4>
              <p className="text-sm text-foreground/70">
                The Crusade Tournament is the premier competitive Rust event,
                bringing together the best clans and solo players.
              </p>
            </div>
            <div className="space-y-3">
              <h4 className="font-bold text-accent military-text">LINKS</h4>
              <ul className="text-sm text-foreground/70 space-y-2">
                <li>
                  <button
                    onClick={() => navigate("/stages")}
                    className="hover:text-accent transition-colors"
                  >
                    Tournament Stages
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate("/rewards")}
                    className="hover:text-accent transition-colors"
                  >
                    Rewards
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => navigate("/players")}
                    className="hover:text-accent transition-colors"
                  >
                    Teams
                  </button>
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-bold text-accent military-text">COMMUNITY</h4>
              <p className="text-sm text-foreground/70">
                Join our Discord community for updates and announcements.
              </p>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-sm text-foreground/50">
            <p>
              © {new Date().getFullYear()} The Crusade Tournament. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

import Navigation from "@/components/Navigation";
import { Flame, Sword, Crown } from "lucide-react";

export default function Stages() {
  const stages = [
    {
      title: "STAGE 1",
      subtitle: "Preparation",
      icon: Flame,
      description:
        "Teams gather and prepare their strategies. Clans finalize rosters and establish base camps. This is the time for planning and coordination.",
      details: [
        "Team registration closes",
        "Base locations confirmed",
        "Equipment gathered",
        "Strategies finalized",
      ],
    },
    {
      title: "STAGE 2",
      subtitle: "Conflict",
      icon: Sword,
      description:
        "The main tournament begins. Teams battle for supremacy, control key locations, and eliminate rivals. Intense PvP action unfolds.",
      details: [
        "Active combat begins",
        "Territory control battles",
        "Resource competition",
        "Elimination rounds",
      ],
    },
    {
      title: "STAGE 3",
      subtitle: "Finale",
      icon: Crown,
      description:
        "The final showdown between the strongest teams. Winners are crowned, prizes awarded, and champions celebrated.",
      details: [
        "Championship matches",
        "Final standings determined",
        "Prize distribution",
        "Victory celebrations",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground rust-texture">
      <Navigation />

      {/* Header */}
      <section className="bubble-section bg-gradient-to-b from-card/50 to-background border-b-2 border-accent/30">
        <div className="container text-center space-y-4 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold military-text text-accent">
            TOURNAMENT STAGES
          </h1>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            Follow the journey from preparation to championship glory.
          </p>
        </div>
      </section>

      {/* Stages */}
      <section className="bubble-section">
        <div className="container">
          <div className="space-y-8">
            {stages.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <div
                  key={stage.title}
                  className="bubble-card animate-slide-up"
                  style={{ animationDelay: `${idx * 0.15}s` }}
                >
                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Left: Icon and Title */}
                    <div className="flex flex-col justify-center space-y-6">
                      <div className="space-y-3">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-gradient-to-br from-accent to-accent/70 rounded-full flex items-center justify-center shadow-lg">
                            <Icon className="w-8 h-8 text-accent-foreground" />
                          </div>
                          <div>
                            <h2 className="text-4xl font-bold military-text text-accent">
                              {stage.title}
                            </h2>
                            <p className="text-lg text-accent/80">
                              {stage.subtitle}
                            </p>
                          </div>
                        </div>
                      </div>
                      <p className="text-foreground/80 text-lg leading-relaxed">
                        {stage.description}
                      </p>
                    </div>

                    {/* Right: Details */}
                    <div className="flex flex-col justify-center">
                      <div className="space-y-3">
                        <h3 className="text-sm font-bold text-accent/80 uppercase tracking-wider">
                          Key Events
                        </h3>
                        <ul className="space-y-3">
                          {stage.details.map((detail, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-3 p-3 rounded-2xl bg-background/50 border border-border/50"
                            >
                              <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                              <span className="text-foreground/80">{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bubble-section bg-gradient-to-r from-accent/10 to-accent/5 border-y border-border">
        <div className="container">
          <h2 className="text-3xl font-bold military-text text-accent mb-8 text-center">
            TOURNAMENT TIMELINE
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {stages.map((stage, idx) => (
              <div key={stage.title} className="bubble-card text-center space-y-4">
                <div className="text-5xl font-bold text-accent/50">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-bold text-accent">{stage.title}</h3>
                <p className="text-sm text-foreground/70">{stage.subtitle}</p>
              </div>
            ))}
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

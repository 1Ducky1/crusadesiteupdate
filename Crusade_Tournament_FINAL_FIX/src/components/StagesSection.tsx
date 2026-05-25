import { Card } from "@/components/ui/card";
import { Trophy } from "lucide-react";

const STAGES = [
  {
    number: 1,
    title: "Stage 1: Preparation",
    description:
      "Teams gather resources, establish bases, and prepare for the competition. This stage focuses on building alliances and securing strategic positions on the map.",
  },
  {
    number: 2,
    title: "Stage 2: Conflict",
    description:
      "The main competition phase where teams engage in battles, raids, and territorial control. Victory points are awarded based on map control and successful defenses.",
  },
  {
    number: 3,
    title: "Stage 3: Finale",
    description:
      "The final showdown where the top teams compete for ultimate victory. Only the strongest clans and most skilled solo players will claim the championship title.",
  },
];

export default function StagesSection() {
  return (
    <section id="stages" className="py-16 bg-background border-t border-border">
      <div className="container">
        <h2 className="text-3xl font-bold mb-12 military-text text-center">
          Tournament Stages
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {STAGES.map((stage) => (
            <Card
              key={stage.number}
              className="bg-card border-border gritty-border p-8 flex flex-col hover:border-accent transition-colors group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-accent text-background rounded flex items-center justify-center font-bold text-lg group-hover:scale-110 transition-transform">
                  {stage.number}
                </div>
                <Trophy className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-accent mb-4 military-text">
                {stage.title}
              </h3>
              <p className="text-foreground leading-relaxed flex-grow">
                {stage.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

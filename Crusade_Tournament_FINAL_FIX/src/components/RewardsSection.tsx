import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Crown, Zap, Shield } from "lucide-react";

const REWARDS = [
  {
    rank: "1st Place",
    icon: Crown,
    color: "text-yellow-500",
    rewards: [
      "Exclusive Champion Title",
      "10,000 Server Points",
      "Legendary Cosmetics",
      "VIP Status (30 Days)",
    ],
  },
  {
    rank: "2nd Place",
    icon: Zap,
    color: "text-gray-400",
    rewards: [
      "Runner-Up Title",
      "7,500 Server Points",
      "Epic Cosmetics",
      "VIP Status (14 Days)",
    ],
  },
  {
    rank: "3rd Place",
    icon: Shield,
    color: "text-orange-600",
    rewards: [
      "Finalist Title",
      "5,000 Server Points",
      "Rare Cosmetics",
      "VIP Status (7 Days)",
    ],
  },
];

export default function RewardsSection() {
  return (
    <section id="rewards" className="py-16 bg-card border-t border-border">
      <div className="container">
        <h2 className="text-3xl font-bold mb-12 military-text text-center">
          Tournament Rewards
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {REWARDS.map((reward) => {
            const IconComponent = reward.icon;
            return (
              <Card
                key={reward.rank}
                className="bg-background border-border gritty-border p-8 flex flex-col hover:border-accent transition-colors group"
              >
                <div className="flex items-center gap-3 mb-6">
                  <IconComponent className={`w-8 h-8 ${reward.color}`} />
                  <h3 className="text-xl font-bold text-accent military-text">
                    {reward.rank}
                  </h3>
                </div>

                <div className="space-y-3 flex-grow">
                  {reward.rewards.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-sm text-foreground"
                    >
                      <div className="w-1.5 h-1.5 bg-accent mt-1.5 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <Badge className="mt-6 w-fit" variant="secondary">
                  Limited Time Offer
                </Badge>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 bg-background border border-border gritty-border p-8 text-center">
          <p className="text-muted-foreground mb-4">
            All rewards are subject to tournament rules and regulations. Winners
            will be announced within 48 hours of tournament completion.
          </p>
          <p className="text-sm text-muted-foreground">
            Additional rewards may be available for participants. Check with
            tournament organizers for details.
          </p>
        </div>
      </div>
    </section>
  );
}

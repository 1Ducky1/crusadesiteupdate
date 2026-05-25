import Navigation from "@/components/Navigation";
import { Trophy, Gift, Zap, Flame } from "lucide-react";

export default function Rewards() {
  const rewards = [
    {
      rank: "1ST PLACE",
      icon: Trophy,
      color: "from-yellow-600 to-yellow-700",
      bgColor: "bg-yellow-950/30",
      borderColor: "border-yellow-600/50",
      prizes: [
        "$100 USD Cash Prize",
        "Champion Title Badge",
        "Exclusive Tournament Trophy",
        "VIP Server Access (3 months)",
        "Custom Player Cosmetics",
      ],
    },
    {
      rank: "2ND PLACE",
      icon: Trophy,
      color: "from-gray-400 to-gray-500",
      bgColor: "bg-gray-950/30",
      borderColor: "border-gray-500/50",
      prizes: [
        "Rust Server VIP Status (2 months)",
        "War Pass (10 wars)",
        "Runner-up Badge",
        "Exclusive Cosmetics Pack",
        "Tournament Merchandise",
      ],
    },
    {
      rank: "3RD PLACE",
      icon: Trophy,
      color: "from-orange-600 to-orange-700",
      bgColor: "bg-orange-950/30",
      borderColor: "border-orange-600/50",
      prizes: [
        "Rust Server VIP Status (1 month)",
        "War Pass (5 wars)",
        "Bronze Badge",
        "Standard Cosmetics Pack",
        "Participant Certificate",
      ],
    },
  ];

  const bonusRewards = [
    {
      title: "BEST CLAN",
      description: "Most coordinated teamwork",
      reward: "War Pass (5 wars) + Clan Banner",
      icon: Flame,
    },
    {
      title: "MOST KILLS",
      description: "Top individual performer",
      reward: "War Pass (3 wars) + Custom Title",
      icon: Zap,
    },
    {
      title: "BEST STRATEGY",
      description: "Most creative gameplay",
      reward: "War Pass (3 wars) + Strategy Badge",
      icon: Zap,
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground rust-texture">
      <Navigation />

      {/* Header */}
      <section className="bubble-section bg-gradient-to-b from-card/50 to-background border-b-2 border-accent/30">
        <div className="container text-center space-y-4 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold military-text text-accent">
            REWARDS & PRIZES
          </h1>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            Compete for glory and exclusive rewards. Winners take all.
          </p>
        </div>
      </section>

      {/* Main Prizes */}
      <section className="bubble-section">
        <div className="container">
          <h2 className="text-3xl font-bold military-text text-accent mb-8 text-center">
            CHAMPIONSHIP PRIZES
          </h2>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {rewards.map((reward, idx) => (
              <div
                key={reward.rank}
                className={`bubble-card animate-slide-up overflow-hidden relative ${
                  idx === 0 ? "md:scale-105 md:shadow-2xl md:shadow-accent/40" : ""
                }`}
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                {/* Background accent */}
                <div className={`absolute inset-0 ${reward.bgColor} pointer-events-none`} />
                
                <div className="relative space-y-6">
                  {/* Rank Header */}
                  <div className="text-center space-y-3">
                    <div
                      className={`w-16 h-16 bg-gradient-to-br ${reward.color} rounded-full mx-auto flex items-center justify-center shadow-lg`}
                    >
                      <Trophy className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold military-text text-accent">
                      {reward.rank}
                    </h3>
                  </div>

                  {/* Prizes List */}
                  <div className="space-y-3">
                    {reward.prizes.map((prize, i) => (
                      <div
                        key={i}
                        className={`flex items-start gap-3 p-3 rounded-2xl bg-background/50 border ${reward.borderColor} hover:bg-background/70 transition-colors`}
                      >
                        <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                        <span className="text-foreground/80 text-sm">{prize}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bonus Rewards */}
      <section className="bubble-section bg-gradient-to-r from-accent/15 via-background to-accent/15 border-y-2 border-accent/30">
        <div className="container">
          <h2 className="text-3xl font-bold military-text text-accent mb-8 text-center">
            SPECIAL AWARDS
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {bonusRewards.map((award, idx) => {
              const Icon = award.icon;
              return (
                <div
                  key={award.title}
                  className="bubble-card text-center space-y-4 animate-slide-up bg-gradient-to-br from-card to-card/50 border-2 border-accent/40 hover:border-accent/60 transition-colors overflow-hidden"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent/70 rounded-full mx-auto flex items-center justify-center shadow-lg">
                    <Icon className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-accent">
                      {award.title}
                    </h3>
                    <p className="text-xs text-foreground/60 mt-1">
                      {award.description}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-border/50">
                    <p className="text-sm font-semibold text-accent">
                      {award.reward}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Prize Pool Summary */}
      <section className="bubble-section">
        <div className="container">
          <div className="bubble-card text-center space-y-6 bg-gradient-to-br from-accent/30 via-accent/10 to-background border-2 border-accent/60 overflow-hidden relative">
            {/* Decorative background */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-900/10 via-transparent to-red-900/10 pointer-events-none" />
            
            <div className="relative space-y-6">
              <h2 className="text-4xl font-bold military-text text-accent">
                TOTAL PRIZE POOL
              </h2>
              <div className="space-y-2">
                <div className="text-5xl font-bold text-accent drop-shadow-lg">
                  $100 USD
                </div>
                <p className="text-lg text-foreground/80">
                  Plus exclusive cosmetics, badges, and Rust server VIP access
                </p>
              </div>
              <div className="pt-4 border-t border-accent/30">
                <p className="text-sm text-foreground/70">
                  1st Place: $100 USD | 2nd & 3rd Place: Rust Server VIP + War Passes
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="bubble-section bg-gradient-to-b from-background to-card/30 border-t-2 border-accent/30">
        <div className="container">
          <h2 className="text-3xl font-bold military-text text-accent mb-8 text-center">
            REWARD DETAILS
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bubble-card space-y-4 border-2 border-accent/40">
              <h3 className="text-xl font-bold text-accent flex items-center gap-2">
                <span className="text-2xl">💰</span> Cash Prize
              </h3>
              <p className="text-foreground/80">
                1st place team receives $100 USD as a cash prize, distributed among team members.
              </p>
            </div>

            <div className="bubble-card space-y-4 border-2 border-accent/40">
              <h3 className="text-xl font-bold text-accent flex items-center gap-2">
                <span className="text-2xl">👑</span> VIP Status
              </h3>
              <p className="text-foreground/80">
                Exclusive Rust server VIP access with priority queue, custom skins, and special privileges.
              </p>
            </div>

            <div className="bubble-card space-y-4 border-2 border-accent/40">
              <h3 className="text-xl font-bold text-accent flex items-center gap-2">
                <span className="text-2xl">⚔️</span> War Passes
              </h3>
              <p className="text-foreground/80">
                Exclusive war passes to participate in special clan wars and competitive events.
              </p>
            </div>

            <div className="bubble-card space-y-4 border-2 border-accent/40">
              <h3 className="text-xl font-bold text-accent flex items-center gap-2">
                <span className="text-2xl">🎖️</span> Badges & Titles
              </h3>
              <p className="text-foreground/80">
                Exclusive badges and custom titles displayed on your profile and in the community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card/50 border-t-2 border-accent/30 py-12">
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

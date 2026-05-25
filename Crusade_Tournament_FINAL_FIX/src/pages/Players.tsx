import Navigation from "@/components/Navigation";
import { trpc } from "@/lib/trpc";
import { Loader2, Users, User } from "lucide-react";
import { useState } from "react";

export default function Players() {
  const { data: teams, isLoading } = trpc.teams.list.useQuery();
  const [selectedTeamId, setSelectedTeamId] = useState<number | null>(null);

  const clans = teams?.filter((t) => t.type === "clan") || [];
  const soloPlayers = teams?.filter((t) => t.type === "solo") || [];

  return (
    <div className="min-h-screen bg-background text-foreground rust-texture">
      <Navigation />

      {/* Header */}
      <section className="bubble-section bg-gradient-to-b from-card/50 to-background border-b-2 border-accent/30">
        <div className="container text-center space-y-4 animate-fade-in">
          <h1 className="text-5xl md:text-6xl font-bold military-text text-accent">
            TEAMS & PLAYERS
          </h1>
          <p className="text-lg text-foreground/80 max-w-2xl mx-auto">
            Meet the competitors. View registered clans and solo players.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="bubble-section">
        <div className="container">
          {isLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-accent" />
            </div>
          ) : (
            <div className="space-y-12">
              {/* Clans Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <Users className="w-8 h-8 text-accent" />
                  <h2 className="text-3xl font-bold military-text text-accent">
                    CLANS ({clans.length})
                  </h2>
                </div>

                {clans.length === 0 ? (
                  <div className="bubble-card text-center py-12 text-foreground/60">
                    No clans registered yet.
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {clans.map((clan, idx) => (
                      <div
                        key={clan.id}
                        className="bubble-card space-y-4 cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-accent/30 animate-slide-up"
                        style={{ animationDelay: `${idx * 0.1}s` }}
                        onClick={() =>
                          setSelectedTeamId(
                            selectedTeamId === clan.id ? null : clan.id
                          )
                        }
                      >
                        <div className="space-y-2">
                          <h3 className="text-2xl font-bold text-accent">
                            {clan.name}
                          </h3>
                          {clan.description && (
                            <p className="text-sm text-foreground/70">
                              {clan.description}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-2 text-sm text-foreground/60">
                          <Users className="w-4 h-4" />
                          <span>{clan.memberCount} members</span>
                        </div>

                        {selectedTeamId === clan.id && (
                          <div className="pt-4 border-t border-border/50 space-y-2 animate-slide-up">
                            <p className="text-xs font-semibold text-accent/80 uppercase">
                              Team Members
                            </p>
                            <p className="text-sm text-foreground/50">
                              {clan.memberCount} member{clan.memberCount !== 1 ? 's' : ''} registered
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Solo Players Section */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <User className="w-8 h-8 text-accent" />
                  <h2 className="text-3xl font-bold military-text text-accent">
                    SOLO PLAYERS ({soloPlayers.length})
                  </h2>
                </div>

                {soloPlayers.length === 0 ? (
                  <div className="bubble-card text-center py-12 text-foreground/60">
                    No solo players registered yet.
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {soloPlayers.map((player, idx) => (
                      <div
                        key={player.id}
                        className="bubble-card space-y-3 text-center animate-slide-up"
                        style={{ animationDelay: `${idx * 0.1}s` }}
                      >
                        <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent/70 rounded-full mx-auto flex items-center justify-center">
                          <User className="w-6 h-6 text-accent-foreground" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-accent">
                            {player.name}
                          </h3>
                          {player.description && (
                            <p className="text-xs text-foreground/70 mt-1">
                              {player.description}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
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

import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, User } from "lucide-react";

export default function PlayersListSection() {
  const { data: teams, isLoading } = trpc.teams.list.useQuery();
  const { data: settings } = trpc.settings.get.useQuery();

  if (isLoading) {
    return (
      <section id="players" className="py-16 bg-card border-t border-border">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12 military-text text-center">
            Registered Teams & Players
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-48 w-full" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!teams || teams.length === 0) {
    return (
      <section id="players" className="py-16 bg-card border-t border-border">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12 military-text text-center">
            Registered Teams & Players
          </h2>
          <div className="text-center text-muted-foreground">
            No teams registered yet. Be the first to join!
          </div>
        </div>
      </section>
    );
  }

  const clans = teams.filter((t) => t.type === "clan");
  const soloPlayers = teams.filter((t) => t.type === "solo");

  return (
    <section id="players" className="py-16 bg-card border-t border-border">
      <div className="container">
        <h2 className="text-3xl font-bold mb-12 military-text text-center">
          Registered Teams & Players
        </h2>

        {/* Clans Section */}
        {clans.length > 0 && (
          <div className="mb-16">
            <h3 className="text-2xl font-bold mb-8 military-text text-accent flex items-center gap-2">
              <Users className="w-6 h-6" />
              Clans (Max {settings?.maxClanSize || 8} Members)
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {clans.map((team) => (
                <Card
                  key={team.id}
                  className="bg-background border-border gritty-border p-6 hover:border-accent transition-colors"
                >
                  <div className="flex items-start justify-between mb-4">
                    <h4 className="text-lg font-bold text-accent break-words">
                      {team.name}
                    </h4>
                    <Badge variant="secondary" className="ml-2 whitespace-nowrap">
                      {team.memberCount}/{settings?.maxClanSize || 8}
                    </Badge>
                  </div>
                  {team.description && (
                    <p className="text-sm text-muted-foreground mb-4">
                      {team.description}
                    </p>
                  )}
                  <div className="text-xs text-muted-foreground">
                    Joined {new Date(team.createdAt).toLocaleDateString()}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Solo Players Section */}
        {soloPlayers.length > 0 && (
          <div>
            <h3 className="text-2xl font-bold mb-8 military-text text-accent flex items-center gap-2">
              <User className="w-6 h-6" />
              Solo Players
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {soloPlayers.map((player) => (
                <Card
                  key={player.id}
                  className="bg-background border-border gritty-border p-6 hover:border-accent transition-colors"
                >
                  <h4 className="text-lg font-bold text-accent mb-4">
                    {player.name}
                  </h4>
                  {player.description && (
                    <p className="text-sm text-muted-foreground mb-4">
                      {player.description}
                    </p>
                  )}
                  <div className="text-xs text-muted-foreground">
                    Joined {new Date(player.createdAt).toLocaleDateString()}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

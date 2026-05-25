import { Button } from "@/components/ui/button";
import { trpc } from "@/lib/trpc";
import { ExternalLink, MessageSquare, ShoppingCart } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function JoinNowSection() {
  const { data: settings, isLoading } = trpc.settings.get.useQuery();

  if (isLoading) {
    return (
      <section id="join" className="py-16 bg-background border-t border-border">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12 military-text text-center">
            Join The Crusade
          </h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-32 w-full" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  const handleExternalLink = (url: string | null | undefined) => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section id="join" className="py-16 bg-background border-t border-border">
      <div className="container">
        <h2 className="text-3xl font-bold mb-4 military-text text-center">
          Join The Crusade
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Ready to compete? Apply now to secure your spot in the tournament. Join
          our Discord community for updates and connect with other players.
        </p>

        <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {/* Google Forms Application */}
          <div className="bg-card border border-border gritty-border p-8 flex flex-col items-center text-center hover:border-accent transition-colors group">
            <div className="w-12 h-12 bg-accent/20 rounded flex items-center justify-center mb-4 group-hover:bg-accent/30 transition-colors">
              <ExternalLink className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-bold text-accent mb-2 military-text">
              Apply Now
            </h3>
            <p className="text-sm text-muted-foreground mb-6 flex-grow">
              Submit your application through our Google Form to join the
              tournament.
            </p>
            <Button
              onClick={() => handleExternalLink(settings?.googleFormsUrl)}
              disabled={!settings?.googleFormsUrl}
              className="w-full uppercase tracking-wider text-xs"
            >
              {settings?.googleFormsUrl ? "Open Application" : "Coming Soon"}
            </Button>
          </div>

          {/* Discord Community */}
          <div className="bg-card border border-border gritty-border p-8 flex flex-col items-center text-center hover:border-accent transition-colors group">
            <div className="w-12 h-12 bg-accent/20 rounded flex items-center justify-center mb-4 group-hover:bg-accent/30 transition-colors">
              <MessageSquare className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-bold text-accent mb-2 military-text">
              Join Discord
            </h3>
            <p className="text-sm text-muted-foreground mb-6 flex-grow">
              Connect with the community, get updates, and discuss strategies with
              other players.
            </p>
            <Button
              onClick={() => handleExternalLink(settings?.discordUrl)}
              disabled={!settings?.discordUrl}
              variant="secondary"
              className="w-full uppercase tracking-wider text-xs"
            >
              {settings?.discordUrl ? "Join Server" : "Coming Soon"}
            </Button>
          </div>

          {/* Tebex Store */}
          <div className="bg-card border border-border gritty-border p-8 flex flex-col items-center text-center hover:border-accent transition-colors group">
            <div className="w-12 h-12 bg-accent/20 rounded flex items-center justify-center mb-4 group-hover:bg-accent/30 transition-colors">
              <ShoppingCart className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-bold text-accent mb-2 military-text">
              Shop Store
            </h3>
            <p className="text-sm text-muted-foreground mb-6 flex-grow">
              Purchase cosmetics, battle passes, and exclusive tournament items from
              our store.
            </p>
            <Button
              onClick={() => handleExternalLink(settings?.tebexUrl)}
              disabled={!settings?.tebexUrl}
              variant="secondary"
              className="w-full uppercase tracking-wider text-xs"
            >
              {settings?.tebexUrl ? "Visit Store" : "Coming Soon"}
            </Button>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            Questions? Check our Discord or email us for support.
          </p>
        </div>
      </div>
    </section>
  );
}

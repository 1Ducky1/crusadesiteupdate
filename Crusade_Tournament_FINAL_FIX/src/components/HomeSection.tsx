import { trpc } from "@/lib/trpc";
import { Skeleton } from "@/components/ui/skeleton";

export default function HomeSection() {
  const { data: contentBlocks, isLoading } = trpc.contentBlocks.list.useQuery();

  if (isLoading) {
    return (
      <section id="home" className="py-16 bg-background">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12 military-text text-center">
            Tournament Overview
          </h2>
          <div className="space-y-12">
            {[1, 2, 3].map((i) => (
              <div key={i} className="grid md:grid-cols-2 gap-8 items-center">
                <Skeleton className="h-64 w-full" />
                <Skeleton className="h-32 w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!contentBlocks || contentBlocks.length === 0) {
    return (
      <section id="home" className="py-16 bg-background">
        <div className="container">
          <h2 className="text-3xl font-bold mb-12 military-text text-center">
            Tournament Overview
          </h2>
          <div className="text-center text-muted-foreground">
            No content available yet. Check back soon!
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="home" className="py-16 bg-background">
      <div className="container">
        <h2 className="text-3xl font-bold mb-12 military-text text-center">
          Tournament Overview
        </h2>

        <div className="space-y-16">
          {contentBlocks.map((block, index) => (
            <div
              key={block.id}
              className={`grid md:grid-cols-2 gap-8 items-center ${
                index % 2 === 1 ? "md:grid-cols-2 md:[&>*:first-child]:order-2" : ""
              }`}
            >
              {block.imageUrl && (
                <div className="overflow-hidden border border-border gritty-border h-64">
                  <img
                    src={block.imageUrl}
                    alt={block.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold military-text text-accent">
                  {block.title}
                </h3>
                <p className="text-foreground leading-relaxed whitespace-pre-wrap">
                  {block.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { trpc } from "@/lib/trpc";

interface TimeZoneInfo {
  label: string;
  offset: number; // UTC offset in hours
}

const TIME_ZONES: TimeZoneInfo[] = [
  { label: "EST", offset: -5 },
  { label: "CST", offset: -6 },
  { label: "MST", offset: -7 },
  { label: "PST", offset: -8 },
  { label: "AKST", offset: -9 },
  { label: "HST", offset: -10 },
];

interface TimeDisplay {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateTimeRemaining(targetDate: Date): TimeDisplay {
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function formatTimeInZone(date: Date, offset: number): string {
  const utcDate = new Date(date.getTime() + date.getTimezoneOffset() * 60000);
  const zonedDate = new Date(utcDate.getTime() + offset * 60 * 60 * 1000);
  return zonedDate.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
}

export default function CountdownTimer() {
  const { data: settings } = trpc.settings.get.useQuery();
  const [timeRemaining, setTimeRemaining] = useState<TimeDisplay>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    if (!settings?.countdownDate) return;

    const targetDate = new Date(settings.countdownDate);
    setTimeRemaining(calculateTimeRemaining(targetDate));

    const interval = setInterval(() => {
      setTimeRemaining(calculateTimeRemaining(targetDate));
    }, 1000);

    return () => clearInterval(interval);
  }, [settings?.countdownDate]);

  if (!settings?.countdownDate) {
    return <div className="text-center text-muted-foreground">Loading...</div>;
  }

  const targetDate = new Date(settings.countdownDate);

  return (
    <div className="w-full bg-card border-t border-b border-border py-8">
      <div className="container">
        <h2 className="text-center text-2xl font-bold mb-8 military-text">
          Tournament Countdown
        </h2>

        {/* Main Countdown Display */}
        <div className="grid grid-cols-4 gap-4 mb-8 max-w-2xl mx-auto">
          <div className="bg-background border border-border p-4 text-center gritty-border">
            <div className="text-3xl font-bold text-accent mb-2">
              {String(timeRemaining.days).padStart(2, "0")}
            </div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">
              Days
            </div>
          </div>
          <div className="bg-background border border-border p-4 text-center gritty-border">
            <div className="text-3xl font-bold text-accent mb-2">
              {String(timeRemaining.hours).padStart(2, "0")}
            </div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">
              Hours
            </div>
          </div>
          <div className="bg-background border border-border p-4 text-center gritty-border">
            <div className="text-3xl font-bold text-accent mb-2">
              {String(timeRemaining.minutes).padStart(2, "0")}
            </div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">
              Minutes
            </div>
          </div>
          <div className="bg-background border border-border p-4 text-center gritty-border">
            <div className="text-3xl font-bold text-accent mb-2">
              {String(timeRemaining.seconds).padStart(2, "0")}
            </div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">
              Seconds
            </div>
          </div>
        </div>

        {/* Time Zone Display */}
        <div className="bg-background border border-border p-6 gritty-border">
          <h3 className="text-center text-lg font-bold mb-6 military-text">
            Tournament Start Time by US Time Zone
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {TIME_ZONES.map((tz) => (
              <div key={tz.label} className="text-center">
                <div className="text-sm font-bold text-accent mb-2">
                  {tz.label}
                </div>
                <div className="text-xs text-foreground font-mono">
                  {formatTimeInZone(targetDate, tz.offset)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

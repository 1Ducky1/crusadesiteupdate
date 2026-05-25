import { useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navigation() {
  const [location, navigate] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "HOME", href: "/" },
    { label: "PLAYERS", href: "/players" },
    { label: "STAGES", href: "/stages" },
    { label: "REWARDS", href: "/rewards" },
    { label: "JOIN", href: "/join" },
  ];

  const isActive = (href: string) => location === href;

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div
            onClick={() => navigate("/")}
            className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-accent to-accent/70 rounded-full flex items-center justify-center shadow-lg">
              <span className="text-accent-foreground font-bold text-lg">⚔️</span>
            </div>
            <span className="military-text text-accent hidden sm:inline text-lg">
              CRUSADE
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => navigate(item.href)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  isActive(item.href)
                    ? "bg-accent text-accent-foreground shadow-lg shadow-accent/30"
                    : "hover:bg-accent/20 hover:text-accent text-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {isAuthenticated && user?.role === "admin" && (
              <Button
                onClick={() => navigate("/admin")}
                className="bubble-button-primary hidden sm:flex text-xs"
              >
                ADMIN
              </Button>
            )}
            {!isAuthenticated && (
              <Button
                onClick={() => navigate("/admin-login")}
                className="bubble-button-primary hidden sm:flex text-xs"
              >
                ADMIN LOGIN
              </Button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-card rounded-full transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-border pt-4 animate-slide-up">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => {
                  navigate(item.href);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  isActive(item.href)
                    ? "bg-accent text-accent-foreground"
                    : "hover:bg-accent/20 hover:text-accent"
                }`}
              >
                {item.label}
              </button>
            ))}
            {isAuthenticated && user?.role === "admin" && (
              <Button
                onClick={() => {
                  navigate("/admin");
                  setMobileMenuOpen(false);
                }}
                className="bubble-button-primary w-full text-xs"
              >
                ADMIN
              </Button>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

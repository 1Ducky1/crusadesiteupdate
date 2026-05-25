import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ChevronRight } from "lucide-react";

export default function Welcome() {
  const [, setLocation] = useLocation();

  const handleNext = () => {
    localStorage.setItem("welcomeSeen", "true");
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a0f0f] via-[#2d1515] to-[#0a0805] flex items-center justify-center p-4">
      {/* Background accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-[#A84C4C] rounded-full blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#8B3A3A] rounded-full blur-3xl opacity-5"></div>
      </div>

      {/* Welcome Card */}
      <div className="relative z-10 max-w-2xl w-full">
        <div className="bg-[#1a1410]/80 backdrop-blur-sm border-2 border-[#A84C4C]/30 rounded-3xl p-8 md:p-12 shadow-2xl">
          {/* Logo/Title */}
          <div className="text-center mb-8">
            <div className="inline-block mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#A84C4C] to-[#8B3A3A] rounded-full flex items-center justify-center border-2 border-[#A84C4C]/50">
                <span className="text-3xl font-black text-white">⚔</span>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-black text-[#A84C4C] mb-2">WELCOME</h1>
            <div className="h-1 w-20 bg-gradient-to-r from-[#A84C4C] to-transparent mx-auto"></div>
          </div>

          {/* Welcome Message */}
          <div className="text-center mb-10">
            <p className="text-lg md:text-xl text-gray-300 mb-4">
              Welcome to <span className="font-bold text-[#A84C4C]">The Crusade Tournament</span>
            </p>
            <p className="text-gray-400 leading-relaxed">
              An epic Rust server tournament where clans battle for glory, prizes, and legendary status.
            </p>
          </div>

          {/* Rundown */}
          <div className="space-y-4 mb-10">
            <h2 className="text-xl font-bold text-[#A84C4C] mb-6">What to Expect:</h2>

            <div className="space-y-3">
              {/* Feature 1 */}
              <div className="flex gap-4 p-4 bg-[#2d1515]/50 border border-[#A84C4C]/20 rounded-xl hover:border-[#A84C4C]/40 transition-colors">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-[#A84C4C]/20 border border-[#A84C4C]/40">
                    <span className="text-sm font-bold text-[#A84C4C]">1</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Form Your Clan</h3>
                  <p className="text-sm text-gray-400">Register as a solo player or build a team of up to 8 members</p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex gap-4 p-4 bg-[#2d1515]/50 border border-[#A84C4C]/20 rounded-xl hover:border-[#A84C4C]/40 transition-colors">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-[#A84C4C]/20 border border-[#A84C4C]/40">
                    <span className="text-sm font-bold text-[#A84C4C]">2</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Multi-Stage Competition</h3>
                  <p className="text-sm text-gray-400">Compete through 3 intense stages with increasing challenges</p>
                </div>
              </div>

              {/* Feature 3 */}
              <div className="flex gap-4 p-4 bg-[#2d1515]/50 border border-[#A84C4C]/20 rounded-xl hover:border-[#A84C4C]/40 transition-colors">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-[#A84C4C]/20 border border-[#A84C4C]/40">
                    <span className="text-sm font-bold text-[#A84C4C]">3</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Epic Rewards</h3>
                  <p className="text-sm text-gray-400">1st place wins $100 USD • 2nd & 3rd get VIP status & war passes</p>
                </div>
              </div>

              {/* Feature 4 */}
              <div className="flex gap-4 p-4 bg-[#2d1515]/50 border border-[#A84C4C]/20 rounded-xl hover:border-[#A84C4C]/40 transition-colors">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-[#A84C4C]/20 border border-[#A84C4C]/40">
                    <span className="text-sm font-bold text-[#A84C4C]">4</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Join the Community</h3>
                  <p className="text-sm text-gray-400">Connect with other clans on Discord and compete for supremacy</p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button
              onClick={handleNext}
              className="bg-gradient-to-r from-[#A84C4C] to-[#8B3A3A] hover:from-[#B85D5D] hover:to-[#9B4A4A] text-white font-bold py-3 px-8 rounded-xl border border-[#A84C4C]/50 hover:border-[#A84C4C] transition-all flex items-center gap-2 mx-auto group"
            >
              Enter Tournament
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Footer */}
          <p className="text-center text-xs text-gray-500 mt-8">
            The Crusade Tournament • Rust Server Competition
          </p>
        </div>
      </div>
    </div>
  );
}

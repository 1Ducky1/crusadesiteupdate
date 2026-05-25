import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { trpc } from "@/lib/trpc";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function Bracket() {
  const [, setLocation] = useLocation();
  const [selectedStage, setSelectedStage] = useState(1);

  const matchesQuery = trpc.bracket.getMatchesByStage.useQuery({ stage: selectedStage });
  const standingsQuery = trpc.bracket.getStandingsByStage.useQuery({ stage: selectedStage });
  const allTeamsQuery = trpc.teams.getAll.useQuery();

  const getTeamName = (teamId: number | null | undefined) => {
    if (!teamId) return "TBD";
    const team = allTeamsQuery.data?.find((t) => t.id === teamId);
    return team?.name || `Team ${teamId}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-900/30 text-green-400";
      case "in_progress":
        return "bg-yellow-900/30 text-yellow-400";
      default:
        return "bg-gray-900/30 text-gray-400";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a0f0f] via-[#2d1515] to-[#0a0805]">
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => setLocation("/")}
            className="flex items-center gap-2 text-[#A84C4C] hover:text-[#B85D5D] transition-colors mb-4"
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-2">Tournament Bracket</h1>
          <p className="text-gray-400">Live match results and team standings</p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="bracket" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-[#1a1410]/50 border border-[#A84C4C]/30 rounded-xl p-1">
            <TabsTrigger value="bracket" className="rounded-lg">
              Bracket
            </TabsTrigger>
            <TabsTrigger value="standings" className="rounded-lg">
              Standings
            </TabsTrigger>
          </TabsList>

          {/* Bracket Tab */}
          <TabsContent value="bracket" className="space-y-6">
            {/* Stage Selection */}
            <div className="flex gap-3 flex-wrap">
              {[1, 2, 3].map((stage) => (
                <button
                  key={stage}
                  onClick={() => setSelectedStage(stage)}
                  className={`px-6 py-2 rounded-xl font-bold transition-all ${
                    selectedStage === stage
                      ? "bg-gradient-to-r from-[#A84C4C] to-[#8B3A3A] text-white border border-[#A84C4C]"
                      : "bg-[#1a1410]/50 text-gray-400 border border-[#A84C4C]/20 hover:border-[#A84C4C]/50"
                  }`}
                >
                  Stage {stage}
                </button>
              ))}
            </div>

            {/* Matches Grid */}
            {matchesQuery.isLoading ? (
              <div className="text-center text-gray-400 py-12">Loading matches...</div>
            ) : matchesQuery.data && matchesQuery.data.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {matchesQuery.data.map((match) => (
                  <Card
                    key={match.id}
                    className="bg-[#1a1410]/80 border-2 border-[#A84C4C]/30 rounded-2xl p-6 hover:border-[#A84C4C]/60 transition-all"
                  >
                    <div className="space-y-4">
                      {/* Match Header */}
                      <div className="flex justify-between items-center">
                        <h3 className="font-bold text-white">Match {match.matchNumber}</h3>
                        <Badge className={`${getStatusColor(match.status)} border-0`}>
                          {match.status}
                        </Badge>
                      </div>

                      {/* Team 1 */}
                      <div className="bg-[#0a0805]/50 rounded-xl p-4 border border-[#A84C4C]/20">
                        <div className="flex justify-between items-center">
                          <span className="text-white font-semibold">{getTeamName(match.team1Id)}</span>
                          <span className="text-[#A84C4C] font-bold text-lg">{match.team1Score}</span>
                        </div>
                      </div>

                      {/* VS */}
                      <div className="text-center text-gray-500 font-bold">VS</div>

                      {/* Team 2 */}
                      <div className="bg-[#0a0805]/50 rounded-xl p-4 border border-[#A84C4C]/20">
                        <div className="flex justify-between items-center">
                          <span className="text-white font-semibold">{getTeamName(match.team2Id)}</span>
                          <span className="text-[#A84C4C] font-bold text-lg">{match.team2Score}</span>
                        </div>
                      </div>

                      {/* Winner */}
                      {match.winnerId && (
                        <div className="bg-green-900/20 border border-green-500/30 rounded-xl p-3 text-center">
                          <p className="text-green-400 font-bold">
                            Winner: {getTeamName(match.winnerId)}
                          </p>
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center text-gray-400 py-12">No matches for this stage yet</div>
            )}
          </TabsContent>

          {/* Standings Tab */}
          <TabsContent value="standings" className="space-y-6">
            {/* Stage Selection */}
            <div className="flex gap-3 flex-wrap">
              {[1, 2, 3].map((stage) => (
                <button
                  key={stage}
                  onClick={() => setSelectedStage(stage)}
                  className={`px-6 py-2 rounded-xl font-bold transition-all ${
                    selectedStage === stage
                      ? "bg-gradient-to-r from-[#A84C4C] to-[#8B3A3A] text-white border border-[#A84C4C]"
                      : "bg-[#1a1410]/50 text-gray-400 border border-[#A84C4C]/20 hover:border-[#A84C4C]/50"
                  }`}
                >
                  Stage {stage}
                </button>
              ))}
            </div>

            {/* Standings Table */}
            {standingsQuery.isLoading ? (
              <div className="text-center text-gray-400 py-12">Loading standings...</div>
            ) : standingsQuery.data && standingsQuery.data.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-[#A84C4C]/30">
                      <th className="text-left py-4 px-4 text-gray-400 font-bold">Rank</th>
                      <th className="text-left py-4 px-4 text-gray-400 font-bold">Team</th>
                      <th className="text-center py-4 px-4 text-gray-400 font-bold">Wins</th>
                      <th className="text-center py-4 px-4 text-gray-400 font-bold">Losses</th>
                      <th className="text-center py-4 px-4 text-gray-400 font-bold">Points For</th>
                      <th className="text-center py-4 px-4 text-gray-400 font-bold">Points Against</th>
                    </tr>
                  </thead>
                  <tbody>
                    {standingsQuery.data.map((standing) => (
                      <tr
                        key={standing.id}
                        className="border-b border-[#A84C4C]/10 hover:bg-[#A84C4C]/5 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <span className="text-[#A84C4C] font-bold text-lg">#{standing.rank}</span>
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-white font-semibold">{getTeamName(standing.teamId)}</span>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className="text-green-400 font-bold">{standing.wins}</span>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className="text-red-400 font-bold">{standing.losses}</span>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className="text-blue-400 font-bold">{standing.pointsFor}</span>
                        </td>
                        <td className="py-4 px-4 text-center">
                          <span className="text-orange-400 font-bold">{standing.pointsAgainst}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center text-gray-400 py-12">No standings for this stage yet</div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

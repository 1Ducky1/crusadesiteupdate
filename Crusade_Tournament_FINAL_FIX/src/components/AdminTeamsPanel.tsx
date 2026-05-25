import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { Loader2, Trash2, Plus, Users, User, ArrowLeft } from "lucide-react";

export default function AdminTeamsPanel() {
  const { data: teams, refetch: refetchTeams } = trpc.teams.list.useQuery();
  const createTeam = trpc.teams.create.useMutation();
  const updateTeam = trpc.teams.update.useMutation();
  const deleteTeam = trpc.teams.delete.useMutation();
  const addMember = trpc.teams.addMember.useMutation();
  const removeMember = trpc.teams.removeMember.useMutation();

  const [newTeamName, setNewTeamName] = useState("");
  const [newTeamType, setNewTeamType] = useState<"clan" | "solo">("clan");
  const [newTeamDescription, setNewTeamDescription] = useState("");
  const [newMemberName, setNewMemberName] = useState("");
  const [selectedTeamId, setSelectedTeamId] = useState<number | null>(null);
  const [editingTeamId, setEditingTeamId] = useState<number | null>(null);
  const [editingName, setEditingName] = useState("");

  const clans = teams?.filter((t) => t.type === "clan") || [];
  const soloPlayers = teams?.filter((t) => t.type === "solo") || [];

  const handleCreateTeam = async () => {
    if (!newTeamName.trim()) {
      toast.error("Team name is required");
      return;
    }

    try {
      await createTeam.mutateAsync({
        name: newTeamName,
        type: newTeamType,
        description: newTeamDescription,
      });
      setNewTeamName("");
      setNewTeamDescription("");
      setNewTeamType("clan");
      await refetchTeams();
      toast.success("Team created successfully!");
    } catch (error) {
      toast.error("Failed to create team");
      console.error(error);
    }
  };

  const handleDeleteTeam = async (id: number) => {
    if (!confirm("Are you sure you want to delete this team?")) return;

    try {
      await deleteTeam.mutateAsync({ id });
      await refetchTeams();
      toast.success("Team deleted successfully!");
    } catch (error) {
      toast.error("Failed to delete team");
      console.error(error);
    }
  };

  const handleAddMember = async (teamId: number) => {
    if (!newMemberName.trim()) {
      toast.error("Player name is required");
      return;
    }

    try {
      await addMember.mutateAsync({
        teamId,
        playerName: newMemberName,
      });
      setNewMemberName("");
      await refetchTeams();
      toast.success("Member added successfully!");
    } catch (error) {
      toast.error("Failed to add member");
      console.error(error);
    }
  };

  // FIX APPLIED: now passes both teamId and memberId to match the updated router schema
  const handleRemoveMember = async (teamId: number, memberId: number) => {
    if (!confirm("Are you sure you want to remove this member?")) return;

    try {
      await removeMember.mutateAsync({ teamId, memberId });
      await refetchTeams();
      toast.success("Member removed successfully!");
    } catch (error) {
      toast.error("Failed to remove member");
      console.error(error);
    }
  };

  const handleUpdateTeamName = async (id: number) => {
    if (!editingName.trim()) {
      toast.error("Team name is required");
      return;
    }

    try {
      await updateTeam.mutateAsync({
        id,
        name: editingName,
      });
      setEditingTeamId(null);
      await refetchTeams();
      toast.success("Team updated successfully!");
    } catch (error) {
      toast.error("Failed to update team");
      console.error(error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-4">Teams & Players Management</h2>
          <p className="text-muted-foreground">
            Create and manage tournament teams and solo players.
          </p>
        </div>
        {selectedTeamId && (
          <Button
            onClick={() => setSelectedTeamId(null)}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
        )}
      </div>

      <Tabs defaultValue="clans" className="space-y-4">
        <TabsList>
          <TabsTrigger value="clans" className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            Clans ({clans.length})
          </TabsTrigger>
          <TabsTrigger value="solo" className="flex items-center gap-2">
            <User className="w-4 h-4" />
            Solo Players ({soloPlayers.length})
          </TabsTrigger>
        </TabsList>

        {/* Create New Team */}
        <Card className="p-6 bg-accent/5 border-accent/20">
          <h3 className="font-bold mb-4">Add New Team/Player</h3>
          <div className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="teamName" className="mb-2 block">
                  Name
                </Label>
                <Input
                  id="teamName"
                  value={newTeamName}
                  onChange={(e) => setNewTeamName(e.target.value)}
                  placeholder="Team or player name"
                />
              </div>
              <div>
                <Label htmlFor="teamType" className="mb-2 block">
                  Type
                </Label>
                <select
                  id="teamType"
                  value={newTeamType}
                  onChange={(e) =>
                    setNewTeamType(e.target.value as "clan" | "solo")
                  }
                  className="w-full px-3 py-2 bg-background border border-border rounded"
                >
                  <option value="clan">Clan</option>
                  <option value="solo">Solo Player</option>
                </select>
              </div>
            </div>
            <div>
              <Label htmlFor="teamDescription" className="mb-2 block">
                Description (Optional)
              </Label>
              <Input
                id="teamDescription"
                value={newTeamDescription}
                onChange={(e) => setNewTeamDescription(e.target.value)}
                placeholder="Team description or player bio"
              />
            </div>
            <Button
              onClick={handleCreateTeam}
              disabled={createTeam.isPending}
              className="w-full"
            >
              {createTeam.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Team/Player
                </>
              )}
            </Button>
          </div>
        </Card>

        {/* Clans Tab */}
        <TabsContent value="clans" className="space-y-4">
          {clans.length === 0 ? (
            <Card className="p-6 text-center text-muted-foreground">
              No clans registered yet.
            </Card>
          ) : (
            <div className="space-y-4">
              {clans.map((clan) => (
                <Card key={clan.id} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    {editingTeamId === clan.id ? (
                      <div className="flex-1 flex gap-2">
                        <Input
                          value={editingName}
                          onChange={(e) => setEditingName(e.target.value)}
                          className="flex-1"
                        />
                        <Button
                          size="sm"
                          onClick={() => handleUpdateTeamName(clan.id)}
                        >
                          Save
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditingTeamId(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    ) : (
                      <div className="flex-1">
                        <h3 className="text-lg font-bold">{clan.name}</h3>
                        {clan.description && (
                          <p className="text-sm text-muted-foreground">
                            {clan.description}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground mt-2">
                          Members: {clan.memberCount}
                        </p>
                      </div>
                    )}
                    {editingTeamId !== clan.id && (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setEditingTeamId(clan.id);
                            setEditingName(clan.name);
                          }}
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDeleteTeam(clan.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </div>

                  {/* Members list with remove buttons */}
                  {selectedTeamId === clan.id && (
                    <div className="mt-4 pt-4 border-t space-y-3">
                      <MembersList
                        teamId={clan.id}
                        onRemove={(memberId) =>
                          handleRemoveMember(clan.id, memberId)
                        }
                      />
                      <div className="flex gap-2">
                        <Input
                          value={newMemberName}
                          onChange={(e) => setNewMemberName(e.target.value)}
                          placeholder="Player name"
                        />
                        <Button
                          onClick={() => handleAddMember(clan.id)}
                          disabled={addMember.isPending}
                        >
                          Add
                        </Button>
                      </div>
                    </div>
                  )}
                  {selectedTeamId !== clan.id && (
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => setSelectedTeamId(clan.id)}
                      className="mt-4"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Manage Members
                    </Button>
                  )}
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Solo Players Tab */}
        <TabsContent value="solo" className="space-y-4">
          {soloPlayers.length === 0 ? (
            <Card className="p-6 text-center text-muted-foreground">
              No solo players registered yet.
            </Card>
          ) : (
            <div className="space-y-4">
              {soloPlayers.map((player) => (
                <Card key={player.id} className="p-6">
                  <div className="flex items-start justify-between">
                    {editingTeamId === player.id ? (
                      <div className="flex-1 flex gap-2">
                        <Input
                          value={editingName}
                          onChange={(e) => setEditingName(e.target.value)}
                          className="flex-1"
                        />
                        <Button
                          size="sm"
                          onClick={() => handleUpdateTeamName(player.id)}
                        >
                          Save
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditingTeamId(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    ) : (
                      <div className="flex-1">
                        <h3 className="text-lg font-bold">{player.name}</h3>
                        {player.description && (
                          <p className="text-sm text-muted-foreground">
                            {player.description}
                          </p>
                        )}
                      </div>
                    )}
                    {editingTeamId !== player.id && (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setEditingTeamId(player.id);
                            setEditingName(player.name);
                          }}
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDeleteTeam(player.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Sub-component: renders team members with remove buttons
function MembersList({
  teamId,
  onRemove,
}: {
  teamId: number;
  onRemove: (memberId: number) => void;
}) {
  const { data: members } = trpc.teams.getMembers.useQuery({ teamId });

  if (!members || members.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">No members yet.</p>
    );
  }

  return (
    <ul className="space-y-2">
      {members.map((member) => (
        <li
          key={member.id}
          className="flex items-center justify-between text-sm"
        >
          <span>{member.playerName}</span>
          <Button
            size="sm"
            variant="ghost"
            className="text-destructive hover:text-destructive"
            onClick={() => onRemove(member.id)}
          >
            <Trash2 className="w-3 h-3" />
          </Button>
        </li>
      ))}
    </ul>
  );
}

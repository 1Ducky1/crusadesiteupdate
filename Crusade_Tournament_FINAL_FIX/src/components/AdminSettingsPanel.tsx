import { useState, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { Loader2, Trash2, Plus } from "lucide-react";

export default function AdminSettingsPanel() {
  const { data: settings, isLoading: settingsLoading } =
    trpc.settings.get.useQuery();
  const updateSettings = trpc.settings.update.useMutation();

  const [formData, setFormData] = useState({
    tournamentName: "",
    countdownDate: "",
    countdownTime: "",
    tebexUrl: "",
    googleFormsUrl: "",
    discordUrl: "",
    maxClanSize: 8,
  });

  // Admin email management
  const { data: adminEmails, refetch: refetchAdminEmails } = trpc.emailAuth.listAdminEmails.useQuery();
  const addAdminEmail = trpc.emailAuth.addAdminEmail.useMutation();
  const removeAdminEmail = trpc.emailAuth.removeAdminEmail.useMutation();
  const [newAdminEmail, setNewAdminEmail] = useState("");

  useEffect(() => {
    if (settings) {
      const date = new Date(settings.countdownDate);
      setFormData({
        tournamentName: settings.tournamentName,
        countdownDate: date.toISOString().split("T")[0],
        countdownTime: date.toTimeString().slice(0, 5),
        tebexUrl: settings.tebexUrl || "",
        googleFormsUrl: settings.googleFormsUrl || "",
        discordUrl: settings.discordUrl || "",
        maxClanSize: settings.maxClanSize,
      });
    }
  }, [settings]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      // Combine date and time into a single Date object
      const dateTimeString = `${formData.countdownDate}T${formData.countdownTime}:00`;
      const countdownDate = new Date(dateTimeString);

      if (isNaN(countdownDate.getTime())) {
        toast.error("Invalid date or time format");
        return;
      }

      await updateSettings.mutateAsync({
        tournamentName: formData.tournamentName,
        countdownDate,
        tebexUrl: formData.tebexUrl || null,
        googleFormsUrl: formData.googleFormsUrl || null,
        discordUrl: formData.discordUrl || null,
        maxClanSize: formData.maxClanSize,
      });

      toast.success("Settings updated successfully!");
    } catch (error) {
      toast.error("Failed to update settings");
      console.error(error);
    }
  };

  if (settingsLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-6 h-6 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-4">Tournament Settings</h2>
          <p className="text-muted-foreground">
            Configure tournament details, URLs, and timing.
          </p>
        </div>
      </div>

      <Card className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Tournament Name */}
          <div>
            <Label htmlFor="tournamentName" className="mb-2 block">
              Tournament Name
            </Label>
            <Input
              id="tournamentName"
              value={formData.tournamentName}
              onChange={(e) =>
                setFormData({ ...formData, tournamentName: e.target.value })
              }
              placeholder="The Crusade Tournament"
            />
          </div>

          {/* Countdown Date and Time */}
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="countdownDate" className="mb-2 block">
                Tournament Date
              </Label>
              <Input
                id="countdownDate"
                type="date"
                value={formData.countdownDate}
                onChange={(e) =>
                  setFormData({ ...formData, countdownDate: e.target.value })
                }
              />
            </div>
            <div>
              <Label htmlFor="countdownTime" className="mb-2 block">
                Tournament Time (UTC)
              </Label>
              <Input
                id="countdownTime"
                type="time"
                value={formData.countdownTime}
                onChange={(e) =>
                  setFormData({ ...formData, countdownTime: e.target.value })
                }
              />
            </div>
          </div>

          {/* Max Clan Size */}
          <div>
            <Label htmlFor="maxClanSize" className="mb-2 block">
              Maximum Clan Size
            </Label>
            <Input
              id="maxClanSize"
              type="number"
              min="1"
              value={formData.maxClanSize}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  maxClanSize: parseInt(e.target.value) || 8,
                })
              }
            />
          </div>

          {/* External URLs */}
          <div className="space-y-4 border-t pt-6">
            <h3 className="font-bold">External Links</h3>

            <div>
              <Label htmlFor="googleFormsUrl" className="mb-2 block">
                Google Forms URL
              </Label>
              <Input
                id="googleFormsUrl"
                type="url"
                value={formData.googleFormsUrl}
                onChange={(e) =>
                  setFormData({ ...formData, googleFormsUrl: e.target.value })
                }
                placeholder="https://forms.google.com/..."
              />
            </div>

            <div>
              <Label htmlFor="discordUrl" className="mb-2 block">
                Discord Server URL
              </Label>
              <Input
                id="discordUrl"
                type="url"
                value={formData.discordUrl}
                onChange={(e) =>
                  setFormData({ ...formData, discordUrl: e.target.value })
                }
                placeholder="https://discord.gg/..."
              />
            </div>

            <div>
              <Label htmlFor="tebexUrl" className="mb-2 block">
                Tebex Store URL
              </Label>
              <Input
                id="tebexUrl"
                type="url"
                value={formData.tebexUrl}
                onChange={(e) =>
                  setFormData({ ...formData, tebexUrl: e.target.value })
                }
                placeholder="https://store.example.com/..."
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4 border-t pt-6">
            <Button
              type="submit"
              disabled={updateSettings.isPending}
              className="flex-1"
            >
              {updateSettings.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Settings"
              )}
            </Button>
          </div>
        </form>
      </Card>

      {/* Admin Emails Management */}
      <Card className="p-6 bg-accent/5 border-accent/20">
        <h3 className="text-xl font-bold mb-4">Admin Emails</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Add or remove email addresses that have access to the admin panel.
        </p>

        {/* Add New Admin Email */}
        <div className="space-y-4 mb-6">
          <div className="flex gap-2">
            <Input
              type="email"
              value={newAdminEmail}
              onChange={(e) => setNewAdminEmail(e.target.value)}
              placeholder="admin@example.com"
              className="flex-1"
            />
            <Button
              onClick={async () => {
                if (!newAdminEmail.trim()) {
                  toast.error("Please enter an email address");
                  return;
                }
                try {
                  await addAdminEmail.mutateAsync({ email: newAdminEmail });
                  setNewAdminEmail("");
                  await refetchAdminEmails();
                  toast.success("Admin email added successfully!");
                } catch (error) {
                  toast.error("Failed to add admin email");
                  console.error(error);
                }
              }}
              disabled={addAdminEmail.isPending}
              className="flex items-center gap-2"
            >
              {addAdminEmail.isPending ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
              Add
            </Button>
          </div>
        </div>

        {/* List of Admin Emails */}
        <div className="space-y-2">
          <p className="text-sm font-semibold text-muted-foreground">Current Admin Emails:</p>
          {adminEmails && adminEmails.length > 0 ? (
            <div className="space-y-2">
              {adminEmails.map((admin) => (
                <div
                  key={admin.email}
                  className="flex items-center justify-between p-3 bg-background border border-border rounded-lg"
                >
                  <span className="text-sm">{admin.email}</span>
                  <Button
                    onClick={async () => {
                      if (!confirm(`Remove ${admin.email} as admin?`)) return;
                      try {
                        await removeAdminEmail.mutateAsync({ email: admin.email });
                        await refetchAdminEmails();
                        toast.success("Admin email removed successfully!");
                      } catch (error) {
                        toast.error("Failed to remove admin email");
                        console.error(error);
                      }
                    }}
                    disabled={removeAdminEmail.isPending}
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground italic">No admin emails configured yet.</p>
          )}
        </div>
      </Card>
    </div>
  );
}

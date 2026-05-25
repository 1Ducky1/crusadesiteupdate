import { useState, useRef } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Loader2, Trash2, Plus, Upload, ArrowLeft } from "lucide-react";

export default function AdminContentPanel() {
  const { data: contentBlocks, refetch: refetchBlocks } =
    trpc.contentBlocks.list.useQuery();
  const createBlock = trpc.contentBlocks.create.useMutation();
  const updateBlock = trpc.contentBlocks.update.useMutation();
  const deleteBlock = trpc.contentBlocks.delete.useMutation();
  const uploadFile = trpc.storage.upload.useMutation();

  const [newBlockTitle, setNewBlockTitle] = useState("");
  const [newBlockContent, setNewBlockContent] = useState("");
  const [newBlockImage, setNewBlockImage] = useState<File | null>(null);
  const [newBlockImagePreview, setNewBlockImagePreview] = useState<string>("");
  const [editingBlockId, setEditingBlockId] = useState<number | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [editingContent, setEditingContent] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setNewBlockImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setNewBlockImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateBlock = async () => {
    if (!newBlockTitle.trim() || !newBlockContent.trim()) {
      toast.error("Title and content are required");
      return;
    }

    try {
      let imageUrl = "";
      let imageKey = "";

      if (newBlockImage) {
        const key = `content-blocks/${Date.now()}-${newBlockImage.name}`;
        const result = await uploadFile.mutateAsync({
          file: newBlockImage,
          key,
          contentType: newBlockImage.type,
        });
        imageUrl = result.url;
        imageKey = result.key;
      }

      await createBlock.mutateAsync({
        title: newBlockTitle,
        content: newBlockContent,
        imageUrl,
        imageKey,
        order: (contentBlocks?.length || 0) + 1,
      });

      setNewBlockTitle("");
      setNewBlockContent("");
      setNewBlockImage(null);
      setNewBlockImagePreview("");
      await refetchBlocks();
      toast.success("Content block created successfully!");
    } catch (error) {
      toast.error("Failed to create content block");
      console.error(error);
    }
  };

  const handleDeleteBlock = async (id: number) => {
    if (!confirm("Are you sure you want to delete this content block?")) return;

    try {
      await deleteBlock.mutateAsync({ id });
      await refetchBlocks();
      toast.success("Content block deleted successfully!");
    } catch (error) {
      toast.error("Failed to delete content block");
      console.error(error);
    }
  };

  const handleUpdateBlock = async (id: number) => {
    if (!editingTitle.trim() || !editingContent.trim()) {
      toast.error("Title and content are required");
      return;
    }

    try {
      await updateBlock.mutateAsync({
        id,
        title: editingTitle,
        content: editingContent,
      });
      setEditingBlockId(null);
      await refetchBlocks();
      toast.success("Content block updated successfully!");
    } catch (error) {
      toast.error("Failed to update content block");
      console.error(error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-4">Content Management</h2>
          <p className="text-muted-foreground">
            Create and manage home page content blocks with images.
          </p>
        </div>
        {editingBlockId && (
          <Button
            onClick={() => setEditingBlockId(null)}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
        )}
      </div>

      {/* Create New Block */}
      <Card className="p-6 bg-accent/5 border-accent/20">
        <h3 className="font-bold mb-4">Add New Content Block</h3>
        <div className="space-y-4">
          <div>
            <Label htmlFor="blockTitle" className="mb-2 block">
              Title
            </Label>
            <Input
              id="blockTitle"
              value={newBlockTitle}
              onChange={(e) => setNewBlockTitle(e.target.value)}
              placeholder="Block title"
            />
          </div>

          <div>
            <Label htmlFor="blockContent" className="mb-2 block">
              Content
            </Label>
            <Textarea
              id="blockContent"
              value={newBlockContent}
              onChange={(e) => setNewBlockContent(e.target.value)}
              placeholder="Block content (supports line breaks)"
              rows={4}
            />
          </div>

          <div>
            <Label className="mb-2 block">Image</Label>
            <div className="flex gap-2">
              <Input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="flex-1"
              >
                <Upload className="w-4 h-4 mr-2" />
                Choose Image
              </Button>
            </div>
            {newBlockImagePreview && (
              <div className="mt-4">
                <img
                  src={newBlockImagePreview}
                  alt="Preview"
                  className="max-h-48 rounded border border-border"
                />
              </div>
            )}
          </div>

          <Button
            onClick={handleCreateBlock}
            disabled={createBlock.isPending || uploadFile.isPending}
            className="w-full"
          >
            {createBlock.isPending || uploadFile.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Creating...
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 mr-2" />
                Create Block
              </>
            )}
          </Button>
        </div>
      </Card>

      {/* Content Blocks List */}
      <div className="space-y-4">
        <h3 className="font-bold">Existing Content Blocks</h3>
        {!contentBlocks || contentBlocks.length === 0 ? (
          <Card className="p-6 text-center text-muted-foreground">
            No content blocks yet. Create one to get started!
          </Card>
        ) : (
          <div className="space-y-4">
            {contentBlocks.map((block) => (
              <Card key={block.id} className="p-6">
                {editingBlockId === block.id ? (
                  <div className="space-y-4">
                    <Input
                      value={editingTitle}
                      onChange={(e) => setEditingTitle(e.target.value)}
                      placeholder="Title"
                    />
                    <Textarea
                      value={editingContent}
                      onChange={(e) => setEditingContent(e.target.value)}
                      placeholder="Content"
                      rows={4}
                    />
                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleUpdateBlock(block.id)}
                        disabled={updateBlock.isPending}
                        className="flex-1"
                      >
                        Save
                      </Button>
                      <Button
                        onClick={() => setEditingBlockId(null)}
                        variant="outline"
                        className="flex-1"
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h4 className="text-lg font-bold mb-2">
                          {block.title}
                        </h4>
                        <p className="text-sm text-muted-foreground whitespace-pre-wrap mb-4">
                          {block.content}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setEditingBlockId(block.id);
                            setEditingTitle(block.title);
                            setEditingContent(block.content);
                          }}
                        >
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDeleteBlock(block.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    {block.imageUrl && (
                      <img
                        src={block.imageUrl}
                        alt={block.title}
                        className="max-h-48 rounded border border-border"
                      />
                    )}
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

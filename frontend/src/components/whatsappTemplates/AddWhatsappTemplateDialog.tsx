import { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import type {
  WhatsappTemplate,
  WhatsappTemplateStatus,
} from "@/types/whatsappTemplate";

interface AddWhatsappTemplateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  template: WhatsappTemplate | null;
  onSave: (template: WhatsappTemplate) => void;
}

export default function AddWhatsappTemplateDialog({
  open,
  onOpenChange,
  template,
  onSave,
}: AddWhatsappTemplateDialogProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] =
    useState<WhatsappTemplateStatus>("DRAFT");

  useEffect(() => {
    if (template) {
      setName(template.name);
      setCategory(template.category);
      setContent(template.content);
      setStatus(template.status);
    } else {
      setName("");
      setCategory("");
      setContent("");
      setStatus("DRAFT");
    }
  }, [template, open]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !category.trim() || !content.trim()) {
      return;
    }

    const now = new Date().toISOString().split("T")[0];

    const updatedTemplate: WhatsappTemplate = {
      id: template?.id ?? `WA-${Date.now()}`,
      name: name.trim(),
      category: category.trim().toUpperCase(),
      content: content.trim(),
      status,
      createdAt: template?.createdAt ?? now,
      updatedAt: now,
    };

    onSave(updatedTemplate);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>
              {template ? "Edit WhatsApp Template" : "Add WhatsApp Template"}
            </DialogTitle>

            <DialogDescription>
              Create and manage your reusable WhatsApp message templates.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-5">
            <div className="space-y-2">
              <Label htmlFor="template-name">Template Name</Label>
              <Input
                id="template-name"
                placeholder="Enter template name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="template-category">Category</Label>
              <Input
                id="template-category"
                placeholder="e.g. NEWS, SPORTS, GENERAL"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="template-content">Message Content</Label>
              <Textarea
                id="template-content"
                placeholder="Enter your WhatsApp message..."
                value={content}
                onChange={(event) => setContent(event.target.value)}
                rows={5}
                required
              />

              <p className="text-xs text-muted-foreground">
                You can use variables such as {"{{name}}"} and {"{{link}}"}.
              </p>
            </div>

            <div className="space-y-2">
              <Label>Status</Label>

              <Select
                value={status}
                onValueChange={(value) =>
                  setStatus(value as WhatsappTemplateStatus)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="APPROVED">Approved</SelectItem>
                  <SelectItem value="PENDING">Pending</SelectItem>
                  <SelectItem value="REJECTED">Rejected</SelectItem>
                  <SelectItem value="DRAFT">Draft</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>

            <Button type="submit">
              {template ? "Save Changes" : "Create Template"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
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

import type {
  EmailTemplate,
  EmailTemplateStatus,
} from "@/types/emailTemplate";

interface AddEmailTemplateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  template: EmailTemplate | null;
  onSave: (template: EmailTemplate) => void;
}

export default function AddEmailTemplateDialog({
  open,
  onOpenChange,
  template,
  onSave,
}: AddEmailTemplateDialogProps) {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<EmailTemplateStatus>("DRAFT");

  useEffect(() => {
    if (open) {
      setName(template?.name ?? "");
      setSubject(template?.subject ?? "");
      setCategory(template?.category ?? "");
      setContent(template?.content ?? "");
      setStatus(template?.status ?? "DRAFT");
    }
  }, [open, template]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const currentDate = new Date().toISOString().split("T")[0];

    const updatedTemplate: EmailTemplate = {
      id: template?.id ?? `EMAIL-${Date.now()}`,
      name: name.trim(),
      subject: subject.trim(),
      category: category.trim(),
      content: content.trim(),
      status,
      createdAt: template?.createdAt ?? currentDate,
      updatedAt: currentDate,
    };

    onSave(updatedTemplate);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>
            {template ? "Edit Email Template" : "Create Email Template"}
          </DialogTitle>

          <DialogDescription>
            {template
              ? "Update your email template details."
              : "Create a reusable email template for your campaigns."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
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
            <Label htmlFor="template-subject">Email Subject</Label>
            <Input
              id="template-subject"
              placeholder="Enter email subject"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="template-category">Category</Label>
              <Input
                id="template-category"
                placeholder="e.g. News"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="template-status">Status</Label>
              <select
                id="template-status"
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value as EmailTemplateStatus)
                }
                className="h-10 w-full rounded-md border bg-background px-3 text-sm"
              >
                <option value="DRAFT">Draft</option>
                <option value="ACTIVE">Active</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="template-content">Email Content</Label>
            <Textarea
              id="template-content"
              placeholder="Write your email content here..."
              value={content}
              onChange={(event) => setContent(event.target.value)}
              rows={7}
              required
            />
            <p className="text-xs text-muted-foreground">
              You can use placeholders such as {"{{name}}"} for personalization.
            </p>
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
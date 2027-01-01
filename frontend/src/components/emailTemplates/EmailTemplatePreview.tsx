import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Badge } from "@/components/ui/badge";

import type { EmailTemplate } from "@/types/emailTemplate";

interface EmailTemplatePreviewProps {
  template: EmailTemplate | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function EmailTemplatePreview({
  template,
  open,
  onOpenChange,
}: EmailTemplatePreviewProps) {
  if (!template) return null;

  const previewContent = template.content.replace(
    /{{name}}/g,
    "Rahul Sharma"
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[650px]">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <DialogTitle>{template.name}</DialogTitle>

            <Badge
              variant={
                template.status === "ACTIVE"
                  ? "default"
                  : template.status === "DRAFT"
                    ? "secondary"
                    : "outline"
              }
            >
              {template.status}
            </Badge>
          </div>

          <DialogDescription>
            Preview how this email template will appear.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 rounded-lg border bg-muted/20 p-5">
          <div className="space-y-1 border-b pb-4">
            <p className="text-xs font-medium uppercase text-muted-foreground">
              Category
            </p>

            <p className="text-sm font-medium">
              {template.category}
            </p>
          </div>

          <div className="space-y-1 border-b pb-4">
            <p className="text-xs font-medium uppercase text-muted-foreground">
              Subject
            </p>

            <p className="text-base font-semibold">
              {template.subject}
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium uppercase text-muted-foreground">
              Email Content
            </p>

            <div className="min-h-[180px] whitespace-pre-wrap rounded-md bg-background p-4 text-sm leading-7">
              {previewContent}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
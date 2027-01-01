import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Badge } from "@/components/ui/badge";

import type { WhatsappTemplate } from "@/types/whatsappTemplate";

interface WhatsappTemplatePreviewProps {
  template: WhatsappTemplate | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function WhatsappTemplatePreview({
  template,
  open,
  onOpenChange,
}: WhatsappTemplatePreviewProps) {
  if (!template) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{template.name}</DialogTitle>
          <DialogDescription>
            WhatsApp template preview
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Category</p>
              <p className="font-medium">{template.category}</p>
            </div>

            <Badge
              variant={
                template.status === "APPROVED"
                  ? "default"
                  : template.status === "REJECTED"
                    ? "destructive"
                    : "secondary"
              }
            >
              {template.status}
            </Badge>
          </div>

          <div className="rounded-xl border bg-muted/30 p-4">
            <p className="mb-3 text-xs font-medium text-muted-foreground">
              MESSAGE PREVIEW
            </p>

            <div className="ml-auto max-w-[90%] rounded-lg bg-primary/10 p-3">
              <p className="whitespace-pre-wrap text-sm">
                {template.content.replace(/\{\{name\}\}/g, "Rahul Sharma")}
              </p>

              <p className="mt-2 text-right text-[10px] text-muted-foreground">
                10:30 AM
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 border-t pt-4 text-sm">
            <div>
              <p className="text-muted-foreground">Created At</p>
              <p className="font-medium">{template.createdAt}</p>
            </div>

            <div>
              <p className="text-muted-foreground">Updated At</p>
              <p className="font-medium">{template.updatedAt}</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
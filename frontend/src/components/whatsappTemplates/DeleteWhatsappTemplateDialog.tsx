import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import type { WhatsappTemplate } from "@/types/whatsappTemplate";

interface DeleteWhatsappTemplateDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  template: WhatsappTemplate | null;
  onConfirm: () => void;
}

export default function DeleteWhatsappTemplateDialog({
  open,
  onOpenChange,
  template,
  onConfirm,
}: DeleteWhatsappTemplateDialogProps) {
  const handleDelete = () => {
    onConfirm();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Delete WhatsApp Template</DialogTitle>

          <DialogDescription>
            Are you sure you want to delete{" "}
            <span className="font-semibold text-foreground">
              {template?.name}
            </span>
            ? This action cannot be undone.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>

          <Button variant="destructive" onClick={handleDelete}>
            Delete Template
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
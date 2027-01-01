import { useState } from "react";
import { Pencil, Trash2, Eye } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import WhatsappTemplatePreview from "@/components/whatsappTemplates/WhatsappTemplatePreview";
import DeleteWhatsappTemplateDialog from "@/components/whatsappTemplates/DeleteWhatsappTemplateDialog";

import type { WhatsappTemplate } from "@/types/whatsappTemplate";

interface WhatsappTemplateTableProps {
  templates: WhatsappTemplate[];
  onEdit: (template: WhatsappTemplate) => void;
  onDelete: (template: WhatsappTemplate) => void;
}

function getStatusVariant(status: WhatsappTemplate["status"]) {
  switch (status) {
    case "APPROVED":
      return "default";
    case "PENDING":
      return "secondary";
    case "REJECTED":
      return "destructive";
    default:
      return "outline";
  }
}

export default function WhatsappTemplateTable({
  templates,
  onEdit,
  onDelete,
}: WhatsappTemplateTableProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] =
    useState<WhatsappTemplate | null>(null);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [templateToDelete, setTemplateToDelete] =
    useState<WhatsappTemplate | null>(null);

  const handlePreview = (template: WhatsappTemplate) => {
    setSelectedTemplate(template);
    setPreviewOpen(true);
  };

  const handleDeleteClick = (template: WhatsappTemplate) => {
    setTemplateToDelete(template);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (templateToDelete) {
      onDelete(templateToDelete);
      setTemplateToDelete(null);
    }
  };

  if (templates.length === 0) {
    return (
      <div className="rounded-lg border bg-card p-8 text-center">
        <p className="font-medium">No WhatsApp templates found</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-hidden rounded-lg border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr className="border-b text-left">
                <th className="px-4 py-3 font-medium">Template</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Message</th>
                <th className="px-4 py-3 font-medium">Updated At</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>

            <tbody>
              {templates.map((template) => (
                <tr
                  key={template.id}
                  className="border-b last:border-0 hover:bg-muted/30"
                >
                  <td className="px-4 py-3">
                    <p className="font-medium">{template.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {template.id}
                    </p>
                  </td>

                  <td className="px-4 py-3">
                    <Badge variant="outline">{template.category}</Badge>
                  </td>

                  <td className="px-4 py-3">
                    <Badge variant={getStatusVariant(template.status)}>
                      {template.status}
                    </Badge>
                  </td>

                  <td className="max-w-xs px-4 py-3">
                    <p className="truncate text-muted-foreground">
                      {template.content}
                    </p>
                  </td>

                  <td className="px-4 py-3 text-muted-foreground">
                    {new Date(template.updatedAt).toLocaleDateString("en-IN")}
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handlePreview(template)}
                        aria-label={`Preview ${template.name}`}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onEdit(template)}
                        aria-label={`Edit ${template.name}`}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteClick(template)}
                        aria-label={`Delete ${template.name}`}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <WhatsappTemplatePreview
        template={selectedTemplate}
        open={previewOpen}
        onOpenChange={setPreviewOpen}
      />

      <DeleteWhatsappTemplateDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        template={templateToDelete}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}
import { useState } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import WhatsappTemplateStats from "@/components/whatsappTemplates/WhatsappTemplateStats";
import WhatsappTemplateFilters from "@/components/whatsappTemplates/WhatsappTemplateFilters";
import WhatsappTemplateTable from "@/components/whatsappTemplates/WhatsappTemplateTable";
import AddWhatsappTemplateDialog from "@/components/whatsappTemplates/AddWhatsappTemplateDialog";

import useWhatsappTemplates from "@/hooks/useWhatsappTemplates";

import type { WhatsappTemplate } from "@/types/whatsappTemplate";

export default function WhatsappTemplatesPage() {
  const {
    filteredTemplates,
    search,
    setSearch,
    status,
    setStatus,
    stats,
    saveTemplate,
    deleteTemplate,
    clearFilters,
  } = useWhatsappTemplates();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] =
    useState<WhatsappTemplate | null>(null);

  const handleAddTemplate = () => {
    setSelectedTemplate(null);
    setDialogOpen(true);
  };

  const handleEditTemplate = (template: WhatsappTemplate) => {
    setSelectedTemplate(template);
    setDialogOpen(true);
  };

  const handleSaveTemplate = (template: WhatsappTemplate) => {
    saveTemplate(template);
  };

  const handleDeleteTemplate = (template: WhatsappTemplate) => {
    deleteTemplate(template.id);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            WhatsApp Templates
          </h1>
          <p className="text-sm text-muted-foreground">
            Create and manage reusable WhatsApp message templates.
          </p>
        </div>

        <Button onClick={handleAddTemplate}>
          <Plus className="mr-2 h-4 w-4" />
          Add Template
        </Button>
      </div>

      <WhatsappTemplateStats
        total={stats.total}
        approved={stats.approved}
        pending={stats.pending}
        rejected={stats.rejected}
        drafts={stats.drafts}
      />

      <WhatsappTemplateFilters
        search={search}
        status={status}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        onClear={clearFilters}
      />

      <WhatsappTemplateTable
        templates={filteredTemplates}
        onEdit={handleEditTemplate}
        onDelete={handleDeleteTemplate}
      />

      <AddWhatsappTemplateDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        template={selectedTemplate}
        onSave={handleSaveTemplate}
      />
    </div>
  );
}
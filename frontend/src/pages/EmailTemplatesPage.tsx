import { useState } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import EmailTemplateStats from "@/components/emailTemplates/EmailTemplateStats";
import EmailTemplateFilters from "@/components/emailTemplates/EmailTemplateFilters";
import EmailTemplateTable from "@/components/emailTemplates/EmailTemplateTable";
import AddEmailTemplateDialog from "@/components/emailTemplates/AddEmailTemplateDialog";

import useEmailTemplates from "@/hooks/useEmailTemplates";

import type { EmailTemplate } from "@/types/emailTemplate";

export default function EmailTemplatesPage() {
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
  } = useEmailTemplates();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] =
    useState<EmailTemplate | null>(null);

  const handleAddTemplate = () => {
    setSelectedTemplate(null);
    setDialogOpen(true);
  };

  const handleEditTemplate = (template: EmailTemplate) => {
    setSelectedTemplate(template);
    setDialogOpen(true);
  };

  const handleSaveTemplate = (template: EmailTemplate) => {
    saveTemplate(template);
  };

  const handleDeleteTemplate = (template: EmailTemplate) => {
    deleteTemplate(template.id);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Email Templates
          </h1>
          <p className="text-sm text-muted-foreground">
            Create and manage reusable email templates.
          </p>
        </div>

        <Button onClick={handleAddTemplate}>
          <Plus className="mr-2 h-4 w-4" />
          Add Template
        </Button>
      </div>

      <EmailTemplateStats
        total={stats.total}
        active={stats.active}
        drafts={stats.drafts}
        archived={stats.archived}
      />

      <EmailTemplateFilters
        search={search}
        status={status}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        onClear={clearFilters}
      />

      <EmailTemplateTable
        templates={filteredTemplates}
        onEdit={handleEditTemplate}
        onDelete={handleDeleteTemplate}
      />

      <AddEmailTemplateDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        template={selectedTemplate}
        onSave={handleSaveTemplate}
      />
    </div>
  );
}
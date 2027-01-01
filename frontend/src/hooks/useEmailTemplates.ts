import { useMemo, useState } from "react";

import { emailTemplates as initialTemplates } from "@/services/emailTemplateData";

import type { EmailTemplate } from "@/types/emailTemplate";

export default function useEmailTemplates() {
  const [templates, setTemplates] = useState<EmailTemplate[]>(initialTemplates);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        template.name.toLowerCase().includes(searchValue) ||
        template.subject.toLowerCase().includes(searchValue) ||
        template.category.toLowerCase().includes(searchValue);

      const matchesStatus =
        status === "ALL" || template.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [templates, search, status]);

  const addTemplate = (template: EmailTemplate) => {
    setTemplates((current) => [template, ...current]);
  };

  const updateTemplate = (updatedTemplate: EmailTemplate) => {
    setTemplates((current) =>
      current.map((template) =>
        template.id === updatedTemplate.id ? updatedTemplate : template
      )
    );
  };

  const deleteTemplate = (id: string) => {
    setTemplates((current) =>
      current.filter((template) => template.id !== id)
    );
  };

  const saveTemplate = (template: EmailTemplate) => {
    const exists = templates.some((item) => item.id === template.id);

    if (exists) {
      updateTemplate(template);
    } else {
      addTemplate(template);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setStatus("ALL");
  };

  const stats = {
    total: templates.length,
    active: templates.filter((template) => template.status === "ACTIVE").length,
    drafts: templates.filter((template) => template.status === "DRAFT").length,
    archived: templates.filter(
      (template) => template.status === "ARCHIVED"
    ).length,
  };

  return {
    templates,
    filteredTemplates,
    search,
    setSearch,
    status,
    setStatus,
    stats,
    addTemplate,
    updateTemplate,
    deleteTemplate,
    saveTemplate,
    clearFilters,
  };
}
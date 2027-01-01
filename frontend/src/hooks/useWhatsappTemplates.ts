import { useMemo, useState } from "react";

import { whatsappTemplates as initialTemplates } from "@/services/whatsappTemplateData";

import type { WhatsappTemplate } from "@/types/whatsappTemplate";

export default function useWhatsappTemplates() {
  const [templates, setTemplates] =
    useState<WhatsappTemplate[]>(initialTemplates);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        template.name.toLowerCase().includes(searchValue) ||
        template.category.toLowerCase().includes(searchValue) ||
        template.content.toLowerCase().includes(searchValue);

      const matchesStatus =
        status === "ALL" || template.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [templates, search, status]);

  const addTemplate = (template: WhatsappTemplate) => {
    setTemplates((current) => [template, ...current]);
  };

  const updateTemplate = (updatedTemplate: WhatsappTemplate) => {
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

  const saveTemplate = (template: WhatsappTemplate) => {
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
    approved: templates.filter(
      (template) => template.status === "APPROVED"
    ).length,
    pending: templates.filter(
      (template) => template.status === "PENDING"
    ).length,
    rejected: templates.filter(
      (template) => template.status === "REJECTED"
    ).length,
    drafts: templates.filter(
      (template) => template.status === "DRAFT"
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
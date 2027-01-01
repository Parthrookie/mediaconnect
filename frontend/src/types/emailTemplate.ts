export type EmailTemplateStatus = "ACTIVE" | "DRAFT" | "ARCHIVED";

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  category: string;
  content: string;
  status: EmailTemplateStatus;
  createdAt: string;
  updatedAt: string;
}
export type WhatsappTemplateStatus = "APPROVED" | "PENDING" | "REJECTED" | "DRAFT";

export interface WhatsappTemplate {
  id: string;
  name: string;
  category: string;
  content: string;
  status: WhatsappTemplateStatus;
  createdAt: string;
  updatedAt: string;
}
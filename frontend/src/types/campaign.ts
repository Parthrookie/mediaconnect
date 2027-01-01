export type CampaignChannel = "EMAIL" | "WHATSAPP" | "BOTH";

export type CampaignStatus =
  | "DRAFT"
  | "SCHEDULED"
  | "SENDING"
  | "COMPLETED"
  | "FAILED";

export interface Campaign {
  id: string;
  name: string;
  description: string;
  channel: CampaignChannel;
  status: CampaignStatus;
  totalRecipients: number;
  sentCount: number;
  failedCount: number;
  scheduledAt: string | null;
  createdAt: string;
}
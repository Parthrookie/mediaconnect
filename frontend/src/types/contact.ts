export type ContactStatus = "ACTIVE" | "UNSUBSCRIBED" | "INACTIVE";

export type ContactChannel = "EMAIL" | "WHATSAPP" | "BOTH";

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  channel: ContactChannel;
  status: ContactStatus;
  tags: string[];
  createdAt: string;
}
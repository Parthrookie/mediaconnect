import type { WhatsappTemplate } from "@/types/whatsappTemplate";

export const whatsappTemplates: WhatsappTemplate[] = [
  {
    id: "WA-001",
    name: "Daily News Update",
    category: "NEWS",
    content:
      "Hello {{name}}! Here are today's top headlines from our news portal. Stay informed with the latest updates.",
    status: "APPROVED",
    createdAt: "2026-12-01",
    updatedAt: "2026-12-10",
  },
  {
    id: "WA-002",
    name: "Breaking News Alert",
    category: "NEWS",
    content:
      "Breaking News! {{headline}}. Read the full story on our website: {{link}}",
    status: "APPROVED",
    createdAt: "2026-12-03",
    updatedAt: "2026-12-12",
  },
  {
    id: "WA-003",
    name: "Weekly Sports Highlights",
    category: "SPORTS",
    content:
      "Hello {{name}}! Catch up on this week's biggest sports updates and highlights. Visit: {{link}}",
    status: "PENDING",
    createdAt: "2026-12-05",
    updatedAt: "2026-12-15",
  },
  {
    id: "WA-004",
    name: "Festival Greetings",
    category: "GREETING",
    content:
      "Wishing you and your family a very happy festival! Thank you for staying connected with us.",
    status: "APPROVED",
    createdAt: "2026-12-07",
    updatedAt: "2026-12-17",
  },
  {
    id: "WA-005",
    name: "Technology News Digest",
    category: "TECHNOLOGY",
    content:
      "Hello {{name}}! Explore the latest technology news and innovations. Read more: {{link}}",
    status: "DRAFT",
    createdAt: "2026-12-09",
    updatedAt: "2026-12-19",
  },
  {
    id: "WA-006",
    name: "Subscription Reminder",
    category: "GENERAL",
    content:
      "Hello {{name}}! Stay updated with the latest news by following our official channels.",
    status: "REJECTED",
    createdAt: "2026-12-11",
    updatedAt: "2026-12-21",
  },
];
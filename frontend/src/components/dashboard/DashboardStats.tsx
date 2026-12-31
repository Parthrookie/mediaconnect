import {
  Users,
  Mail,
  MessageSquare,
  Send,
} from "lucide-react";

import StatCard from "@/components/dashboard/StatCard";

const stats = [
  {
    title: "Total Contacts",
    value: "12,450",
    change: "+12.5%",
    description: "from last month",
    icon: Users,
  },
  {
    title: "Emails Sent",
    value: "48,290",
    change: "+8.2%",
    description: "from last month",
    icon: Mail,
  },
  {
    title: "WhatsApp Messages",
    value: "18,640",
    change: "+15.3%",
    description: "from last month",
    icon: MessageSquare,
  },
  {
    title: "Active Campaigns",
    value: "24",
    change: "+4.5%",
    description: "from last month",
    icon: Send,
  },
];

export default function DashboardStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </div>
  );
}
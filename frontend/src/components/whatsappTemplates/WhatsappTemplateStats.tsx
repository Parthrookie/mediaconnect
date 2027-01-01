import {
  MessageCircle,
  CheckCircle2,
  Clock,
  XCircle,
  FileEdit,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

interface WhatsappTemplateStatsProps {
  total: number;
  approved: number;
  pending: number;
  rejected: number;
  drafts: number;
}

interface StatItemProps {
  title: string;
  value: number;
  icon: LucideIcon;
}

function StatItem({ title, value, icon: Icon }: StatItemProps) {
  return (
    <Card>
      <CardContent className="flex items-center justify-between p-5">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <h3 className="mt-2 text-2xl font-bold">{value}</h3>
        </div>

        <div className="rounded-lg bg-primary/10 p-3">
          <Icon className="h-5 w-5 text-primary" />
        </div>
      </CardContent>
    </Card>
  );
}

export default function WhatsappTemplateStats({
  total,
  approved,
  pending,
  rejected,
  drafts,
}: WhatsappTemplateStatsProps) {
  const stats = [
    { title: "Total Templates", value: total, icon: MessageCircle },
    { title: "Approved", value: approved, icon: CheckCircle2 },
    { title: "Pending", value: pending, icon: Clock },
    { title: "Rejected", value: rejected, icon: XCircle },
    { title: "Drafts", value: drafts, icon: FileEdit },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {stats.map((stat) => (
        <StatItem
          key={stat.title}
          title={stat.title}
          value={stat.value}
          icon={stat.icon}
        />
      ))}
    </div>
  );
}
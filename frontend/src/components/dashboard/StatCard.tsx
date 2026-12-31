import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  description: string;
  icon: LucideIcon;
}

export default function StatCard({
  title,
  value,
  change,
  description,
  icon: Icon,
}: StatCardProps) {
  return (
    <Card className="gap-4">
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>

        <div className="rounded-lg bg-primary/10 p-2 text-primary">
          <Icon size={18} />
        </div>
      </CardHeader>

      <CardContent className="space-y-2">
        <div className="text-2xl font-bold tracking-tight">{value}</div>

        <div className="flex items-center gap-1 text-xs">
          <span className="flex items-center font-medium text-emerald-600">
            <ArrowUpRight size={14} />
            {change}
          </span>

          <span className="text-muted-foreground">{description}</span>
        </div>
      </CardContent>
    </Card>
  );
}
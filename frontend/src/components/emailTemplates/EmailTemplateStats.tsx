import {
  FileText,
  CheckCircle2,
  FileEdit,
  Archive,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

interface EmailTemplateStatsProps {
  total: number;
  active: number;
  drafts: number;
  archived: number;
}

export default function EmailTemplateStats({
  total,
  active,
  drafts,
  archived,
}: EmailTemplateStatsProps) {
  const stats = [
    {
      title: "Total Templates",
      value: total,
      icon: FileText,
      description: "All email templates",
    },
    {
      title: "Active Templates",
      value: active,
      icon: CheckCircle2,
      description: "Ready to use",
    },
    {
      title: "Draft Templates",
      value: drafts,
      icon: FileEdit,
      description: "Work in progress",
    },
    {
      title: "Archived Templates",
      value: archived,
      icon: Archive,
      description: "Inactive templates",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <Card key={stat.title}>
            <CardContent className="flex items-center justify-between p-5">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">
                  {stat.title}
                </p>

                <h3 className="text-2xl font-bold">
                  {stat.value}
                </h3>

                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </div>

              <div className="rounded-lg bg-primary/10 p-3">
                <Icon className="h-5 w-5 text-primary" />
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
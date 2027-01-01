import {
  Users,
  UserCheck,
  UserMinus,
  UserX,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface ContactStatsProps {
  total: number;
  active: number;
  unsubscribed: number;
  inactive: number;
}

export default function ContactStats({
  total,
  active,
  unsubscribed,
  inactive,
}: ContactStatsProps) {
  const stats = [
    {
      title: "Total Contacts",
      value: total,
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      title: "Active Contacts",
      value: active,
      icon: UserCheck,
      color: "text-emerald-600",
      bg: "bg-emerald-100",
    },
    {
      title: "Unsubscribed",
      value: unsubscribed,
      icon: UserMinus,
      color: "text-amber-600",
      bg: "bg-amber-100",
    },
    {
      title: "Inactive Contacts",
      value: inactive,
      icon: UserX,
      color: "text-red-600",
      bg: "bg-red-100",
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>

              <div className={`rounded-lg p-2 ${stat.bg} ${stat.color}`}>
                <Icon size={18} />
              </div>
            </CardHeader>

            <CardContent>
              <p className="text-2xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
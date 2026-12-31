import {
  Activity,
  Mail,
  MessageSquare,
  Users,
  Megaphone,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const activities = [
  {
    id: 1,
    title: "New email campaign created",
    description: "Weekly News Newsletter",
    time: "10 minutes ago",
    icon: Mail,
    iconStyle: "bg-blue-100 text-blue-600",
  },
  {
    id: 2,
    title: "New contacts imported",
    description: "250 contacts added successfully",
    time: "35 minutes ago",
    icon: Users,
    iconStyle: "bg-purple-100 text-purple-600",
  },
  {
    id: 3,
    title: "WhatsApp campaign completed",
    description: "Breaking News Alert",
    time: "1 hour ago",
    icon: MessageSquare,
    iconStyle: "bg-green-100 text-green-600",
  },
  {
    id: 4,
    title: "Campaign scheduled",
    description: "Festival Special Update",
    time: "2 hours ago",
    icon: Megaphone,
    iconStyle: "bg-orange-100 text-orange-600",
  },
];

export default function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity size={18} />
          Recent Activity
        </CardTitle>

        <CardDescription>
          Latest updates from your automation platform
        </CardDescription>
      </CardHeader>

      <CardContent>
        <div className="space-y-5">
          {activities.map((activity) => {
            const Icon = activity.icon;

            return (
              <div key={activity.id} className="flex items-start gap-3">
                <div className={`rounded-lg p-2 ${activity.iconStyle}`}>
                  <Icon size={18} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{activity.title}</p>

                  <p className="text-xs text-muted-foreground">
                    {activity.description}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {activity.time}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
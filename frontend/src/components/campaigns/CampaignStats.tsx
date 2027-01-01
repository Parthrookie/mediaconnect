import {
  Megaphone,
  CheckCircle2,
  Clock,
  Send,
  XCircle,
} from "lucide-react";

import StatCard from "@/components/dashboard/StatCard";

interface CampaignStatsProps {
  total: number;
  completed: number;
  scheduled: number;
  sending: number;
  failed: number;
}

export default function CampaignStats({
  total,
  completed,
  scheduled,
  sending,
  failed,
}: CampaignStatsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
      <StatCard
        title="Total Campaigns"
        value={String(total)}
        change="All campaigns"
        description="Created campaigns"
        icon={Megaphone}
      />

      <StatCard
        title="Completed"
        value={String(completed)}
        change="Successfully finished"
        description="Completed campaigns"
        icon={CheckCircle2}
      />

      <StatCard
        title="Scheduled"
        value={String(scheduled)}
        change="Waiting to start"
        description="Upcoming campaigns"
        icon={Clock}
      />

      <StatCard
        title="Sending"
        value={String(sending)}
        change="Currently processing"
        description="Active campaigns"
        icon={Send}
      />

      <StatCard
        title="Failed"
        value={String(failed)}
        change="Need attention"
        description="Failed campaigns"
        icon={XCircle}
      />
    </div>
  );
}
import DashboardStats from "@/components/dashboard/DashboardStats";
import CampaignChart from "@/components/dashboard/CampaignChart";
import RecentMessages from "@/components/dashboard/RecentMessages";
import RecentActivity from "@/components/dashboard/RecentActivity";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Dashboard
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Welcome to MediaConnect. Manage your email and WhatsApp automation
          from one place.
        </p>
      </div>

      {/* Statistics */}
      <DashboardStats />

      {/* Campaign Performance */}
      <CampaignChart />

      {/* Recent Messages and Activity */}
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RecentMessages />
        </div>

        <RecentActivity />
      </div>
    </div>
  );
}
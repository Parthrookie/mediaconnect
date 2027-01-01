import { useState } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import CampaignStats from "@/components/campaigns/CampaignStats";
import CampaignFilters from "@/components/campaigns/CampaignFilters";
import CampaignTable from "@/components/campaigns/CampaignTable";
import AddCampaignDialog from "@/components/campaigns/AddCampaignDialog";

import useCampaigns from "@/hooks/useCampaigns";

import type { Campaign } from "@/types/campaign";

export default function CampaignsPage() {
  const {
    filteredCampaigns,
    search,
    setSearch,
    status,
    setStatus,
    stats,
    saveCampaign,
    deleteCampaign,
    clearFilters,
  } = useCampaigns();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] =
    useState<Campaign | null>(null);

  const handleAddCampaign = () => {
    setSelectedCampaign(null);
    setDialogOpen(true);
  };

  const handleEditCampaign = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setDialogOpen(true);
  };

  const handleSaveCampaign = (campaign: Campaign) => {
    saveCampaign(campaign);
  };

  const handleDeleteCampaign = (campaign: Campaign) => {
    deleteCampaign(campaign.id);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Campaigns</h1>
          <p className="text-sm text-muted-foreground">
            Create, manage, and monitor your email and WhatsApp campaigns.
          </p>
        </div>

        <Button onClick={handleAddCampaign}>
          <Plus className="mr-2 h-4 w-4" />
          Create Campaign
        </Button>
      </div>

      <CampaignStats
        total={stats.total}
        completed={stats.completed}
        scheduled={stats.scheduled}
        sending={stats.sending}
        failed={stats.failed}
      />

      <CampaignFilters
        search={search}
        status={status}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        onClear={clearFilters}
      />

      <CampaignTable
        campaigns={filteredCampaigns}
        onEdit={handleEditCampaign}
        onDelete={handleDeleteCampaign}
      />

      <AddCampaignDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        campaign={selectedCampaign}
        onSave={handleSaveCampaign}
      />
    </div>
  );
}
import { useMemo, useState } from "react";

import { campaigns as initialCampaigns } from "@/services/campaignData";

import type { Campaign } from "@/types/campaign";

export default function useCampaigns() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(initialCampaigns);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  const filteredCampaigns = useMemo(() => {
    return campaigns.filter((campaign) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        campaign.name.toLowerCase().includes(searchValue) ||
        campaign.description.toLowerCase().includes(searchValue) ||
        campaign.id.toLowerCase().includes(searchValue);

      const matchesStatus =
        status === "ALL" || campaign.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [campaigns, search, status]);

  const addCampaign = (campaign: Campaign) => {
    setCampaigns((current) => [campaign, ...current]);
  };

  const updateCampaign = (updatedCampaign: Campaign) => {
    setCampaigns((current) =>
      current.map((campaign) =>
        campaign.id === updatedCampaign.id ? updatedCampaign : campaign
      )
    );
  };

  const deleteCampaign = (id: string) => {
    setCampaigns((current) =>
      current.filter((campaign) => campaign.id !== id)
    );
  };

  const saveCampaign = (campaign: Campaign) => {
    const exists = campaigns.some((item) => item.id === campaign.id);

    if (exists) {
      updateCampaign(campaign);
    } else {
      addCampaign(campaign);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setStatus("ALL");
  };

  const stats = {
    total: campaigns.length,
    completed: campaigns.filter(
      (campaign) => campaign.status === "COMPLETED"
    ).length,
    scheduled: campaigns.filter(
      (campaign) => campaign.status === "SCHEDULED"
    ).length,
    sending: campaigns.filter(
      (campaign) => campaign.status === "SENDING"
    ).length,
    failed: campaigns.filter(
      (campaign) => campaign.status === "FAILED"
    ).length,
  };

  return {
    campaigns,
    filteredCampaigns,
    search,
    setSearch,
    status,
    setStatus,
    stats,
    addCampaign,
    updateCampaign,
    deleteCampaign,
    saveCampaign,
    clearFilters,
  };
}
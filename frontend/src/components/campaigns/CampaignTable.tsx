import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import DeleteCampaignDialog from "@/components/campaigns/DeleteCampaignDialog";

import type { Campaign } from "@/types/campaign";

interface CampaignTableProps {
  campaigns: Campaign[];
  onEdit: (campaign: Campaign) => void;
  onDelete: (campaign: Campaign) => void;
}

function getStatusVariant(status: Campaign["status"]) {
  switch (status) {
    case "COMPLETED":
      return "default";
    case "SCHEDULED":
      return "secondary";
    case "SENDING":
      return "outline";
    case "FAILED":
      return "destructive";
    default:
      return "outline";
  }
}

function formatDate(date: string | null) {
  if (!date) return "—";

  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function CampaignTable({
  campaigns,
  onEdit,
  onDelete,
}: CampaignTableProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] =
    useState<Campaign | null>(null);

  const handleDeleteClick = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (selectedCampaign) {
      onDelete(selectedCampaign);
      setSelectedCampaign(null);
    }
  };

  if (campaigns.length === 0) {
    return (
      <div className="rounded-lg border bg-card p-8 text-center">
        <p className="font-medium">No campaigns found</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-hidden rounded-lg border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted/50">
              <tr className="border-b text-left">
                <th className="px-4 py-3 font-medium">Campaign</th>
                <th className="px-4 py-3 font-medium">Channel</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Recipients</th>
                <th className="px-4 py-3 font-medium">Progress</th>
                <th className="px-4 py-3 font-medium">Scheduled At</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>

            <tbody>
              {campaigns.map((campaign) => {
                const progress =
                  campaign.totalRecipients > 0
                    ? Math.round(
                        (campaign.sentCount / campaign.totalRecipients) * 100
                      )
                    : 0;

                return (
                  <tr
                    key={campaign.id}
                    className="border-b last:border-0 hover:bg-muted/30"
                  >
                    <td className="px-4 py-3">
                      <p className="font-medium">{campaign.name}</p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {campaign.description}
                      </p>
                    </td>

                    <td className="px-4 py-3">
                      <Badge variant="outline">{campaign.channel}</Badge>
                    </td>

                    <td className="px-4 py-3">
                      <Badge variant={getStatusVariant(campaign.status)}>
                        {campaign.status}
                      </Badge>
                    </td>

                    <td className="px-4 py-3">
                      {campaign.totalRecipients.toLocaleString("en-IN")}
                    </td>

                    <td className="px-4 py-3">
                      <div className="min-w-24">
                        <p className="text-xs">
                          {campaign.sentCount.toLocaleString("en-IN")} sent (
                          {progress}%)
                        </p>

                        <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-primary"
                            style={{ width: `${progress}%` }}
                          />
                        </div>

                        {campaign.failedCount > 0 && (
                          <p className="mt-1 text-xs text-destructive">
                            {campaign.failedCount} failed
                          </p>
                        )}
                      </div>
                    </td>

                    <td className="px-4 py-3 text-muted-foreground">
                      {formatDate(campaign.scheduledAt)}
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => onEdit(campaign)}
                          aria-label={`Edit ${campaign.name}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>

                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteClick(campaign)}
                          aria-label={`Delete ${campaign.name}`}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <DeleteCampaignDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        campaign={selectedCampaign}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}
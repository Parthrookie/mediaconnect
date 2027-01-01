import { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import type {
  Campaign,
  CampaignChannel,
  CampaignStatus,
} from "@/types/campaign";

interface AddCampaignDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  campaign: Campaign | null;
  onSave: (campaign: Campaign) => void;
}

export default function AddCampaignDialog({
  open,
  onOpenChange,
  campaign,
  onSave,
}: AddCampaignDialogProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [channel, setChannel] = useState<CampaignChannel>("EMAIL");
  const [status, setStatus] = useState<CampaignStatus>("DRAFT");
  const [totalRecipients, setTotalRecipients] = useState("0");
  const [scheduledAt, setScheduledAt] = useState("");

  useEffect(() => {
    if (campaign) {
      setName(campaign.name);
      setDescription(campaign.description);
      setChannel(campaign.channel);
      setStatus(campaign.status);
      setTotalRecipients(String(campaign.totalRecipients));
      setScheduledAt(campaign.scheduledAt ?? "");
    } else {
      setName("");
      setDescription("");
      setChannel("EMAIL");
      setStatus("DRAFT");
      setTotalRecipients("0");
      setScheduledAt("");
    }
  }, [campaign, open]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newCampaign: Campaign = {
      id: campaign?.id ?? `CAM-${Date.now()}`,
      name: name.trim(),
      description: description.trim(),
      channel,
      status,
      totalRecipients: Number(totalRecipients),
      sentCount: campaign?.sentCount ?? 0,
      failedCount: campaign?.failedCount ?? 0,
      scheduledAt: scheduledAt || null,
      createdAt: campaign?.createdAt ?? new Date().toISOString().split("T")[0],
    };

    onSave(newCampaign);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {campaign ? "Edit Campaign" : "Create Campaign"}
          </DialogTitle>

          <DialogDescription>
            {campaign
              ? "Update the campaign details below."
              : "Enter the details to create a new campaign."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="campaign-name">Campaign Name</Label>
            <Input
              id="campaign-name"
              placeholder="Enter campaign name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="campaign-description">Description</Label>
            <Textarea
              id="campaign-description"
              placeholder="Describe your campaign"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={3}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="campaign-channel">Channel</Label>
              <select
                id="campaign-channel"
                value={channel}
                onChange={(event) =>
                  setChannel(event.target.value as CampaignChannel)
                }
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="EMAIL">Email</option>
                <option value="WHATSAPP">WhatsApp</option>
                <option value="BOTH">Both</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="campaign-status">Status</Label>
              <select
                id="campaign-status"
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value as CampaignStatus)
                }
                className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="DRAFT">Draft</option>
                <option value="SCHEDULED">Scheduled</option>
                <option value="SENDING">Sending</option>
                <option value="COMPLETED">Completed</option>
                <option value="FAILED">Failed</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="campaign-recipients">Total Recipients</Label>
            <Input
              id="campaign-recipients"
              type="number"
              min="0"
              value={totalRecipients}
              onChange={(event) => setTotalRecipients(event.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="campaign-schedule">
              Scheduled Date and Time
            </Label>
            <Input
              id="campaign-schedule"
              type="datetime-local"
              value={scheduledAt}
              onChange={(event) => setScheduledAt(event.target.value)}
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>

            <Button type="submit">
              {campaign ? "Save Changes" : "Create Campaign"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
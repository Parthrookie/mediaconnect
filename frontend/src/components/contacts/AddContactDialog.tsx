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

import type {
  Contact,
  ContactChannel,
  ContactStatus,
} from "@/types/contact";

interface AddContactDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  contact: Contact | null;
  onSave: (contact: Contact) => void;
}

export default function AddContactDialog({
  open,
  onOpenChange,
  contact,
  onSave,
}: AddContactDialogProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [channel, setChannel] = useState<ContactChannel>("BOTH");
  const [status, setStatus] = useState<ContactStatus>("ACTIVE");
  const [tags, setTags] = useState("");

  useEffect(() => {
    if (open) {
      setName(contact?.name ?? "");
      setEmail(contact?.email ?? "");
      setPhone(contact?.phone ?? "");
      setChannel(contact?.channel ?? "BOTH");
      setStatus(contact?.status ?? "ACTIVE");
      setTags(contact?.tags.join(", ") ?? "");
    }
  }, [open, contact]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const updatedContact: Contact = {
      id: contact?.id ?? `CON-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      channel,
      status,
      tags: tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      createdAt: contact?.createdAt ?? new Date().toISOString().split("T")[0],
    };

    onSave(updatedContact);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {contact ? "Edit Contact" : "Add New Contact"}
          </DialogTitle>

          <DialogDescription>
            {contact
              ? "Update the contact information below."
              : "Enter the details to add a new contact."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="contact-name">Full Name</Label>
            <Input
              id="contact-name"
              placeholder="Enter full name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-email">Email Address</Label>
            <Input
              id="contact-email"
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-phone">Phone Number</Label>
            <Input
              id="contact-phone"
              type="tel"
              placeholder="+91 9876543210"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="contact-channel">Preferred Channel</Label>

              <select
                id="contact-channel"
                value={channel}
                onChange={(event) =>
                  setChannel(event.target.value as ContactChannel)
                }
                className="h-10 w-full rounded-md border bg-background px-3 text-sm"
              >
                <option value="BOTH">Both</option>
                <option value="EMAIL">Email</option>
                <option value="WHATSAPP">WhatsApp</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact-status">Status</Label>

              <select
                id="contact-status"
                value={status}
                onChange={(event) =>
                  setStatus(event.target.value as ContactStatus)
                }
                className="h-10 w-full rounded-md border bg-background px-3 text-sm"
              >
                <option value="ACTIVE">Active</option>
                <option value="UNSUBSCRIBED">Unsubscribed</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="contact-tags">Tags</Label>
            <Input
              id="contact-tags"
              placeholder="News, Sports, Politics"
              value={tags}
              onChange={(event) => setTags(event.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Separate multiple tags with commas.
            </p>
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
              {contact ? "Save Changes" : "Add Contact"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
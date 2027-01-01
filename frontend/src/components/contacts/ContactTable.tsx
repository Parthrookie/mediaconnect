import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";

import type { Contact } from "@/types/contact";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import DeleteContactDialog from "@/components/contacts/DeleteContactDialog";

interface ContactTableProps {
  contacts: Contact[];
  onEdit: (contact: Contact) => void;
  onDelete: (contact: Contact) => void;
}

export default function ContactTable({
  contacts,
  onEdit,
  onDelete,
}: ContactTableProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  const handleEdit = (contact: Contact) => {
    onEdit(contact);
  };

  const handleDelete = (contact: Contact) => {
    setSelectedContact(contact);
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = (contact: Contact) => {
    onDelete(contact);
    setSelectedContact(null);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">
            Contacts ({contacts.length})
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Contact</th>
                  <th className="pb-3 font-medium">Phone</th>
                  <th className="pb-3 font-medium">Channel</th>
                  <th className="pb-3 font-medium">Tags</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Created At</th>
                  <th className="pb-3 text-right font-medium">Actions</th>
                </tr>
              </thead>

              <tbody>
                {contacts.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-10 text-center text-muted-foreground"
                    >
                      No contacts found.
                    </td>
                  </tr>
                ) : (
                  contacts.map((contact) => (
                    <tr
                      key={contact.id}
                      className="border-b last:border-0"
                    >
                      <td className="py-4">
                        <div>
                          <p className="font-medium">{contact.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {contact.email}
                          </p>
                        </div>
                      </td>

                      <td className="py-4">{contact.phone}</td>

                      <td className="py-4">{contact.channel}</td>

                      <td className="py-4">
                        <div className="flex flex-wrap gap-1">
                          {contact.tags.map((tag) => (
                            <Badge key={tag} variant="secondary">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </td>

                      <td className="py-4">
                        <Badge
                          variant={
                            contact.status === "ACTIVE"
                              ? "default"
                              : contact.status === "UNSUBSCRIBED"
                                ? "destructive"
                                : "secondary"
                          }
                        >
                          {contact.status}
                        </Badge>
                      </td>

                      <td className="py-4 text-muted-foreground">
                        {contact.createdAt}
                      </td>

                      <td className="py-4">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleEdit(contact)}
                            title="Edit contact"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>

                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDelete(contact)}
                            title="Delete contact"
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <DeleteContactDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        contact={selectedContact}
        onConfirm={handleConfirmDelete}
      />
    </>
  );
}
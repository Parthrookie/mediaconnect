import { useState } from "react";
import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";

import ContactStats from "@/components/contacts/ContactStats";
import ContactFilters from "@/components/contacts/ContactFilters";
import ContactTable from "@/components/contacts/ContactTable";
import AddContactDialog from "@/components/contacts/AddContactDialog";

import useContacts from "@/hooks/useContacts";

import type { Contact } from "@/types/contact";

export default function ContactsPage() {
  const {
    filteredContacts,
    search,
    setSearch,
    status,
    setStatus,
    stats,
    saveContact,
    deleteContact,
    clearFilters,
  } = useContacts();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

  const handleAddContact = () => {
    setSelectedContact(null);
    setDialogOpen(true);
  };

  const handleEditContact = (contact: Contact) => {
    setSelectedContact(contact);
    setDialogOpen(true);
  };

  const handleSaveContact = (contact: Contact) => {
    saveContact(contact);
  };

  const handleDeleteContact = (contact: Contact) => {
    deleteContact(contact.id);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Contacts</h1>
          <p className="text-sm text-muted-foreground">
            Manage your subscribers and communication preferences.
          </p>
        </div>

        <Button onClick={handleAddContact}>
          <Plus className="mr-2 h-4 w-4" />
          Add Contact
        </Button>
      </div>

      <ContactStats
        total={stats.total}
        active={stats.active}
        unsubscribed={stats.unsubscribed}
        inactive={stats.inactive}
      />

      <ContactFilters
        search={search}
        status={status}
        onSearchChange={setSearch}
        onStatusChange={setStatus}
        onClear={clearFilters}
      />

      <ContactTable
        contacts={filteredContacts}
        onEdit={handleEditContact}
        onDelete={handleDeleteContact}
      />

      <AddContactDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        contact={selectedContact}
        onSave={handleSaveContact}
      />
    </div>
  );
}
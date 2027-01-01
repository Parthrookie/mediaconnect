import { useMemo, useState } from "react";

import { contacts as initialContacts } from "@/services/contactData";

import type { Contact } from "@/types/contact";

export default function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("ALL");

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        contact.name.toLowerCase().includes(searchValue) ||
        contact.email.toLowerCase().includes(searchValue) ||
        contact.phone.includes(searchValue);

      const matchesStatus =
        status === "ALL" || contact.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [contacts, search, status]);

  const addContact = (contact: Contact) => {
    setContacts((current) => [contact, ...current]);
  };

  const updateContact = (updatedContact: Contact) => {
    setContacts((current) =>
      current.map((contact) =>
        contact.id === updatedContact.id ? updatedContact : contact
      )
    );
  };

  const deleteContact = (id: string) => {
    setContacts((current) =>
      current.filter((contact) => contact.id !== id)
    );
  };

  const saveContact = (contact: Contact) => {
    const exists = contacts.some((item) => item.id === contact.id);

    if (exists) {
      updateContact(contact);
    } else {
      addContact(contact);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setStatus("ALL");
  };

  const stats = {
    total: contacts.length,
    active: contacts.filter((contact) => contact.status === "ACTIVE").length,
    unsubscribed: contacts.filter(
      (contact) => contact.status === "UNSUBSCRIBED"
    ).length,
    inactive: contacts.filter((contact) => contact.status === "INACTIVE").length,
  };

  return {
    contacts,
    filteredContacts,
    search,
    setSearch,
    status,
    setStatus,
    stats,
    addContact,
    updateContact,
    deleteContact,
    saveContact,
    clearFilters,
  };
}
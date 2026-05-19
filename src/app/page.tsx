"use client";

import { useCallback, useEffect, useState } from "react";
import ContactForm from "@/components/ContactForm";
import ContactList from "@/components/ContactList";
import {
  createContact,
  deleteContact,
  getContacts,
  updateContact,
} from "@/lib/contacts";
import type { Contact } from "@/types/contact";

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setLoadError(null);
    try {
      const data = await getContacts();
      setContacts(data);
    } catch (err) {
      setLoadError(
        err instanceof Error ? err.message : "목록을 불러오지 못했습니다."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const handleCreate = async (name: string, phone: string) => {
    const newContact = await createContact(name, phone);
    setContacts((prev) => [newContact, ...prev]);
  };

  const handleUpdate = async (id: string, name: string, phone: string) => {
    const updated = await updateContact(id, name, phone);
    setContacts((prev) => prev.map((c) => (c.id === id ? updated : c)));
  };

  const handleDelete = async (id: string) => {
    await deleteContact(id);
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 py-8 sm:py-12">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          전화번호부
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          연락처를 등록하고 관리하세요.
        </p>
      </header>

      <section className="mb-6">
        <ContactForm onSubmit={handleCreate} />
      </section>

      <section>
        {loadError && (
          <div className="mb-3 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {loadError}
          </div>
        )}
        <ContactList
          contacts={contacts}
          loading={loading}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      </section>
    </main>
  );
}

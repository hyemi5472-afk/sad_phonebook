"use client";

import type { Contact } from "@/types/contact";
import ContactItem from "./ContactItem";

interface ContactListProps {
  contacts: Contact[];
  loading: boolean;
  onUpdate: (id: string, name: string, phone: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export default function ContactList({
  contacts,
  loading,
  onUpdate,
  onDelete,
}: ContactListProps) {
  if (loading) {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
        불러오는 중...
      </div>
    );
  }

  if (contacts.length === 0) {
    return (
      <div className="rounded-lg border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">
        등록된 전화번호가 없습니다.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
      <table className="min-w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
              이름
            </th>
            <th className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
              전화번호
            </th>
            <th className="px-3 py-2 text-right text-xs font-medium uppercase tracking-wider text-gray-500">
              관리
            </th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <ContactItem
              key={contact.id}
              contact={contact}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

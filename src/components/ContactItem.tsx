"use client";

import { useState } from "react";
import type { Contact } from "@/types/contact";

interface ContactItemProps {
  contact: Contact;
  onUpdate: (id: string, name: string, phone: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const PHONE_PATTERN = /^[0-9-]+$/;

export default function ContactItem({
  contact,
  onUpdate,
  onDelete,
}: ContactItemProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(contact.name);
  const [phone, setPhone] = useState(contact.phone);
  const [busy, setBusy] = useState(false);

  const startEdit = () => {
    setName(contact.name);
    setPhone(contact.phone);
    setEditing(true);
  };

  const cancelEdit = () => {
    setEditing(false);
  };

  const saveEdit = async () => {
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    if (!trimmedName || !trimmedPhone) {
      alert("이름과 전화번호를 모두 입력해주세요.");
      return;
    }
    if (!PHONE_PATTERN.test(trimmedPhone)) {
      alert("전화번호는 숫자와 하이픈(-)만 입력할 수 있습니다.");
      return;
    }

    setBusy(true);
    try {
      await onUpdate(contact.id, trimmedName, trimmedPhone);
      setEditing(false);
    } catch (err) {
      alert(err instanceof Error ? err.message : "수정 중 오류가 발생했습니다.");
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`'${contact.name}' 연락처를 삭제하시겠습니까?`)) return;
    setBusy(true);
    try {
      await onDelete(contact.id);
    } catch (err) {
      alert(err instanceof Error ? err.message : "삭제 중 오류가 발생했습니다.");
    } finally {
      setBusy(false);
    }
  };

  if (editing) {
    return (
      <tr className="border-b border-gray-200">
        <td className="px-3 py-2">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-2 py-1 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            disabled={busy}
          />
        </td>
        <td className="px-3 py-2">
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-2 py-1 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            disabled={busy}
          />
        </td>
        <td className="px-3 py-2 text-right">
          <div className="flex justify-end gap-2">
            <button
              onClick={saveEdit}
              disabled={busy}
              className="rounded bg-blue-600 px-3 py-1 text-xs font-medium text-white hover:bg-blue-700 disabled:bg-blue-300"
            >
              저장
            </button>
            <button
              onClick={cancelEdit}
              disabled={busy}
              className="rounded bg-gray-200 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-300 disabled:opacity-50"
            >
              취소
            </button>
          </div>
        </td>
      </tr>
    );
  }

  return (
    <tr className="border-b border-gray-200 hover:bg-gray-50">
      <td className="px-3 py-2 text-sm text-gray-900">{contact.name}</td>
      <td className="px-3 py-2 text-sm text-gray-700">{contact.phone}</td>
      <td className="px-3 py-2 text-right">
        <div className="flex justify-end gap-2">
          <button
            onClick={startEdit}
            disabled={busy}
            className="rounded bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-200 disabled:opacity-50"
          >
            수정
          </button>
          <button
            onClick={handleDelete}
            disabled={busy}
            className="rounded bg-red-50 px-3 py-1 text-xs font-medium text-red-600 hover:bg-red-100 disabled:opacity-50"
          >
            삭제
          </button>
        </div>
      </td>
    </tr>
  );
}

"use client";

import { useState, FormEvent } from "react";

interface ContactFormProps {
  onSubmit: (name: string, phone: string) => Promise<void>;
}

const PHONE_PATTERN = /^[0-9-]+$/;

export default function ContactForm({ onSubmit }: ContactFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (!trimmedName) {
      setError("이름을 입력해주세요.");
      return;
    }
    if (!trimmedPhone) {
      setError("전화번호를 입력해주세요.");
      return;
    }
    if (!PHONE_PATTERN.test(trimmedPhone)) {
      setError("전화번호는 숫자와 하이픈(-)만 입력할 수 있습니다.");
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(trimmedName, trimmedPhone);
      setName("");
      setPhone("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "등록 중 오류가 발생했습니다.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-white p-4 shadow-sm sm:flex-row sm:items-end"
    >
      <div className="flex-1">
        <label className="mb-1 block text-sm font-medium text-gray-700">
          이름
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="홍길동"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          disabled={submitting}
        />
      </div>
      <div className="flex-1">
        <label className="mb-1 block text-sm font-medium text-gray-700">
          전화번호
        </label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="010-1234-5678"
          className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          disabled={submitting}
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
      >
        {submitting ? "등록 중..." : "등록"}
      </button>
      {error && (
        <p className="w-full text-sm text-red-600 sm:basis-full">{error}</p>
      )}
    </form>
  );
}

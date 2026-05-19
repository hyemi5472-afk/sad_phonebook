import { supabase } from "./supabase";
import type { Contact } from "@/types/contact";

const TABLE = "contacts";

export async function getContacts(): Promise<Contact[]> {
  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data ?? [];
}

export async function createContact(
  name: string,
  phone: string
): Promise<Contact> {
  const { data, error } = await supabase
    .from(TABLE)
    .insert([{ name, phone }])
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateContact(
  id: string,
  name: string,
  phone: string
): Promise<Contact> {
  const { data, error } = await supabase
    .from(TABLE)
    .update({ name, phone, updated_at: new Date().toISOString() })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteContact(id: string): Promise<void> {
  const { error } = await supabase.from(TABLE).delete().eq("id", id);
  if (error) throw error;
}

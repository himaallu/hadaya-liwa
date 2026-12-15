// Tiny document store: one Supabase table `docs(collection, id, data, created_at)`.
// Without SUPABASE_URL it falls back to process memory (local dev and tests only:
// on Vercel, memory is not shared between function instances).
import { createClient, SupabaseClient } from "@supabase/supabase-js";

export interface Store {
  get<T>(collection: string, id: string): Promise<T | null>;
  put<T>(collection: string, id: string, data: T): Promise<void>;
  /** Insert only if absent. Returns false if the id already existed (used for dedupe). */
  insertIfAbsent<T>(collection: string, id: string, data: T): Promise<boolean>;
  list<T>(collection: string): Promise<T[]>;
}

class MemoryStore implements Store {
  private data = new Map<string, Map<string, { data: unknown; at: number }>>();
  private col(c: string) {
    if (!this.data.has(c)) this.data.set(c, new Map());
    return this.data.get(c)!;
  }
  async get<T>(c: string, id: string) {
    const row = this.col(c).get(id);
    return row ? (structuredClone(row.data) as T) : null;
  }
  async put<T>(c: string, id: string, data: T) {
    const prev = this.col(c).get(id);
    this.col(c).set(id, { data: structuredClone(data), at: prev?.at ?? Date.now() });
  }
  async insertIfAbsent<T>(c: string, id: string, data: T) {
    if (this.col(c).has(id)) return false;
    await this.put(c, id, data);
    return true;
  }
  async list<T>(c: string) {
    return [...this.col(c).values()].sort((a, b) => a.at - b.at).map((r) => structuredClone(r.data) as T);
  }
}

class SupabaseStore implements Store {
  constructor(private sb: SupabaseClient) {}
  async get<T>(c: string, id: string) {
    const { data, error } = await this.sb.from("docs").select("data").eq("collection", c).eq("id", id).maybeSingle();
    if (error) throw error;
    return (data?.data as T) ?? null;
  }
  async put<T>(c: string, id: string, data: T) {
    const { error } = await this.sb.from("docs").upsert({ collection: c, id, data }, { onConflict: "collection,id" });
    if (error) throw error;
  }
  async insertIfAbsent<T>(c: string, id: string, data: T) {
    const { error } = await this.sb.from("docs").insert({ collection: c, id, data });
    if (!error) return true;
    if (error.code === "23505") return false; // unique violation
    throw error;
  }
  async list<T>(c: string) {
    const { data, error } = await this.sb.from("docs").select("data").eq("collection", c).order("created_at", { ascending: true }).limit(1000);
    if (error) throw error;
    return (data ?? []).map((r) => r.data as T);
  }
}

const g = globalThis as unknown as { __hadayaStore?: Store };

export function store(): Store {
  if (!g.__hadayaStore) {
    const url = process.env.SUPABASE_URL;
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
    g.__hadayaStore = url && key
      ? new SupabaseStore(createClient(url, key, { auth: { persistSession: false } }))
      : new MemoryStore();
  }
  return g.__hadayaStore;
}

export function setStoreForTests(s: Store | undefined) {
  g.__hadayaStore = s;
}
export const newMemoryStore = (): Store => new MemoryStore();

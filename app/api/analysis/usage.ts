import type { createClient } from "@/lib/supabase/server";

type Client = Awaited<ReturnType<typeof createClient>>;

export const dailyLimit = 5;

export async function getUsage(client: Client, userId: string, day: string) {
  const { data, error } = await client
    .from("ai_usage")
    .select("count")
    .eq("user_id", userId)
    .eq("day", day)
    .maybeSingle();

  if (error) throw error;
  return data?.count ?? null;
}

export async function reserveUsage(client: Client): Promise<number | null> {
  const { data, error } = await client.rpc("reserve_ai_usage");
  if (error) throw error;
  return data;
}

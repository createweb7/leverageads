"use server";

import { revalidatePath } from "next/cache";
import { getVerifiedUser } from "@/lib/supabase/dal";
import { createAdminClient } from "@/lib/supabase/admin";
import { extractYoutubeId, fetchYoutubeTitle } from "@/lib/youtube";

export type ActionState = { error?: string } | undefined;

async function requireUser() {
  const user = await getVerifiedUser();
  if (!user) throw new Error("Unauthorized");
}

export async function addAdFilm(
  _prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  await requireUser();

  const url = String(formData.get("youtubeUrl") ?? "").trim();
  if (!url) return { error: "Paste a YouTube link." };

  const youtubeId = extractYoutubeId(url);
  if (!youtubeId) return { error: "That doesn't look like a valid YouTube link." };

  const title = (await fetchYoutubeTitle(url)) ?? "Untitled";

  const supabase = createAdminClient();
  const { data: maxRow } = await supabase
    .from("ad_films")
    .select("sort_order")
    .order("sort_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { error } = await supabase.from("ad_films").insert({
    title,
    youtube_url: url,
    youtube_id: youtubeId,
    sort_order: (maxRow?.sort_order ?? 0) + 1,
  });

  if (error) return { error: "Could not save video." };

  revalidatePath("/admin/ad-films");
  revalidatePath("/portfolio");
}

export async function deleteAdFilm(id: string) {
  await requireUser();
  const supabase = createAdminClient();
  await supabase.from("ad_films").delete().eq("id", id);
  revalidatePath("/admin/ad-films");
  revalidatePath("/portfolio");
}

export async function moveAdFilm(id: string, direction: "up" | "down") {
  await requireUser();
  const supabase = createAdminClient();

  const { data: rows } = await supabase
    .from("ad_films")
    .select("id, sort_order")
    .order("sort_order", { ascending: true });

  if (!rows) return;

  const index = rows.findIndex((r) => r.id === id);
  const swapIndex = direction === "up" ? index - 1 : index + 1;
  if (index === -1 || swapIndex < 0 || swapIndex >= rows.length) return;

  const a = rows[index];
  const b = rows[swapIndex];

  await Promise.all([
    supabase.from("ad_films").update({ sort_order: b.sort_order }).eq("id", a.id),
    supabase.from("ad_films").update({ sort_order: a.sort_order }).eq("id", b.id),
  ]);

  revalidatePath("/admin/ad-films");
  revalidatePath("/portfolio");
}

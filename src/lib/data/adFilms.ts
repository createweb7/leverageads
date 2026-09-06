import { createPublicClient } from "@/lib/supabase/public";

export type AdFilm = {
  id: string;
  title: string;
  youtube_url: string;
  youtube_id: string;
  sort_order: number;
};

export async function getAdFilms(): Promise<AdFilm[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("ad_films")
    .select("id, title, youtube_url, youtube_id, sort_order")
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("Failed to load ad films", error);
    return [];
  }

  return data;
}

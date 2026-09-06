import type { Metadata } from "next";
import { createAdminClient } from "@/lib/supabase/admin";
import { AddAdFilmForm } from "./AddAdFilmForm";
import { AdFilmRow } from "./AdFilmRow";
import type { AdFilm } from "@/lib/data/adFilms";

export const metadata: Metadata = { title: "Ad Films" };

export default async function AdminAdFilmsPage() {
  const supabase = createAdminClient();
  const { data } = await supabase
    .from("ad_films")
    .select("id, title, youtube_url, youtube_id, sort_order")
    .order("sort_order", { ascending: true });

  const films = (data ?? []) as AdFilm[];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold text-brand-ink">Ad Films</h1>
      <p className="mt-1.5 text-sm text-brand-gray">
        YouTube videos shown under the &ldquo;Ad Films&rdquo; tab on the public portfolio page.
        Paste a link and the title/thumbnail are pulled from YouTube automatically.
      </p>

      <div className="mt-6">
        <AddAdFilmForm />
      </div>

      <div className="mt-8 overflow-x-auto rounded-2xl border border-brand-line bg-white">
        <table className="w-full">
          <thead>
            <tr className="border-b border-brand-line text-left text-xs font-semibold uppercase tracking-wide text-brand-gray-2">
              <th className="py-3 pl-5 pr-4">Thumbnail</th>
              <th className="py-3 pr-4">Title</th>
              <th className="py-3 pr-4">Order</th>
              <th className="py-3 pr-5 text-right">Delete</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-line">
            {films.map((film, i) => (
              <AdFilmRow
                key={film.id}
                film={film}
                isFirst={i === 0}
                isLast={i === films.length - 1}
              />
            ))}
          </tbody>
        </table>
        {films.length === 0 && (
          <p className="p-8 text-center text-sm text-brand-gray">No ad films yet.</p>
        )}
      </div>
    </div>
  );
}

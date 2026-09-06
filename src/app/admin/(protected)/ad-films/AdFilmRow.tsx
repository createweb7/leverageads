"use client";

import { useTransition } from "react";
import { ArrowUp, ArrowDown, Trash2, ExternalLink } from "lucide-react";
import { deleteAdFilm, moveAdFilm } from "./actions";
import { youtubeThumbnailUrl } from "@/lib/youtube-client";
import type { AdFilm } from "@/lib/data/adFilms";

export function AdFilmRow({
  film,
  isFirst,
  isLast,
}: {
  film: AdFilm;
  isFirst: boolean;
  isLast: boolean;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <tr className={pending ? "opacity-50" : undefined}>
      <td className="py-3 pl-5 pr-4">
        <img
          src={youtubeThumbnailUrl(film.youtube_id)}
          alt={film.title}
          className="h-14 w-24 rounded-md border border-brand-line object-cover bg-white"
        />
      </td>
      <td className="py-3 pr-4 text-sm font-medium text-brand-ink max-w-xs">
        <div className="line-clamp-2">{film.title}</div>
        <a
          href={film.youtube_url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex items-center gap-1 text-xs text-brand-gray hover:text-brand-red"
        >
          Watch on YouTube <ExternalLink size={11} />
        </a>
      </td>
      <td className="py-3 pr-4">
        <div className="flex gap-1">
          <button
            type="button"
            disabled={isFirst || pending}
            onClick={() => startTransition(() => moveAdFilm(film.id, "up"))}
            className="rounded p-1.5 text-brand-gray hover:bg-brand-paper disabled:opacity-30"
            aria-label="Move up"
          >
            <ArrowUp size={15} />
          </button>
          <button
            type="button"
            disabled={isLast || pending}
            onClick={() => startTransition(() => moveAdFilm(film.id, "down"))}
            className="rounded p-1.5 text-brand-gray hover:bg-brand-paper disabled:opacity-30"
            aria-label="Move down"
          >
            <ArrowDown size={15} />
          </button>
        </div>
      </td>
      <td className="py-3 pr-5 text-right">
        <button
          type="button"
          disabled={pending}
          onClick={() => {
            if (confirm(`Remove "${film.title}"?`)) {
              startTransition(() => deleteAdFilm(film.id));
            }
          }}
          className="rounded p-1.5 text-brand-gray hover:bg-red-50 hover:text-red-600"
          aria-label="Delete"
        >
          <Trash2 size={15} />
        </button>
      </td>
    </tr>
  );
}

"use client";

import { useActionState, useRef } from "react";
import { Input, Label, FormError } from "@/components/admin/Field";
import { Button } from "@/components/ui/Button";
import { addAdFilm } from "./actions";

export function AddAdFilmForm() {
  const [state, formAction, pending] = useActionState(addAdFilm, undefined);
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form
      ref={formRef}
      action={async (formData) => {
        await formAction(formData);
        formRef.current?.reset();
      }}
      className="flex flex-wrap items-end gap-4 rounded-2xl border border-brand-line bg-white p-5"
    >
      <div className="min-w-72 flex-1">
        <Label htmlFor="youtubeUrl">YouTube link</Label>
        <Input
          id="youtubeUrl"
          name="youtubeUrl"
          type="url"
          required
          placeholder="https://www.youtube.com/watch?v=..."
        />
        <p className="mt-1 text-xs text-brand-gray-2">
          The title is pulled automatically from YouTube — no need to type it in.
        </p>
      </div>
      <Button type="submit" disabled={pending} size="sm">
        {pending ? "Adding…" : "Add Video"}
      </Button>
      {state?.error && (
        <div className="w-full">
          <FormError message={state.error} />
        </div>
      )}
    </form>
  );
}

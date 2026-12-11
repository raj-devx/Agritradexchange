"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Trash2 } from "lucide-react";

/** Two-step delete: first click asks, second click confirms. */
export function DeleteButton({
  id,
  label,
  action,
}: {
  id: string;
  label: string;
  action: (id: string) => Promise<void>;
}) {
  const [asking, setAsking] = useState(false);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  if (pending) {
    return <Loader2 className="size-4 animate-spin text-red-500" aria-label="Deleting" />;
  }

  if (asking) {
    return (
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xs">
        <span className="font-medium text-red-600">Delete {label}?</span>
        <button
          type="button"
          onClick={() =>
            startTransition(async () => {
              await action(id);
              router.refresh();
            })
          }
          className="rounded-md bg-red-600 px-2 py-1 font-semibold text-white hover:bg-red-700"
        >
          Yes
        </button>
        <button
          type="button"
          onClick={() => setAsking(false)}
          className="rounded-md border border-black/15 bg-white px-2 py-1 font-medium text-ink/70 hover:bg-cream"
        >
          No
        </button>
      </span>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setAsking(true)}
      aria-label={`Delete ${label}`}
      title={`Delete ${label}`}
      className="inline-flex size-8 items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600 transition-colors hover:bg-red-100"
    >
      <Trash2 className="size-4" />
    </button>
  );
}

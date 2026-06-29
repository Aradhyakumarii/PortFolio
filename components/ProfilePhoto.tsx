"use client";

import { useState } from "react";
import { profile } from "@/lib/data";

export default function ProfilePhoto() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative mx-auto w-full max-w-sm">
      {/* glow */}
      <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-[var(--color-accent)]/30 via-transparent to-[var(--color-accent-2)]/30 blur-2xl" />

      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5">
        <div className="relative h-full w-full overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-[var(--color-surface-2)] to-[var(--color-bg)]">
          {!failed ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={profile.photo}
              alt={`${profile.name} — portrait`}
              onError={() => setFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-center">
              <span className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--color-accent)] to-[var(--color-accent-2)] text-2xl font-bold text-black">
                AK
              </span>
              <p className="px-6 text-sm font-medium text-[var(--color-fg)]">
                Your photo here
              </p>
              <p className="px-6 text-xs leading-relaxed text-[var(--color-muted)]">
                Drop a <span className="text-[var(--color-accent)]">profile.jpg</span>{" "}
                into the <span className="text-[var(--color-accent)]">/public</span>{" "}
                folder
              </p>
            </div>
          )}
        </div>
      </div>

      {/* floating badge */}
      <div className="absolute -bottom-4 -left-4 hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 px-4 py-3 backdrop-blur-xl sm:block">
        <p className="text-xs text-[var(--color-muted)]">Currently</p>
        <p className="text-sm font-semibold text-[var(--color-fg)]">
          Building AI systems
        </p>
      </div>
    </div>
  );
}

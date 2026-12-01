"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Crown, EyeOff, LogIn, User } from "lucide-react";
import type { AuthViewer } from "../types/subscription.types";

export const AUTH_CHANGED_EVENT = "mlbb:auth-changed";

let cachedClientViewer: AuthViewer | null = null;
let inflightRequest: Promise<AuthViewer | null> | null = null;

export function notifyAuthChanged(): void {
  cachedClientViewer = null;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(AUTH_CHANGED_EVENT));
  }
}

async function fetchViewerOnce(force = false): Promise<AuthViewer | null> {
  if (!force && cachedClientViewer) return cachedClientViewer;
  if (!force && inflightRequest) return inflightRequest;

  inflightRequest = fetch("/api/auth/me", { cache: "no-store" })
    .then((res) => (res.ok ? res.json() : null))
    .then((data: { viewer?: AuthViewer } | null) => {
      cachedClientViewer = data?.viewer ?? null;
      return cachedClientViewer;
    })
    .catch(() => null)
    .finally(() => {
      inflightRequest = null;
    });

  return inflightRequest;
}

export function HeaderAuthControls() {
  const [viewer, setViewer] = useState<AuthViewer | null>(cachedClientViewer);

  useEffect(() => {
    let active = true;
    fetchViewerOnce(false).then((v) => {
      if (active && v) setViewer(v);
    });

    const handleChanged = () => {
      fetchViewerOnce(true).then((v) => {
        if (active) setViewer(v);
      });
    };

    window.addEventListener(AUTH_CHANGED_EVENT, handleChanged);
    return () => {
      active = false;
      window.removeEventListener(AUTH_CHANGED_EVENT, handleChanged);
    };
  }, []);

  if (!viewer) {
    return (
      <Link
        href="/pricing"
        className="font-display inline-flex items-center gap-1.5 border border-[#F5B83D]/55 bg-[#F5B83D]/12 px-3 py-2 text-xs font-bold text-[#F5B83D] transition hover:bg-[#F5B83D] hover:text-[#0A0E1A]"
      >
        <Crown className="h-3.5 w-3.5" aria-hidden="true" />
        <span>PRO</span>
      </Link>
    );
  }

  if (!viewer.authenticated || !viewer.user) {
    return (
      <div className="flex items-center gap-1.5">
        <Link
          href="/pricing"
          className="font-display hidden items-center gap-1 border border-[#F5B83D]/60 bg-[#F5B83D]/12 px-2.5 py-2 text-xs font-bold text-[#F5B83D] transition hover:bg-[#F5B83D] hover:text-[#0A0E1A] sm:inline-flex"
        >
          <Crown className="h-3.5 w-3.5" aria-hidden="true" />
          <span>PRO</span>
        </Link>
        <Link
          href="/login"
          className="font-display inline-flex items-center gap-1.5 border border-[#22D3EE]/45 bg-[#101830] px-3 py-2 text-xs font-bold text-[#22D3EE] transition hover:border-[#F5B83D] hover:text-[#F5B83D]"
        >
          <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Masuk</span>
        </Link>
      </div>
    );
  }

  const isOwner =
    viewer.user.role === "OWNER" || viewer.user.role === "ADMIN";

  return (
    <Link
      href="/account"
      title={`Akun ${viewer.user.displayName} (${viewer.user.email})`}
      className={`font-display inline-flex items-center gap-1.5 border px-3 py-2 text-xs font-bold transition ${
        viewer.previewFreeMode
          ? "border-[#FB7185] bg-[#E11D48]/15 text-[#FDA4AF]"
          : isOwner
            ? "border-[#F5B83D] bg-[#F5B83D]/15 text-[#F5B83D] hover:bg-[#F5B83D] hover:text-[#0A0E1A]"
            : viewer.hasProAccess
              ? "border-[#4ADE80]/60 bg-[#4ADE80]/12 text-[#4ADE80]"
              : "border-[#22D3EE]/40 bg-[#101830] text-[#E6EAF5] hover:border-[#F5B83D]"
      }`}
    >
      {viewer.previewFreeMode ? (
        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
      ) : isOwner || viewer.hasProAccess ? (
        <Crown className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <User className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span className="max-w-[96px] truncate">
        {viewer.previewFreeMode
          ? "Pratinjau"
          : isOwner
            ? "OWNER"
            : viewer.hasProAccess
              ? "PRO"
              : viewer.user.displayName}
      </span>
    </Link>
  );
}

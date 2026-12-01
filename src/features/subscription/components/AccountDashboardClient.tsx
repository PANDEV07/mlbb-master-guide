"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Crown,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  LogOut,
  Shield,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Surface } from "@/components/ui/Surface";
import { Badge } from "@/components/ui/Badge";
import { PRO_MODULE_SHOWCASES, formatRupiah } from "../data/plans";
import { notifyAuthChanged } from "./HeaderAuthControls";
import type { AuthViewer, ProModuleKey } from "../types/subscription.types";

interface AccountDashboardClientProps {
  viewer: AuthViewer;
}

function formatDateId(iso: string | null): string {
  if (!iso) return "Seumur Hidup (Tanpa Batas)";
  try {
    return new Date(iso).toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export function AccountDashboardClient({
  viewer,
}: AccountDashboardClientProps) {
  const router = useRouter();
  const [busyAction, setBusyAction] = useState(false);
  const [targetEmail, setTargetEmail] = useState("");
  const [grantAction, setGrantAction] = useState<
    "GRANT_30D" | "GRANT_90D" | "GRANT_LIFETIME" | "REVOKE"
  >("GRANT_30D");
  const [grantNote, setGrantNote] = useState("");
  const [ownerMsg, setOwnerMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwdMsg, setPwdMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  if (!viewer.authenticated || !viewer.user) {
    return (
      <Surface className="space-y-4 p-8 text-center">
        <p className="font-display text-xl text-[#E6EAF5]">
          Kamu Belum Masuk Akun
        </p>
        <p className="text-xs text-[#9AA6C4]">
          Masuk atau buat akun untuk mengelola langganan MLBB Master Pro dan
          membuka akses Draft, Matchup, Counter, serta Akademi.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link
            href="/login"
            className="mlbb-btn-chamfer font-display bg-[#F5B83D] px-5 py-2.5 text-xs font-extrabold text-[#0A0E1A]"
          >
            Masuk / Daftar
          </Link>
          <Link
            href="/pricing"
            className="font-display border border-[#22D3EE]/50 px-5 py-2.5 text-xs text-[#22D3EE]"
          >
            Lihat Paket Pro
          </Link>
        </div>
      </Surface>
    );
  }

  const isOwner = viewer.user.role === "OWNER" || viewer.user.role === "ADMIN";

  const handleLogout = async () => {
    setBusyAction(true);
    await fetch("/api/auth/logout", { method: "POST" });
    notifyAuthChanged();
    router.push("/");
    router.refresh();
  };

  const handleTogglePreview = async () => {
    setBusyAction(true);
    try {
      await fetch("/api/subscription/preview-mode", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled: !viewer.previewFreeMode }),
      });
      notifyAuthChanged();
      router.refresh();
    } finally {
      setBusyAction(false);
    }
  };

  const handleOwnerGrant = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setOwnerMsg(null);
    setBusyAction(true);
    try {
      const res = await fetch("/api/subscription/owner-grant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetEmail,
          action: grantAction,
          note: grantNote || undefined,
        }),
      });
      const data = (await res.json()) as {
        success?: boolean;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.success) {
        setOwnerMsg({
          type: "error",
          text: data.error ?? "Gagal memproses akses VIP.",
        });
      } else {
        setOwnerMsg({
          type: "success",
          text: data.message ?? "Berhasil diperbarui.",
        });
        setTargetEmail("");
        setGrantNote("");
      }
    } finally {
      setBusyAction(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPwdMsg(null);
    setBusyAction(true);
    try {
      const res = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = (await res.json()) as {
        success?: boolean;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.success) {
        setPwdMsg({
          type: "error",
          text: data.error ?? "Gagal mengubah kata sandi.",
        });
      } else {
        setPwdMsg({
          type: "success",
          text: data.message ?? "Kata sandi berhasil diperbarui.",
        });
        setCurrentPassword("");
        setNewPassword("");
      }
    } finally {
      setBusyAction(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Kartu Profil & Status Langganan */}
      <Surface elevated className="space-y-4 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-2xl text-[#E6EAF5]">
                {viewer.user.displayName}
              </h2>
              {isOwner ? (
                <Badge tone="gold">OWNER · AKSES PENUH SEUMUR HIDUP</Badge>
              ) : viewer.hasRealProAccess ? (
                <Badge tone="emerald">PRO AKTIF</Badge>
              ) : (
                <Badge tone="neutral">AKUN GRATIS</Badge>
              )}
            </div>
            <p className="text-xs text-[#9AA6C4]">{viewer.user.email}</p>
          </div>

          <button
            type="button"
            disabled={busyAction}
            onClick={handleLogout}
            className="font-display inline-flex cursor-pointer items-center gap-1.5 border border-[#E11D48]/50 bg-[#0A0E1A] px-3.5 py-2 text-xs text-[#FDA4AF] transition hover:bg-[#E11D48]/15"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            Keluar
          </button>
        </div>

        <div className="grid gap-3 border-t border-white/10 pt-4 sm:grid-cols-2">
          <div className="border border-white/10 bg-[#0A0E1A] p-4">
            <p className="font-display text-xs text-[#9AA6C4]">
              STATUS HAK AKSES
            </p>
            <p className="font-display mt-1 text-lg text-[#F5B83D]">
              {isOwner
                ? viewer.previewFreeMode
                  ? "Owner (Sedang Pratinjau Mode Gratis)"
                  : "Owner — Terbuka Semua Fitur"
                : viewer.activeSubscription
                  ? viewer.activeSubscription.planLabel
                  : "Gratis (4 Menu Pro Terkunci)"}
            </p>
            <p className="mt-1 text-xs text-[#9AA6C4]">
              {isOwner
                ? "Tidak memerlukan pembayaran dan tidak pernah kedaluwarsa."
                : viewer.activeSubscription
                  ? `Berlaku sampai: ${formatDateId(viewer.activeSubscription.expiresAt)}`
                  : "Aktifkan Pro Pass untuk membuka Draft, Matchup, Counter, dan Akademi."}
            </p>
          </div>

          <div className="border border-white/10 bg-[#0A0E1A] p-4">
            <p className="font-display text-xs text-[#9AA6C4]">
              AKSES CEPAT 4 MODUL PRO
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {(
                Object.values(PRO_MODULE_SHOWCASES) as Array<
                  (typeof PRO_MODULE_SHOWCASES)[ProModuleKey]
                >
              ).map((mod) => (
                <Link
                  key={mod.key}
                  href={mod.href}
                  className="font-display inline-flex items-center gap-1 border border-[#22D3EE]/35 bg-[#101830] px-2.5 py-1 text-xs text-[#22D3EE] transition hover:border-[#F5B83D] hover:text-[#F5B83D]"
                >
                  {viewer.hasProAccess && (
                    <CheckCircle2 className="h-3 w-3 text-[#4ADE80]" />
                  )}
                  <span>{mod.key.toUpperCase()}</span>
                </Link>
              ))}
            </div>
            {!viewer.hasRealProAccess && (
              <Link
                href="/pricing"
                className="font-display mt-3 inline-flex items-center gap-1.5 text-xs text-[#F5B83D] hover:underline"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Upgrade ke MLBB Master Pro →
              </Link>
            )}
          </div>
        </div>
      </Surface>

      {/* PANEL KHUSUS OWNER */}
      {isOwner && (
        <Surface className="space-y-5 border-[#F5B83D]/55 bg-[#111A33] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-[#F5B83D]" aria-hidden="true" />
              <div>
                <h3 className="font-display text-xl text-[#F5B83D]">
                  Panel Kendali Owner
                </h3>
                <p className="text-xs text-[#9AA6C4]">
                  Hanya tampil untuk akun Owner — uji paywall user gratis atau
                  berikan akses VIP ke teman/pengguna lain.
                </p>
              </div>
            </div>

            <button
              type="button"
              disabled={busyAction}
              onClick={handleTogglePreview}
              className={`font-display inline-flex cursor-pointer items-center gap-2 border px-4 py-2 text-xs font-bold transition ${
                viewer.previewFreeMode
                  ? "border-[#4ADE80] bg-[#4ADE80]/15 text-[#4ADE80]"
                  : "border-[#F5B83D] bg-[#0A0E1A] text-[#F5B83D] hover:bg-[#F5B83D]/15"
              }`}
            >
              {viewer.previewFreeMode ? (
                <>
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  Kembali ke Akses Penuh Owner
                </>
              ) : (
                <>
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                  Pratinjau sebagai User Gratis
                </>
              )}
            </button>
          </div>

          <form
            onSubmit={handleOwnerGrant}
            className="space-y-3 border-t border-white/10 pt-4"
          >
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#E6EAF5]">
              <UserCheck className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
              <span>Beri / Cabut Akses VIP Pengguna (Berdasarkan Email)</span>
            </div>

            <div className="grid gap-3 md:grid-cols-[1.2fr_0.9fr_1fr_auto]">
              <input
                type="email"
                required
                value={targetEmail}
                onChange={(e) => setTargetEmail(e.target.value)}
                placeholder="email-teman@gmail.com"
                className="border border-white/15 bg-[#0A0E1A] px-3 py-2 text-xs text-[#E6EAF5] outline-none focus:border-[#F5B83D]"
              />
              <select
                value={grantAction}
                onChange={(e) =>
                  setGrantAction(
                    e.target.value as
                      | "GRANT_30D"
                      | "GRANT_90D"
                      | "GRANT_LIFETIME"
                      | "REVOKE",
                  )
                }
                className="border border-white/15 bg-[#0A0E1A] px-3 py-2 text-xs text-[#E6EAF5] outline-none focus:border-[#F5B83D]"
              >
                <option value="GRANT_30D">Beri Pro 30 Hari</option>
                <option value="GRANT_90D">Beri Pro 90 Hari (1 Season)</option>
                <option value="GRANT_LIFETIME">Beri VIP Seumur Hidup</option>
                <option value="REVOKE">Cabut Akses Pro</option>
              </select>
              <input
                type="text"
                value={grantNote}
                onChange={(e) => setGrantNote(e.target.value)}
                placeholder="Catatan opsional (mis. Squad)"
                className="border border-white/15 bg-[#0A0E1A] px-3 py-2 text-xs text-[#E6EAF5] outline-none focus:border-[#F5B83D]"
              />
              <button
                type="submit"
                disabled={busyAction}
                className="font-display inline-flex cursor-pointer items-center justify-center gap-1.5 bg-[#22D3EE] px-4 py-2 text-xs font-extrabold text-[#0A0E1A] transition hover:bg-[#67e8f9] disabled:opacity-50"
              >
                {busyAction && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Terapkan
              </button>
            </div>

            {ownerMsg && (
              <p
                className={`text-xs ${
                  ownerMsg.type === "success"
                    ? "text-[#4ADE80]"
                    : "text-[#FDA4AF]"
                }`}
              >
                {ownerMsg.text}
              </p>
            )}
          </form>
        </Surface>
      )}

      {/* Ubah Kata Sandi */}
      <Surface className="space-y-4 p-6">
        <div className="flex items-center gap-2">
          <KeyRound className="h-4 w-4 text-[#F5B83D]" aria-hidden="true" />
          <h3 className="font-display text-lg text-[#E6EAF5]">
            Keamanan Akun — Ubah Kata Sandi
          </h3>
        </div>
        <form
          onSubmit={handleChangePassword}
          className="grid gap-3 md:grid-cols-[1fr_1fr_auto]"
        >
          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Kata sandi saat ini"
            className="border border-white/15 bg-[#0A0E1A] px-3 py-2 text-xs text-[#E6EAF5] outline-none focus:border-[#F5B83D]"
          />
          <input
            type="password"
            required
            minLength={6}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Kata sandi baru (min. 6 karakter)"
            className="border border-white/15 bg-[#0A0E1A] px-3 py-2 text-xs text-[#E6EAF5] outline-none focus:border-[#F5B83D]"
          />
          <button
            type="submit"
            disabled={busyAction}
            className="font-display cursor-pointer bg-[#F5B83D] px-4 py-2 text-xs font-extrabold text-[#0A0E1A] transition hover:bg-[#fbca5c] disabled:opacity-50"
          >
            Simpan Sandi
          </button>
        </form>
        {pwdMsg && (
          <p
            className={`text-xs ${
              pwdMsg.type === "success" ? "text-[#4ADE80]" : "text-[#FDA4AF]"
            }`}
          >
            {pwdMsg.text}
          </p>
        )}
      </Surface>

      {/* Riwayat Langganan */}
      <Surface className="space-y-3 p-6">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
          <h3 className="font-display text-lg text-[#E6EAF5]">
            Riwayat Langganan &amp; Transaksi
          </h3>
        </div>

        {viewer.recentSubscriptions.length === 0 ? (
          <p className="text-xs text-[#9AA6C4]">
            Belum ada riwayat langganan tercatat pada akun ini.
          </p>
        ) : (
          <div className="divide-y divide-white/10">
            {viewer.recentSubscriptions.map((sub) => (
              <div
                key={sub.id}
                className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs"
              >
                <div>
                  <p className="font-display text-sm text-[#E6EAF5]">
                    {sub.planLabel}
                  </p>
                  <p className="text-[11px] text-[#9AA6C4]">
                    {sub.provider} · Berlaku s.d. {formatDateId(sub.expiresAt)}
                    {sub.note ? ` · ${sub.note}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-sm text-[#F5B83D]">
                    {sub.amountIdr > 0 ? formatRupiah(sub.amountIdr) : "Gratis"}
                  </span>
                  <Badge
                    tone={
                      sub.status === "ACTIVE"
                        ? "emerald"
                        : sub.status === "CANCELED"
                          ? "rose"
                          : "neutral"
                    }
                  >
                    {sub.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </Surface>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, Loader2, ShieldCheck, UserPlus } from "lucide-react";
import { Surface } from "@/components/ui/Surface";
import { notifyAuthChanged } from "./HeaderAuthControls";
import { cn } from "@/lib/cn";

interface AuthFormClientProps {
  nextPath: string;
}

export function AuthFormClient({ nextPath }: AuthFormClientProps) {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const endpoint =
        mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const payload =
        mode === "login"
          ? { email, password }
          : { email, displayName, password };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as {
        success?: boolean;
        error?: string;
      };

      if (!res.ok || !data.success) {
        setError(data.error ?? "Gagal memproses autentikasi.");
        return;
      }

      const safeNext =
        nextPath.startsWith("/") && !nextPath.startsWith("//")
          ? nextPath
          : "/account";
      notifyAuthChanged();
      router.push(safeNext);
      router.refresh();
    } catch {
      setError("Terjadi kesalahan jaringan. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md space-y-4">
      <Surface elevated className="space-y-5 p-6">
        {/* Switcher Masuk / Daftar */}
        <div className="grid grid-cols-2 border border-white/15 bg-[#0A0E1A] p-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError("");
            }}
            className={cn(
              "font-display inline-flex cursor-pointer items-center justify-center gap-1.5 py-2 text-xs font-bold transition",
              mode === "login"
                ? "bg-[#F5B83D] text-[#0A0E1A]"
                : "text-[#9AA6C4] hover:text-[#E6EAF5]",
            )}
          >
            <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
            Masuk Akun
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError("");
            }}
            className={cn(
              "font-display inline-flex cursor-pointer items-center justify-center gap-1.5 py-2 text-xs font-bold transition",
              mode === "register"
                ? "bg-[#22D3EE] text-[#0A0E1A]"
                : "text-[#9AA6C4] hover:text-[#E6EAF5]",
            )}
          >
            <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
            Daftar Baru
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "register" && (
            <label className="block space-y-1.5">
              <span className="font-display text-xs text-[#E6EAF5]">
                Nama Tampilan / IGN
              </span>
              <input
                type="text"
                required
                minLength={2}
                maxLength={80}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Contoh: Rangga / PANDEV07"
                className="w-full border border-[#22D3EE]/35 bg-[#0A0E1A] px-3.5 py-2.5 text-sm text-[#E6EAF5] outline-none placeholder:text-[#64748B] focus:border-[#F5B83D]"
              />
            </label>
          )}

          <label className="block space-y-1.5">
            <span className="font-display text-xs text-[#E6EAF5]">Email</span>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full border border-[#22D3EE]/35 bg-[#0A0E1A] px-3.5 py-2.5 text-sm text-[#E6EAF5] outline-none placeholder:text-[#64748B] focus:border-[#F5B83D]"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="font-display text-xs text-[#E6EAF5]">
              Kata Sandi
            </span>
            <input
              type="password"
              required
              minLength={6}
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimal 6 karakter"
              className="w-full border border-[#22D3EE]/35 bg-[#0A0E1A] px-3.5 py-2.5 text-sm text-[#E6EAF5] outline-none placeholder:text-[#64748B] focus:border-[#F5B83D]"
            />
          </label>

          {error && (
            <div className="border border-[#E11D48]/50 bg-[#E11D48]/12 px-3 py-2 text-xs text-[#FDA4AF]">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="mlbb-btn-chamfer font-display flex w-full cursor-pointer items-center justify-center gap-2 bg-[#F5B83D] py-3 text-sm font-extrabold text-[#0A0E1A] shadow-[0_0_18px_rgba(245,184,61,0.35)] transition hover:bg-[#fbca5c] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>
              {mode === "login" ? "Masuk ke Akun" : "Buat Akun & Masuk"}
            </span>
          </button>
        </form>

        <div className="flex items-start gap-2 border-t border-white/10 pt-3 text-[11px] text-[#9AA6C4]">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]"
            aria-hidden="true"
          />
          <span>
            Email yang terdaftar pada <code className="text-[#F5B83D]">OWNER_EMAILS</code>{" "}
            di server otomatis memperoleh role <b>OWNER</b> dengan akses penuh
            seumur hidup ke seluruh modul Pro.
          </span>
        </div>
      </Surface>
    </div>
  );
}

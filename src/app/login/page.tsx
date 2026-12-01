import { redirect } from "next/navigation";
import { buildPageMetadata } from "@/lib/metadata";
import { PageHeader } from "@/components/shared/PageHeader";
import { getCurrentViewer } from "@/features/subscription/server/auth-session.service";
import { AuthFormClient } from "@/features/subscription/components/AuthFormClient";

export const metadata = buildPageMetadata(
  "Masuk & Daftar Akun",
  "Masuk atau buat akun MLBB Master Guide untuk mengaktifkan langganan Pro atau menggunakan akses Owner.",
);

export const dynamic = "force-dynamic";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const viewer = await getCurrentViewer();
  const params = await searchParams;
  const nextPath = params.next ?? "/account";

  if (viewer.authenticated) {
    redirect(
      nextPath.startsWith("/") && !nextPath.startsWith("//")
        ? nextPath
        : "/account",
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Masuk / Daftar Akun"
        description="Gunakan akun MLBB Master Guide untuk menyimpan status langganan Pro atau masuk dengan akun Owner."
        breadcrumbs={[{ label: "Masuk" }]}
      />
      <AuthFormClient nextPath={nextPath} />
    </div>
  );
}

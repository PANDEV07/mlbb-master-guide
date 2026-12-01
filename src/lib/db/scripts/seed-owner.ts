import { eq } from "drizzle-orm";
import { closeDatabaseConnection, getDb } from "../client";
import { appUsers } from "../schema";
import { hashPassword } from "@/features/subscription/server/password";

async function run() {
  const db = getDb();
  const ownerEmail = (
    process.argv[2] ??
    process.env.SEED_OWNER_EMAIL ??
    "owner@mlbbmaster.id"
  )
    .trim()
    .toLowerCase();
  const initialPassword =
    process.argv[3] ?? process.env.SEED_OWNER_PASSWORD ?? "MlbbOwner#2026";
  const displayName = process.argv[4] ?? "Owner MLBB Master";

  const existing = await db
    .select()
    .from(appUsers)
    .where(eq(appUsers.email, ownerEmail))
    .limit(1);

  if (existing.length > 0) {
    await db
      .update(appUsers)
      .set({ role: "OWNER", displayName })
      .where(eq(appUsers.email, ownerEmail));
    console.log("[owner:seed] Akun OWNER sudah ada & terverifikasi:", ownerEmail);
  } else {
    await db.insert(appUsers).values({
      email: ownerEmail,
      displayName,
      passwordHash: hashPassword(initialPassword),
      role: "OWNER",
    });
    console.log("[owner:seed] Akun OWNER berhasil dibuat:", ownerEmail);
  }

  // Bersihkan akun test lokal sebelumnya bila masih ada
  await db
    .delete(appUsers)
    .where(eq(appUsers.email, "owner@mlbbmaster.local"));

  const all = await db
    .select({ email: appUsers.email, role: appUsers.role })
    .from(appUsers);
  console.log("[owner:seed] Daftar akun saat ini:", all);

  await closeDatabaseConnection();
}

run().catch((err) => {
  console.error("[owner:seed] GAGAL:", err);
  process.exit(1);
});

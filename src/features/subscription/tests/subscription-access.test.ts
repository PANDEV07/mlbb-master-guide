import assert from "node:assert/strict";
import {
  evaluateProAccess,
  isOwnerEmail,
  resolveEffectiveRole,
} from "../server/access-evaluator";
import {
  generateSessionToken,
  hashPassword,
  hashSessionToken,
  verifyPassword,
} from "../server/password";
import {
  computeMidtransSignature,
  verifyMidtransSignature,
} from "../server/midtrans";
import {
  PRO_ROUTE_HREFS,
  SUBSCRIPTION_PLANS,
  computeExpiryDate,
} from "../data/plans";

function run() {
  // 1. Password scrypt hashing & verification
  const hash = hashPassword("rahasia123");
  assert.equal(verifyPassword("rahasia123", hash), true);
  assert.equal(verifyPassword("salah999", hash), false);
  const rawToken = generateSessionToken();
  assert.equal(rawToken.length, 64);
  assert.equal(hashSessionToken(rawToken).length, 64);
  console.log("PASS Password scrypt hashing & session token hashing bekerja aman");

  // 2. Owner email recognition & role promotion
  assert.equal(
    isOwnerEmail("Owner@MLBBMaster.local", "owner@mlbbmaster.local,admin@x.id"),
    true,
  );
  assert.equal(
    isOwnerEmail("user@biasa.com", "owner@mlbbmaster.local"),
    false,
  );
  assert.equal(
    resolveEffectiveRole("USER", "owner@mlbbmaster.local", "owner@mlbbmaster.local"),
    "OWNER",
  );
  console.log("PASS Pengenalan email OWNER (case-insensitive) & promosi role akurat");

  // 3. Evaluasi akses: Owner terbuka penuh, namun bisa pratinjau mode gratis
  const ownerNormal = evaluateProAccess({
    role: "OWNER",
    activeSubscription: null,
    previewFreeMode: false,
  });
  assert.equal(ownerNormal.hasRealProAccess, true);
  assert.equal(ownerNormal.hasProAccess, true);
  assert.equal(ownerNormal.accessSource, "OWNER");

  const ownerPreview = evaluateProAccess({
    role: "OWNER",
    activeSubscription: null,
    previewFreeMode: true,
  });
  assert.equal(ownerPreview.hasRealProAccess, true);
  assert.equal(ownerPreview.hasProAccess, false);
  assert.equal(ownerPreview.accessSource, "FREE");
  console.log("PASS Owner mendapat akses penuh selamanya & mode pratinjau gratis bekerja");

  // 4. Evaluasi akses: User biasa aktif vs kedaluwarsa vs gratis
  const now = new Date("2026-12-01T10:00:00Z");
  const activeUser = evaluateProAccess({
    role: "USER",
    activeSubscription: {
      id: "sub-1",
      planCode: "PRO_MONTHLY",
      planLabel: "Pro Pass (30 Hari)",
      status: "ACTIVE",
      provider: "SANDBOX",
      amountIdr: 10000,
      startsAt: "2026-12-01T00:00:00Z",
      expiresAt: "2026-12-31T00:00:00Z",
      note: null,
    },
    previewFreeMode: false,
    now,
  });
  assert.equal(activeUser.hasProAccess, true);
  assert.equal(activeUser.accessSource, "SUBSCRIPTION");

  const expiredUser = evaluateProAccess({
    role: "USER",
    activeSubscription: {
      id: "sub-2",
      planCode: "PRO_MONTHLY",
      planLabel: "Pro Pass (30 Hari)",
      status: "ACTIVE",
      provider: "SANDBOX",
      amountIdr: 25000,
      startsAt: "2026-10-01T00:00:00Z",
      expiresAt: "2026-11-01T00:00:00Z",
      note: null,
    },
    previewFreeMode: false,
    now,
  });
  assert.equal(expiredUser.hasProAccess, false);
  assert.equal(expiredUser.accessSource, "FREE");

  const guest = evaluateProAccess({
    role: null,
    activeSubscription: null,
    previewFreeMode: false,
    now,
  });
  assert.equal(guest.hasProAccess, false);
  console.log("PASS Akses User Pro aktif, kedaluwarsa, dan Guest dievaluasi akurat");

  // 5. Verifikasi 4 rute Pro & durasi paket
  assert.deepEqual(
    Array.from(PRO_ROUTE_HREFS).sort(),
    ["/academy", "/counters", "/draft", "/matchups"],
  );
  assert.equal(SUBSCRIPTION_PLANS.length, 2);
  assert.equal(computeExpiryDate("VIP_LIFETIME", now), null);
  const seasonExp = computeExpiryDate("PRO_SEASON", now);
  assert.ok(seasonExp && seasonExp.getTime() > now.getTime() + 89 * 86400_000);
  console.log("PASS 4 rute Pro (/draft, /matchups, /counters, /academy) & durasi paket valid");

  // 6. Verifikasi signature SHA-512 resmi Midtrans Webhook
  const sig = computeMidtransSignature({
    orderId: "MLBB-PRO_MONTHLY-123",
    statusCode: "200",
    grossAmount: "10000.00",
    serverKey: "SB-Mid-server-TESTKEY",
  });
  assert.equal(
    verifyMidtransSignature({
      orderId: "MLBB-PRO_MONTHLY-123",
      statusCode: "200",
      grossAmount: "10000.00",
      signatureKey: sig,
      serverKey: "SB-Mid-server-TESTKEY",
    }),
    true,
  );
  assert.equal(
    verifyMidtransSignature({
      orderId: "MLBB-PRO_MONTHLY-123",
      statusCode: "200",
      grossAmount: "99999.00",
      signatureKey: sig,
      serverKey: "SB-Mid-server-TESTKEY",
    }),
    false,
  );
  console.log("PASS Verifikasi signature SHA-512 Midtrans webhook akurat");

  console.log("\nSemua pengujian Subscription & Owner RBAC selesai.");
}

run();

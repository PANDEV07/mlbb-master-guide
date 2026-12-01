export type UserRole = "OWNER" | "ADMIN" | "USER";

export type SubscriptionPlanCode =
  | "PRO_MONTHLY"
  | "PRO_SEASON"
  | "VIP_LIFETIME";

export type SubscriptionStatus =
  | "ACTIVE"
  | "PENDING"
  | "EXPIRED"
  | "CANCELED";

export type PaymentProvider =
  | "SANDBOX"
  | "MIDTRANS"
  | "XENDIT"
  | "OWNER_GRANT";

export type ProModuleKey = "draft" | "matchups" | "counters" | "academy";

export interface ActiveSubscriptionSummary {
  id: string;
  planCode: SubscriptionPlanCode;
  planLabel: string;
  status: SubscriptionStatus;
  provider: PaymentProvider;
  amountIdr: number;
  startsAt: string;
  expiresAt: string | null;
  note: string | null;
}

export interface AuthViewer {
  authenticated: boolean;
  user: {
    id: string;
    email: string;
    displayName: string;
    role: UserRole;
  } | null;
  /** True bila user secara nyata adalah OWNER/ADMIN atau memiliki langganan ACTIVE */
  hasRealProAccess: boolean;
  /** True bila OWNER sedang mengaktifkan mode pratinjau tampilan User Gratis */
  previewFreeMode: boolean;
  /** Akses efektif untuk merender halaman & API (false saat OWNER menyalakan previewFreeMode) */
  hasProAccess: boolean;
  accessSource: "OWNER" | "SUBSCRIPTION" | "FREE";
  activeSubscription: ActiveSubscriptionSummary | null;
  recentSubscriptions: ActiveSubscriptionSummary[];
}

export interface SubscriptionPlanInfo {
  code: Exclude<SubscriptionPlanCode, "VIP_LIFETIME">;
  name: string;
  tagline: string;
  priceIdr: number;
  durationDays: number;
  badge?: string;
  highlights: string[];
}

export interface ProModuleShowcase {
  key: ProModuleKey;
  href: string;
  title: string;
  subtitle: string;
  badge: string;
  highlights: string[];
}

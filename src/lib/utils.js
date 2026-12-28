export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function dashboardPathFor(role) {
  switch (typeof role === "string" ? role.trim().toLowerCase() : "") {
    case "admin":
      return "/dashboard/admin";
    case "trainer":
      return "/dashboard/trainer";
    case "member":
      return "/dashboard/member";
    default:
      return "/";
  }
}

export function daysUntil(dateLike) {
  if (!dateLike) return 0;
  const target = new Date(dateLike);
  const now = new Date();
  const diff = target.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function formatDate(dateLike) {
  if (!dateLike) return "—";
  const d = new Date(dateLike);
  if (isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

/**
 * Derives membership status from expiry date. Never stored redundantly.
 * Returns one of: "active" | "expiring" | "expired"
 */
export function getMembershipStatus(expiryDate) {
  if (!expiryDate) return "expired";
  const days = daysUntil(expiryDate);
  if (days < 0) return "expired";
  if (days <= 7) return "expiring";
  return "active";
}

export function addDays(dateLike, days) {
  const d = new Date(dateLike);
  d.setDate(d.getDate() + days);
  return d.toISOString();
}

export function todayISO() {
  return new Date().toISOString();
}
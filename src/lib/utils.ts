/** Returns true only for real GitHub repository URLs (github.com/owner/repo). */
export function isRepositoryUrl(url: string): boolean {
  try {
    const u = new URL(url);
    if (u.hostname !== "github.com") return false;
    const parts = u.pathname.split("/").filter(Boolean);
    return parts.length >= 2;
  } catch {
    return false;
  }
}

/** Converts a national Iranian mobile number to an international tel: link. */
export function telHref(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  const national = digits.startsWith("0") ? digits.slice(1) : digits;
  return `tel:+98${national}`;
}

export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/**
 * Helpers for opening external URLs safely across both regular browser tabs
 * and sandboxed preview iframes (where target="_blank" may be blocked silently).
 */

/**
 * Attempts to open `url` in a new tab synchronously within a user gesture.
 *
 * Important spec note:
 * We intentionally do NOT pass "noopener" in window.open()'s features string,
 * because the HTML standard requires returning `null` even on success when
 * "noopener" is set — which would make genuine popup blocking undetectable.
 * Instead we immediately sever `popup.opener = null` before navigating.
 *
 * Returns `true` when a tab handle was created, or `false` when blocked.
 */
export function openExternalUrl(url: string): boolean {
  try {
    const popup = window.open("about:blank", "_blank");
    if (!popup || popup.closed) {
      return false;
    }
    popup.opener = null;
    popup.location.replace(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Copies text to clipboard with a legacy execCommand fallback for sandboxed
 * iframes where `navigator.clipboard.writeText` is denied.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall through to execCommand fallback
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.left = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

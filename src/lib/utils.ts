/**
 * Utility functions and constants for KLAWS BY K
 */

export const INSTAGRAM_DM_URL = 'https://ig.me/m/klawsby.k.26';
export const INSTAGRAM_PROFILE_URL = 'https://www.instagram.com/klawsby.k.26/';
export const INSTAGRAM_URL = INSTAGRAM_DM_URL;
export const INSTAGRAM_HANDLE = '@klawsby.k.26';

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Copies preformatted enquiry text to user's clipboard
 */
export async function copyEnquiryToClipboard(message: string): Promise<boolean> {
  if (typeof window === 'undefined') return false;

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(message);
      return true;
    } else {
      // Fallback for non-https or older browsers
      const textArea = document.createElement('textarea');
      textArea.value = message;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const successful = document.execCommand('copy');
      textArea.remove();
      return successful;
    }
  } catch (err) {
    console.warn('Clipboard copy failed:', err);
    return false;
  }
}

/**
 * Copies preformatted enquiry text to clipboard and navigates directly to Kritika's Instagram DM
 */
export async function copyAndOpenInstagramDM(
  message: string,
  onNotify?: () => void
): Promise<void> {
  try {
    await copyEnquiryToClipboard(message);
  } catch (err) {
    console.warn('Could not copy to clipboard:', err);
  }

  if (onNotify) {
    onNotify();
  }

  if (typeof window !== 'undefined') {
    // Open Kritika's direct Instagram conversation
    window.open(INSTAGRAM_DM_URL, '_blank', 'noopener,noreferrer');
  }
}

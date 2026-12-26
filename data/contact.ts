/**
 * Contact & social profile links.
 * Verified real links supplied by the owner.
 */

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string | null;
  isPlaceholder: boolean;
}

export const CONTACT_INFO = {
  email: "jhanverse123@gmail.com",
  location: "Bangalore, India",
  availabilityNote: "Open to thoughtful conversations, collaborations, and student builder projects.",
  /**
   * Optional form backend adapter.
   * By default (when NEXT_PUBLIC_CONTACT_ENDPOINT is unset), the form runs
   * client-side validation and presents a clear mailto: + copy-message fallback
   * instead of pretending to send through a backend server.
   *
   * To enable direct submission later (e.g., Formspree or Web3Forms):
   * set NEXT_PUBLIC_CONTACT_ENDPOINT in `.env.local` and Vercel env settings.
   */
  endpointEnvVar: "NEXT_PUBLIC_CONTACT_ENDPOINT",
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "email",
    label: "Email",
    handle: "jhanverse123@gmail.com",
    href: "mailto:jhanverse123@gmail.com",
    isPlaceholder: false,
  },
  {
    id: "github",
    label: "GitHub",
    handle: "github.com/niranjhan20-09",
    href: "https://github.com/niranjhan20-09",
    isPlaceholder: false,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "linkedin.com/in/niranjhan-a-74aba9338",
    href: "https://www.linkedin.com/in/niranjhan-a-74aba9338/",
    isPlaceholder: false,
  },
];

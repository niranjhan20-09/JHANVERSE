/**
 * Achievements, Education, Certifications, and Resume configuration.
 *
 * Integrity rule:
 * Only verified credentials uploaded by the owner are marked Completed.
 * Unconfirmed courses remain "Status TBC" until verified.
 */

export type CertificationStatus =
  | "Status TBC"
  | "In Progress"
  | "Completed"
  | "Participated"
  | "Planned";

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  status: CertificationStatus;
  date: string;
  verificationUrl: string | null;
  fileUrl?: string;
  fileName?: string;
  fileLabel?: string;
  note?: string;
  isPlaceholder: boolean;
}

export interface AchievementItem {
  id: string;
  category: "Hackathons" | "Bench Press Competitions" | "Extracurricular";
  title: string;
  date: string;
  detail: string;
  isPlaceholder: boolean;
}

export const EDUCATION_RECORD = {
  degree: "B.Tech in Artificial Intelligence and Data Science",
  institution: "Amrita Vishwa Vidyapeetham, Bangalore",
  graduationYear: "2030",
  highlights: "Editable slot — add coursework, clubs, or verified academic milestones later.",
  isPlaceholder: false,
};

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: "claude-ai-fluency",
    title: "AI Fluency: Framework and foundations",
    issuer: "Claude Academy",
    status: "Completed",
    date: "20 Dec 2026",
    verificationUrl: "https://academy.claude.com/verify/08f16ecf133cd28e9765c789a0060527",
    fileUrl: "/assets/certificates/ai-fluency-claude-academy.pdf",
    fileName: "AI-Fluency-Claude-Academy-Niranjhan.pdf",
    fileLabel: "Download PDF",
    isPlaceholder: false,
  },
  {
    id: "nexhack-online-round",
    title: "NexHack 2.0 — Online Round",
    issuer: "NexVerse IITM · Project Suraksha",
    status: "Participated",
    date: "5 Sep 2026",
    verificationUrl: null,
    fileUrl: "/assets/certificates/nexhack-2-online-round.pdf",
    fileName: "NexHack-2-Online-Round-A-Niranjhan.pdf",
    fileLabel: "Download PDF",
    note: "National-level hackathon organized by NexVerse IITM at IITM, Janakpuri.",
    isPlaceholder: false,
  },
  {
    id: "nexhack-offline-round",
    title: "NexHack 2.0 — Offline Round",
    issuer: "NexVerse IITM · Project Suraksha",
    status: "Participated",
    date: "25–26 Sep 2026",
    verificationUrl: null,
    fileUrl: "/assets/certificates/nexhack-2-offline-round.jpeg",
    fileName: "NexHack-2-Offline-Round-A-Niranjhan.jpeg",
    fileLabel: "Download Certificate",
    note: "36-hour national-level hackathon organized by NexVerse IITM (Dept. of Computer Science).",
    isPlaceholder: false,
  },
  {
    id: "matlab-onramp",
    title: "MATLAB Onramp",
    issuer: "MathWorks",
    status: "Completed",
    date: "21 Nov 2026",
    verificationUrl: null,
    fileUrl: "/assets/certificates/matlab-onramp.pdf",
    fileName: "MATLAB-Onramp-Niranjhan-A.pdf",
    fileLabel: "Download PDF",
    note: "100% completion of self-paced training course (2 hours).",
    isPlaceholder: false,
  },
  {
    id: "codechef-practice-python",
    title: "Practice Python",
    issuer: "CodeChef",
    status: "Completed",
    date: "13 Dec 2026",
    verificationUrl: "https://www.codechef.com/certificates/verify",
    fileUrl: "/assets/certificates/practice-python-codechef.pdf",
    fileName: "Practice-Python-CodeChef-A-Niranjhan.pdf",
    fileLabel: "Download PDF",
    note: "Certificate ID: c410b9b · Username: am_anirajhg",
    isPlaceholder: false,
  },
  {
    id: "kaggle-python",
    title: "Python",
    issuer: "Kaggle",
    status: "Status TBC",
    date: "Date TBC",
    verificationUrl: null,
    isPlaceholder: true,
  },
  {
    id: "hubspot-smm",
    title: "Social Media Marketing",
    issuer: "HubSpot Academy",
    status: "Status TBC",
    date: "Date TBC",
    verificationUrl: null,
    isPlaceholder: true,
  },
  {
    id: "google-digital-marketing",
    title: "Digital Marketing",
    issuer: "Google Skillshop",
    status: "Status TBC",
    date: "Date TBC",
    verificationUrl: null,
    isPlaceholder: true,
  },
  {
    id: "google-analytics",
    title: "Google Analytics",
    issuer: "Google Skillshop",
    status: "Status TBC",
    date: "Date TBC",
    verificationUrl: null,
    isPlaceholder: true,
  },
  {
    id: "helsinki-elements-of-ai",
    title: "Elements of AI",
    issuer: "University of Helsinki",
    status: "Status TBC",
    date: "Date TBC",
    verificationUrl: null,
    note: "Mark Completed only after course completion is verified.",
    isPlaceholder: true,
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "nexhack-2-suraksha",
    category: "Hackathons",
    title: "NexHack 2.0 — Project Suraksha",
    date: "Sep 2026",
    detail:
      "Participated in both the Online Round (5 Sep 2026) and the 36-hour Offline Round (25–26 Sep 2026) of the national-level hackathon organized by NexVerse IITM, collaborating on Project Suraksha.",
    isPlaceholder: false,
  },
  {
    id: "bangalore-district-championship",
    category: "Bench Press Competitions",
    title: "Bangalore District Championship",
    date: "Final lift: 87.5 kg",
    detail: "Men · Under 66 kg category · Junior (19–23) age category.",
    isPlaceholder: false,
  },
  {
    id: "amrita-powerlifting-club",
    category: "Extracurricular",
    title: "Member, Amrita Powerlifting Club",
    date: "Active",
    detail: "Member of the Amrita Powerlifting Club at Amrita Vishwa Vidyapeetham, Bangalore.",
    isPlaceholder: false,
  },
];

export const RESUME_CONFIG = {
  label: "View Resume",
  viewUrl: "/resume",
  filename: "Niranjhan_Resume.pdf",
  fileUrl: "/assets/resume/Niranjhan_Resume.pdf",
  isPlaceholder: false,
  helperNote: "Opens the full resume as text. Download the original PDF from the resume page.",
};

/**
 * Editable creator identity and About section copy.
 * Keep factual details verified; any unconfirmed copy stays flagged with
 * `isPlaceholder: true` so it can be replaced safely before launch.
 */

export interface EditableField {
  text: string;
  isPlaceholder: boolean;
}

export interface ProfileData {
  siteName: string;
  name: string;
  tagline: string;
  intro: EditableField;
  education: {
    degree: string;
    institution: string;
    graduationYear: string;
    location: string;
  };
  avatar: {
    src: string | null;
    alt: string;
    isPlaceholder: boolean;
  };
  technicalInterests: string[];
  professionalInterests: string[];
  personalInterests: string[];
  philosophy: EditableField;
  currentLearningJourney: EditableField[];
}

export const PROFILE: ProfileData = {
  siteName: "JHANVERSE",
  name: "Niranjhan",
  tagline: "AI & Data Science undergraduate building things at the intersection of tech, discipline, and creative experimentation.",
  intro: {
    text: "An AI & Data Science student interested in building technology, exploring ideas, and turning ambitious concepts into tangible products.",
    isPlaceholder: true,
  },
  education: {
    degree: "B.Tech in Artificial Intelligence and Data Science",
    institution: "Amrita Vishwa Vidyapeetham, Bangalore",
    graduationYear: "2030",
    location: "Bangalore, India",
  },
  avatar: {
    src: null, // Drop a portrait into public/assets/ and set "/assets/avatar.jpg" here
    alt: "Placeholder avatar for Niranjhan",
    isPlaceholder: true,
  },
  technicalInterests: [
    "Artificial Intelligence & Machine Learning",
    "Data Science",
    "Software Engineering",
    "Emerging Technologies & Quantum Computing",
  ],
  professionalInterests: [
    "Product Development",
    "Entrepreneurship",
    "Marketing & Business Growth",
    "Creative Experimentation",
  ],
  personalInterests: [
    "Strength Training",
    "Combat Sports",
    "Boxing & MMA",
    "Self-Development",
  ],
  philosophy: {
    text: "Placeholder philosophy statement — replace with your own note on curiosity, consistency, and building meaningful work.",
    isPlaceholder: true,
  },
  currentLearningJourney: [
    {
      text: "Foundations of AI, machine learning, and data science through B.Tech coursework and independent exploration.",
      isPlaceholder: true,
    },
    {
      text: "Modern web engineering, frontend architecture, and interactive 3D experiences (starting with JHANVERSE).",
      isPlaceholder: false,
    },
    {
      text: "Product positioning, outreach, and growth fundamentals applied to student initiatives.",
      isPlaceholder: true,
    },
  ],
};

/**
 * Central configuration for JHANVERSE's interactive desk objects.
 *
 * Notice `modelUrl?: string`:
 * Every object starts as procedural Three.js geometry so the app runs fast
 * with zero external model dependencies. When you add a custom `.glb` file
 * to `public/assets/models/`, set its path here to swap it in cleanly.
 */

export type DeskObjectId =
  | "monitor"
  | "portraitFrame"
  | "boxingGloves"
  | "lamp"
  | "notebook"
  | "smartphone"
  | "headphones"
  | "keyboardMouse";

export type FocusTarget = "monitor" | "smartphone" | "boxingGloves" | "headphones" | null;

export interface DeskObjectMeta {
  id: DeskObjectId;
  label: string;
  hint: string;
  purpose: string;
  interactive: boolean;
  actionTarget?:
    | "projects-overlay"
    | "portrait-cycle"
    | "gloves-toggle"
    | "journal"
    | "phone-toggle"
    | "lamp-toggle";
  modelUrl?: string;
}

export const DESK_OBJECTS: DeskObjectMeta[] = [
  {
    id: "monitor",
    label: "Studio Monitor · CivicEye",
    hint: "Open live websites & projects browser",
    purpose: "Displays flagship project CivicEye and opens live site previews in-place.",
    interactive: true,
    actionTarget: "projects-overlay",
  },
  {
    id: "portraitFrame",
    label: "Role Model Frame",
    hint: "Switch portrait (1 / 3)",
    purpose: "Cycles between personal inspirations: Islam, Goggins, and Hormozi.",
    interactive: true,
    actionTarget: "portrait-cycle",
  },
  {
    id: "boxingGloves",
    label: "Boxing Gloves",
    hint: "Toggle resting stance",
    purpose: "Represents discipline, strength training, boxing, and MMA.",
    interactive: true,
    actionTarget: "gloves-toggle",
  },
  {
    id: "lamp",
    label: "Desk Lamp",
    hint: "Toggle warm studio glow",
    purpose: "Motivates the warm key light contrasting with cool monitor fill.",
    interactive: true,
    actionTarget: "lamp-toggle",
  },
  {
    id: "notebook",
    label: "Field Notebook",
    hint: "Jump to Lab / Journal",
    purpose: "Connects to experiments, notes, and ongoing technical learning.",
    interactive: true,
    actionTarget: "journal",
  },
  {
    id: "smartphone",
    label: "Smartphone · Suraksha",
    hint: "Click to raise & zoom · Click again while raised for Suraksha app",
    purpose: "Showcases Suraksha's landing screen with interactive app modal & screen power toggle.",
    interactive: true,
    actionTarget: "phone-toggle",
  },
  {
    id: "headphones",
    label: "Studio Headphones",
    hint: "Click to play or pause ambient rain sounds",
    purpose: "Interactive studio headphones playing a procedural Web Audio rain soundscape.",
    interactive: true,
  },
  {
    id: "keyboardMouse",
    label: "Keyboard & Mouse",
    hint: "Workspace anchor",
    purpose: "Grounds the desk with a restrained electric-blue edge glow.",
    interactive: false,
  },
];

export const NAV_SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "journal", label: "Lab / Journal" },
  { id: "contact", label: "Contact" },
] as const;

export type NavSectionId = (typeof NAV_SECTIONS)[number]["id"];

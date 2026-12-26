/**
 * Personal role models displayed inside the digital photo frame on the desk.
 *
 * IMPORTANT: These individuals are personal sources of inspiration only.
 * They are NOT collaborators, sponsors, or endorsers of JHANVERSE.
 *
 * Image aspect-ratio note (verified from uploaded PNG headers):
 *   - islam.png:   736 × 1308 (ratio 0.56 — tall vertical, dark headroom)
 *   - goggins.png: 736 × 845  (ratio 0.87 — near-square portrait)
 *   - hormozi.png: 400 × 400  (ratio 1.00 — square headshot)
 *
 * The digital desk frame uses a 4:5 (0.80) viewport, so each entry defines
 * `objectPosition` and `zoom` to keep faces (and Islam's belts) framed cleanly
 * without layout shift when switching.
 */

export interface RoleModel {
  id: string;
  name: string;
  domain: string;
  note: string;
  imageSrc: string;
  alt: string;
  naturalWidth: number;
  naturalHeight: number;
  /** CSS object-position value for HTML previews and fallback card */
  objectPosition: string;
  /** Normalized focal point (0..1) for Three.js CanvasTexture cropping */
  cropFocusX: number;
  cropFocusY: number;
  /** Slight zoom adjustment inside the 4:5 frame (1.0 = cover default) */
  zoom: number;
}

export const ROLE_MODELS_DISCLAIMER =
  "Personal role models featured for inspiration — no affiliation or endorsement implied.";

export const ROLE_MODELS: RoleModel[] = [
  {
    id: "islam-makhachev",
    name: "Islam Makhachev",
    domain: "MMA & Championship Discipline",
    note: "Composure, consistency, and relentless technical mastery.",
    imageSrc: "/assets/portraits/islam.png",
    alt: "Monochrome portrait of Islam Makhachev holding championship belts",
    naturalWidth: 736,
    naturalHeight: 1308,
    objectPosition: "50% 72%",
    cropFocusX: 0.5,
    cropFocusY: 0.72,
    zoom: 1.06,
  },
  {
    id: "david-goggins",
    name: "David Goggins",
    domain: "Endurance & Mental Toughness",
    note: "Accountability, discomfort, and refusing self-imposed limits.",
    imageSrc: "/assets/portraits/goggins.png",
    alt: "Monochrome portrait of David Goggins facing forward",
    naturalWidth: 736,
    naturalHeight: 845,
    objectPosition: "50% 35%",
    cropFocusX: 0.5,
    cropFocusY: 0.35,
    zoom: 1.02,
  },
  {
    id: "alex-hormozi",
    name: "Alex Hormozi",
    domain: "Entrepreneurship & Value Creation",
    note: "Clarity of offer, leverage, and relentless execution.",
    imageSrc: "/assets/portraits/hormozi.png",
    alt: "Monochrome portrait of Alex Hormozi wearing a cap",
    naturalWidth: 400,
    naturalHeight: 400,
    objectPosition: "50% 35%",
    cropFocusX: 0.5,
    cropFocusY: 0.35,
    zoom: 1.0,
  },
];

/**
 * Editable portfolio project showcase data.
 *
 * Integrity rule:
 * Summaries, screenshots, and live URLs below are grounded strictly in the
 * verified live websites, screenshots, and contributions provided by the owner.
 * Any missing details remain explicitly marked as editable placeholders.
 */

export interface ContributionHighlight {
  label: string;
  detail: string;
}

export interface ProjectEntry {
  slug: string;
  title: string;
  shortDescription: string;
  status: string;
  flagship?: boolean;
  domainLabel: string;
  screenshotSrc?: string;
  screenshotAlt?: string;
  problem: string;
  solution: string;
  features?: string[];
  myContribution: string;
  contributionIntro?: string;
  contributionHighlights?: ContributionHighlight[];
  contributionClosing?: string;
  whatILearned?: string;
  teamContributionNote?: string;
  technologies: string[];
  visualPlaceholderLabel: string;
  githubUrl: string | null;
  liveUrl: string | null;
  isPlaceholder: boolean;
  highlightNote?: string;
  embedHint?: string;
}

export const PROJECTS: ProjectEntry[] = [
  {
    slug: "civiceye",
    title: "CivicEye",
    shortDescription:
      "Your street. Your report. Resolved together. A browser-first civic reporting platform helping citizens document and track public infrastructure issues like potholes and broken streetlights.",
    status: "Live · Flagship",
    flagship: true,
    domainLabel: "civiceye.co.in",
    screenshotSrc: "/assets/projects/civiceye-card.png",
    screenshotAlt:
      "CivicEye landing page showing community reporting, map view, SOS 112 badge, and citizen reporting illustration",
    problem:
      "Urban hazards like potholes, dark streets, and open manholes are often ignored or stuck behind fragmented reporting channels until they cause harm.",
    solution:
      "A free PWA platform following a five-step workflow — Spot it, Snap it, Pin it, Verify it, Fix it — combining AI-assisted photo tagging, neighbour verification, GPS map pins, anonymous reporting, and one-tap SOS 112 access.",
    features: [
      "Snap & Report with AI photo category/severity suggestions",
      "Live community map with clusters, heatmaps, and filters",
      "Neighbour verification and transparent SLA tracking",
      "Anonymous reporting with automatic photo EXIF removal",
      "Offline-capable mobile browser PWA (no install needed)",
      "One-tap 112 SOS access",
    ],
    myContribution:
      "Marketing, outreach, lead generation, social media, and growth.",
    teamContributionNote:
      "Core engineering and design listed publicly on civiceye.co.in are led by Archit Renjeev (Backend), Aswathram (AI & Backend), Koushik (UI Designer), and S. Himeshkara (UI Designer) — clearly separated from my growth and outreach role.",
    technologies: ["Editable stack slot — add verified technologies confirmed by the team"],
    visualPlaceholderLabel: "Live preview via civiceye.co.in",
    githubUrl: null,
    liveUrl: "https://civiceye.co.in/",
    isPlaceholder: false,
    highlightNote: "Flagship · Growth & Outreach",
  },
  {
    slug: "bell-state-academy",
    title: "Bell State Academy",
    shortDescription:
      "Quantum Lab — an interactive 2-qubit learning environment spanning Bell state entanglement, BB84 quantum key distribution, bit-flip error correction, gate exploration, and practice problems.",
    status: "Live",
    domainLabel: "bell-state-academy.lovable.app",
    screenshotSrc: "/assets/projects/bell-state-card.png",
    screenshotAlt:
      "Quantum Lab Bell State simulator showing Hadamard and CNOT circuit diagram, Alice and Bob qubits, and five-module course index",
    problem:
      "Quantum entanglement, state vectors, and density matrices feel abstract on paper without seeing how operations and measurements change correlated states.",
    solution:
      "An interactive browser lab displaying live circuit preparation (Hadamard → CNOT), pure state representations, correlated Alice / Bob qubit measurements, BB84 cryptography, and three-qubit error correction.",
    features: [
      "01 Entanglement lab (Bell states)",
      "02 BB84 protocol (Quantum key distribution)",
      "03 Bit-flip code (Quantum error correction)",
      "04 Gate explorer (Unitary & eigenvalue explorer)",
      "05 Practice room (Proof & problem set)",
    ],
    myContribution: "I conceptualised and developed the entire project.",
    contributionHighlights: [
      {
        label: "Bell State Entanglement",
        detail:
          "Simulating quantum entanglement using Hadamard and CNOT gates, with visualisations of state vectors and measurement outcomes.",
      },
      {
        label: "Quantum Key Distribution",
        detail:
          "An interactive BB84 simulation demonstrating quantum cryptography, basis selection, and potential eavesdropping.",
      },
      {
        label: "Quantum Error Correction",
        detail:
          "Exploring three-qubit bit-flip error correction through syndrome measurements.",
      },
      {
        label: "Quantum Mathematics",
        detail:
          "Interactive exploration of matrices, unitary operations, eigenvalues, eigenvectors, determinants, and traces.",
      },
    ],
    technologies: ["Editable stack slot — update once confirmed"],
    visualPlaceholderLabel: "Live preview via bell-state-academy.lovable.app",
    githubUrl: null,
    liveUrl: "https://bell-state-academy.lovable.app/",
    isPlaceholder: false,
    highlightNote: "Quantum Lab",
  },
  {
    slug: "suraksha",
    title: "Suraksha",
    shortDescription:
      "Safety Before SOS. A personal journey safety prototype designed to notice early signals, prompt check-ins, and notify a chosen trusted circle before a situation becomes an emergency.",
    status: "Live · Prototype",
    domainLabel: "suraksha2-teal.vercel.app",
    screenshotSrc: "/assets/projects/suraksha-card.png",
    screenshotAlt:
      "Suraksha Start Journey setup view showing route ETA planner, mode selector, route preview map, and Traveller/Guardian switcher",
    problem:
      "Most safety apps wait until a user triggers an emergency SOS button instead of helping earlier along a journey.",
    solution:
      "Follows a calm five-layer flow — Journey, Detect, Check-in, Escalate, Respond — surfacing context-aware signals (never claiming verdicts), grace-period check-ins, Exit Mode simulated calls, and on-device integrity-hashed evidence timelines.",
    features: [
      "Guardian Mode journey sharing",
      "Context-aware risk signals with transparent reasons",
      "Trusted Circle ordered escalation (primary → backup)",
      "Exit Mode believable simulated call",
      "On-device evidence preservation timelines",
      "Verified nearby safe places",
    ],
    myContribution:
      "Full-stack development with teammates. We built the project on one system during our NexHack IITM Delhi hackathon, so it was a collaborative effort.",
    teamContributionNote:
      "As noted on the prototype itself, Suraksha never auto-dials emergency services, keeps prototype data on-device, and advises calling 112 directly in real emergencies.",
    technologies: ["Editable stack slot — update once confirmed"],
    visualPlaceholderLabel: "Live preview via suraksha2-teal.vercel.app",
    githubUrl: null,
    liveUrl: "https://suraksha2-teal.vercel.app/",
    isPlaceholder: false,
    highlightNote: "Featured on Phone Screen",
  },
  {
    slug: "geneb-explorer",
    title: "GENEB Explorer",
    shortDescription:
      "GENEB Explorer is a machine learning project built around the practical implementation and evaluation of research-based methods. The objective was to go beyond simply using pre-trained models and explore how different classification approaches perform when trained and evaluated on actual datasets.",
    status: "Live · Experimental",
    domainLabel: "geneb-explorer…streamlit.app",
    screenshotSrc: "/assets/projects/geneb-card.png",
    screenshotAlt:
      "GENEB Explorer Streamlit dashboard showing 4 datasets, 4 algorithms, 8 configurations, 32 evaluations, and the DNA to prediction pipeline",
    problem:
      "Going beyond pre-trained models to understand how different classification approaches perform when trained and evaluated on actual datasets.",
    solution:
      "A comparative Streamlit workflow (DNA sequence → overlapping 3-mers → 64 normalized frequencies → saved classifier → predicted label) presenting four trained AI/ML models side by side across Overview, Model Laboratory, Performance Explorer, Live DNA Predictor, and Research Conclusions.",
    features: [
      "4 datasets · 4 algorithms · 8 configurations · 32 evaluations",
      "Accuracy, F1, MCC & Time comparative metrics",
      "Model Laboratory & Performance Explorer",
      "Live DNA Predictor & Research Conclusions",
    ],
    myContribution:
      "I developed the project, beginning with studying the relevant research paper and understanding its methodology. I then sourced and retrieved the required datasets, prepared the data for experimentation, and trained four AI/ML models using different classification approaches.",
    contributionIntro:
      "Rather than evaluating the models using accuracy alone, I implemented a comparative evaluation across:",
    contributionHighlights: [
      { label: "Accuracy", detail: "Overall classification correctness." },
      { label: "F1", detail: "Balance between precision and recall." },
      { label: "MCC", detail: "Matthews Correlation Coefficient across classes." },
      { label: "Time", detail: "Training and evaluation efficiency." },
    ],
    contributionClosing:
      "The results were presented comparatively to examine the strengths and performance differences between the four models.",
    whatILearned:
      "GENEB Explorer gave me practical experience with research paper interpretation, dataset acquisition, machine learning workflows, classifier training, and model evaluation. Most importantly, it taught me to approach machine learning as an experimental process: form a methodology, implement it, measure performance, and analyse the results.",
    technologies: ["Streamlit Cloud (verified host)", "Editable stack slot — add verified libraries"],
    visualPlaceholderLabel: "Streamlit Cloud app preview",
    githubUrl: null,
    liveUrl: "https://geneb-explorer-bje6lhlfqdxuwebadm4nym.streamlit.app/",
    isPlaceholder: false,
    embedHint:
      "Streamlit Cloud sometimes restricts cross-origin iframes. If the embed appears blank, use Open Live Site ↗ above.",
  },
];

/**
 * Lab / Journal entries — experiments, learning logs, and technical notes.
 *
 * All initial entries are explicitly marked `isExample: true` so visitors
 * never confuse example templates with published personal essays.
 */

export const JOURNAL_CATEGORIES = [
  "All",
  "Artificial Intelligence",
  "Data Science",
  "Software Engineering",
  "Quantum Computing",
  "Product Development",
  "Personal Experiments",
] as const;

export type JournalCategory = Exclude<(typeof JOURNAL_CATEGORIES)[number], "All">;

export interface JournalEntry {
  slug: string;
  title: string;
  date: string;
  category: JournalCategory;
  shortDescription: string;
  content: string[];
  codeSnippet?: {
    language: string;
    label: string;
    code: string;
  };
  isExample: boolean;
}

export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    slug: "example-architecture-notes-jhanverse",
    title: "Example Entry: Splitting React State from Three.js Frame Loops",
    date: "Example Template",
    category: "Software Engineering",
    shortDescription:
      "A clearly marked template showing how technical architecture logs and code snippets render inside the Lab / Journal.",
    content: [
      "This is an example entry designed to demonstrate the Journal article layout. Replace or delete it inside data/journal.ts when writing your own notes.",
      "Core lesson when pairing React with Three.js: keep discrete user choices (such as which portrait is active or whether the boxing gloves are toggled) in React state, and let useFrame interpolate physical motion outside React re-renders.",
    ],
    codeSnippet: {
      language: "tsx",
      label: "Conceptual pattern (React Three Fiber)",
      code: `// React controls *what* state we are in:
const [glovesRaised, setGlovesRaised] = useState(false);

// Three.js animates *how* the mesh moves smoothly at 60fps:
useFrame((_, delta) => {
  const targetY = glovesRaised ? 0.35 : 0.0;
  groupRef.current.position.y = THREE.MathUtils.lerp(
    groupRef.current.position.y,
    targetY,
    Math.min(delta * 8, 1)
  );
});`,
    },
    isExample: true,
  },
  {
    slug: "example-ai-study-log",
    title: "Example Entry: Structuring Weekly AI & Data Science Experiments",
    date: "Example Template",
    category: "Artificial Intelligence",
    shortDescription:
      "A starter template for documenting datasets, model baselines, failure cases, and lessons learned.",
    content: [
      "Replace this entry with a real experiment log: define the hypothesis, dataset source, evaluation metric, baseline score, and what actually surprised you.",
      "Honest lab notes that explain dead ends and trade-offs are far more credible than polished claims without evidence.",
    ],
    isExample: true,
  },
  {
    slug: "example-quantum-intuition-notes",
    title: "Example Entry: Notes on Visualizing Bell States for Beginners",
    date: "Example Template",
    category: "Quantum Computing",
    shortDescription:
      "An example journal slot connecting future study notes to Bell State Academy.",
    content: [
      "Use this template to break down concepts like superposition, entanglement, and measurement probabilities in plain language.",
      "You can attach diagrams, images, or interactive embeds later by extending the JournalEntry interface in data/journal.ts.",
    ],
    isExample: true,
  },
];

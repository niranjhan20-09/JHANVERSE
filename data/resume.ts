/**
 * Text transcription of the owner-supplied Niranjhan_Resume.pdf.
 * The original PDF remains available for download from the resume page.
 */
export const RESUME = {
  name: "A. Niranjhan",
  headline:
    "Workflow/Frontend focused developer · AI & Data Science student · Co-Builder @404 error found",
  contact: [
    { label: "Location", value: "Bengaluru, India" },
    {
      label: "Email",
      value: "a.niranjhan2009 @gmail.com",
      href: "mailto:a.niranjhan2009@gmail.com",
    },
    {
      label: "GitHub",
      value: "github.com/niranjhan20-09",
      href: "https://github.com/niranjhan20-09",
    },
    { label: "Portfolio", value: "jhanverse.vercel.app" },
  ],
  summary:
    "AI & Data Science undergraduate with hands-on experience in building real world public interest systems, research-driven machine learning, multi-classifier training and evaluation, and quantum computing simulations. Independently building software applications by translating research papers into practical implementations, with experience in Python, web development, APIs, and AI/ML workflows.",
  education: {
    title:
      "Amrita School of AI · Bengaluru — B.Tech Artificial Intelligence & Data Science",
    details:
      "2026–27 Odd Sem · B.Tech AI & DS (Sem 1) · Coursework: Linear Algebra, Problem Solving & C, Discrete Mathematics, Computer Hardware & Systems",
    meta: "Bengaluru, IN · 2026 – 2030",
  },
  skills: [
    {
      label: "Frontend & data",
      value: "Python, FastAPI, C basics, Next.js, API’s",
    },
  ],
  projects: [
    {
      title: "GENEB Explorer",
      subtitle:
        "Research-Driven Machine Learning & Comparative Classifier Evaluation",
      description:
        "implemented and trained four machine learning classifiers using research-derived methodologies and curated datasets, evaluating and comparing model performance through Accuracy, F1-score, MCC, and execution time.",
    },
    {
      title: "CivicEye",
      subtitle: "Our flagship project · 404 Error Found",
      link: "civiceye.co.in",
      href: "https://civiceye.co.in/",
      description:
        "CivicEye is the flagship and passion project of 404 Error Found. A shared idea we care deeply about and continue to build together.",
    },
    {
      title: "SURAKSHA",
      subtitle: "NexHack · IITM Delhi",
      description:
        "Safety Before SOS. A personal journey safety prototype designed to notice early signals, prompt check-ins, and notify a chosen trusted circle before a situation becomes an emergency.",
    },
    {
      title: "JHANVERSE",
      subtitle: "This website · personal universe & workspace",
      description: "My personal site and owner workspace",
    },
  ],
  certifications: [
    {
      title: "NexHack 2.0 · IITM Delhi (SURAKSHA)",
      detail: "Shortlisted from the online round and travelled to Delhi",
    },
    {
      title: "NexHack 2.0",
      detail:
        "National Level Hackathon — NexVerse IITM · Institute of Information Technology & Management, Janakpuri (5 September 2026)",
    },
    {
      title: "NexHack 2.0",
      detail:
        "National Level Hackathon — NexVerse IITM · Institute of Information Technology & Management, Janakpuri (25-26 September 2026)",
    },
    {
      title: "MATLAB Onramp",
      detail:
        "100% Course Completion — MathWorks | Training Services (21 November 2026)",
    },
    {
      title: "AI Fluency: Framework and foundations",
      detail: "Claude Academy (20 December 2026)",
    },
    {
      title: "Practice Python",
      detail: "CodeChef (13 December 2026)",
    },
  ],
} as const;

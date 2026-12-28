// About, experience, and contact details for the home page.

export const links = {
  github: "https://github.com/anula513",
  linkedin: "https://www.linkedin.com/in/anuladinesh",
  email: "adinesh5@asu.edu",
  // To update the resume: replace public/Anula_Dinesh_Resume.pdf and
  // public/resume-preview.webp (an image of the page, shown on the Resume page).
  resume: "/Anula_Dinesh_Resume.pdf",
  resumePreview: "/resume-preview.webp",
};

export const about = [
  "I'm a Computer Science senior at Arizona State University, graduating in May 2027. I got into AI because I like understanding how things work end to end: what a user actually needs, how the system behind it is built, and how you prove it works. That's why my projects come with evaluations, not just demos.",
  "Right now I'm the AI/LLM Lead on an industry-sponsored capstone, building the layer that routes coding tasks to the right AI model. On my own, I'm building a fashion product search engine on real H&M data that understands how shoppers actually describe what they want.",
  "Outside of code, I've been dancing since I was a kid, mostly freestyle and Bollywood, and I've won a state dance championship. I also love fashion, which is a big part of why my current project is about how people search for clothes.",
];

export const experience = [
  {
    role: "AI/LLM Lead",
    org: "AI Build Router, Industry-Sponsored Capstone, Arizona State University",
    dates: "Aug 2026 – Present",
    points: [
      "Own the routing and orchestration layer of a sponsor-backed SaaS platform that breaks a plain-English product idea into modules and routes each to the best-fit AI coding agent.",
      "Prototyped a cost-aware router in Python that tries the lowest-cost agent first, validates each module's output against its own test, and escalates failures to stronger models or human review.",
      "Coordinate the AI layer with frontend, backend, and integration leads on a 4-person team, and present routing and cost tradeoffs to company sponsors.",
    ],
  },
  {
    role: "Survey Research Associate",
    org: "Arizona State University",
    dates: "Sep 2024 – May 2026",
    points: [
      "Called alumni, recent graduates, and transfer students for feedback, and logged inquiries in a shared tracking sheet for my supervisor.",
      "Co-created new-hire training materials, including written guides on the call-tracking system and captioned Zoom training videos.",
      "Reviewed auto-generated captions for accuracy and corrected errors with a teammate.",
    ],
  },
  {
    role: "AI Programming Intern",
    org: "HEXR Factory Immersive Pvt. Ltd.",
    dates: "May 2024 – Jul 2024",
    points: [
      "Explored LLM API integration in software applications, including API requests, prompt design and response processing for AI-assisted functionality.",
      "Evaluated AI-generated responses for accuracy, consistency and relevance to identify prompt and reliability improvements.",
      "Explored LLMOps practices including API error handling, response validation and testing to support reliable AI application workflows.",
      "Tested and debugged Java applications, investigated software defects and collaborated with developers during iterative development.",
    ],
  },
];

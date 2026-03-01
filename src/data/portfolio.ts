export interface Profile {
  name: string;
  headline: string;
  location: string;
  email: string;
  phone: string;
  github: string;
  resumePdfPath: string;
}

export interface Experience {
  id: string;
  company: string;
  title: string;
  location: string;
  startDate: string;
  endDate: string;
  /** Path to company logo image (e.g. /experience/cme.png) */
  logo?: string;
  bullets: string[];
  tags: string[];
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  gpa?: string;
  startDate: string;
  endDate: string;
  /** Path to logo image (e.g. /education/uchicago-logo.png) */
  logo?: string;
  /** Course names to show on the card */
  courses?: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  stack: string[];
  tags: string[];
  problem?: string;
  approach?: string;
  results?: string;
  githubUrl?: string;
  links?: { label: string; url: string }[];
  /** Filename of card image in public/projects/ (e.g. "monte-carlo-card.png") */
  cardImage?: string;
  /** Filename of main/detail image in public/projects/ (e.g. "monte-carlo-main.png") */
  mainImage?: string;
  /** Array of filenames for multiple detail images in public/projects/ (e.g. ["code.png", "output.png", "chart.png"]) */
  mainImages?: string[];
}

export interface Book {
  id: string;
  title: string;
  author: string;
  status: "read" | "reading" | "to-read";
  /** Filename of cover image in public/books/ (e.g. "b1.jpg") */
  coverImage?: string;
  /** Brief summary of the book */
  summary?: string;
  /** Your key takeaways */
  takeaways?: string[];
  notes?: string;
  tags: string[];
  interestIds?: string[];
  projectIds?: string[];
}

export interface Interest {
  id: string;
  name: string;
  description?: string;
  projectIds: string[];
  bookIds: string[];
  skillTags: string[];
}

export interface CourseworkItem {
  id: string;
  name: string;
  category: string;
  isPlaceholder?: boolean;
}

export const profile: Profile = {
  name: "Flynn Peters",
  headline: "Trade Investigator (Market Regulation) | Finance + Applied Data Science",
  location: "Chicago, IL",
  email: "flynnpeters10@gmail.com",
  phone: "(331) 444-3507",
  github: "https://github.com/FlynnPeters15",
  resumePdfPath: "/resume.pdf",
};

export const experiences: Experience[] = [
  {
    id: "cme-group",
    company: "CME Group",
    title: "Trade Investigator – Market Regulation",
    location: "Chicago, IL",
    startDate: "Apr 2025",
    endDate: "Present",
    logo: "/experience/cme.png",
    bullets: [
      "Surveilled global derivative markets to detect spoofing/layering and pre-open rule violations",
      "Analyzed order-book data, participant order activity, and volatility patterns",
      "Wrote ad hoc Python scripts (various libraries) to analyze participant trade data",
      "Used Excel (pivots/lookups/data modeling) + internal tools to wrangle large datasets",
      "Built evidence-backed write-ups to narrate trading behavior",
      "Conducted outreach with subjects/member firms to obtain records/clarify intent",
    ],
    tags: ["Python", "Excel", "Market Regulation", "Risk", "Data Analysis"],
  },
  {
    id: "bmo",
    company: "BMO Commercial Bank",
    title: "Portfolio Support Analyst",
    location: "Chicago, IL",
    startDate: "May 2024",
    endDate: "Apr 2025",
    logo: "/experience/bmo.png",
    bullets: [
      "Managed standalone credit products (ACH, Corporate Cards)",
      "Utilized SQL for risk reporting/monitoring",
      "Conducted credit write-ups for middle-market companies",
      "Monitored adherence to internal risk thresholds (weekly exposure reports)",
      "Monitored liquidity ratios and cash flow risks",
    ],
    tags: ["SQL", "Risk", "Credit", "Finance"],
  },
  {
    id: "calamos-research",
    company: "Calamos Investments",
    title: "Equity Research Intern",
    location: "Chicago, IL",
    startDate: "Jun 2023",
    endDate: "Aug 2023",
    logo: "/experience/calamos.png",
    bullets: [
      "Wrote 10 company research reports using Bloomberg",
      "Market-neutral strategies (merger + convertible arbitrage)",
      "Built DCF models + sensitivity analysis",
      "Futures/options exposure for mutual fund risk management",
      "Priced convertible securities via cash flow + performance analysis",
    ],
    tags: ["Bloomberg", "DCF", "Equity Research", "Python", "Excel"],
  },
  {
    id: "calamos-wm",
    company: "Calamos Wealth Management",
    title: "Wealth Management Intern",
    location: "Naperville, IL",
    startDate: "Jun 2022",
    endDate: "Aug 2022",
    logo: "/experience/calamos.png",
    bullets: [
      "Assisted advisors on strategy/allocation for 20 clients",
      "Market neutral + hedged equity strategies",
      "Monte Carlo simulations for portfolio risk exposure",
      "Supported proposals aligned to client goals",
    ],
    tags: ["Finance", "Portfolio", "Risk", "Excel"],
  },
  {
    id: "crosscountry",
    company: "CrossCountry Mortgage",
    title: "Mortgage Loan Partner",
    location: "Chicago, IL",
    startDate: "Mar 2020",
    endDate: "Oct 2021",
    bullets: [
      "Processed 200+ refinance/HELOC/purchase applications",
      "Ran credit reports (Experian/Equifax/TransUnion)",
      "Coordinated borrower solutions for credit needs",
      "Prepared loan files for closing disclosures",
    ],
    tags: ["Credit", "Compliance", "Excel"],
  },
];

export const education: Education[] = [
  {
    id: "uchicago",
    school: "University of Chicago",
    degree: "MS in Applied Data Science",
    startDate: "Aug 2026",
    endDate: "May 2028",
    logo: "/education/uchicago-logo.png",
    courses: [
      "Time Series Analysis and Forecasting",
      "Data Engineering Platforms",
      "Big Data and Cloud Computing",
      "Statistical Models for Data Science",
      "Machine Learning I",
      "Machine Learning II",
    ],
  },
  {
    id: "uiuc",
    school: "University of Illinois Urbana–Champaign (Gies)",
    degree: "BS Finance",
    gpa: "3.8",
    startDate: "Aug 2022",
    endDate: "May 2024",
    logo: "/education/uiuc-logo.png",
    courses: [
      "Advanced Corporate Finance",
      "Real Client Managed Portfolios",
      "Investment & Portfolio Management",
      "Options and Futures Markets",
      "Managing Market Risks for Financial Markets",
      "Space Time and Matter",
    ],
  },
  {
    id: "escp",
    school: "ESCP Business School (Paris)",
    degree: "Study Abroad",
    gpa: "3.85",
    startDate: "Jan 2023",
    endDate: "May 2023",
    logo: "/education/escp-logo.png",
    courses: [
      "Financial Analyst",
      "Financial Statement Analysis",
      "Negotiation",
      "Customer Value Management",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "marketplace",
    title: "iOS/Android Cross-Platform Digital Marketplace",
    description: "Flutter/Dart UI/UX, blockchain-based digital marketplace.",
    stack: ["Flutter", "Dart", "Blockchain"],
    tags: ["Finance", "Data Science", "Dashboards"],
    problem: "Need for a cross-platform digital marketplace with secure transactions.",
    approach: "Built with Flutter/Dart for UI/UX and blockchain integration for trust and transparency.",
    results: "Delivered a functional cross-platform app with blockchain-based marketplace features.",
    githubUrl: "https://github.com/FlynnPeters15",
    cardImage: "marketplace-profile.png",
    mainImages: ["marketplace-profile.png", "marketplace-explore.png", "marketplace-detail.png"],
  },
  {
    id: "macro-dashboard",
    title: "Macro-Economic/Financial Dashboard",
    description: "FastAPI (Python) backend + React frontend, visualize changes in the S&P 500.",
    stack: ["Python", "FastAPI", "React"],
    tags: ["Finance", "Data Science", "Dashboards", "Python"],
    problem: "Visualizing macro-economic and financial data in one place.",
    approach: "FastAPI backend for data pipelines and React frontend for interactive visualizations.",
    results: "Dashboard showing S&P 500 and related macro indicators.",
    githubUrl: "https://github.com/FlynnPeters15",
  },
  {
    id: "monte-carlo",
    title: "Monte-Carlo Portfolio Risk Simulator",
    description: "Python Monte Carlo simulation for return distribution, volatility, downside risk.",
    stack: ["Python", "NumPy", "Simulation"],
    tags: ["Finance", "Data Science", "Quant", "Python"],
    problem: "Assessing portfolio risk via return distributions and downside metrics.",
    approach: "Monte Carlo simulation in Python to model return distributions and volatility.",
    results: "Tool for volatility and downside risk analysis.",
    githubUrl: "https://github.com/FlynnPeters15",
    cardImage: "monte-carlo-chart.png",
    mainImages: ["monte-carlo-code.png", "monte-carlo-output.png", "monte-carlo-chart.png"],
  },
];

export const books: Book[] = [
  {
    id: "b1",
    title: "Steve Jobs",
    author: "Walter Isaacson",
    status: "read",
    coverImage: "b1.png",
    summary:
      "An authorized biography of Steve Jobs based on interviews with Jobs and those who knew him, covering his life from childhood through the founding of Apple, NeXT, and Pixar to his return to Apple and the iPhone era.",
    takeaways: [
      "Relentless focus on product and user experience over short-term profits.",
      "Reality distortion field as a leadership tool—and its costs.",
      "The value of saying no and shipping a few things exceptionally well.",
    ],
    notes: "Steve Jobs' biography.",
    tags: ["Biography", "Entrepreneurship"],
    interestIds: ["entrepreneurship"],
  },
  {
    id: "b2",
    title: "Alexander at the End of the World",
    author: "Rachel Kousser",
    status: "reading",
    coverImage: "b2.png",
    summary:
      "The forgotten final years of Alexander the Great—exploring his campaigns and legacy at the edge of the known world.",
    tags: ["History", "Biography"],
  },
  {
    id: "b3",
    title: "Rubicon",
    author: "Tom Holland",
    status: "read",
    coverImage: "b3.png",
    summary:
      "The last years of the Roman Republic—the rise of Caesar, the collapse of the old order, and the crossing of the Rubicon that changed history.",
    takeaways: [
      "Institutional decay and personal ambition can combine to destroy even the most stable systems.",
      "The crossing of the Rubicon as a point of no return—decisions that fundamentally alter the course of history.",
      "The tension between tradition and innovation in political systems.",
    ],
    notes: "Tom Holland's Rubicon.",
    tags: ["History"],
  },
  {
    id: "b4",
    title: "Einstein",
    author: "Walter Isaacson",
    status: "read",
    coverImage: "b4.png",
    summary:
      "The life of Albert Einstein—the man, the genius, and the theory of relativity—from his early years through his scientific breakthroughs and legacy.",
    takeaways: [
      "The power of thought experiments and questioning fundamental assumptions.",
      "How personal relationships and political views shape scientific work and public perception.",
      "The importance of imagination and intuition alongside rigorous mathematical proof.",
    ],
    notes: "Walter Isaacson's Einstein biography.",
    tags: ["Biography", "History"],
  },
  {
    id: "b5",
    title: "The Character of Physical Law",
    author: "Richard Feynman",
    status: "to-read",
    coverImage: "b5.png",
    summary:
      "Richard Feynman's Messenger Lectures on the nature of physical law—how we discover and describe the fundamental laws that govern the universe.",
    tags: ["Science", "Physics"],
  },
  {
    id: "b6",
    title: "The Man Who Solved the Market",
    author: "Gregory Zuckerman",
    status: "read",
    coverImage: "b6.png",
    summary:
      "The story of Jim Simons and Renaissance Technologies, from code-breaking and academia to building one of the most successful quantitative hedge funds in history.",
    takeaways: [
      "Data, talent, and iteration matter more than a single \"edge.\"",
      "Blending math, CS, and markets required a new kind of organization.",
      "Secrecy and scale created durable advantages and regulatory attention.",
    ],
    notes: "Gregory Zuckerman's The Man Who Solved the Market.",
    tags: ["Finance", "Quant"],
    interestIds: ["quant", "finance"],
  },
  {
    id: "b7",
    title: "The Changing World Order",
    author: "Ray Dalio",
    status: "read",
    coverImage: "b7.png",
    summary:
      "Principles for dealing with the changing world order—why nations succeed and fail, and how cycles of rise and decline shape history and the global economy.",
    takeaways: [
      "Historical cycles of rise and decline follow predictable patterns across empires and nations.",
      "The interplay between economic, military, and cultural power determines a nation's position.",
      "Understanding these cycles helps anticipate major geopolitical and economic shifts.",
    ],
    notes: "Ray Dalio's The Changing World Order.",
    tags: ["Finance", "Macro", "History"],
    interestIds: ["finance", "macro"],
  },
  {
    id: "b9",
    title: "The Meaning of It All",
    author: "Richard P. Feynman",
    status: "read",
    coverImage: "b9.png",
    summary:
      "Thoughts of a citizen-scientist—Feynman's reflections on science, doubt, and the place of scientific thinking in society.",
    takeaways: [
      "The value of uncertainty and doubt in scientific thinking and decision-making.",
      "Science as a way of thinking that can be applied beyond the laboratory.",
      "The importance of maintaining intellectual honesty and avoiding self-deception.",
    ],
    notes: "Richard Feynman's The Meaning of It All.",
    tags: ["Science", "Physics"],
  },
  {
    id: "b10",
    title: "The Outer Limits of Reason",
    author: "Noson S. Yanofsky",
    status: "to-read",
    coverImage: "b10.png",
    summary:
      "What science, mathematics, and logic cannot tell us—exploring the boundaries of knowledge and the limits of reason.",
    tags: ["Science", "Philosophy"],
  },
  {
    id: "b11",
    title: "The Rigor of Angels",
    author: "William Egginton",
    status: "to-read",
    coverImage: "b11.png",
    summary:
      "Borges, Heisenberg, Kant, and the ultimate nature of reality—where philosophy, physics, and literature meet.",
    tags: ["Philosophy", "Science"],
  },
  {
    id: "b12",
    title: "Outliers",
    author: "Malcolm Gladwell",
    status: "read",
    coverImage: "b12.png",
    summary: "The story of success—why some people achieve so much more than others, and what we can learn from them.",
    takeaways: [
      "Success is rarely just talent—it's the combination of opportunity, timing, and practice (10,000 hours).",
      "Cultural legacies and family background play significant roles in achievement.",
      "The importance of understanding context and systems rather than just individual merit.",
    ],
    notes: "Malcolm Gladwell's Outliers.",
    tags: ["Psychology", "Success"],
  },
  {
    id: "b13",
    title: "Permanent Record",
    author: "Edward Snowden",
    status: "read",
    coverImage: "b13.png",
    summary: "Edward Snowden's memoir of how he helped build a system of mass surveillance and why he chose to expose it.",
    takeaways: [
      "The tension between security and privacy in the digital age.",
      "How technical systems can enable both protection and surveillance simultaneously.",
      "The personal and ethical costs of whistleblowing and standing on principle.",
    ],
    notes: "Edward Snowden's Permanent Record.",
    tags: ["Memoir", "Technology", "Privacy"],
  },
  {
    id: "b14",
    title: "Can't Hurt Me",
    author: "David Goggins",
    status: "read",
    coverImage: "b14.png",
    summary: "Master your mind and defy the odds—Goggins' story of transforming pain and limitation into strength.",
    takeaways: [
      "Mental toughness is developed through pushing past perceived limits consistently.",
      "The importance of accountability and honest self-assessment.",
      "Transforming suffering and adversity into sources of strength and motivation.",
    ],
    notes: "David Goggins' Can't Hurt Me.",
    tags: ["Self-Improvement", "Memoir"],
  },
  {
    id: "b15",
    title: "Physics and Philosophy",
    author: "Werner Heisenberg",
    status: "read",
    coverImage: "b15.png",
    summary: "The revolution in modern science—Heisenberg on quantum mechanics and its philosophical implications.",
    takeaways: [
      "The uncertainty principle challenges classical notions of objective reality and measurement.",
      "How scientific revolutions force us to reconsider fundamental philosophical questions.",
      "The relationship between observer and observed in quantum mechanics.",
    ],
    notes: "Werner Heisenberg's Physics and Philosophy.",
    tags: ["Science", "Philosophy", "Physics"],
  },
  {
    id: "b16",
    title: "Zero to One",
    author: "Peter Thiel",
    status: "read",
    coverImage: "b16.png",
    summary: "Notes on startups, or how to build the future—why building something new matters more than copying what works.",
    takeaways: [
      "Creating something new (0 to 1) is harder but more valuable than incremental improvement (1 to n).",
      "The importance of building monopolies through unique technology, network effects, or economies of scale.",
      "Questioning conventional wisdom and thinking contrarian thoughts about the future.",
    ],
    notes: "Peter Thiel's Zero to One.",
    tags: ["Entrepreneurship", "Business"],
  },
  {
    id: "b17",
    title: "Principles: Your Guided Journal",
    author: "Ray Dalio",
    status: "read",
    coverImage: "b17.png",
    summary: "Create your own principles to get the work and life you want—a guided journal from the author of Principles.",
    takeaways: [
      "The value of codifying and writing down your principles for decision-making.",
      "Using radical transparency and idea meritocracy to make better decisions.",
      "The importance of learning from mistakes and iterating on your approach.",
    ],
    notes: "Ray Dalio's Principles: Your Guided Journal.",
    tags: ["Self-Improvement", "Business"],
  },
  {
    id: "b18",
    title: "The Bitcoin Standard",
    author: "Saifedean Ammous",
    status: "read",
    coverImage: "b18.png",
    summary: "The decentralized alternative to central banking—the case for Bitcoin as sound money.",
    takeaways: [
      "The historical evolution of money and what makes a good store of value.",
      "Bitcoin's properties as hard money: scarcity, portability, divisibility, and verifiability.",
      "The implications of sound money for individual sovereignty and economic systems.",
    ],
    notes: "Saifedean Ammous' The Bitcoin Standard.",
    tags: ["Finance", "Technology"],
  },
  {
    id: "b19",
    title: "Blink",
    author: "Malcolm Gladwell",
    status: "read",
    coverImage: "b19.png",
    summary: "The power of thinking without thinking—how snap judgments and first impressions shape our decisions.",
    takeaways: [
      "Thin-slicing: how we can make accurate judgments from very limited information.",
      "The power and pitfalls of rapid cognition and unconscious bias.",
      "When to trust your instincts and when to slow down and analyze more carefully.",
    ],
    notes: "Malcolm Gladwell's Blink.",
    tags: ["Psychology", "Decision-Making"],
  },
  {
    id: "b20",
    title: "The Brothers Karamazov",
    author: "Fyodor Dostoevsky",
    status: "to-read",
    coverImage: "b20.png",
    summary: "Dostoevsky's final novel—faith, doubt, freedom, and morality in the story of the Karamazov family.",
    tags: ["Fiction", "Classics", "Philosophy"],
  },
  {
    id: "b21",
    title: "Going Infinite",
    author: "Michael Lewis",
    status: "read",
    coverImage: "b21.png",
    summary: "The rise and fall of a new tycoon—the story of Sam Bankman-Fried and FTX.",
    takeaways: [
      "How effective altruism and utilitarianism can justify questionable business practices.",
      "The dangers of rapid growth without proper risk management and internal controls.",
      "The role of charisma and narrative in building trust and masking fundamental problems.",
    ],
    notes: "Michael Lewis' Going Infinite.",
    tags: ["Finance", "True Crime"],
  },
  {
    id: "b22",
    title: "Meditations",
    author: "Marcus Aurelius",
    status: "read",
    coverImage: "b22.png",
    summary: "The private reflections of a Roman emperor on Stoic philosophy, virtue, and how to live.",
    takeaways: [
      "Focus on what you can control and accept what you cannot.",
      "The importance of virtue, reason, and duty in living a good life.",
      "Memento mori: remembering mortality to live with purpose and perspective.",
    ],
    notes: "Marcus Aurelius' Meditations.",
    tags: ["Philosophy", "Classics"],
  },
  {
    id: "b23",
    title: "Liar's Poker",
    author: "Michael Lewis",
    status: "read",
    coverImage: "b23.png",
    summary: "Rising through the wreckage on Wall Street—Lewis's account of his years at Salomon Brothers.",
    takeaways: [
      "The culture of Wall Street in the 1980s: excess, risk-taking, and the bond trading revolution.",
      "How financial innovation (mortgage-backed securities) transformed markets and created new risks.",
      "The personal and ethical costs of working in high-stakes, high-pressure environments.",
    ],
    notes: "Michael Lewis' Liar's Poker.",
    tags: ["Finance", "Memoir"],
  },
  {
    id: "b24",
    title: "The Creative Act: A Way of Being",
    author: "Rick Rubin",
    status: "read",
    coverImage: "b24.png",
    summary: "A legendary producer's perspective on creativity—how to approach making art and living as a creative.",
    takeaways: [
      "Creativity as a way of being and perceiving, not just a skill or output.",
      "The importance of removing ego and allowing the work to emerge naturally.",
      "Trusting the process and maintaining openness to inspiration from all sources.",
    ],
    notes: "Rick Rubin's The Creative Act: A Way of Being.",
    tags: ["Creativity", "Self-Improvement"],
  },
  {
    id: "b25",
    title: "Man's Search for Meaning",
    author: "Viktor E. Frankl",
    status: "read",
    coverImage: "b25.png",
    summary: "Frankl's account of life in Nazi camps and his discovery of logotherapy—finding meaning in suffering.",
    takeaways: [
      "We cannot avoid suffering, but we can choose how to respond and find meaning in it.",
      "The three sources of meaning: work, love, and courage in the face of difficulty.",
      "Logotherapy: the search for meaning as the primary motivational force in human life.",
    ],
    notes: "Viktor Frankl's Man's Search for Meaning.",
    tags: ["Psychology", "Philosophy", "Memoir"],
  },
];

export const interests: Interest[] = [
  {
    id: "finance",
    name: "Finance",
    description: "Markets, valuation, and corporate finance",
    projectIds: ["marketplace", "macro-dashboard", "monte-carlo"],
    bookIds: ["b1", "b6", "b7"],
    skillTags: ["Python", "SQL", "Excel", "Bloomberg Terminal"],
  },
  {
    id: "market-microstructure",
    name: "Market Microstructure",
    description: "Order books, HFT, and market design",
    projectIds: ["macro-dashboard"],
    bookIds: ["b1"],
    skillTags: ["Python", "Data Analysis"],
  },
  {
    id: "risk-regulation",
    name: "Risk & Regulation",
    description: "Market regulation, compliance, and risk management",
    projectIds: ["monte-carlo"],
    bookIds: [],
    skillTags: ["Python", "SQL", "Excel", "Risk"],
  },
  {
    id: "data-science",
    name: "Data Science",
    description: "Applied analytics and ML",
    projectIds: ["macro-dashboard", "monte-carlo"],
    bookIds: [],
    skillTags: ["Python", "R", "SQL", "Tableau"],
  },
  {
    id: "dashboards",
    name: "Dashboards",
    description: "Data visualization and BI",
    projectIds: ["macro-dashboard"],
    bookIds: [],
    skillTags: ["Tableau", "Python", "React"],
  },
  {
    id: "options-derivatives",
    name: "Options/Derivatives",
    description: "Pricing and risk of derivatives",
    projectIds: ["monte-carlo"],
    bookIds: [],
    skillTags: ["Python", "Excel", "Bloomberg"],
  },
  {
    id: "macro",
    name: "Macro",
    description: "Macro-economic indicators and markets",
    projectIds: ["macro-dashboard"],
    bookIds: ["b7"],
    skillTags: ["Python", "Excel", "Bloomberg"],
  },
];

export const filterChipOptions = [
  "Finance",
  "Data Science",
  "Risk/Regulation",
  "Python",
  "SQL",
  "Dashboards",
  "Quant",
] as const;

export const coursework: CourseworkItem[] = [
  { id: "c1", name: "Investments", category: "Finance", isPlaceholder: true },
  { id: "c2", name: "Corporate Finance", category: "Finance", isPlaceholder: true },
  { id: "c3", name: "Financial Derivatives", category: "Finance", isPlaceholder: true },
  { id: "c4", name: "Machine Learning", category: "Data Science", isPlaceholder: true },
  { id: "c5", name: "Statistical Methods", category: "Data Science", isPlaceholder: true },
  { id: "c6", name: "Data Structures", category: "Data Science", isPlaceholder: true },
  { id: "c7", name: "Risk Management", category: "Risk/Regulation", isPlaceholder: true },
];

export const skills = [
  "Python",
  "R",
  "SQL",
  "Tableau",
  "Flutter/Dart",
  "Bloomberg Terminal",
  "Office",
  "Adobe",
  "Spanish",
  "French",
];

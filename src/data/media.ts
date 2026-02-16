/** Date string (YYYY-MM-DD) for when the content was uploaded or published */
export type MediaDate = string;

/** YouTube video you find interesting */
export interface YouTubeItem {
  id: string;
  title: string;
  url: string;
  /** Upload date (YYYY-MM-DD) */
  date: MediaDate;
  channel?: string;
  /** Brief summary of the video */
  description?: string;
  /** Thumbnail image URL (e.g. https://img.youtube.com/vi/VIDEO_ID/hqdefault.jpg) */
  thumbnailUrl?: string;
  /** Topics the video relates to */
  tags?: string[];
}

/** GitHub repo you find interesting */
export interface GitHubItem {
  id: string;
  name: string;
  owner: string;
  url: string;
  /** When the repo was last updated or when you added it (YYYY-MM-DD) */
  date: MediaDate;
  description?: string;
}

/** Other online content (articles, tools, etc.) */
export interface OtherLinkItem {
  id: string;
  title: string;
  url: string;
  /** Publish or added date (YYYY-MM-DD) */
  date: MediaDate;
  description?: string;
  siteName?: string;
}

export const youtubeItems: YouTubeItem[] = [

  {
    id: "yt-simulating-atoms",
    title: "Simulating Atoms in C++",
    url: "https://www.youtube.com/watch?v=OSAOh4L41Wg",
    date: "2024-06-12",
    channel: "kavan",
    description:
      "A walkthrough of building an atom simulation in C++, covering physics modeling and programming.",
    thumbnailUrl: "https://i.ytimg.com/vi/OSAOh4L41Wg/hqdefault.jpg",
    tags: ["C++", "Simulation", "Physics", "Programming"],
  },
  {
    id: "yt-rock-trapped-light",
    title: "A Rock Is Trapped Light",
    url: "https://www.youtube.com/watch?v=f8O3XMrC8hg",
    date: "2023-11-05",
    channel: "Art of the Problem",
    description:
      "Explores the idea that matter and light are deeply connected—how a rock can be thought of as trapped light.",
    thumbnailUrl: "https://i.ytimg.com/vi/f8O3XMrC8hg/hqdefault.jpg",
    tags: ["Physics", "Science", "Philosophy"],
  },
  {
    id: "yt-simulating-black-holes",
    title: "Simulating Black Holes in C++",
    url: "https://www.youtube.com/watch?v=8-B6ryuBkCM",
    date: "2024-08-20",
    channel: "kavan",
    description:
      "A walkthrough of building a black hole simulation in C++, covering gravity and numerical physics.",
    thumbnailUrl: "https://i.ytimg.com/vi/8-B6ryuBkCM/hqdefault.jpg",
    tags: ["C++", "Simulation", "Physics", "Programming"],
  },
  {
    id: "yt-goggins-inner-strength",
    title: "How to Build Immense Inner Strength | David Goggins",
    url: "https://www.youtube.com/watch?v=nDLb8_wgX50",
    date: "2024-01-08",
    channel: "Andrew Huberman",
    description:
      "David Goggins on building mental toughness, discipline, and inner strength with Andrew Huberman.",
    thumbnailUrl: "https://i.ytimg.com/vi/nDLb8_wgX50/hqdefault.jpg",
    tags: ["Mindset", "Fitness", "Interview", "Psychology"],
  },
  {
    id: "yt-dario-amodei-dwarkesh",
    title: "Dario Amodei — \"We are near the end of the exponential\"",
    url: "https://www.youtube.com/watch?v=n1E9IZfvGMA",
    date: "2025-05-22",
    channel: "Dwarkesh Patel",
    description:
      "Anthropic CEO Dario Amodei on AI progress, scaling, and why we may be approaching the end of the exponential curve.",
    thumbnailUrl: "https://i.ytimg.com/vi/n1E9IZfvGMA/hqdefault.jpg",
    tags: ["AI", "Interview", "Technology"],
  },
  {
    id: "yt-pink-floyd-quantum",
    title: "Pink Floyd and the roots of Quantum Mechanics",
    url: "https://www.youtube.com/watch?v=HC0a33HnTuE",
    date: "2024-03-18",
    channel: "Dr. Jorge S. Diaz",
    description:
      "Explores connections between Pink Floyd's work and the origins of quantum mechanics.",
    thumbnailUrl: "https://i.ytimg.com/vi/HC0a33HnTuE/hqdefault.jpg",
    tags: ["Physics", "Music", "Quantum Mechanics", "History"],
  },
  {
    id: "yt-lex-ai-2026",
    title: "State of AI in 2026: LLMs, Coding, Scaling Laws, China, Agents, GPUs, AGI | Lex Fridman Podcast #490",
    url: "https://www.youtube.com/watch?v=EV7WhVT270Q",
    date: "2026-01-15",
    channel: "Lex Fridman",
    description:
      "Lex Fridman on the state of AI in 2026—LLMs, coding, scaling laws, China, agents, GPUs, and AGI.",
    thumbnailUrl: "https://i.ytimg.com/vi/EV7WhVT270Q/hqdefault.jpg",
    tags: ["AI", "Podcast", "Technology", "AGI"],
  },
  {
    id: "yt-neural-network-scratch",
    title: "I Built a Neural Network from Scratch",
    url: "https://www.youtube.com/watch?v=cAkMcPfY_Ns",
    date: "2024-09-10",
    channel: "Green Code",
    description:
      "A walkthrough of building a neural network from scratch, covering the fundamentals of deep learning.",
    thumbnailUrl: "https://i.ytimg.com/vi/cAkMcPfY_Ns/hqdefault.jpg",
    tags: ["Machine Learning", "Neural Networks", "Programming", "Tutorial"],
  },
  {
    id: "yt-welch-labs-ai",
    title: "Can humans make AI any better?",
    url: "https://www.youtube.com/watch?v=2hcsmtkSzIw",
    date: "2024-07-22",
    channel: "Welch Labs",
    description:
      "Explores whether human feedback and oversight can improve AI systems and their limitations.",
    thumbnailUrl: "https://i.ytimg.com/vi/2hcsmtkSzIw/hqdefault.jpg",
    tags: ["AI", "Machine Learning", "Science", "Philosophy"],
  },
  {
    id: "yt-russian-revolution",
    title: "The Russian Revolution",
    url: "https://www.youtube.com/watch?v=iOL3cVpdtw0",
    date: "2023-05-14",
    channel: "Best Documentary",
    description:
      "Documentary on the Russian Revolution—the events, causes, and legacy of 1917 and beyond.",
    thumbnailUrl: "https://i.ytimg.com/vi/iOL3cVpdtw0/hqdefault.jpg",
    tags: ["History", "Documentary", "Russia"],
  },
  {
    id: "yt-romans-empire-fell",
    title: "When did the Romans think the Roman Empire fell?",
    url: "https://www.youtube.com/watch?v=C2slCUcnOIc",
    date: "2024-02-08",
    channel: "The Historian's Craft",
    description:
      "How Romans themselves perceived the decline and fall of the empire—perspectives from the sources.",
    thumbnailUrl: "https://i.ytimg.com/vi/C2slCUcnOIc/hqdefault.jpg",
    tags: ["History", "Rome", "Ancient History"],
  },
  {
    id: "yt-toldinstone-fall-rome",
    title: "What was it like to live through the Fall of the Roman Empire?",
    url: "https://www.youtube.com/watch?v=mclJDrJz3VI",
    date: "2023-11-20",
    channel: "toldinstone",
    description:
      "A look at daily life and experience during the fall of the Roman Empire from the perspective of ordinary people.",
    thumbnailUrl: "https://i.ytimg.com/vi/mclJDrJz3VI/hqdefault.jpg",
    tags: ["History", "Rome", "Ancient History", "Documentary"],
  },
  {
    id: "yt-DLg5tyxmXqQ",
    title: "The Computer That Runs The World",
    url: "https://www.youtube.com/watch?v=DLg5tyxmXqQ&t=201s",
    date: "2025-02-16",
    channel: "Art of the Problem",
    description: "Explores the systems and infrastructure that power the modern world—from finance to technology.",
    thumbnailUrl: "https://i.ytimg.com/vi/DLg5tyxmXqQ/hqdefault.jpg",
    tags: ["Technology", "Systems", "Explainer"],
  },
  {
    id: "yt-e5xKayCBOeU",
    title: "How Neural Networks Learn Concepts",
    url: "https://www.youtube.com/watch?v=e5xKayCBOeU",
    date: "2025-02-16",
    channel: "Art of the Problem",
    description: "A visual and conceptual explanation of how neural networks learn and represent abstract concepts.",
    thumbnailUrl: "https://i.ytimg.com/vi/e5xKayCBOeU/hqdefault.jpg",
    tags: ["AI", "Machine Learning", "Neural Networks", "Explainer"],
  },
  {
    id: "yt-TQuxVz52w2w",
    title: "The Stock Market Always Wins",
    url: "https://www.youtube.com/watch?v=TQuxVz52w2w&list=LL&index=25&t=15s",
    date: "2025-02-16",
    channel: "Art of the Problem",
    description: "Why the market tends to outperform most participants—structure, incentives, and the math behind it.",
    thumbnailUrl: "https://i.ytimg.com/vi/TQuxVz52w2w/hqdefault.jpg",
    tags: ["Finance", "Markets", "Explainer"],
  },
  {
    id: "yt-qJZ1Ez28C-A",
    title: "Something Strange Happens When You Trust Quantum Mechanics",
    url: "https://www.youtube.com/watch?v=qJZ1Ez28C-A&list=LL&index=40&t=21s",
    date: "2025-02-16",
    channel: "Veritasium",
    description: "Derek Muller on the surprising consequences of taking quantum mechanics at face value—entanglement, non-locality, and reality.",
    thumbnailUrl: "https://i.ytimg.com/vi/qJZ1Ez28C-A/hqdefault.jpg",
    tags: ["Physics", "Quantum Mechanics", "Science", "Explainer"],
  },
  {
    id: "yt-50QPdW78Dfc",
    title: "Where does \"e\" come from?",
    url: "https://www.youtube.com/watch?v=50QPdW78Dfc&list=LL&index=52",
    date: "2025-02-16",
    channel: "Ali the Dazzling",
    description: "The origin and meaning of the mathematical constant e—compound growth, calculus, and natural logarithms.",
    thumbnailUrl: "https://i.ytimg.com/vi/50QPdW78Dfc/hqdefault.jpg",
    tags: ["Math", "Calculus", "Explainer"],
  },
  {
    id: "yt-WNHn6GoMaac",
    title: "The Birth of Quantum Physics",
    url: "https://www.youtube.com/watch?v=WNHn6GoMaac",
    date: "2025-02-16",
    channel: "Dr. Jorge S. Diaz",
    description: "How quantum physics emerged from blackbody radiation, the photoelectric effect, and the crisis of classical physics.",
    thumbnailUrl: "https://i.ytimg.com/vi/WNHn6GoMaac/hqdefault.jpg",
    tags: ["Physics", "Quantum Mechanics", "History", "Science"],
  },
  {
    id: "yt-TDfWksvKMVU",
    title: "4 Days in Alaskan Yupik Village - Moose Hunting, Fishing & Spearing Seals with Atlatls",
    url: "https://www.youtube.com/watch?v=TDfWksvKMVU&list=LL&index=70",
    date: "2025-02-16",
    channel: "Outdoor Boys",
    description: "Immersive experience in an Alaskan Yupik village—traditional moose hunting, fishing, and seal spearing with atlatls.",
    thumbnailUrl: "https://i.ytimg.com/vi/TDfWksvKMVU/hqdefault.jpg",
    tags: ["Outdoors", "Alaska", "Documentary", "Culture"],
  },
  {
    id: "yt-6FJ-kY7TNA0",
    title: "4 Days Camping, Hunting for Dead Walrus & Trolling for Bears",
    url: "https://www.youtube.com/watch?v=6FJ-kY7TNA0",
    date: "2025-02-16",
    channel: "Outdoor Boys",
    description: "Four days of remote Alaskan camping—searching for walrus and trolling for bears in the wilderness.",
    thumbnailUrl: "https://i.ytimg.com/vi/6FJ-kY7TNA0/hqdefault.jpg",
    tags: ["Outdoors", "Alaska", "Camping", "Documentary"],
  },
  {
    id: "yt-Tx95iN4ElpA",
    title: "Flying to Peru with absolutely no plan | A Testament to Spontaneity",
    url: "https://www.youtube.com/watch?v=Tx95iN4ElpA&list=LL&index=74",
    date: "2025-02-16",
    channel: "Freedom",
    description: "A travel story about heading to Peru with no itinerary—embracing spontaneity and adventure.",
    thumbnailUrl: "https://i.ytimg.com/vi/Tx95iN4ElpA/hqdefault.jpg",
    tags: ["Travel", "Peru", "Adventure", "Documentary"],
  },
  {
    id: "yt-ACUuFg9Y9dY",
    title: "Would Headlights Work at Light Speed?",
    url: "https://www.youtube.com/watch?v=ACUuFg9Y9dY&list=LL&index=100",
    date: "2025-02-16",
    channel: "Vsauce",
    description: "Michael Stevens explores what happens to light and perception when you travel at the speed of light—special relativity in action.",
    thumbnailUrl: "https://i.ytimg.com/vi/ACUuFg9Y9dY/hqdefault.jpg",
    tags: ["Physics", "Relativity", "Science", "Explainer"],
  },
  {
    id: "yt-SHZAaGidUbg",
    title: "Cruel Bombs",
    url: "https://www.youtube.com/watch?v=SHZAaGidUbg&t=1s",
    date: "2025-02-16",
    channel: "Vsauce",
    description: "Vsauce examines the history, science, and ethics of bombs and explosive weapons.",
    thumbnailUrl: "https://i.ytimg.com/vi/SHZAaGidUbg/hqdefault.jpg",
    tags: ["History", "Science", "Ethics", "Explainer"],
  },
  {
    id: "yt-GDrBIKOR01c",
    title: "Messages For The Future",
    url: "https://www.youtube.com/watch?v=GDrBIKOR01c&t=216s",
    date: "2025-02-16",
    channel: "Vsauce",
    description: "How we communicate across time—time capsules, space probes, and messages meant for future generations.",
    thumbnailUrl: "https://i.ytimg.com/vi/GDrBIKOR01c/hqdefault.jpg",
    tags: ["Science", "Space", "Philosophy", "Explainer"],
  },
  {
    id: "yt-Unl1jXFnzgo",
    title: "The Standard Model of Particle Physics: A Triumph of Science",
    url: "https://www.youtube.com/watch?v=Unl1jXFnzgo&list=LL&index=102&t=17s",
    date: "2025-02-16",
    channel: "Quanta Magazine",
    description: "An overview of the Standard Model—the framework describing fundamental particles and forces, and how it was built.",
    thumbnailUrl: "https://i.ytimg.com/vi/Unl1jXFnzgo/hqdefault.jpg",
    tags: ["Physics", "Particle Physics", "Science", "Explainer"],
  },
  {
    id: "yt-gt0rpqnVdPI",
    title: "Finding meaning at the quantum level",
    url: "https://www.youtube.com/watch?v=gt0rpqnVdPI&list=LL&index=107&t=1265s",
    date: "2025-02-16",
    channel: "Big Think",
    description: "Philosophers and physicists on whether quantum mechanics implies deeper meaning, randomness, or structure in nature.",
    thumbnailUrl: "https://i.ytimg.com/vi/gt0rpqnVdPI/hqdefault.jpg",
    tags: ["Physics", "Philosophy", "Quantum Mechanics", "Science"],
  },
  {
    id: "yt-yNLdblFQqsw",
    title: "Our Narrow Slice",
    url: "https://www.youtube.com/watch?v=yNLdblFQqsw&list=LL&index=134",
    date: "2025-02-16",
    channel: "Vsauce",
    description: "Vsauce on the narrow range of conditions that make human life possible—our place in the universe.",
    thumbnailUrl: "https://i.ytimg.com/vi/yNLdblFQqsw/hqdefault.jpg",
    tags: ["Science", "Philosophy", "Cosmology", "Explainer"],
  },
  {
    id: "yt-Eb7al22iNPc",
    title: "How Scammers Destroyed an Entire Country",
    url: "https://www.youtube.com/watch?v=Eb7al22iNPc&list=LL&index=144",
    date: "2025-02-16",
    channel: "ColdFusion",
    description: "The story of how large-scale fraud and scams devastated a nation's economy and institutions.",
    thumbnailUrl: "https://i.ytimg.com/vi/Eb7al22iNPc/hqdefault.jpg",
    tags: ["Documentary", "Finance", "True Crime", "History"],
  },
  {
    id: "yt-zRBl0GPBm4o",
    title: "Shawshank Redemption Ending",
    url: "https://www.youtube.com/watch?v=zRBl0GPBm4o&list=LL&index=171",
    date: "2025-02-16",
    channel: "sergeson",
    description: "Analysis or discussion of the ending of The Shawshank Redemption.",
    thumbnailUrl: "https://i.ytimg.com/vi/zRBl0GPBm4o/hqdefault.jpg",
    tags: ["Film", "Analysis", "Drama"],
  },
  {
    id: "yt-B0QRpid5_QU",
    title: "Watch Stars Orbit Milky Way's Black Hole in Nearly 20-Year Time-Lapse",
    url: "https://www.youtube.com/watch?v=B0QRpid5_QU&list=LL&index=187",
    date: "2025-02-16",
    channel: "VideoFromSpace",
    description: "Decades of observations compressed into a time-lapse showing stars orbiting Sagittarius A* at the center of our galaxy.",
    thumbnailUrl: "https://i.ytimg.com/vi/B0QRpid5_QU/hqdefault.jpg",
    tags: ["Space", "Astronomy", "Black Holes", "Science"],
  },

];

export const githubItems: GitHubItem[] = [
  {
    id: "gh-atoms",
    name: "Atoms",
    owner: "kavan010",
    url: "https://github.com/kavan010/Atoms",
    date: "2024-06-12",
    description:
      "Hydrogen quantum orbital visualizer—samples r, theta, phi from quantum numbers via the Schrödinger equation and renders probability distributions (raytracer, realtime, and 2D versions).",
  },
  {
    id: "gh-black-hole",
    name: "black_hole",
    owner: "kavan010",
    url: "https://github.com/kavan010/black_hole",
    date: "2024-08-20",
    description:
      "Black hole simulation: ray tracing for gravitational lensing, accretion disk, spacetime curvature grid, with CPU geodesics and GPU compute (geodesic.comp).",
  },
  {
    id: "gh-openclaw",
    name: "openclaw",
    owner: "openclaw",
    url: "https://github.com/openclaw/openclaw",
    date: "2026-02-16",
    description:
      "Personal AI assistant—any OS, any platform. Multi-channel (WhatsApp, Telegram, Slack, Discord, etc.), voice wake, canvas, and local-first gateway.",
  },
  {
    id: "gh-airllm",
    name: "airllm",
    owner: "lyogavin",
    url: "https://github.com/lyogavin/airllm",
    date: "2024-08-20",
    description:
      "Run 70B LLM inference on a single 4GB GPU without quantization; supports 405B on 8GB. Block-wise compression for ~3x speedup, supports Llama, Qwen, ChatGLM, Mistral, and more.",
  },
];

export const otherLinks: OtherLinkItem[] = [
  {
    id: "link-1",
    title: "Example article or tool",
    url: "https://example.com",
    date: "2024-01-01",
    description: "Replace with articles, blogs, or tools you find interesting.",
    siteName: "Example",
  },
];

// ─── Portfolio Data — sourced from Profile.pdf ───────────────────────────────

export interface SocialLink {
  label: string;
  href: string;
  icon: "linkedin" | "globe" | "mail" | "phone";
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  type: "onsite" | "remote" | "virtual" | "hybrid";
  startDate: string;
  endDate: string;
  bullets: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  startDate: string;
  endDate: string;
  description?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: string;
  image?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
}

export interface PortfolioData {
  name: string;
  firstName: string;
  headline: string;
  location: string;
  email: string;
  phone: string;
  website: string;
  linkedin: string;
  linkedinSlug: string;
  topSkills: string[];
  about: string[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  achievements: Achievement[];
  projects: Project[];
  stats: Stat[];
  skills: {
    category: string;
    items: string[];
  }[];
  currentFocus: string[];
}

export const portfolio: PortfolioData = {
  name: "Satyam Saxena",
  firstName: "Satyam",
  headline:
    "AI Engineer | React.js & Next.js Developer | Oracle AI/Cloud Certified (4x, 2025) | YouTube AI Creator | Freelancer | AWS | Celonis Certified | Oracle AI professional",
  location: "Gwalior, Madhya Pradesh, India",
  email: "satyamsaxena737@gmail.com",
  phone: "+91",
  website: "https://satyamsaxena.vercel.app/",
  linkedin: "https://www.linkedin.com/in/satyam-saxena-b8289a21b/",
  linkedinSlug: "satyamsaxena-b8289a21b",

  topSkills: ["Front-End Design", "Powerscribe", "Data Annotation"],

  about: [
    "I'm a passionate and versatile AI & Web Technology enthusiast driven by a deep curiosity about how intelligent systems work and how they can be built from the ground up. My journey began with self-learning foundational machine learning and deep learning techniques—including neural networks, natural language processing, and generative AI. Through consistent practice and research, I've developed strong theoretical understanding and hands-on experience that allow me to contribute meaningfully to AI-driven projects.",
    "As a React.js and Next.js developer, I specialize in building responsive, modern web applications with clean architecture and efficient performance. I enjoy turning complex ideas into sleek, interactive digital experiences, whether for personal projects, freelance clients, or collaborative efforts.",
    "My commitment to continuous learning is reflected in my certifications—I hold four Oracle certifications in AI and Cloud (earned in 2025), including Oracle Generative AI Professional, along with AWS Cloud Foundations and Celonis Process Mining certifications. These credentials demonstrate my cross-domain expertise across AI, cloud infrastructure, and enterprise technology.",
    "Beyond certifications, I actively create AI-focused content on YouTube, breaking down complex topics for a broader audience. I believe in learning by teaching, and my channel serves as both a creative outlet and a way to give back to the tech community. Whether it's building real-world AI tools, crafting modern UIs, or sharing knowledge online—I'm always building, always learning.",
  ],

  experience: [
    {
      id: "park-hospital",
      role: "Medical Transcriptionist",
      company: "Park Hospital, Patiala",
      location: "Patiala",
      type: "onsite",
      startDate: "Apr 2026",
      endDate: "Nov 2026",
      bullets: [
        "Performed medical transcription duties at Park Hospital, converting audio recordings into accurate clinical documentation.",
      ],
    },
    {
      id: "uber-ai",
      role: "Quality Specialist",
      company: "Uber AI Solutions",
      location: "Remote",
      type: "remote",
      startDate: "Aug 2025",
      endDate: "Oct 2025",
      bullets: [
        "Reviewed and evaluated AI-generated video content for quality, accuracy, and adherence to project guidelines.",
        "Applied detailed annotation frameworks to label and categorize visual and contextual elements within AI-generated outputs.",
        "Collaborated with cross-functional teams to ensure consistent evaluation standards and contributed to refining data annotation protocols for improved model performance.",
      ],
    },
    {
      id: "salesforce",
      role: "Salesforce Developer",
      company: "Salesforce",
      location: "Remote",
      type: "remote",
      startDate: "Nov 2023",
      endDate: "Jan 2024",
      bullets: [
        "Gained hands-on experience with Salesforce development including Apex, Visualforce, and Lightning Web Components.",
      ],
    },
    {
      id: "celonis",
      role: "Process Mining Virtual Intern",
      company: "Celonis",
      location: "Virtual",
      type: "virtual",
      startDate: "May 2023",
      endDate: "Jul 2023",
      bullets: [
        "Completed virtual internship focused on process mining techniques and enterprise process optimization using Celonis platform.",
      ],
    },
    {
      id: "pninfosys",
      role: "Web Designer",
      company: "pninfosys",
      location: "On-site",
      type: "onsite",
      startDate: "Jan 2022",
      endDate: "Apr 2022",
      bullets: [
        "Designed and developed responsive web interfaces for client projects.",
      ],
    },
  ],

  education: [
    {
      id: "itm-gwalior",
      degree: "Bachelor in Computer Science",
      institution: "ITM Gwalior",
      startDate: "Apr 2022",
      endDate: "Sep 2024",
    },
  ],

  certifications: [
    {
      id: "oracle-foundations",
      title: "Oracle Certified Foundations Associate",
      issuer: "Oracle",
      year: "2025",
    },
    {
      id: "oracle-ai-foundations",
      title: "Oracle Certified AI Foundations Associate",
      issuer: "Oracle",
      year: "2025",
    },
    {
      id: "oracle-genai",
      title: "Oracle Generative AI Professional",
      issuer: "Oracle",
      year: "2025",
    },
    {
      id: "aws-cloud",
      title: "AWS Academy Graduate – Cloud Foundations",
      issuer: "Amazon Web Services",
    },
    {
      id: "internshala-qa",
      title: "Internshala Quantitative Aptitude Training",
      issuer: "Internshala",
    },
  ],

  achievements: [
    {
      id: "oracle-race",
      title: "Oracle Race to Certification 2025",
      description:
        "Recognized in Oracle's Race to Certification 2025 program for outstanding commitment to professional development.",
    },
  ],

  projects: [],

  stats: [
    { label: "Oracle Certifications", value: 4, suffix: "x" },
    { label: "Years Experience", value: 3, suffix: "+" },
    { label: "Technologies", value: 12, suffix: "+" },
  ],

  skills: [
    {
      category: "Frontend",
      items: [
        "React.js",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "HTML5",
        "CSS3",
      ],
    },
    {
      category: "AI & ML",
      items: [
        "Machine Learning",
        "Deep Learning",
        "NLP",
        "Generative AI",
        "Data Annotation",
      ],
    },
    {
      category: "Cloud & DevOps",
      items: ["AWS", "Oracle Cloud", "Salesforce", "Process Mining"],
    },
    {
      category: "Tools & Workflow",
      items: [
        "Git",
        "VS Code",
        "Figma",
        "Powerscribe",
        "Celonis",
      ],
    },
  ],

  currentFocus: [
    "Building AI-powered web applications",
    "Creating YouTube AI content",
    "Expanding Oracle Cloud expertise",
    "Freelance frontend development",
  ],
};

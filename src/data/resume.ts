/**
 * resume.ts
 * -----------------------------------------------------------------------
 * Single source of truth for all personal, professional and content data
 * displayed across the portfolio. Extracted directly from:
 * YADAVALLI_PAVAN_KALYAN_Resume.pdf
 *
 * The résumé referenced "LinkedIn" and "GitHub" as link labels without
 * exposing the underlying URLs in the extracted text. Those two fields
 * are wired to NEXT_PUBLIC_LINKEDIN_URL / NEXT_PUBLIC_GITHUB_URL so the
 * real profile links can be dropped in via environment variables before
 * deployment (see README.md → "Before you deploy").
 * -----------------------------------------------------------------------
 */

export const personal = {
  name: "Yadavalli Pavan Kalyan",
  firstName: "Pavan",
  initials: "YPK",
  title: "Aspiring Cloud Infrastructure & Backend Engineer",
  location: "Vijayawada, Andhra Pradesh, India",
  phone: "+91 94921 05181",
  email: "2300032295@kluniversity.in",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/in/yadavalli-pavan-kalyan-ab018b2aa/",
  github: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/KalyanCoder25",
  githubUsername: "KalyanCoder25",
  resumeFile: "/resume/YADAVALLI_PAVAN_KALYAN_Resume.pdf",
  tagline: "Building reliable, cloud-native backends — one deploy at a time.",
} as const;

export const summary =
  "Cloud-focused Computer Science & Engineering (Honours) undergraduate at KL University, specializing in Cloud Infrastructure Design & Engineering. Builds and deploys scalable, backend-driven applications using Java, Spring Boot, and relational/NoSQL databases, with hands-on exposure to AWS and GCP services, containerization, and version-controlled CI workflows. Combines a strong foundation in Data Structures & Algorithms, OOP, and Database Management with a track record of shipping modular, maintainable software. Actively pursuing AWS Certified Developer – Associate certification and targeting roles as a Cloud Engineer, Backend Developer, or DevOps Engineer where infrastructure reliability and automation drive measurable impact.";

export type SkillCategory = {
  category: string;
  level: number; // 0-100, used for the interactive skill visualization
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Cloud Platforms",
    level: 80,
    skills: ["AWS (EC2, S3, IAM)", "Google Cloud Platform (GCP)"],
  },
  {
    category: "Programming Languages",
    level: 88,
    skills: ["Java", "C", "SQL", "JavaScript"],
  },
  {
    category: "Backend & Frameworks",
    level: 85,
    skills: ["Spring Boot", "Node.js", "RESTful API design"],
  },
  {
    category: "Frontend",
    level: 78,
    skills: ["React", "HTML5", "CSS3"],
  },
  {
    category: "DevOps & Tooling",
    level: 75,
    skills: ["Docker", "Git", "GitHub", "CI-ready workflows", "VS Code"],
  },
  {
    category: "Databases",
    level: 82,
    skills: ["MySQL", "MongoDB", "Schema Design", "CRUD Operations"],
  },
  {
    category: "Core Computer Science",
    level: 90,
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
];

// Flat list used for the marquee / cloud style skill displays
export const allSkills = skillCategories.flatMap((c) => c.skills);

export type Project = {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    id: "library-management-system",
    title: "Library Management System",
    description:
      "A full-stack library management application built with Spring Boot and React to streamline book and user record management for library staff.",
    bullets: [
      "Architected and developed a full-stack library management application using Spring Boot and React to streamline book and user record management.",
      "Engineered complete CRUD functionality for books and user records, ensuring data integrity across create, read, update, and delete operations.",
      "Automated the end-to-end book issue-and-return workflow, reducing manual tracking overhead for library staff.",
      "Integrated persistent database connectivity (MySQL/MongoDB) to enable secure, reliable storage and retrieval of user and inventory data.",
      "Applied modular, layered development practices (separation of concerns across frontend, backend, and data layers) to improve maintainability, scalability, and future extensibility of the system.",
      "Version-controlled the codebase using Git and GitHub, following structured commit practices to support collaborative, iterative development.",
    ],
    stack: ["Java", "Spring Boot", "React", "MySQL", "MongoDB", "Git"],
    githubUrl: "https://github.com/KalyanCoder25/LibraryManagement",
    featured: true,
  },
];

export type Certification = {
  name: string;
  issuer: string;
  status: "Completed" | "In Progress";
};

export const certifications: Certification[] = [
  {
    name: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services",
    status: "Completed",
  },
  {
    name: "Cloud Computing",
    issuer: "NPTEL, Indian Institute of Technology (IIT) Kharagpur",
    status: "Completed",
  },
];

export type EducationItem = {
  school: string;
  degree: string;
  specialization: string;
  period: string;
};

export const education: EducationItem[] = [
  {
    school: "KL University (Koneru Lakshmaiah Education Foundation)",
    degree: "Bachelor of Technology (B.Tech), Computer Science & Engineering (Honours)",
    specialization: "Cloud Infrastructure Design & Engineering",
    period: "August 2023 – May 2027 (Expected)",
  },
];

export const areasOfInterest: string[] = [
  "Cloud Infrastructure & Computing",
  "Backend Development",
  "DevOps & Automation",
  "System Design",
  "Software Engineering",
];

// Experience section: résumé has no dedicated employment history yet, so we
// surface the academic + project track record as the timeline instead of
// inventing job history that doesn't exist.
export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  points: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "B.Tech, Computer Science & Engineering (Honours) — Cloud Infrastructure Design & Engineering",
    org: "KL University",
    period: "Aug 2023 – May 2027 (Expected)",
    points: [
      "Specializing in Cloud Infrastructure Design & Engineering within the CSE Honours track.",
      "Building backend-driven, cloud-deployable applications with Java, Spring Boot, and SQL/NoSQL databases.",
      "Hands-on exposure to AWS (EC2, S3, IAM) and Google Cloud Platform services.",
      "Applying Data Structures & Algorithms, OOP, DBMS, Operating Systems and Computer Networks fundamentals to real projects.",
    ],
  },
  {
    role: "AWS Certified Developer – Associate",
    org: "Self-directed certification track",
    period: "In Progress",
    points: [
      "Preparing for AWS Developer Associate certification to formalize cloud development expertise.",
      "Completed NPTEL's Cloud Computing course from IIT Kharagpur as a foundation.",
    ],
  },
  {
    role: "Library Management System — Independent Project",
    org: "Personal Project",
    period: "Ongoing",
    points: [
      "Shipped a full-stack Spring Boot + React application with complete CRUD and issue/return automation.",
      "Practiced layered architecture and structured Git/GitHub collaboration workflows.",
    ],
  },
];

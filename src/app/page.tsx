import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Certifications from "@/components/sections/Certifications";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";
import { personal, summary } from "@/data/resume";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    jobTitle: personal.title,
    description: summary,
    email: personal.email,
    telephone: personal.phone,
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Vijayawada",
      addressRegion: "Andhra Pradesh",
      addressCountry: "IN",
    },
    sameAs: [personal.github, personal.linkedin].filter(Boolean),
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "KL University (Koneru Lakshmaiah Education Foundation)",
    },
    knowsAbout: [
      "Cloud Infrastructure",
      "AWS",
      "Google Cloud Platform",
      "Java",
      "Spring Boot",
      "Backend Development",
      "DevOps",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Certifications />
      <Education />
      <Contact />
    </>
  );
}

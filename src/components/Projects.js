import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import ProjectCard from './ProjectCard';
import ProjectSDM from './ProjectSDM';
import ecosortPreview from '../assets/projects/ecosort-ai-preview.png';
import civicpulsePreview from '../assets/projects/civicpulse-preview.png';
import amgPreview from '../assets/projects/amg-preview.png';
import kavachLivePreview from '../assets/projects/kavach-live-preview.png';
import galaxyStrikePreview from '../assets/projects/galaxy-strike-preview.png';

gsap.registerPlugin(ScrollTrigger);

const FEATURED_PROJECTS = [
  {
    category: 'AI & Full-Stack Web App',
    title: 'EcoSort AI — Smart Waste Segregation',
    imageSrc: ecosortPreview,
    imageAlt: 'EcoSort AI live web application preview',
    descriptionItems: [
      'Built an AI-powered waste classification and bilingual (English & Kannada) municipal segregation platform for Bengaluru (BBMP).',
      'Paired a PyTorch MobileNetV3-Large image classifier with a decoupled rules engine for safe handling of ambiguous items.',
      'Implemented ward-level guidance, EcoPoints tracking, and landfill-diversion analytics persisted in PostgreSQL.',
    ],
    technologies: [
      'React.js',
      'Vite',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'PyTorch',
      'MobileNetV3-Large',
      'Vercel',
      'Render',
    ],
    highlights: [
      'Supports image uploads and live camera classification with uncertainty-aware disposal instructions.',
      'Full-stack deployment with React + Vite on Vercel and FastAPI + PyTorch on Render.',
    ],
    liveDemoUrl: 'https://ecosort-smart.vercel.app/',
    repositoryUrl: 'https://github.com/Siddu-119/EcoSort-AI',
    demoVideoUrl: 'https://youtu.be/EKAgyBHhmzk',
  },
  {
    category: 'Civic-Tech & Full-Stack Platform',
    title: 'CivicPulse — Smart City Complaint Platform',
    imageSrc: civicpulsePreview,
    imageAlt: 'CivicPulse smart city complaint platform preview',
    descriptionItems: [
      'Built a full-stack civic complaint management platform with geo-tagged reporting, tracking codes, and citizen ratings.',
      'Integrated an interactive Leaflet OpenStreetMap incident map with dynamic category, status, and priority filters.',
      'Engineered Spring Boot 4 REST APIs secured with Spring Security and JWT authentication backed by TiDB Cloud.',
    ],
    technologies: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Java 25',
      'Spring Boot 4',
      'Spring Security',
      'JWT',
      'TiDB Cloud',
      'Vercel',
      'Render',
    ],
    highlights: [
      'Multi-department triage workflow with rule-based NLP classification and 6-month resolution analytics.',
      'Frontend hosted on Vercel with Java Spring Boot backend API deployed on Render.',
    ],
    liveDemoUrl: 'https://civicpulse-governance.vercel.app/',
    repositoryUrl: 'https://github.com/Siddu-119/CivicPulse',
    demoVideoUrl: 'https://youtu.be/9t5dMU2NxFs',
  },
  {
    category: 'AI Safety & Multi-Agent Simulation',
    title: 'Autonomous Market Governance (AMG)',
    imageSrc: amgPreview,
    imageAlt: 'Autonomous Market Governance live dashboard preview',
    descriptionItems: [
      'Developed an academic multi-agent market simulation testbed investigating the explainability–compliance trilemma.',
      'Implemented 4 governance layers: provenance quarantine, intent authorization, deterministic safety interlocks, and audit explainability.',
      'Built configurable synthetic market runs comparing unguarded vs. governed baseline agents with live telemetry.',
    ],
    technologies: [
      'Python',
      'React.js',
      'FastAPI',
      'Multi-Agent Simulation',
      'Vercel',
      'Render',
    ],
    highlights: [
      'Interactive simulation controls with real-time backend health probing and 17-table SQLite telemetry.',
      'React dashboard hosted on Vercel connected to a FastAPI simulation engine on Render.',
    ],
    liveDemoUrl: 'https://frontend-nycz.vercel.app/',
    repositoryUrl: 'https://github.com/Siddu-119/Autonomous-Market-Governance',
  },
  {
    category: 'AI Scam Detection & Safety Assistant',
    title: 'KavachLive — Digital Arrest Shield',
    imageSrc: kavachLivePreview,
    imageAlt: 'KavachLive digital arrest and impersonation shield preview',
    descriptionItems: [
      'Built an AI-powered scam detection assistant helping citizens and seniors recognize digital arrest and impersonation scams.',
      'Analyzes suspicious messages, live microphone speech, screenshots, and audio recordings via the Google Gemini API.',
      'Designed an accessible Guardian Mode workflow with real-world demo scenarios and India 1930 Cyber Crime Helpline access.',
    ],
    technologies: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'Google Gemini API',
      'Render',
    ],
    highlights: [
      'Secure Node.js/Express server proxy protecting Gemini API keys with real-time risk assessment.',
      'Full-stack application deployed on Render with Light/Dark accessibility modes.',
    ],
    liveDemoUrl: 'https://kavach-live-31c2.onrender.com/',
    repositoryUrl: 'https://github.com/Siddu-119/kavach-live',
  },
];

export default function Projects() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-project-card="featured"]', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        stagger: 0.12,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-featured-grid]',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('[data-project-card="more"]', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        stagger: 0.12,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-more-grid]',
          start: 'top 85%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-t border-white/[0.06] bg-[#0a0a0f] px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Featured Projects Header */}
        <div className="mb-10 text-left">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-violet-400">
            Flagship Work
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-50 sm:text-3xl">
            Featured Projects
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            Full-stack AI, civic-tech, and safety platforms engineered with
            React, TypeScript, FastAPI, Spring Boot, and PyTorch.
          </p>
        </div>

        {/* 4 Flagship Projects in 2-Column Grid */}
        <div
          data-featured-grid
          className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2"
        >
          {FEATURED_PROJECTS.map((project) => (
            <ProjectCard key={project.title} {...project} animateAttr="featured" />
          ))}
        </div>

        {/* Compact More Projects Subsection */}
        <div className="mt-16 border-t border-white/[0.06] pt-12">
          <div className="mb-7 text-left">
            <span className="font-mono text-xs font-medium uppercase tracking-widest text-violet-400">
              Additional Work
            </span>
            <h3 className="mt-1.5 text-xl font-bold tracking-tight text-slate-100 sm:text-2xl">
              More Projects
            </h3>
          </div>

          <div
            data-more-grid
            className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2"
          >
            <ProjectCard
              compact
              animateAttr="more"
              category="Game Development Project"
              title="Galaxy Strike"
              imageSrc={galaxyStrikePreview}
              imageAlt="Galaxy Strike live showcase website preview"
              descriptionItems={[
                'Developed a 2D space shooter game using Python and Pygame with a 10-sector campaign and 3 boss battles.',
                'Published source code on GitHub alongside a dedicated React + Vite showcase website.',
              ]}
              technologies={[
                'Python',
                'Pygame',
                'React',
                'Vite',
                'Git',
                'GitHub',
                'Vercel',
              ]}
              highlights={[
                'Complete multi-level space shooter with progression and high-score tracking.',
                'Dedicated showcase site deployed on Vercel.',
              ]}
              liveDemoUrl="https://galaxy-strike-website.vercel.app/"
              repositoryUrl="https://github.com/Siddu-119/Galaxy-Strike"
            />

            <ProjectSDM compact animateAttr="more" />
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import ProjectCard from './ProjectCard';
import ProjectSDM from './ProjectSDM';
import galaxyStrikePreview from '../assets/projects/galaxy-strike-preview.png';

gsap.registerPlugin(ScrollTrigger);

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
      gsap.from('[data-project-card]', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger: 0.15,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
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
        <div className="mb-10 text-left">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-violet-400">
            Selected Work
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-50 sm:text-3xl">
            Projects
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">
            Practical applications and web projects built with verified tools,
            complete source code, and live deployments.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          <ProjectCard
            category="Game Development Project"
            title="Galaxy Strike"
            imageSrc={galaxyStrikePreview}
            imageAlt="Galaxy Strike live showcase website preview"
            descriptionItems={[
              'Developed a 2D space shooter game using Python and Pygame.',
              'Created a 10-sector campaign with challenging enemies and 3 boss battles.',
              'Implemented player movement, shooting mechanics, enemy attacks, and game progression.',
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
              'Developed a complete space shooter game with multiple levels.',
              'Published the project source code on GitHub.',
              'Created a dedicated showcase website for the project.',
            ]}
            liveDemoUrl="https://galaxy-strike-website.vercel.app/"
            repositoryUrl="https://github.com/Siddu-119/Galaxy-Strike"
          />

          <ProjectSDM />
        </div>
      </div>
    </section>
  );
}

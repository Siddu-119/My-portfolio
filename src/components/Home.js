import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';

const CORE_TECH = ['React.js', 'Java', 'Spring Boot', 'Python', 'MySQL'];

export default function Home() {
  const heroRef = useRef(null);
  const spotlightRef = useRef(null);

  // Optimized cursor-following spotlight (zero React re-renders, disabled on touch devices)
  useEffect(() => {
    const heroEl = heroRef.current;
    const spotlightEl = spotlightRef.current;
    if (!heroEl || !spotlightEl) return undefined;

    const finePointerQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(hover: hover) and (pointer: fine)')
        : { matches: false };
    const reducedMotionQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : { matches: false };

    if (!finePointerQuery.matches || reducedMotionQuery.matches) {
      return undefined;
    }

    let rafId = null;
    let targetX = 50;
    let targetY = 40;

    const updateSpotlight = () => {
      spotlightEl.style.background = `radial-gradient(620px circle at ${targetX}px ${targetY}px, rgba(139, 92, 246, 0.16), transparent 68%)`;
      rafId = null;
    };

    const handlePointerMove = (event) => {
      const rect = heroEl.getBoundingClientRect();
      targetX = event.clientX - rect.left;
      targetY = event.clientY - rect.top;

      if (spotlightEl.style.opacity !== '1') {
        spotlightEl.style.opacity = '1';
      }

      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateSpotlight);
      }
    };

    const handlePointerLeave = () => {
      spotlightEl.style.opacity = '0';
    };

    heroEl.addEventListener('pointermove', handlePointerMove, { passive: true });
    heroEl.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    return () => {
      heroEl.removeEventListener('pointermove', handlePointerMove);
      heroEl.removeEventListener('pointerleave', handlePointerLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  // GSAP staggered entrance animation respecting prefers-reduced-motion
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl) return undefined;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-animate]', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.11,
        clearProps: 'transform,opacity',
      });
    }, heroEl);

    return () => ctx.revert();
  }, []);

  const handleAnchorScroll = (sectionId) => (e) => {
    e.preventDefault();
    const target =
      document.querySelector(`[data-section="${sectionId}"]`) ||
      document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      window.history.pushState(null, '', `#${sectionId}`);
    }
  };

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden bg-[#0a0a0f] px-4 py-20 sm:px-6 lg:px-8"
    >
      {/* Faint low-contrast CSS grid overlay */}
      <div
        aria-hidden="true"
        className="hero-grid-bg pointer-events-none absolute inset-0"
      />

      {/* Static ambient violet glow (visible on touch devices & subtle base layer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(65% 50% at 50% 35%, rgba(139, 92, 246, 0.12), transparent 72%)',
        }}
      />

      {/* Cursor-following radial purple spotlight (desktop fine pointer only) */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300"
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        {/* Main Heading */}
        <h1
          data-hero-animate
          className="text-4xl font-extrabold tracking-tight text-slate-50 sm:text-5xl md:text-6xl"
        >
          Hi, I&apos;m{' '}
          <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-300 bg-clip-text text-transparent">
            Siddu B R
          </span>
        </h1>

        {/* Accurate Subtitle */}
        <h2
          data-hero-animate
          className="mt-4 text-lg font-semibold text-slate-200 sm:text-xl md:text-2xl"
        >
          BE Student | Aspiring Software Developer
        </h2>

        {/* Concise Description */}
        <p
          data-hero-animate
          className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base md:text-lg"
        >
          I build responsive web interfaces and practical software applications
          using{' '}
          <span className="font-medium text-slate-200">
            React.js, Java, Spring Boot, Python, and MySQL
          </span>
          —turning real-world ideas into clean, reliable code.
        </p>

        {/* Verified Stack Pills */}
        <div
          data-hero-animate
          className="mt-6 flex flex-wrap items-center justify-center gap-2"
        >
          {CORE_TECH.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Three Prominent CTA Buttons */}
        <div
          data-hero-animate
          className="mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4"
        >
          <a
            href="#projects"
            onClick={handleAnchorScroll('projects')}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white no-underline shadow-lg shadow-violet-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:from-violet-500 hover:to-purple-500 hover:shadow-violet-500/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            <span>View Projects</span>
            <ArrowForwardIcon sx={{ fontSize: 18 }} />
          </a>

          <a
            href="#contact"
            onClick={handleAnchorScroll('contact')}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-500/40 bg-violet-500/10 px-6 py-3 text-sm font-semibold text-violet-200 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-violet-400 hover:bg-violet-500/20 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            <MailOutlineIcon sx={{ fontSize: 18 }} />
            <span>Contact Me</span>
          </a>

          <a
            href="/Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-200 no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.08] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            <DescriptionOutlinedIcon sx={{ fontSize: 18 }} />
            <span>View Resume</span>
          </a>
        </div>
      </div>
    </section>
  );
}

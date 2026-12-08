import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Chip from '@mui/material/Chip';
import DescriptionOutlinedIcon from '@mui/icons-material/DescriptionOutlined';
import MailOutlineIcon from '@mui/icons-material/MailOutline';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_SKILLS = [
  'React.js',
  'TypeScript',
  'JavaScript',
  'HTML / CSS',
  'Tailwind CSS',
  'Java',
  'Spring Boot',
  'Spring Security',
  'JWT',
  'Python',
  'FastAPI',
  'PyTorch',
  'Node.js',
  'Express',
  'PostgreSQL',
  'TiDB Cloud',
  'MySQL',
  'Google Gemini API',
  'Git & GitHub',
  'Problem Solving',
];

const EDUCATION_ROWS = [
  {
    qualification: 'B.E.',
    institution: 'Dayananda Sagar Academy of Technology and Management (DSATM)',
    location: 'Bengaluru, Karnataka',
    duration: '2026 – 2029',
    score: 'Pursuing',
    isCurrent: true,
  },
  {
    qualification: 'Diploma in Computer Science',
    institution: 'Sri Dharmasthala Manjunatheshwara Polytechnic',
    location: 'SDM Institute of Technology (SDMIT), Ujire',
    duration: '2023 – 2026',
    score: '72.50 / 8',
    isCurrent: false,
  },
  {
    qualification: '10th',
    institution: 'Shubhodaya English School',
    location: 'Gubbi, Tumkur, Karnataka',
    duration: '2023',
    score: '86.2%',
    isCurrent: false,
  },
];

export default function About({
  name = 'Siddu B R',
  role = 'BE Student | Aspiring Software Developer',
  summary = `I'm a BE student at Dayananda Sagar Academy of Technology and Management (DSATM), passionate about software development and building practical applications. I enjoy working with technologies such as React.js, JavaScript, HTML, CSS, Java, Spring Boot, MySQL and Python.

I have experience developing responsive web interfaces, building backend functionality, working with databases, and creating projects that solve real-world problems. I also enjoy exploring new technologies, experimenting with ideas, and improving my coding and problem-solving skills.

I'm always eager to learn, take on new challenges, and turn creative ideas into useful digital solutions.`,
  skills = DEFAULT_SKILLS,
  onContact,
}) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-about-reveal]', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.12,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('[data-skill-chip]', {
        y: 14,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.045,
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '[data-skills-block]',
          start: 'top 85%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const handleContactClick = (e) => {
    e.preventDefault();
    if (onContact) {
      onContact();
    }
    const contactSection =
      document.querySelector('[data-section="contact"]') ||
      document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="border-t border-white/[0.06] bg-[#0a0a0f] px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl space-y-14">
        {/* About Bio */}
        <div
          data-about-reveal
          className="rounded-2xl border border-white/[0.08] bg-[#111118]/90 p-6 text-left shadow-xl sm:p-8"
        >
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-violet-400">
            About Me
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-50 sm:text-3xl">
            {name}
          </h2>
          <p className="mt-1 text-sm font-medium text-violet-300 sm:text-base">
            {role}
          </p>

          <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            {summary.split('\n\n').map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#contact"
              onClick={handleContactClick}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white no-underline transition-all duration-200 hover:bg-violet-500"
            >
              <MailOutlineIcon sx={{ fontSize: 18 }} />
              <span>Contact Me</span>
            </a>

            <a
              href="/Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-500/40 bg-violet-500/10 px-5 py-2.5 text-sm font-semibold text-violet-200 no-underline transition-all duration-200 hover:border-violet-400 hover:bg-violet-500/20 hover:text-white"
            >
              <DescriptionOutlinedIcon sx={{ fontSize: 18 }} />
              <span>View Resume</span>
            </a>
          </div>
        </div>

        {/* Skills */}
        <div data-about-reveal data-skills-block className="text-left">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-violet-400">
            Capabilities
          </span>
          <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
            Skills &amp; Technologies
          </h3>

          <div className="mt-5 flex flex-wrap gap-2.5">
            {skills.map((skill) => (
              <div key={skill} data-skill-chip>
                <Chip
                  label={skill}
                  variant="outlined"
                  sx={{
                    color: '#e2e8f0',
                    borderColor: 'rgba(255, 255, 255, 0.12)',
                    backgroundColor: 'rgba(17, 17, 24, 0.9)',
                    fontWeight: 500,
                    fontSize: '0.875rem',
                    px: 0.75,
                    py: 2.25,
                    borderRadius: '10px',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      borderColor: 'rgba(139, 92, 246, 0.6)',
                      backgroundColor: 'rgba(139, 92, 246, 0.14)',
                      color: '#ffffff',
                    },
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Educational Qualifications */}
        <div data-about-reveal className="text-left">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-violet-400">
            Academic Background
          </span>
          <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
            Educational Qualifications
          </h3>

          <div className="mt-5 overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#111118]/90">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/[0.08] bg-violet-500/15 text-xs uppercase tracking-wider text-violet-200">
                  <th className="px-4 py-3.5 font-semibold">Qualification</th>
                  <th className="px-4 py-3.5 font-semibold">Institution</th>
                  <th className="px-4 py-3.5 font-semibold">Duration</th>
                  <th className="px-4 py-3.5 font-semibold">Result / Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {EDUCATION_ROWS.map((row) => (
                  <tr
                    key={row.qualification}
                    className="transition-colors hover:bg-white/[0.03]"
                  >
                    <td className="px-4 py-4 font-semibold text-violet-300">
                      {row.qualification}
                    </td>
                    <td className="px-4 py-4 text-slate-200">
                      <div>{row.institution}</div>
                      <div className="mt-0.5 text-xs text-slate-400">
                        {row.location}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 font-mono text-xs text-slate-300 sm:text-sm">
                      {row.duration}
                    </td>
                    <td className="px-4 py-4">
                      <Chip
                        label={row.score}
                        size="small"
                        variant="outlined"
                        sx={{
                          fontWeight: 600,
                          borderColor: row.isCurrent
                            ? 'rgba(52, 211, 153, 0.45)'
                            : 'rgba(139, 92, 246, 0.45)',
                          color: row.isCurrent ? '#6ee7b7' : '#c4b5fd',
                          backgroundColor: row.isCurrent
                            ? 'rgba(16, 185, 129, 0.1)'
                            : 'rgba(139, 92, 246, 0.1)',
                        }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

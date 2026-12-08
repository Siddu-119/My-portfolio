import React from 'react';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MailOutlineIcon from '@mui/icons-material/MailOutline';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-0 border-t border-white/[0.08] bg-[#0a0a0f] px-4 pb-20 pt-10 sm:px-6 sm:pb-10 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <div>
          <p className="text-sm font-semibold text-slate-100">Siddu B R</p>
          <p className="mt-1 text-xs text-slate-400">
            BE Student | Aspiring Software Developer · Gubbi, Tumakuru, Karnataka, India.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium">
          <a href="#home" className="text-slate-300 no-underline transition-colors hover:text-violet-300">
            Home
          </a>
          <a href="#about" className="text-slate-300 no-underline transition-colors hover:text-violet-300">
            About
          </a>
          <a href="#projects" className="text-slate-300 no-underline transition-colors hover:text-violet-300">
            Projects
          </a>
          <a href="#contact" className="text-slate-300 no-underline transition-colors hover:text-violet-300">
            Contact
          </a>
          <a
            href="/Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-300 no-underline transition-colors hover:text-violet-300"
          >
            Resume
          </a>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Siddu-119"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 no-underline transition-colors hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white"
          >
            <GitHubIcon sx={{ fontSize: 18 }} />
          </a>
          <a
            href="https://www.linkedin.com/in/siddu-b-r-b05210385"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 no-underline transition-colors hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white"
          >
            <LinkedInIcon sx={{ fontSize: 18 }} />
          </a>
          <a
            href="mailto:siddu19112007@gmail.com"
            aria-label="Email Siddu B R"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 no-underline transition-colors hover:border-violet-400/50 hover:bg-violet-500/15 hover:text-white"
          >
            <MailOutlineIcon sx={{ fontSize: 18 }} />
          </a>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-6xl border-t border-white/[0.05] pt-5 text-center text-xs text-slate-500">
        © {currentYear} Siddu B R. Built with React, Tailwind CSS, and GSAP.
      </div>
    </footer>
  );
}

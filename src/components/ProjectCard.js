import React, { useRef } from 'react';
import Chip from '@mui/material/Chip';
import LaunchIcon from '@mui/icons-material/Launch';
import GitHubIcon from '@mui/icons-material/GitHub';

/**
 * Reusable project showcase card with a 16:9 preview thumbnail and
 * 21st.dev-inspired cursor-reactive purple spotlight border.
 */
export default function ProjectCard({
  category,
  title,
  imageSrc,
  imageAlt,
  descriptionItems = [],
  technologies = [],
  highlights = [],
  liveDemoUrl,
  repositoryUrl,
}) {
  const cardRef = useRef(null);

  const handlePointerMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--card-mouse-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--card-mouse-y', `${e.clientY - rect.top}px`);
  };

  return (
    <article
      ref={cardRef}
      data-project-card
      onPointerMove={handlePointerMove}
      className="spotlight-card group flex h-full flex-col overflow-hidden rounded-2xl text-left"
    >
      {/* 16:9 Visual Preview */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-white/[0.08] bg-[#0d0d14]">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={imageAlt || `${title} preview`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-950/40 via-[#111118] to-[#0a0a0f] p-6 text-center">
            <span className="font-mono text-xs text-slate-400">
              Preview unavailable
            </span>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111118]/70 via-transparent to-transparent"
        />
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-violet-400">
          {category}
        </span>

        <h3 className="mt-1.5 text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
          {title}
        </h3>

        {/* Description */}
        <div className="mt-4">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Description
          </h4>
          <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-slate-300">
            {descriptionItems.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Verified Technologies */}
        <div className="mt-5">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Technologies Used
          </h4>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {technologies.map((tech) => (
              <Chip
                key={tech}
                label={tech}
                size="small"
                variant="outlined"
                sx={{
                  color: '#ddd6fe',
                  borderColor: 'rgba(139, 92, 246, 0.3)',
                  backgroundColor: 'rgba(139, 92, 246, 0.08)',
                  fontSize: '0.75rem',
                  fontWeight: 500,
                }}
              />
            ))}
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-5">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Highlights
          </h4>
          <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-slate-300">
            {highlights.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Action Buttons pinned to bottom for uniform card alignment */}
        <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
          {liveDemoUrl && (
            <a
              href={liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white no-underline transition-all duration-200 hover:bg-violet-500"
            >
              <span>Live Demo</span>
              <LaunchIcon sx={{ fontSize: 16 }} />
            </a>
          )}

          {repositoryUrl && (
            <a
              href={repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold text-slate-200 no-underline transition-all duration-200 hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-white"
            >
              <GitHubIcon sx={{ fontSize: 17 }} />
              <span>View Repository</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

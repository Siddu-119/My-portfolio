import React, { useRef } from 'react';
import Chip from '@mui/material/Chip';
import LaunchIcon from '@mui/icons-material/Launch';
import GitHubIcon from '@mui/icons-material/GitHub';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';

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
  demoVideoUrl,
  compact = false,
  animateAttr = 'featured',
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
      data-project-card={animateAttr}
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
      <div className={`flex flex-1 flex-col ${compact ? 'p-5' : 'p-6'}`}>
        <span className="font-mono text-[11px] font-medium uppercase tracking-widest text-violet-400">
          {category}
        </span>

        <h3
          className={`mt-1.5 font-bold tracking-tight text-slate-50 ${
            compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
          }`}
        >
          {title}
        </h3>

        {/* Description */}
        <div className={compact ? 'mt-3' : 'mt-4'}>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Description
          </h4>
          <ul
            className={`mt-2 list-disc space-y-1.5 pl-4 leading-relaxed text-slate-300 ${
              compact ? 'text-xs sm:text-sm' : 'text-sm'
            }`}
          >
            {descriptionItems.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Verified Technologies */}
        <div className={compact ? 'mt-4' : 'mt-5'}>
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
                  fontSize: '0.73rem',
                  fontWeight: 500,
                }}
              />
            ))}
          </div>
        </div>

        {/* Highlights */}
        {highlights.length > 0 && (
          <div className={compact ? 'mt-4' : 'mt-5'}>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Highlights
            </h4>
            <ul
              className={`mt-2 list-disc space-y-1.5 pl-4 leading-relaxed text-slate-300 ${
                compact ? 'text-xs sm:text-sm' : 'text-sm'
              }`}
            >
              {highlights.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Buttons pinned to bottom for uniform card alignment */}
        <div className="mt-auto flex flex-wrap gap-2.5 pt-6">
          {liveDemoUrl && (
            <a
              href={liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-w-[125px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2.5 text-sm font-semibold text-white no-underline transition-all duration-200 hover:bg-violet-500"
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
              className="inline-flex min-w-[125px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.03] px-3.5 py-2.5 text-sm font-semibold text-slate-200 no-underline transition-all duration-200 hover:border-violet-400/50 hover:bg-violet-500/10 hover:text-white"
            >
              <GitHubIcon sx={{ fontSize: 17 }} />
              <span>GitHub</span>
            </a>
          )}

          {demoVideoUrl && (
            <a
              href={demoVideoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-w-[125px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-violet-500/35 bg-violet-500/10 px-3.5 py-2.5 text-sm font-semibold text-violet-200 no-underline transition-all duration-200 hover:border-violet-400 hover:bg-violet-500/20 hover:text-white"
            >
              <PlayCircleOutlineIcon sx={{ fontSize: 17 }} />
              <span>Demo Video</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

import React, { useEffect } from 'react';
import Box from '@mui/material/Box';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const DEFAULT_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

const DEFAULT_SOCIALS = [
  {
    id: 'github',
    label: 'GitHub Profile',
    icon: <GitHubIcon fontSize="small" />,
    href: 'https://github.com/Siddu-119',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn Profile',
    icon: <LinkedInIcon fontSize="small" />,
    href: 'https://www.linkedin.com/in/siddu-b-r-b05210385',
  },
  {
    id: 'email',
    label: 'Send Email',
    icon: <MailOutlineIcon fontSize="small" />,
    href: 'mailto:siddu19112007@gmail.com',
  },
];

export default function Drawer({
  onSelect,
  activeSection = 'home',
  mobileOpen = false,
  onClose,
  profile = {
    name: 'Siddu B R',
    role: 'BE Student | Aspiring Software Developer',
    avatarUrl: '/ddi.jpg',
  },
  links = DEFAULT_LINKS,
  socials = DEFAULT_SOCIALS,
}) {
  const handleSelect = (id) => (e) => {
    e.preventDefault();
    if (onSelect) {
      onSelect(id);
    }
    window.history.pushState(null, '', `#${id}`);
    const section = document.querySelector(`[data-section="${id}"]`);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen && onClose) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, onClose]);

  return (
    <Box
      component="header"
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1300,
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        backgroundColor: 'rgba(10, 10, 15, 0.88)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={handleSelect('home')}
          className="group flex items-center gap-3 no-underline"
        >
          <Avatar
            src={profile.avatarUrl}
            alt={profile.name}
            imgProps={{
              loading: 'eager',
              decoding: 'async',
              style: { objectPosition: '49% 42%' },
            }}
            sx={{
              width: 36,
              height: 36,
              border: '1.5px solid rgba(139, 92, 246, 0.6)',
              transition: 'border-color 0.2s ease, transform 0.2s ease',
              '.group:hover &': {
                borderColor: '#a78bfa',
                transform: 'scale(1.04)',
              },
            }}
          />
          <div className="flex flex-col text-left">
            <Typography
              component="span"
              sx={{
                fontWeight: 700,
                fontSize: '0.95rem',
                color: '#f8fafc',
                letterSpacing: '-0.01em',
                lineHeight: 1.2,
              }}
            >
              {profile.name}
            </Typography>
            <Typography
              component="span"
              sx={{
                fontSize: '0.7rem',
                color: '#94a3b8',
                display: { xs: 'none', sm: 'block' },
                lineHeight: 1.2,
              }}
            >
              Software Developer
            </Typography>
          </div>
        </a>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={handleSelect(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium no-underline transition-colors duration-200 ${
                  isActive
                    ? 'bg-violet-500/15 text-violet-300'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-violet-400"
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Desktop Socials & Mobile Toggle */}
        <div className="flex items-center gap-1.5">
          <div className="hidden items-center gap-1 md:flex">
            {socials.map((s) => (
              <IconButton
                key={s.id}
                size="small"
                component="a"
                href={s.href}
                target={s.href?.startsWith('http') ? '_blank' : undefined}
                rel={s.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={s.label}
                sx={{
                  color: '#94a3b8',
                  border: '1px solid transparent',
                  borderRadius: '10px',
                  p: 1,
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    color: '#f8fafc',
                    backgroundColor: 'rgba(139, 92, 246, 0.14)',
                    borderColor: 'rgba(139, 92, 246, 0.35)',
                  },
                }}
              >
                {s.icon}
              </IconButton>
            ))}
          </div>

          <div className="md:hidden">
            <IconButton
              onClick={onClose}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              sx={{
                color: '#e2e8f0',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '10px',
                p: 0.9,
                '&:hover': {
                  backgroundColor: 'rgba(139, 92, 246, 0.14)',
                  borderColor: 'rgba(139, 92, 246, 0.4)',
                },
              }}
            >
              {mobileOpen ? <CloseIcon fontSize="small" /> : <MenuIcon fontSize="small" />}
            </IconButton>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <Box
          className="md:hidden"
          sx={{
            position: 'relative',
            zIndex: 1301,
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            backgroundColor: 'rgba(10, 10, 15, 0.98)',
            px: 2,
            py: 2,
          }}
        >
          <div className="flex flex-col gap-1">
            {links.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleSelect(item.id)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium no-underline transition-colors ${
                    isActive
                      ? 'bg-violet-500/20 text-violet-300'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="mt-3 flex items-center gap-2 border-t border-white/10 pt-3">
            {socials.map((s) => (
              <IconButton
                key={s.id}
                size="small"
                component="a"
                href={s.href}
                target={s.href?.startsWith('http') ? '_blank' : undefined}
                rel={s.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={s.label}
                sx={{
                  color: '#cbd5e1',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '10px',
                  p: 1,
                  '&:hover': {
                    color: '#ffffff',
                    borderColor: 'rgba(139, 92, 246, 0.45)',
                    backgroundColor: 'rgba(139, 92, 246, 0.15)',
                  },
                }}
              >
                {s.icon}
              </IconButton>
            ))}
          </div>
        </Box>
      )}
    </Box>
  );
}

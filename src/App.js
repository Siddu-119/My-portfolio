import React from 'react';
import { useTheme, useMediaQuery } from '@mui/material';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

import Drawer from './components/Drawer';
import About from './components/about';
import Home from './components/Home';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [activeSection, setActiveSection] = React.useState('home');
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const profileRole = 'BE Student | Aspiring Software Developer';

  // Refined dark-mode palette matching #0a0a0f + #8b5cf6 identity
  const appTheme = React.useMemo(
    () =>
      createTheme({
        palette: {
          mode: 'dark',
          primary: { main: '#8b5cf6' },
          secondary: { main: '#a78bfa' },
          background: {
            default: '#0a0a0f',
            paper: '#111118',
          },
          text: {
            primary: '#f8fafc',
            secondary: '#94a3b8',
          },
        },
        typography: {
          fontFamily:
            '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        },
      }),
    []
  );

  const scrollToSection = (sectionId) => {
    const section = document.querySelector(`[data-section="${sectionId}"]`);

    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }

    if (isMobile) {
      setMobileOpen(false);
    }
  };

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  React.useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.querySelector(
          `[data-section="${sections[i]}"]`
        );

        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />

      <div
        className="App flex min-h-screen flex-col"
        style={{
          backgroundColor: appTheme.palette.background.default,
        }}
      >
        {/* Top Glassmorphic Navigation Bar & Mobile Menu */}
        <Drawer
          onSelect={(id) => scrollToSection(id)}
          activeSection={activeSection}
          profile={{
            name: 'Siddu B R',
            role: profileRole,
            avatarUrl: '/ddi.jpg',
          }}
          mobileOpen={mobileOpen}
          onClose={handleDrawerToggle}
        />

        <main className="relative z-0 isolate w-full flex-1 pt-16">
          {/* Home / Hero Section */}
          <div id="home" data-section="home" className="scroll-mt-16">
            <Home />
          </div>

          {/* About & Skills Section */}
          <div id="about" data-section="about" className="scroll-mt-16">
            <About
              name="Siddu B R"
              role={profileRole}
              onContact={() => scrollToSection('contact')}
              onDownloadResume={() =>
                window.open('/Resume.pdf', '_blank', 'noopener,noreferrer')
              }
            />
          </div>

          {/* Projects Section */}
          <div id="projects" data-section="projects" className="scroll-mt-16">
            <Projects />
          </div>

          {/* Contact Section */}
          <div id="contact" data-section="contact" className="scroll-mt-16">
            <Contact
              isMenuOpen={mobileOpen}
              onPhone={() => {
                window.location.href = 'tel:+916364770595';
              }}
              onEmail={() => {
                window.location.href = 'mailto:siddu19112007@gmail.com';
              }}
              onLinkedIn={() =>
                window.open(
                  'https://www.linkedin.com/in/siddu-b-r-b05210385',
                  '_blank',
                  'noopener,noreferrer'
                )
              }
            />
          </div>
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;

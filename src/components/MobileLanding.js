import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Avatar from '@mui/material/Avatar';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import PhoneIcon from '@mui/icons-material/Phone';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import LocationOnIcon from '@mui/icons-material/LocationOn';

export default function MobileLanding() {
  const scrollToSection = (sectionId) => {
    const section = document.querySelector(`[data-section="${sectionId}"]`);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: '#0a0a0f',
        pt: 2,
        pb: 4,
      }}
    >
      <Container maxWidth="sm">
        <Card sx={{ mb: 3, borderRadius: 3, bgcolor: '#111118', border: '1px solid rgba(255,255,255,0.08)' }}>
          <CardContent sx={{ textAlign: 'center', py: 4 }}>
            <Avatar
              src="/ddi.jpg"
              alt="Siddu B R"
              imgProps={{ loading: 'eager', decoding: 'async' }}
              sx={{
                width: 140,
                height: 140,
                mx: 'auto',
                mb: 3,
                border: '3px solid #8b5cf6',
                objectFit: 'cover',
              }}
            />
            <Typography variant="h4" sx={{ fontWeight: 800, color: '#f8fafc', mb: 1 }}>
              Siddu B R
            </Typography>
            <Typography variant="subtitle1" sx={{ color: '#a78bfa', mb: 2 }}>
              BE Student | Aspiring Software Developer
            </Typography>
            <Typography variant="body2" sx={{ color: '#94a3b8', mb: 3 }}>
              Building responsive web interfaces and practical software applications with React.js, Java, Spring Boot, Python, and MySQL.
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                onClick={() => scrollToSection('contact')}
                sx={{ bgcolor: '#8b5cf6', '&:hover': { bgcolor: '#7c3aed' } }}
              >
                Contact Me
              </Button>
              <Button
                variant="outlined"
                onClick={() => scrollToSection('projects')}
                sx={{ borderColor: '#8b5cf6', color: '#c4b5fd' }}
              >
                View Projects
              </Button>
            </Box>
          </CardContent>
        </Card>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={6}>
            <Card sx={{ borderRadius: 2, height: '100%', bgcolor: '#111118' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <LocationOnIcon sx={{ fontSize: 32, color: '#8b5cf6', mb: 1 }} />
                <Typography variant="body2" color="text.secondary">
                  Tumkur, Karnataka, India.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6}>
            <Card sx={{ borderRadius: 2, height: '100%', bgcolor: '#111118' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <PhoneIcon sx={{ fontSize: 32, color: '#8b5cf6', mb: 1 }} />
                <Typography variant="body2" color="text.secondary">
                  +91 6364770595
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        <Card sx={{ borderRadius: 3, mb: 3, bgcolor: '#111118' }}>
          <CardContent sx={{ py: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, textAlign: 'center' }}>
              Connect With Me
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
              <Button
                component="a"
                href="https://github.com/Siddu-119"
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                startIcon={<GitHubIcon />}
              >
                GitHub
              </Button>
              <Button
                component="a"
                href="https://www.linkedin.com/in/siddu-b-r-b05210385"
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                startIcon={<LinkedInIcon />}
              >
                LinkedIn
              </Button>
              <Button
                component="a"
                href="mailto:siddu19112007@gmail.com"
                variant="outlined"
                startIcon={<MailOutlineIcon />}
              >
                Email
              </Button>
            </Box>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, bgcolor: '#111118', border: '1px solid rgba(139,92,246,0.3)' }}>
          <CardContent sx={{ py: 3, textAlign: 'center' }}>
            <WhatsAppIcon sx={{ fontSize: 40, mb: 1, color: '#8b5cf6' }} />
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Quick Chat on WhatsApp
            </Typography>
            <Button
              component="a"
              href="https://wa.me/916364770595"
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              sx={{ bgcolor: '#8b5cf6', '&:hover': { bgcolor: '#7c3aed' } }}
            >
              Start Chat
            </Button>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}

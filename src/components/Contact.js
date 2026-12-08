import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Fab from '@mui/material/Fab';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';

const TEXT_FIELD_SX = {
  '& .MuiOutlinedInput-root': {
    backgroundColor: 'rgba(10, 10, 15, 0.7)',
    borderRadius: '12px',
    color: '#f8fafc',
    '& fieldset': {
      borderColor: 'rgba(255, 255, 255, 0.12)',
    },
    '&:hover fieldset': {
      borderColor: 'rgba(139, 92, 246, 0.45)',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#8b5cf6',
    },
  },
  '& .MuiInputLabel-root': {
    color: '#94a3b8',
    '&.Mui-focused': {
      color: '#a78bfa',
    },
  },
};

export default function Contact({ onPhone, onEmail, isMenuOpen = false }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });
  const [mapType, setMapType] = useState('m');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.subject ||
      !formData.message
    ) {
      setSnackbar({
        open: true,
        message: 'Please fill in all fields',
        severity: 'error',
      });
      return;
    }

    if (!formData.email.includes('@')) {
      setSnackbar({
        open: true,
        message: 'Please enter a valid email address',
        severity: 'error',
      });
      return;
    }

    setLoading(true);

    try {
      const emailData = {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        to: 'siddu19112007@gmail.com',
      };

      const response = await fetch('https://formspree.io/f/xayzqkqp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(emailData),
      });

      if (response.ok) {
        setSnackbar({
          open: true,
          message: "Message sent successfully! I'll get back to you soon.",
          severity: 'success',
        });

        setFormData({
          name: '',
          email: '',
          subject: '',
          message: '',
        });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);

      setSnackbar({
        open: true,
        message:
          'Failed to send message. Please try again later or contact me directly at siddu19112007@gmail.com',
        severity: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  return (
    <section className="relative border-t border-white/[0.06] bg-[#0a0a0f] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-violet-400">
            Get In Touch
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-50 sm:text-3xl">
            Contact
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-400 sm:text-base">
            Have a question, project idea, or opportunity? Feel free to reach
            out directly or send a message below.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Column - Contact Information & City-Level Map */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#111118]/90 p-6 text-left shadow-xl">
            <div className="space-y-5">
              {/* Location (privacy-safe city/state only) */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                  <LocationOnIcon fontSize="small" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-100">
                    Location
                  </h3>
                  <p className="mt-0.5 text-sm text-slate-400">
                    Gubbi, Tumakuru, Karnataka, India.
                  </p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                  <EmailIcon fontSize="small" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-100">
                    Email
                  </h3>
                  <a
                    href="mailto:siddu19112007@gmail.com"
                    onClick={(e) => {
                      if (onEmail) {
                        e.preventDefault();
                        onEmail();
                      }
                    }}
                    className="mt-0.5 inline-block break-all text-sm text-violet-300 no-underline transition-colors hover:text-violet-200 hover:underline"
                  >
                    siddu19112007@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                  <PhoneIcon fontSize="small" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-100">Call</h3>
                  <a
                    href="tel:+916364770595"
                    onClick={(e) => {
                      if (onPhone) {
                        e.preventDefault();
                        onPhone();
                      }
                    }}
                    className="mt-0.5 inline-block text-sm text-slate-300 no-underline transition-colors hover:text-violet-300"
                  >
                    +91 6364770595
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                  <WhatsAppIcon fontSize="small" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-100">
                    WhatsApp
                  </h3>
                  <a
                    href="https://wa.me/916364770595"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex items-center gap-1 text-sm text-violet-300 no-underline transition-colors hover:text-violet-200 hover:underline"
                  >
                    <span>Message on WhatsApp</span>
                    <OpenInNewIcon sx={{ fontSize: 14 }} />
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded Map (Broader taluk/district view: Gubbi, Tumakuru, Karnataka, India) */}
            <div className="mt-6">
              <div className="h-56 w-full overflow-hidden rounded-xl border border-violet-500/25 bg-[#0a0a0f] sm:h-64">
                <iframe
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                    display: isMenuOpen ? 'none' : 'block',
                  }}
                  allowFullScreen=""
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Gubbi, Tumakuru, Karnataka, India"
                  src={`https://www.google.com/maps?q=Gubbi,+Tumakuru,+Karnataka,+India&z=12&t=${mapType}&output=embed`}
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  {[
                    { code: 'm', label: 'Map' },
                    { code: 'k', label: 'Satellite' },
                    { code: 'h', label: 'Hybrid' },
                  ].map((option) => (
                    <Button
                      key={option.code}
                      size="small"
                      variant={mapType === option.code ? 'contained' : 'outlined'}
                      onClick={() => setMapType(option.code)}
                      sx={{
                        minWidth: 'auto',
                        px: 1.5,
                        py: 0.4,
                        fontSize: '0.75rem',
                        textTransform: 'none',
                        borderRadius: '8px',
                        ...(mapType === option.code
                          ? {
                              bgcolor: '#8b5cf6',
                              color: '#ffffff',
                              '&:hover': { bgcolor: '#7c3aed' },
                            }
                          : {
                              borderColor: 'rgba(255,255,255,0.14)',
                              color: '#cbd5e1',
                              '&:hover': {
                                borderColor: 'rgba(139, 92, 246, 0.5)',
                                bgcolor: 'rgba(139, 92, 246, 0.1)',
                              },
                            }),
                      }}
                    >
                      {option.label}
                    </Button>
                  ))}
                </div>

                <a
                  href="https://www.google.com/maps?q=Gubbi,+Tumakuru,+Karnataka,+India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-violet-300 no-underline hover:text-violet-200 hover:underline"
                >
                  <span>Open in Google Maps</span>
                  <OpenInNewIcon sx={{ fontSize: 13 }} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#111118]/90 p-6 text-left shadow-xl">
            <h3 className="text-lg font-bold text-slate-100">Send a Message</h3>
            <p className="mt-1 text-sm text-slate-400">
              Fill out the form and I will respond as soon as possible.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <TextField
                fullWidth
                label="Your Name"
                variant="outlined"
                size="medium"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                sx={TEXT_FIELD_SX}
              />

              <TextField
                fullWidth
                label="Your Email"
                variant="outlined"
                size="medium"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                sx={TEXT_FIELD_SX}
              />

              <TextField
                fullWidth
                label="Subject"
                variant="outlined"
                size="medium"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                required
                sx={TEXT_FIELD_SX}
              />

              <TextField
                fullWidth
                label="Message"
                variant="outlined"
                size="medium"
                multiline
                rows={5}
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                required
                sx={TEXT_FIELD_SX}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                disabled={loading}
                sx={{
                  mt: 1,
                  py: 1.4,
                  borderRadius: '12px',
                  textTransform: 'none',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  background: 'linear-gradient(90deg, #7c3aed 0%, #8b5cf6 100%)',
                  boxShadow: '0 10px 24px -8px rgba(139, 92, 246, 0.5)',
                  '&:hover': {
                    background: 'linear-gradient(90deg, #6d28d9 0%, #7c3aed 100%)',
                  },
                }}
              >
                {loading ? (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CircularProgress size={20} color="inherit" />
                    <span>Sending...</span>
                  </Box>
                ) : (
                  'Send Message'
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <Fab
        aria-label="Scroll back to top"
        size="small"
        onClick={scrollToTop}
        sx={{
          position: 'fixed',
          bottom: 20,
          right: 20,
          zIndex: 1100,
          bgcolor: '#8b5cf6',
          color: '#ffffff',
          boxShadow: '0 8px 24px rgba(139, 92, 246, 0.35)',
          '&:hover': {
            bgcolor: '#7c3aed',
          },
        }}
      >
        <KeyboardArrowUpIcon />
      </Fab>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </section>
  );
}

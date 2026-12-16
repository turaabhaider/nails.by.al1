import { useState, useEffect, useCallback, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Menu,
  X,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  MessageCircle,
  ShieldCheck,
  Maximize2
} from 'lucide-react';

interface NailDesignItem {
  id: string;
  label: string;
  title: string;
  aspect: 'tall' | 'wide' | 'square';
  image: string;
  fallback: string;
  postUrl: string;
}

interface PolicyStep {
  number: string;
  title: string;
  description: string;
}

const INSTAGRAM_URL = 'https://www.instagram.com/nails.by.al1/';

// Visual inspiration tiles using curated nail photography; replace with verified @nails.by.al1 assets/post URLs as available
const FEATURED_SETS: NailDesignItem[] = [
  {
    id: 'feat-1',
    label: 'French Tip Inspiration',
    title: 'Refined French Tip Set',
    aspect: 'tall',
    image:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1000&q=85',
    fallback:
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1000&q=85',
    postUrl: INSTAGRAM_URL
  },
  {
    id: 'feat-2',
    label: 'Pink Nail Inspiration',
    title: 'Soft Blush Manicure Set',
    aspect: 'tall',
    image:
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1000&q=85',
    fallback:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1000&q=85',
    postUrl: INSTAGRAM_URL
  },
  {
    id: 'feat-3',
    label: 'Detailed Nail Art Inspiration',
    title: 'Sculpted & Embellished Set',
    aspect: 'tall',
    image:
      'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=1000&q=85',
    fallback:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1000&q=85',
    postUrl: INSTAGRAM_URL
  },
  {
    id: 'feat-4',
    label: 'Nude & Neutral Inspiration',
    title: 'Champagne & Sheer Finish',
    aspect: 'tall',
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=85',
    fallback:
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1000&q=85',
    postUrl: INSTAGRAM_URL
  }
];

const GALLERY_PHOTOS: NailDesignItem[] = [
  {
    id: 'gal-1',
    label: 'Close-up & Detail',
    title: 'Precision Tip & Gloss Finish',
    aspect: 'tall',
    image:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1100&q=85',
    fallback:
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1100&q=85',
    postUrl: INSTAGRAM_URL
  },
  {
    id: 'gal-2',
    label: 'Full-Hand Set',
    title: 'Editorial Blush & Neutral Look',
    aspect: 'square',
    image:
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1100&q=85',
    fallback:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1100&q=85',
    postUrl: INSTAGRAM_URL
  },
  {
    id: 'gal-3',
    label: 'Artistic Accent',
    title: 'Textured & Decorative Nail Styling',
    aspect: 'wide',
    image:
      'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=1100&q=85',
    fallback:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1100&q=85',
    postUrl: INSTAGRAM_URL
  },
  {
    id: 'gal-4',
    label: 'Occasion Ready',
    title: 'Soft Champagne & Rose Tone Set',
    aspect: 'tall',
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1100&q=85',
    fallback:
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1100&q=85',
    postUrl: INSTAGRAM_URL
  },
  {
    id: 'gal-5',
    label: 'Angle Study',
    title: 'Clean Cuticle & Shaping Profile',
    aspect: 'square',
    image:
      'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=1100&q=85',
    fallback:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1100&q=85',
    postUrl: INSTAGRAM_URL
  },
  {
    id: 'gal-6',
    label: 'Color Harmony',
    title: 'Warm Editorial Manicure Palette',
    aspect: 'wide',
    image:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1100&q=85',
    fallback:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1100&q=85',
    postUrl: INSTAGRAM_URL
  }
];

const INSTAGRAM_GRID_ITEMS: NailDesignItem[] = [
  {
    id: 'ig-post-1',
    label: 'Pink & French',
    title: 'Soft Pink & Classic Tip Look',
    aspect: 'square',
    image:
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85',
    fallback:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85',
    postUrl: INSTAGRAM_URL
  },
  {
    id: 'ig-post-2',
    label: 'French Tips',
    title: 'Crisp French Edge Styling',
    aspect: 'square',
    image:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85',
    fallback:
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85',
    postUrl: INSTAGRAM_URL
  },
  {
    id: 'ig-post-3',
    label: 'Detailed Art',
    title: 'Ornamental Nail Accents',
    aspect: 'square',
    image:
      'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=85',
    fallback:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85',
    postUrl: INSTAGRAM_URL
  },
  {
    id: 'ig-post-4',
    label: 'Champagne Tone',
    title: 'Warm Neutral Manicure',
    aspect: 'square',
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85',
    fallback:
      'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=85',
    postUrl: INSTAGRAM_URL
  },
  {
    id: 'ig-post-5',
    label: 'Creative Pattern',
    title: 'Editorial Shaping & Finish',
    aspect: 'square',
    image:
      'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=900&q=85',
    fallback:
      'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85',
    postUrl: INSTAGRAM_URL
  },
  {
    id: 'ig-post-6',
    label: 'Recent Set',
    title: 'Houston Nail Artistry Showcase',
    aspect: 'square',
    image:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=85',
    fallback:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85',
    postUrl: INSTAGRAM_URL
  }
];

const BOOKING_POLICIES: PolicyStep[] = [
  {
    number: '01',
    title: 'Read the Booking Policy',
    description: 'Read the booking policy before requesting an appointment.'
  },
  {
    number: '02',
    title: '$15 Deposit Required',
    description: 'A $15 deposit is required.'
  },
  {
    number: '03',
    title: 'Book via Instagram DM',
    description: 'Contact Ali through Instagram DM to book.'
  }
];

function InstagramIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lightboxList, setLightboxList] = useState<NailDesignItem[] | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    document.title = 'Nails By Ali (@nails.by.al1) | Nail Artist in Houston, TX 77048';

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      'content',
      'Nails By Ali (@nails.by.al1) is an independent nail artist in Houston, TX 77048 specializing in creative nail designs and detailed nail sets. Book via Instagram DM ($15 deposit required).'
    );

    const fontId = 'nails-by-ali-fonts';
    if (!document.getElementById(fontId)) {
      const link = document.createElement('link');
      link.id = fontId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,400;1,600&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 44);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIdx(null);
        setLightboxList(null);
        setMobileOpen(false);
      }
      if (lightboxIdx !== null && lightboxList && lightboxList.length > 0) {
        if (e.key === 'ArrowRight') {
          setLightboxIdx((prev) => (prev === null ? 0 : (prev + 1) % lightboxList.length));
        } else if (e.key === 'ArrowLeft') {
          setLightboxIdx((prev) =>
            prev === null ? 0 : (prev - 1 + lightboxList.length) % lightboxList.length
          );
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIdx, lightboxList]);

  const openLightbox = (list: NailDesignItem[], index: number) => {
    setLightboxList(list);
    setLightboxIdx(index);
  };

  const closeLightbox = () => {
    setLightboxIdx(null);
    setLightboxList(null);
  };

  const scrollToSection = useCallback((e: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      const y = targetId === 'home' ? 0 : el.getBoundingClientRect().top + window.pageYOffset - 76;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  }, []);

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About Ali', id: 'about-ali' },
    { label: 'Nail Gallery', id: 'nail-gallery' },
    { label: 'Nail Sets', id: 'nail-sets' },
    { label: 'Instagram', id: 'instagram' },
    { label: 'Booking Policy', id: 'booking-policy' }
  ];

  const activePhoto =
    lightboxIdx !== null && lightboxList ? lightboxList[lightboxIdx] : null;

  return (
    <div
      className="min-h-screen bg-[#FFFDF9] text-[#302522] selection:bg-[#D8BDB5] selection:text-[#302522]"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      <style>{`
        .font-editorial {
          font-family: 'Cormorant Garamond', 'Playfair Display', Georgia, serif;
        }
        .font-heading-serif {
          font-family: 'Playfair Display', 'Cormorant Garamond', Georgia, serif;
        }
      `}</style>

      {/* =====================================================================
          3. STICKY NAVIGATION BAR (TRANSPARENT -> SOFT IVORY ON SCROLL)
         ===================================================================== */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FFFDF9]/95 backdrop-blur-md text-[#302522] border-b border-[#E8D6C5] py-3.5 shadow-[0_6px_24px_rgba(48,37,34,0.06)]'
            : 'bg-transparent text-[#FFFFFF] py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
          {/* Left: Custom Nails By Ali Wordmark */}
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, 'home')}
            className="flex flex-col leading-none focus:outline-none group"
          >
            <span className="font-editorial italic text-2xl sm:text-[1.85rem] font-semibold tracking-wide">
              Nails By Ali
            </span>
            <span
              className={`text-[9px] font-medium tracking-[0.26em] uppercase mt-0.5 transition-colors ${
                scrolled ? 'text-[#B89A72]' : 'text-[#E8D6C5]'
              }`}
            >
              @NAILS.BY.AL1
            </span>
          </a>

          {/* Center: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => scrollToSection(e, link.id)}
                className={`text-sm font-medium transition-colors hover:text-[#B89A72] ${
                  scrolled ? 'text-[#302522]/85' : 'text-[#FFFFFF]/90'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Book Appointment Button + Mobile Menu Button */}
          <div className="flex items-center gap-2.5">
            <a
              href="#booking"
              onClick={(e) => scrollToSection(e, 'booking')}
              className={`hidden sm:inline-flex items-center gap-2 text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full border transition-all duration-200 ${
                scrolled
                  ? 'bg-[#302522] text-[#FFFDF9] border-[#302522] hover:bg-[#493833]'
                  : 'bg-[#FFFDF9]/95 text-[#302522] border-[#E8D6C5] hover:bg-[#F6E8E8]'
              }`}
            >
              <span>Book Appointment</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open Navigation Menu"
              className={`lg:hidden p-2.5 rounded-full border transition-colors ${
                scrolled
                  ? 'border-[#E8D6C5] text-[#302522] hover:bg-[#F6E8E8]'
                  : 'border-[#FFFFFF]/35 text-[#FFFFFF] hover:bg-[#FFFFFF]/10'
              }`}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Minimal Slide-Out Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#302522]/50 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="relative z-10 w-full max-w-xs bg-[#FFFDF9] text-[#302522] h-full p-6 flex flex-col justify-between border-l border-[#E8D6C5]"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#E8D6C5]">
                  <div>
                    <p className="font-editorial italic text-2xl font-semibold text-[#302522]">
                      Nails By Ali
                    </p>
                    <p className="text-[10px] tracking-[0.24em] text-[#B89A72] uppercase">
                      HOUSTON, TX 77048
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close Menu"
                    className="p-2 rounded-full bg-[#F6E8E8] text-[#302522] hover:bg-[#E8D6C5]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile Navigation">
                  {navLinks.map((link) => (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(e) => scrollToSection(e, link.id)}
                      className="flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium text-[#302522] hover:bg-[#F6E8E8] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#B89A72]" />
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-[#E8D6C5] space-y-4">
                <div className="bg-[#F6E8E8]/80 rounded-2xl p-4 text-xs text-[#302522] space-y-1 border border-[#E8D6C5]">
                  <p className="font-semibold">Houston, TX 77048</p>
                  <p className="text-[#302522]/75">$15 deposit required · Instagram DM booking</p>
                </div>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#302522] hover:bg-[#493833] text-[#FFFDF9] text-sm font-medium py-3.5 rounded-full transition-colors"
                >
                  <InstagramIcon className="w-4 h-4 text-[#E8D6C5]" />
                  <span>Book Through Instagram</span>
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          4. HERO SECTION — LUXURY BEAUTY EDITORIAL
         ===================================================================== */}
      <section
        id="home"
        className="relative min-h-screen flex items-end pb-14 sm:pb-20 pt-28 overflow-hidden bg-[#302522]"
      >
        <motion.img
          initial={{ scale: 1.06, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1800&q=88"
          alt="Manicured hands showcasing elegant nail artistry and refined finish"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#302522]/90 via-[#302522]/45 to-[#302522]/30"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl space-y-5 text-[#FFFFFF]"
            >
              <p className="text-xs font-medium tracking-[0.28em] text-[#E8D6C5] uppercase">
                NAILS BY ALI · HOUSTON, TEXAS
              </p>

              <h1 className="font-heading-serif text-4xl sm:text-6xl lg:text-[4.35rem] font-normal leading-[1.04] tracking-tight">
                YOUR NAILS.
                <span className="block font-editorial italic text-[#F6E8E8]">YOUR ART.</span>
                <span className="block text-[#E8D6C5]">YOUR STATEMENT.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#FFFDF9]/90 max-w-xl leading-relaxed">
                Beautiful details, creative designs, and nail artistry made to express your personal style.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href="#nail-sets"
                  onClick={(e) => scrollToSection(e, 'nail-sets')}
                  className="inline-flex items-center gap-2 bg-[#FFFDF9] hover:bg-[#F6E8E8] text-[#302522] text-sm font-medium px-7 py-3.5 rounded-full transition-colors"
                >
                  <span>Explore Nail Designs</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B89A72]" />
                </a>

                <a
                  href="#booking"
                  onClick={(e) => scrollToSection(e, 'booking')}
                  className="inline-flex items-center gap-2 bg-[#302522]/65 hover:bg-[#302522]/85 backdrop-blur-xs text-[#FFFFFF] border border-[#E8D6C5]/50 text-sm font-medium px-7 py-3.5 rounded-full transition-colors"
                >
                  <span>Book Your Appointment</span>
                </a>
              </div>
            </motion.div>

            {/* Elegant Instagram Indicator */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 self-start lg:self-end bg-[#FFFDF9]/12 hover:bg-[#FFFDF9]/20 backdrop-blur-xs border border-[#E8D6C5]/40 text-[#FFFDF9] px-4 py-2.5 rounded-full text-xs tracking-[0.2em] uppercase transition-colors"
            >
              <InstagramIcon className="w-4 h-4 text-[#E8D6C5]" />
              <span>@NAILS.BY.AL1</span>
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. FEATURED NAIL DESIGNS ("ART THAT'S MADE TO BE SEEN.")
         ===================================================================== */}
      <section id="nail-sets" className="py-20 sm:py-28 bg-[#FFFDF9]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2.5">
              <p className="text-xs font-medium tracking-[0.26em] text-[#B89A72] uppercase">
                FEATURED NAIL SETS
              </p>
              <h2 className="font-heading-serif text-3xl sm:text-5xl font-normal text-[#302522] leading-[1.08]">
                ART THAT&apos;S MADE TO BE SEEN.
              </h2>
            </div>
            <p className="text-sm text-[#302522]/70 max-w-sm">
              Tap any set to view enlarged photography. Inspiration examples shown alongside work on @nails.by.al1.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_SETS.map((set, index) => (
              <button
                key={set.id}
                type="button"
                onClick={() => openLightbox(FEATURED_SETS, index)}
                className="group relative aspect-[3/4] rounded-3xl overflow-hidden bg-[#F6E8E8] border border-[#E8D6C5] text-left focus:outline-none focus:ring-2 focus:ring-[#B89A72]"
              >
                <img
                  src={set.image}
                  alt={set.title}
                  loading="lazy"
                  onError={(e) => {
                    if (e.currentTarget.src !== set.fallback) {
                      e.currentTarget.src = set.fallback;
                    }
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#302522]/80 via-[#302522]/15 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#FFFDF9]/90 text-[#302522] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
                <div className="absolute bottom-5 left-5 right-5 text-[#FFFFFF]">
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#E8D6C5]">
                    {set.label}
                  </p>
                  <h3 className="font-editorial text-xl font-semibold mt-0.5">{set.title}</h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. NAIL ART GALLERY — MASONRY PORTFOLIO ("THE ART IS IN THE DETAILS.")
         ===================================================================== */}
      <section id="nail-gallery" className="py-20 sm:py-28 bg-[#F6E8E8]/65 border-y border-[#E8D6C5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12 space-y-2.5">
            <p className="text-xs font-medium tracking-[0.26em] text-[#B89A72] uppercase">
              PORTFOLIO GALLERY
            </p>
            <h2 className="font-heading-serif text-3xl sm:text-5xl font-normal text-[#302522] leading-[1.08]">
              THE ART IS IN THE DETAILS.
            </h2>
            <p className="text-sm sm:text-base text-[#302522]/75 leading-relaxed">
              Close-up details, full-hand sets, shaping angles, and editorial nail inspiration in Houston, TX 77048.
            </p>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {GALLERY_PHOTOS.map((photo, idx) => {
              const aspectClass =
                photo.aspect === 'tall'
                  ? 'aspect-[3/4]'
                  : photo.aspect === 'wide'
                  ? 'aspect-[4/3]'
                  : 'aspect-square';

              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => openLightbox(GALLERY_PHOTOS, idx)}
                  className={`group relative w-full ${aspectClass} rounded-3xl overflow-hidden bg-[#FFFDF9] border border-[#E8D6C5] text-left break-inside-avoid block focus:outline-none focus:ring-2 focus:ring-[#B89A72]`}
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    loading="lazy"
                    onError={(e) => {
                      if (e.currentTarget.src !== photo.fallback) {
                        e.currentTarget.src = photo.fallback;
                      }
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#302522]/78 via-transparent to-transparent opacity-85 group-hover:opacity-100 transition-opacity"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-4 left-5 right-5 text-[#FFFFFF]">
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#E8D6C5]">
                      {photo.label}
                    </p>
                    <p className="font-editorial text-lg font-semibold mt-0.5">{photo.title}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          7. ABOUT ALI (SOFT BLUSH EDITORIAL INTRODUCTION)
         ===================================================================== */}
      <section id="about-ali" className="py-20 sm:py-28 bg-[#F6E8E8]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden bg-[#FFFDF9] border border-[#E8D6C5] aspect-[4/4.4] shadow-[0_18px_42px_rgba(48,37,34,0.08)]">
                <img
                  src="https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=85"
                  alt="Nails By Ali editorial manicure styling in Houston"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium tracking-[0.26em] text-[#B89A72] uppercase">
                INDEPENDENT NAIL ARTIST · HOUSTON, TX 77048
              </p>

              <h2 className="font-heading-serif text-3xl sm:text-5xl font-normal text-[#302522] leading-[1.08]">
                CREATIVE NAILS.
                <span className="block font-editorial italic text-[#302522]/85 mt-1">
                  PERSONAL EXPRESSION.
                </span>
              </h2>

              <p className="text-base sm:text-lg text-[#302522]/85 leading-relaxed">
                Welcome to Nails By Ali, where nail designs become a form of personal expression. Explore creative nail inspiration, detailed artistry, and beautiful sets designed to make every detail stand out.
              </p>

              <div className="pt-2">
                <a
                  href="#booking"
                  onClick={(e) => scrollToSection(e, 'booking')}
                  className="inline-flex items-center gap-2 bg-[#302522] hover:bg-[#493833] text-[#FFFDF9] text-sm font-medium px-7 py-3.5 rounded-full transition-colors"
                >
                  <span>Book Appointment</span>
                  <ArrowUpRight className="w-4 h-4 text-[#E8D6C5]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          8. INSTAGRAM PROFILE & 3-COLUMN GRID (@NAILS.BY.AL1)
         ===================================================================== */}
      <section id="instagram" className="py-20 sm:py-28 bg-[#FFFDF9] border-t border-[#E8D6C5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12 space-y-2.5">
            <p className="text-xs font-medium tracking-[0.26em] text-[#B89A72] uppercase">
              INSTAGRAM PORTFOLIO
            </p>
            <h2 className="font-heading-serif text-3xl sm:text-5xl font-normal text-[#302522] leading-[1.08]">
              FOLLOW THE ART ON INSTAGRAM.
            </h2>
            <p className="text-sm sm:text-base text-[#302522]/75">
              Discover the latest nail sets, creative inspiration, and updates from Nails By Ali.
            </p>
          </div>

          {/* Instagram Profile Card */}
          <div className="bg-[#F6E8E8]/55 border border-[#E8D6C5] rounded-3xl p-6 sm:p-8 mb-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#B89A72] bg-[#FFFDF9] shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=400&q=85"
                    alt="Nails By Ali profile avatar"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-semibold text-base sm:text-lg text-[#302522]">
                      nails.by.al1
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#E8D6C5]/70 text-[#302522]">
                      Nail Artist
                    </span>
                  </div>
                  <p className="font-editorial text-xl font-semibold text-[#302522]">
                    Nails By Ali
                  </p>
                  <p className="text-xs sm:text-sm text-[#302522]/75">
                    Houston, TX 77048 · Creative nail designs &amp; detailed nail sets · $15 deposit via DM
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row sm:items-center gap-6">
                <div className="flex items-center gap-6 text-left">
                  <div>
                    <p className="font-semibold text-base sm:text-lg text-[#302522]">182</p>
                    <p className="text-xs text-[#302522]/65">Posts</p>
                  </div>
                  <div>
                    <p className="font-semibold text-base sm:text-lg text-[#302522]">1,064</p>
                    <p className="text-xs text-[#302522]/65">Followers</p>
                  </div>
                  <div>
                    <p className="font-semibold text-base sm:text-lg text-[#302522]">614</p>
                    <p className="text-xs text-[#302522]/65">Following</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#302522] hover:bg-[#493833] text-[#FFFDF9] text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors"
                  >
                    <InstagramIcon className="w-3.5 h-3.5 text-[#E8D6C5]" />
                    <span>Follow</span>
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#FFFDF9] hover:bg-[#E8D6C5]/50 text-[#302522] border border-[#E8D6C5] text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#B89A72]" />
                    <span>Message</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 3-Column Instagram-Style Showcase Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {INSTAGRAM_GRID_ITEMS.map((post) => (
              <a
                key={post.id}
                href={post.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square rounded-3xl overflow-hidden bg-[#F6E8E8] border border-[#E8D6C5]"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  loading="lazy"
                  onError={(e) => {
                    if (e.currentTarget.src !== post.fallback) {
                      e.currentTarget.src = post.fallback;
                    }
                  }}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  className="absolute inset-0 bg-[#302522]/60 opacity-0 group-hover:opacity-100 transition-opacity p-5 flex flex-col justify-between text-[#FFFFFF]"
                >
                  <div className="flex justify-end">
                    <span className="w-8 h-8 rounded-full bg-[#FFFDF9]/20 flex items-center justify-center">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-[0.22em] uppercase text-[#E8D6C5]">
                      {post.label}
                    </p>
                    <p className="font-editorial text-lg font-semibold mt-0.5">{post.title}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-10 text-center">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#302522] hover:bg-[#493833] text-[#FFFDF9] text-sm font-medium px-7 py-3.5 rounded-full transition-colors"
            >
              <InstagramIcon className="w-4 h-4 text-[#E8D6C5]" />
              <span>FOLLOW @NAILS.BY.AL1</span>
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          11. CUSTOMER EXPERIENCE ("EVERY DETAIL MATTERS.")
         ===================================================================== */}
      <section className="py-20 sm:py-28 bg-[#F6E8E8]/50 border-t border-[#E8D6C5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-medium tracking-[0.26em] text-[#B89A72] uppercase">
                THE ARTISTRY EXPERIENCE
              </p>
              <h2 className="font-heading-serif text-3xl sm:text-5xl font-normal text-[#302522] leading-[1.08]">
                EVERY DETAIL MATTERS.
              </h2>
              <p className="text-sm sm:text-base text-[#302522]/80 leading-relaxed">
                From thoughtful nail preparation and design inspiration to fine finishing touches on every set, each appointment centers on care, precision, and personal style.
              </p>
              <ul className="space-y-2.5 text-sm text-[#302522]/85 pt-1">
                <li className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#B89A72] shrink-0" />
                  <span>Careful nail preparation &amp; clean finishing</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#B89A72] shrink-0" />
                  <span>Tailored design inspiration &amp; detailed accents</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-[#B89A72] shrink-0" />
                  <span>Personal one-on-one artistry in Houston, TX 77048</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-5">
              <div className="rounded-3xl overflow-hidden bg-[#FFFDF9] border border-[#E8D6C5] aspect-[3/4]">
                <img
                  src="https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=85"
                  alt="Artistic nail design details"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-3xl overflow-hidden bg-[#FFFDF9] border border-[#E8D6C5] aspect-[3/4] mt-6 sm:mt-10">
                <img
                  src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85"
                  alt="Finished neutral and champagne nail set"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          9. BOOKING SECTION ("READY FOR YOUR NEXT NAIL SET?")
         ===================================================================== */}
      <section id="booking" className="py-20 sm:py-28 bg-[#FFFDF9] border-t border-[#E8D6C5]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center space-y-6">
          <p className="text-xs font-medium tracking-[0.26em] text-[#B89A72] uppercase">
            APPOINTMENT INQUIRIES · INSTAGRAM DM
          </p>
          <h2 className="font-heading-serif text-3xl sm:text-5xl font-normal text-[#302522] leading-[1.08]">
            READY FOR YOUR NEXT NAIL SET?
          </h2>
          <p className="text-base sm:text-lg text-[#302522]/80 max-w-2xl mx-auto leading-relaxed">
            Let&apos;s create a nail look you&apos;ll love. Send a direct message to Nails By Ali to discuss your appointment.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#302522] hover:bg-[#493833] text-[#FFFDF9] text-xs sm:text-sm font-medium tracking-wider uppercase px-7 py-4 rounded-full transition-colors"
            >
              <InstagramIcon className="w-4 h-4 text-[#E8D6C5]" />
              <span>BOOK THROUGH INSTAGRAM</span>
            </a>

            <a
              href="#booking-policy"
              onClick={(e) => scrollToSection(e, 'booking-policy')}
              className="inline-flex items-center gap-2 bg-[#F6E8E8] hover:bg-[#E8D6C5]/60 text-[#302522] border border-[#E8D6C5] text-xs sm:text-sm font-medium tracking-wider uppercase px-7 py-4 rounded-full transition-colors"
            >
              <span>VIEW BOOKING POLICY</span>
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          10. BOOKING POLICY SECTION ("BEFORE YOU BOOK.")
         ===================================================================== */}
      <section id="booking-policy" className="py-20 sm:py-28 bg-[#F6E8E8]/70 border-t border-[#E8D6C5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl mb-12 space-y-2.5">
            <p className="text-xs font-medium tracking-[0.26em] text-[#B89A72] uppercase">
              BOOKING GUIDELINES
            </p>
            <h2 className="font-heading-serif text-3xl sm:text-5xl font-normal text-[#302522] leading-[1.08]">
              BEFORE YOU BOOK.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BOOKING_POLICIES.map((step) => (
              <div
                key={step.number}
                className="bg-[#FFFDF9] border border-[#E8D6C5] rounded-3xl p-7 flex flex-col justify-between space-y-4 shadow-[0_8px_24px_rgba(48,37,34,0.04)]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-heading-serif text-sm tracking-[0.2em] text-[#B89A72]">
                      {step.number}
                    </span>
                    <ShieldCheck className="w-4 h-4 text-[#B89A72]" />
                  </div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#302522]">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#302522]/80 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-[#FFFDF9] border border-[#E8D6C5] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#302522]/85">
              <strong className="font-semibold text-[#302522]">Deposit Notice:</strong> A $15 deposit is required, and appointment inquiries are handled through Instagram DM.
            </p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#302522] hover:bg-[#493833] text-[#FFFDF9] text-sm font-medium px-6 py-3 rounded-full shrink-0 transition-colors"
            >
              <InstagramIcon className="w-4 h-4 text-[#E8D6C5]" />
              <span>Message @nails.by.al1</span>
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          12. CONTACT & LOCATION ("LET'S CONNECT.")
         ===================================================================== */}
      <section id="contact" className="py-20 sm:py-28 bg-[#FFFDF9] border-t border-[#E8D6C5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium tracking-[0.26em] text-[#B89A72] uppercase">
                HOUSTON, TEXAS 77048
              </p>
              <h2 className="font-heading-serif text-3xl sm:text-5xl font-normal text-[#302522] leading-[1.08]">
                LET&apos;S CONNECT.
              </h2>

              <div className="bg-[#F6E8E8]/60 border border-[#E8D6C5] rounded-3xl p-6 sm:p-8 space-y-4 text-sm sm:text-base text-[#302522]">
                <div>
                  <p className="font-editorial text-2xl font-semibold text-[#302522]">
                    Nails By Ali
                  </p>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#B89A72] mt-0.5">
                    Independent Nail Artist
                  </p>
                </div>

                <div className="flex items-start gap-2.5 text-sm text-[#302522]/85">
                  <MapPin className="w-4 h-4 text-[#B89A72] shrink-0 mt-1" />
                  <span>Houston, Texas 77048, United States.</span>
                </div>

                <div className="flex items-start gap-2.5 text-sm text-[#302522]/85">
                  <MessageCircle className="w-4 h-4 text-[#B89A72] shrink-0 mt-1" />
                  <span>Booking via Instagram Direct Message · $15 deposit required</span>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#302522] hover:bg-[#493833] text-[#FFFDF9] text-sm font-medium px-6 py-3.5 rounded-full transition-colors"
                  >
                    <InstagramIcon className="w-4 h-4 text-[#E8D6C5]" />
                    <span>Message Ali</span>
                  </a>

                  <a
                    href="#booking-policy"
                    onClick={(e) => scrollToSection(e, 'booking-policy')}
                    className="inline-flex items-center gap-2 border border-[#E8D6C5] hover:bg-[#F6E8E8] text-[#302522] text-sm font-medium px-6 py-3.5 rounded-full transition-colors"
                  >
                    <span>Booking Policy</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden bg-[#F6E8E8] border border-[#E8D6C5] aspect-[16/11]">
                <img
                  src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=85"
                  alt="Soft beauty tones and editorial nail studio inspiration"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          13. DEEP ESPRESSO FOOTER
         ===================================================================== */}
      <footer className="bg-[#302522] text-[#FFFDF9] pt-16 pb-12 border-t border-[#493833]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FFFDF9]/15">
            <div className="md:col-span-5 space-y-2.5">
              <p className="font-editorial italic text-3xl font-semibold text-[#FFFDF9]">
                Nails By Ali
              </p>
              <p className="text-xs uppercase tracking-[0.24em] text-[#E8D6C5]">Nail Artist</p>
              <p className="text-sm text-[#FFFDF9]/80 pt-1">Houston, Texas 77048</p>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#E8D6C5] hover:text-[#FFFFFF] pt-1 transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>@nails.by.al1</span>
              </a>
            </div>

            <div className="md:col-span-4 space-y-2.5">
              <p className="text-xs uppercase tracking-[0.22em] text-[#B89A72] font-medium">
                Navigation
              </p>
              <ul className="space-y-2 text-sm text-[#FFFDF9]/85">
                <li>
                  <a
                    href="#home"
                    onClick={(e) => scrollToSection(e, 'home')}
                    className="hover:text-[#E8D6C5] transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#nail-gallery"
                    onClick={(e) => scrollToSection(e, 'nail-gallery')}
                    className="hover:text-[#E8D6C5] transition-colors"
                  >
                    Gallery
                  </a>
                </li>
                <li>
                  <a
                    href="#about-ali"
                    onClick={(e) => scrollToSection(e, 'about-ali')}
                    className="hover:text-[#E8D6C5] transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#booking-policy"
                    onClick={(e) => scrollToSection(e, 'booking-policy')}
                    className="hover:text-[#E8D6C5] transition-colors"
                  >
                    Booking Policy
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end gap-4">
              <a
                href="#booking"
                onClick={(e) => scrollToSection(e, 'booking')}
                className="inline-flex items-center gap-2 bg-[#FFFDF9] hover:bg-[#F6E8E8] text-[#302522] text-sm font-medium px-6 py-3 rounded-full transition-colors"
              >
                <span>Book Appointment</span>
              </a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFFDF9]/70">
            <p className="font-editorial italic text-base text-[#E8D6C5]">
              BEAUTIFUL NAILS. UNFORGETTABLE DETAILS.
            </p>
            <p>© {new Date().getFullYear()} Nails By Ali</p>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          LIGHTBOX MODAL FOR ENLARGED NAIL PHOTOGRAPHY
         ===================================================================== */}
      {activePhoto && lightboxIdx !== null && lightboxList && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#302522]/85 backdrop-blur-xs"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-3xl w-full bg-[#FFFDF9] text-[#302522] rounded-3xl overflow-hidden border border-[#E8D6C5]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] bg-[#F6E8E8]">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="w-full h-full object-cover"
              />

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close Lightbox"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#FFFDF9]/90 text-[#302522] hover:bg-[#302522] hover:text-[#FFFDF9] flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((prev) =>
                    prev === null ? 0 : (prev - 1 + lightboxList.length) % lightboxList.length
                  )
                }
                aria-label="Previous Nail Set"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFFDF9]/90 text-[#302522] hover:bg-[#FFFDF9] flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((prev) =>
                    prev === null ? 0 : (prev + 1) % lightboxList.length
                  )
                }
                aria-label="Next Nail Set"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#FFFDF9]/90 text-[#302522] hover:bg-[#FFFDF9] flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#B89A72]">
                  {activePhoto.label}
                </p>
                <h3 className="font-editorial text-2xl font-semibold text-[#302522]">
                  {activePhoto.title}
                </h3>
              </div>

              <a
                href={activePhoto.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#302522] hover:bg-[#493833] text-[#FFFDF9] text-xs font-medium px-5 py-2.5 rounded-full self-start sm:self-auto transition-colors"
              >
                <InstagramIcon className="w-3.5 h-3.5 text-[#E8D6C5]" />
                <span>View on Instagram</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
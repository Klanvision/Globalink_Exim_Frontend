import React, { useState, useEffect, useRef } from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { TrackModal } from '../components/common/TrackModal';
import Magnet, { CARD_MAGNET_PROPS, TILE_MAGNET_PROPS } from '../components/common/Magnet';
import {
  Home,
  Globe,
  Cpu,
  Handshake,
  Leaf,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Target,
  Sparkles,
  Compass,
  TrendingUp,
  CheckCircle2,
  Workflow,
  Users,
  Building2,
  Boxes,
  Zap,
  Layers,
  Award,
  Play,
  X,
  Clock,
  CheckCheck,
} from 'lucide-react';

export const OurVision = ({ onNavigate }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('quote');
  const [missionModalOpen, setMissionModalOpen] = useState(false);
  const [activeActionIndex, setActiveActionIndex] = useState(0);

  // Section references for smooth scrolling
  const visionStatementRef = useRef(null);
  const pillarsRef = useRef(null);
  const tomorrowRef = useRef(null);
  const inActionRef = useRef(null);
  const responsibilityRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // ── SEO Meta Tags & Document Title ──
    document.title = 'Our Vision | Building the Future of Logistics – KPL';

    const setMetaTag = (name, content, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attr}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const setLinkTag = (rel, href) => {
      let element = document.querySelector(`link[rel="${rel}"]`);
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        document.head.appendChild(element);
      }
      element.setAttribute('href', href);
    };

    setMetaTag(
      'description',
      "Discover KPL's vision for the future of logistics, focused on innovation, customer trust, operational excellence and sustainable supply chain development."
    );
    setMetaTag(
      'keywords',
      'Future of Logistics, Logistics company vision, Future of supply chain management, Logistics innovation, Sustainable logistics, Global logistics solutions'
    );
    setMetaTag('robots', 'index, follow');
    setLinkTag('canonical', 'https://www.kpl.com/about-us/our-vision');

    // OpenGraph Tags
    setMetaTag('og:title', 'Our Vision | Building the Future of Logistics – KPL', true);
    setMetaTag(
      'og:description',
      "Discover KPL's vision for the future of logistics, focused on innovation, customer trust, operational excellence and sustainable supply chain development.",
      true
    );
    setMetaTag('og:url', 'https://www.kpl.com/about-us/our-vision', true);
    setMetaTag('og:type', 'website', true);
  }, []);

  const openModal = (type = 'quote') => {
    setModalType(type);
    setModalOpen(true);
  };

  const scrollToSection = (ref) => {
    if (ref && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // 4 Core Vision Pillars
  const visionPillars = [
    {
      id: 'connectivity',
      title: 'Global Connectivity',
      desc: 'Building stronger connections between businesses, markets and logistics networks.',
      icon: Globe,
      badge: 'Border-Free Trade',
      color: '#EA580C',
      bgColor: '#FFF7ED',
      borderColor: '#FFEDD5',
    },
    {
      id: 'innovation',
      title: 'Innovation & Technology',
      desc: 'Exploring digital technologies and smarter operational processes.',
      icon: Cpu,
      badge: 'Digital Intelligence',
      color: '#0284C7',
      bgColor: '#F0F9FF',
      borderColor: '#BAE6FD',
    },
    {
      id: 'partnerships',
      title: 'Trusted Partnerships',
      desc: 'Developing long-term relationships through transparency and reliability.',
      icon: Handshake,
      badge: 'Unconditional Trust',
      color: '#D97706',
      bgColor: '#FEF3C7',
      borderColor: '#FDE68A',
    },
    {
      id: 'sustainability',
      title: 'Sustainable Progress',
      desc: 'Encouraging responsible operations and efficient resource utilization.',
      icon: Leaf,
      badge: 'Responsible Growth',
      color: '#059669',
      bgColor: '#ECFDF5',
      borderColor: '#A7F3D0',
    },
  ];

  // 4 Future Focus Areas (Section 4)
  const tomorrowFocusAreas = [
    {
      num: '01',
      title: 'Smarter Operations',
      desc: 'Explore modern systems and improved workflows to make logistics activities more efficient.',
      icon: Workflow,
      tag: 'Operational Agility',
    },
    {
      num: '02',
      title: 'Stronger Relationships',
      desc: 'Strengthen customer and partner relationships through communication, trust and service quality.',
      icon: Users,
      tag: 'Client Centricity',
    },
    {
      num: '03',
      title: 'Continuous Development',
      desc: 'Improve capabilities, processes and organizational performance.',
      icon: TrendingUp,
      tag: 'Excellence Culture',
    },
    {
      num: '04',
      title: 'Responsible Growth',
      desc: 'Support environmentally conscious practices and responsible business decisions.',
      icon: Compass,
      tag: 'Long-Term Stewardship',
    },
  ];

  // 6 Action Points (Section 5)
  const visionActionPoints = [
    {
      num: '01',
      title: 'Understanding changing customer requirements.',
      desc: 'Proactively analyzing client supply chain shifts, market dynamics, and cargo demands to provide customized transit solutions.',
      icon: Target,
    },
    {
      num: '02',
      title: 'Improving operational coordination.',
      desc: 'Synchronizing ocean, air, road haulage, and customs clearance nodes into one unified dispatch timeline.',
      icon: Boxes,
    },
    {
      num: '03',
      title: 'Encouraging technology adoption.',
      desc: 'Integrating real-time tracking, intelligent booking systems, and automated documentation to reduce commercial friction.',
      icon: Zap,
    },
    {
      num: '04',
      title: 'Developing employee capabilities.',
      desc: 'Equipping our global teams with ongoing training, regulatory expertise, and modern tools to lead the logistics field.',
      icon: Award,
    },
    {
      num: '05',
      title: 'Building dependable business partnerships.',
      desc: 'Forging deep alliances with premier carriers, port authorities, and enterprise clients rooted in transparency.',
      icon: Handshake,
    },
    {
      num: '06',
      title: 'Continuously reviewing and improving our processes.',
      desc: 'Systematically measuring transit SLAs, adopting client feedback, and refining workflows for non-stop operational excellence.',
      icon: CheckCheck,
    },
  ];

  // Corporate Responsibility Highlights (Section 6)
  const responsibilityHighlights = [
    {
      title: 'Efficient Resource Utilization',
      desc: 'Optimizing container load density and multi-modal route corridors to minimize excess fuel burn and transit waste.',
      badge: 'Optimized Routing',
    },
    {
      title: 'Paperless Digital Customs',
      desc: 'Transitioning 100% of tariff filings and documentation onto digital platforms to slash paper consumption worldwide.',
      badge: '100% Digital Workflows',
    },
    {
      title: 'Eco-Conscious Fleet Alliances',
      desc: 'Collaborating with ocean and ground carriers investing in low-emission vessels, LNG freight, and clean energy transport.',
      badge: 'Low-Emission Standards',
    },
  ];

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#FFFFFF',
        color: '#0F172A',
        fontFamily: 'var(--font-body)',
        display: 'flex',
        flexDirection: 'column',
        overflowX: 'clip',
      }}
    >
      <style>{`
        /* Responsive Grid Utilities */
        .vision-section-container {
          max-width: 1240px;
          margin: 0 auto;
          width: 100%;
          box-sizing: border-box;
        }

        .vision-section-padding {
          padding-left: var(--section-horizontal-padding, 132px) !important;
          padding-right: var(--section-horizontal-padding, 132px) !important;
          box-sizing: border-box !important;
        }

        .vision-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #EA580C;
          margin-bottom: 12px;
        }

        .vision-two-col {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 48px;
          align-items: center;
        }

        .vision-four-col {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 22px;
        }

        .vision-three-col {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }

        .vision-card-hover {
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
        }

        .vision-card-hover:hover {
          transform: translateY(-5px);
          border-color: #EA580C !important;
          box-shadow: 0 16px 36px -10px rgba(234, 88, 12, 0.16) !important;
        }

        @media (max-width: 1024px) {
          .vision-two-col {
            grid-template-columns: minmax(0, 1fr);
            gap: 40px;
          }
          .vision-four-col {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .vision-three-col {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .vision-four-col,
          .vision-three-col {
            grid-template-columns: minmax(0, 1fr);
          }
          .vision-hero-actions {
            flex-direction: column;
            width: 100%;
            align-items: stretch !important;
          }
          .vision-hero-actions button {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>

      {/* ── 1. Global Navigation Header ── */}
      <Header
        onTrackClick={() => openModal('track')}
        onQuoteClick={() => openModal('quote')}
        currentRoute="our-vision"
        bgTheme="light"
        onNavigate={onNavigate}
      />

      {/* =========================================================================
          SECTION 1 – PREMIUM HERO BANNER
          OUR VISION · THE FUTURE WE ARE BUILDING
          Shaping the Future of Logistics Through Innovation and Trust.
          ========================================================================= */}
      <section
        style={{
          width: '100%',
          maxWidth: '100vw',
          position: 'relative',
          overflow: 'hidden',
          minHeight: 'calc(100vh - 76px)',
          padding: '24px 0 64px 0',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          backgroundColor: '#06152D',
          boxSizing: 'border-box',
        }}
      >
        {/* Full-width logistics photography */}
        <img
          src="/about/akpl-headquarters-hd.jpg"
          alt="Shaping the Future of Logistics - KPL Vision"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            display: 'block',
            zIndex: 0,
          }}
          onError={(e) => {
            e.currentTarget.src = '/about-hero-container-ship.jpg';
          }}
        />

        {/* Dark Navy Image Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(90deg,
              rgba(6, 21, 45, 0.98) 0%,
              rgba(6, 21, 45, 0.94) 40%,
              rgba(6, 21, 45, 0.72) 65%,
              rgba(6, 21, 45, 0.40) 100%)`,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        {/* Warm Ambient Glow behind Heading */}
        <div
          style={{
            position: 'absolute',
            top: '20%',
            left: '8%',
            width: '460px',
            height: '320px',
            background: 'radial-gradient(circle, rgba(234, 88, 12, 0.20) 0%, rgba(6, 21, 45, 0) 70%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        {/* Hero Content Container */}
        <div
          className="vision-section-container vision-section-padding"
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            width: '100%',
            paddingLeft: 'var(--section-horizontal-padding, 132px)',
            paddingRight: 'var(--section-horizontal-padding, 132px)',
            boxSizing: 'border-box',
          }}
        >
          {/* Breadcrumb Navigation Bar */}
          <nav
            aria-label="Breadcrumb"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '12.5px',
              color: 'rgba(255, 255, 255, 0.75)',
              margin: '0 0 24px 0',
              padding: 0,
              fontWeight: '600',
            }}
          >
            <button
              onClick={() => onNavigate && onNavigate('home')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                color: '#FF7900',
                fontWeight: '700',
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                fontSize: '12.5px',
                transition: 'color 0.15s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#FF7900')}
            >
              <Home size={13.5} strokeWidth={2.4} />
              <span>Home</span>
            </button>

            <span style={{ color: 'rgba(255, 255, 255, 0.4)', userSelect: 'none' }}>/</span>

            <button
              onClick={() => onNavigate && onNavigate('about')}
              style={{
                color: 'rgba(255, 255, 255, 0.85)',
                fontWeight: '500',
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                fontSize: '12.5px',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.85)')}
            >
              Our Company
            </button>

            <span style={{ color: 'rgba(255, 255, 255, 0.4)', userSelect: 'none' }}>/</span>

            <span style={{ color: '#FFFFFF', fontWeight: '700' }}>Our Vision</span>
          </nav>

          {/* Eyebrow Label */}
          <div className="vision-eyebrow" style={{ fontSize: '11.5px', marginBottom: '12px' }}>
            <span style={{ width: '22px', height: '2px', backgroundColor: '#EA580C', borderRadius: '2px' }} />
            OUR VISION · THE FUTURE WE ARE BUILDING
          </div>

          {/* Large White Heading with Orange Accent */}
          <h1
            style={{
              fontSize: 'clamp(24px, 2.7vw, 38px)',
              fontWeight: '900',
              color: '#FFFFFF',
              lineHeight: '1.2',
              letterSpacing: '-0.5px',
              margin: '0 0 16px 0',
              maxWidth: '780px',
            }}
          >
            Shaping the Future of Logistics{' '}
            <span style={{ color: '#FB923C' }}>Through Innovation and Trust.</span>
          </h1>

          {/* Subtitles: 2 Strategic Paragraphs */}
          <div
            style={{
              maxWidth: '680px',
              margin: '0 0 24px 0',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <p
              style={{
                fontSize: '14px',
                color: '#E2E8F0',
                lineHeight: '1.65',
                margin: 0,
                fontWeight: '400',
              }}
            >
              We envision a future where logistics connects businesses, creates opportunities and enables more efficient
              movement of goods across markets.
            </p>
            <p
              style={{
                fontSize: '14px',
                color: '#CBD5E1',
                lineHeight: '1.65',
                margin: 0,
                fontWeight: '400',
              }}
            >
              At KPL, our vision is to continuously evolve, embrace new possibilities and build trusted relationships
              that contribute to a stronger, smarter and more connected logistics industry.
            </p>
          </div>

          {/* Buttons: Discover Our Vision & Explore Our Mission */}
          <div
            className="vision-hero-actions"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              flexWrap: 'wrap',
              marginTop: '8px',
            }}
          >
            <Magnet {...TILE_MAGNET_PROPS}>
              <button
                type="button"
                onClick={() => scrollToSection(visionStatementRef)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#EA580C',
                  color: '#FFFFFF',
                  padding: '12px 24px',
                  borderRadius: '10px',
                  fontSize: '14px',
                  fontWeight: '700',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(234, 88, 12, 0.45)',
                  transition: 'all 0.18s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#C2410C';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#EA580C';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <span>Discover Our Vision</span>
                <ArrowRight size={15} strokeWidth={2.4} />
              </button>
            </Magnet>

            <button
              type="button"
              onClick={() => {
                if (onNavigate) {
                  onNavigate('our-mission');
                } else {
                  setMissionModalOpen(true);
                }
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                color: '#FFFFFF',
                padding: '12px 22px',
                borderRadius: '10px',
                fontSize: '14px',
                fontWeight: '700',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                transition: 'all 0.18s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.16)';
                e.currentTarget.style.borderColor = '#FB923C';
                e.currentTarget.style.color = '#FB923C';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                e.currentTarget.style.color = '#FFFFFF';
              }}
            >
              <span>Explore Our Mission</span>
              <ChevronRight size={15} strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2 – OUR VISION STATEMENT
          OUR PURPOSE
          Creating a More Connected and Efficient Logistics Future.
          ========================================================================= */}
      <section
        ref={visionStatementRef}
        style={{
          padding: 'clamp(56px, 6vw, 84px) 0',
          backgroundColor: '#FFFFFF',
          position: 'relative',
        }}
      >
        <div className="vision-section-container vision-section-padding">
          <div className="vision-two-col">
            {/* Left Narrative */}
            <div>
              <div className="vision-eyebrow">OUR PURPOSE</div>
              <h2
                style={{
                  fontSize: 'clamp(21px, 2.2vw, 30px)',
                  fontWeight: '900',
                  color: '#0A1E3F',
                  lineHeight: '1.2',
                  letterSpacing: '-0.5px',
                  margin: '0 0 18px 0',
                }}
              >
                Creating a More Connected and{' '}
                <span style={{ color: '#EA580C' }}>Efficient Logistics Future.</span>
              </h2>

              <p
                style={{
                  fontSize: '15px',
                  color: '#475569',
                  lineHeight: '1.68',
                  margin: '0 0 14px 0',
                  fontWeight: '400',
                }}
              >
                Our vision is to become a trusted and forward-thinking logistics organization recognized for dependable
                service, strong partnerships and continuous improvement.
              </p>

              <p
                style={{
                  fontSize: '15px',
                  color: '#475569',
                  lineHeight: '1.68',
                  margin: '0 0 14px 0',
                  fontWeight: '400',
                }}
              >
                We aspire to create an environment where technology, people and operational excellence work together to
                simplify logistics challenges and support business growth.
              </p>

              <p
                style={{
                  fontSize: '15px',
                  color: '#475569',
                  lineHeight: '1.68',
                  margin: '0 0 24px 0',
                  fontWeight: '400',
                }}
              >
                Our vision is not just about reaching new destinations. It is about building stronger relationships and
                creating lasting value through every connection.
              </p>

              {/* Core Commitment Badges */}
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    backgroundColor: '#FFF7ED',
                    color: '#EA580C',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    border: '1px solid #FFEDD5',
                  }}
                >
                  <ShieldCheck size={16} strokeWidth={2.4} />
                  <span>Dependable Service</span>
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    backgroundColor: '#F0F9FF',
                    color: '#0284C7',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    border: '1px solid #BAE6FD',
                  }}
                >
                  <Handshake size={16} strokeWidth={2.4} />
                  <span>Strong Partnerships</span>
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    backgroundColor: '#F8FAFC',
                    color: '#0A1E3F',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    border: '1px solid #CBD5E1',
                  }}
                >
                  <TrendingUp size={16} strokeWidth={2.4} />
                  <span>Continuous Improvement</span>
                </div>
              </div>
            </div>

            {/* Right Editorial Visual Card */}
            <div
              style={{
                position: 'relative',
                borderRadius: '20px',
                overflow: 'hidden',
                boxShadow: '0 20px 45px -12px rgba(10, 30, 63, 0.16)',
                border: '1px solid #FED7AA',
                backgroundColor: '#06152D',
              }}
            >
              <img
                src="/about/kpl-operations-hub-hd.jpg"
                alt="Creating a More Connected Future - KPL"
                style={{
                  width: '100%',
                  height: '420px',
                  objectFit: 'cover',
                  display: 'block',
                }}
                onError={(e) => {
                  e.currentTarget.src = '/hero-logistics.jpg';
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(6, 21, 45, 0.88) 0%, rgba(6, 21, 45, 0.2) 60%, transparent 100%)',
                }}
              />
              {/* Floating Metric Badge */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '20px',
                  left: '20px',
                  right: '20px',
                  backgroundColor: 'rgba(10, 30, 63, 0.85)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1.5px solid #FED7AA',
                  borderRadius: '14px',
                  padding: '16px 20px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  color: '#FFFFFF',
                }}
              >
                <div>
                  <div style={{ fontSize: '11px', fontWeight: '800', color: '#FB923C', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                    KPL Global Operations
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: '900', color: '#FFFFFF' }}>
                    Smarter, Seamless Global Trade
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '20px', fontWeight: '900', color: '#FED7AA' }}>200+</div>
                  <div style={{ fontSize: '10.5px', color: '#CBD5E1', fontWeight: '700', textTransform: 'uppercase' }}>
                    Trade Corridors
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3 – THE PILLARS OF OUR VISION
          4 Premium Cards with Orange Line Icons & Hover Animations
          ========================================================================= */}
      <section
        ref={pillarsRef}
        style={{
          padding: 'clamp(56px, 6vw, 84px) 0',
          backgroundColor: '#F8FAFC',
          borderTop: '1px solid #E2E8F0',
          borderBottom: '1px solid #E2E8F0',
        }}
      >
        <div className="vision-section-container vision-section-padding">
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 48px auto' }}>
            <div className="vision-eyebrow" style={{ justifyContent: 'center' }}>
              STRATEGIC FOUNDATIONS
            </div>
            <h2
              style={{
                fontSize: 'clamp(21px, 2.2vw, 30px)',
                fontWeight: '900',
                color: '#0A1E3F',
                lineHeight: '1.2',
                letterSpacing: '-0.5px',
                margin: '0 0 12px 0',
              }}
            >
              The Pillars of <span style={{ color: '#EA580C' }}>Our Vision</span>
            </h2>
            <p style={{ fontSize: '15px', color: '#64748B', lineHeight: '1.6', margin: 0 }}>
              The core principles that drive our long-term trajectory and operational mindset across global trade corridors.
            </p>
          </div>

          <div className="vision-four-col">
            {visionPillars.map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <Magnet key={pillar.id} {...CARD_MAGNET_PROPS}>
                  <div
                    className="vision-card-hover"
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '18px',
                      padding: '30px 24px',
                      border: '1px solid #E2E8F0',
                      boxShadow: '0 6px 20px -4px rgba(15, 23, 42, 0.04)',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      boxSizing: 'border-box',
                    }}
                  >
                    {/* Icon + Badge */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '20px',
                      }}
                    >
                      <div
                        style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '12px',
                          backgroundColor: pillar.bgColor,
                          border: `1px solid ${pillar.borderColor}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <IconComp size={24} color={pillar.color} strokeWidth={2.4} />
                      </div>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: '800',
                          color: pillar.color,
                          backgroundColor: pillar.bgColor,
                          padding: '3px 8px',
                          borderRadius: '6px',
                          border: `1px solid ${pillar.borderColor}`,
                        }}
                      >
                        {pillar.badge}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontSize: '18px',
                        fontWeight: '800',
                        color: '#0A1E3F',
                        margin: '0 0 10px 0',
                      }}
                    >
                      {pillar.title}
                    </h3>

                    <p
                      style={{
                        fontSize: '14px',
                        color: '#475569',
                        lineHeight: '1.65',
                        margin: 0,
                        flexGrow: 1,
                      }}
                    >
                      {pillar.desc}
                    </p>
                  </div>
                </Magnet>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4 – OUR VISION FOR TOMORROW
          A Future Driven by Possibilities
          4 Important Focus Areas
          ========================================================================= */}
      <section
        ref={tomorrowRef}
        style={{
          padding: 'clamp(56px, 6vw, 84px) 0',
          backgroundColor: '#FFFFFF',
        }}
      >
        <div className="vision-section-container vision-section-padding">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 48px auto' }}>
            <div className="vision-eyebrow" style={{ justifyContent: 'center' }}>
              TOMORROW'S SUPPLY CHAIN
            </div>
            <h2
              style={{
                fontSize: 'clamp(21px, 2.2vw, 30px)',
                fontWeight: '900',
                color: '#0A1E3F',
                lineHeight: '1.2',
                letterSpacing: '-0.5px',
                margin: '0 0 12px 0',
              }}
            >
              A Future Driven by <span style={{ color: '#EA580C' }}>Possibilities</span>
            </h2>
            <p style={{ fontSize: '15px', color: '#475569', lineHeight: '1.68', margin: '0 0 8px 0' }}>
              We believe the logistics industry will continue to evolve through technology, changing customer expectations
              and new business opportunities.
            </p>
            <p style={{ fontSize: '14px', color: '#64748B', fontWeight: '600', margin: 0 }}>
              Our future direction focuses on four important areas:
            </p>
          </div>

          <div className="vision-four-col">
            {tomorrowFocusAreas.map((area) => {
              const AreaIcon = area.icon;
              return (
                <div
                  key={area.num}
                  className="vision-card-hover"
                  style={{
                    backgroundColor: '#FFFFFF',
                    borderRadius: '18px',
                    padding: '30px 24px',
                    border: '1px solid #E2E8F0',
                    boxShadow: '0 6px 18px -4px rgba(15, 23, 42, 0.04)',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '16px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '18px',
                        fontWeight: '900',
                        color: '#EA580C',
                        fontFamily: 'monospace',
                      }}
                    >
                      {area.num}
                    </span>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        backgroundColor: '#FFF7ED',
                        border: '1px solid #FED7AA',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#EA580C',
                      }}
                    >
                      <AreaIcon size={18} strokeWidth={2.4} />
                    </div>
                  </div>

                  <h3
                    style={{
                      fontSize: '17px',
                      fontWeight: '800',
                      color: '#0A1E3F',
                      margin: '0 0 10px 0',
                    }}
                  >
                    {area.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '13.5px',
                      color: '#475569',
                      lineHeight: '1.65',
                      margin: '0 0 16px 0',
                      flexGrow: 1,
                    }}
                  >
                    {area.desc}
                  </p>

                  <div
                    style={{
                      fontSize: '11.5px',
                      fontWeight: '700',
                      color: '#64748B',
                      backgroundColor: '#F8FAFC',
                      padding: '5px 10px',
                      borderRadius: '6px',
                      alignSelf: 'flex-start',
                      border: '1px solid #E2E8F0',
                    }}
                  >
                    {area.tag}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5 – OUR VISION IN ACTION
          Turning Vision into Meaningful Progress
          6 Action Focus Points
          ========================================================================= */}
      <section
        ref={inActionRef}
        style={{
          padding: 'clamp(56px, 6vw, 84px) 0',
          backgroundColor: '#F8FAFC',
          borderTop: '1px solid #E2E8F0',
          borderBottom: '1px solid #E2E8F0',
        }}
      >
        <div className="vision-section-container vision-section-padding">
          <div className="vision-two-col" style={{ alignItems: 'flex-start' }}>
            {/* Left: Heading & Interactive Focus Points */}
            <div>
              <div className="vision-eyebrow">EXECUTION & MASTERY</div>
              <h2
                style={{
                  fontSize: 'clamp(21px, 2.2vw, 30px)',
                  fontWeight: '900',
                  color: '#0A1E3F',
                  lineHeight: '1.2',
                  letterSpacing: '-0.5px',
                  margin: '0 0 14px 0',
                }}
              >
                Turning Vision into{' '}
                <span style={{ color: '#EA580C' }}>Meaningful Progress</span>
              </h2>

              <p
                style={{
                  fontSize: '15px',
                  color: '#475569',
                  lineHeight: '1.68',
                  margin: '0 0 12px 0',
                  fontWeight: '400',
                }}
              >
                A vision becomes meaningful when it guides everyday decisions and actions.
              </p>

              <p
                style={{
                  fontSize: '14px',
                  color: '#64748B',
                  fontWeight: '600',
                  margin: '0 0 28px 0',
                }}
              >
                At KPL, we aim to translate our vision into practical improvements by focusing on:
              </p>

              {/* 6 Action Items List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {visionActionPoints.map((action, idx) => {
                  const ActionIcon = action.icon;
                  const isSelected = activeActionIndex === idx;
                  return (
                    <div
                      key={action.num}
                      onClick={() => setActiveActionIndex(idx)}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '14px',
                        padding: '16px 18px',
                        borderRadius: '14px',
                        backgroundColor: isSelected ? '#FFFFFF' : 'rgba(255, 255, 255, 0.6)',
                        border: isSelected ? '1.5px solid #EA580C' : '1px solid #E2E8F0',
                        boxShadow: isSelected ? '0 8px 24px -6px rgba(234, 88, 12, 0.15)' : 'none',
                        cursor: 'pointer',
                        transition: 'all 0.18s ease',
                      }}
                    >
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          backgroundColor: isSelected ? '#EA580C' : '#FFF7ED',
                          color: isSelected ? '#FFFFFF' : '#EA580C',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          fontSize: '12px',
                          fontWeight: '800',
                          transition: 'all 0.18s ease',
                        }}
                      >
                        {action.num}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            fontSize: '14.5px',
                            fontWeight: '700',
                            color: isSelected ? '#EA580C' : '#0A1E3F',
                            marginBottom: '4px',
                            transition: 'color 0.15s ease',
                          }}
                        >
                          {action.title}
                        </div>
                        <div
                          style={{
                            fontSize: '13px',
                            color: '#64748B',
                            lineHeight: '1.55',
                          }}
                        >
                          {action.desc}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Collaborative Warehouse & Tech Image */}
            <div style={{ position: 'sticky', top: '100px' }}>
              <div
                style={{
                  borderRadius: '20px',
                  overflow: 'hidden',
                  border: '1px solid #FED7AA',
                  boxShadow: '0 20px 45px -12px rgba(10, 30, 63, 0.14)',
                  backgroundColor: '#06152D',
                  position: 'relative',
                }}
              >
                <img
                  src="/about/akpl-building.jpg"
                  alt="Warehouse manager and team collaborating on inventory optimization"
                  style={{
                    width: '100%',
                    height: '460px',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                  onError={(e) => {
                    e.currentTarget.src = '/about/akpl-headquarters-hd.jpg';
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(6, 21, 45, 0.90) 0%, rgba(6, 21, 45, 0.25) 50%, transparent 100%)',
                  }}
                />
                {/* Active Focus Callout Card */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '22px',
                    left: '22px',
                    right: '22px',
                    backgroundColor: 'rgba(255, 255, 255, 0.96)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    borderRadius: '14px',
                    padding: '18px 20px',
                    border: '1px solid #FED7AA',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.15)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <div
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: '#EA580C',
                      }}
                    />
                    <div style={{ fontSize: '11px', fontWeight: '800', color: '#EA580C', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      Active Milestone In Action
                    </div>
                  </div>
                  <div style={{ fontSize: '14.5px', fontWeight: '800', color: '#0A1E3F', marginBottom: '4px' }}>
                    {visionActionPoints[activeActionIndex].title}
                  </div>
                  <div style={{ fontSize: '12.5px', color: '#64748B', lineHeight: '1.5' }}>
                    {visionActionPoints[activeActionIndex].desc}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6 – CORPORATE RESPONSIBILITY
          RESPONSIBLE FUTURE
          Growing with Responsibility. Moving Towards Sustainability.
          ========================================================================= */}
      <section
        ref={responsibilityRef}
        style={{
          padding: 'clamp(56px, 6vw, 84px) 0',
          background: 'linear-gradient(180deg, #FFFFFF 0%, #F0FDF4 50%, #ECFDF5 100%)',
          position: 'relative',
        }}
      >
        <div className="vision-section-container vision-section-padding">
          <div
            style={{
              borderRadius: '24px',
              overflow: 'hidden',
              backgroundColor: '#FFFFFF',
              border: '1px solid #A7F3D0',
              boxShadow: '0 16px 40px -10px rgba(5, 150, 105, 0.12)',
              padding: 'clamp(36px, 5vw, 56px)',
            }}
          >
            <div className="vision-two-col" style={{ gap: '40px', alignItems: 'center' }}>
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '12px',
                    fontWeight: '800',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#059669',
                    marginBottom: '12px',
                  }}
                >
                  <Leaf size={16} strokeWidth={2.4} />
                  <span>RESPONSIBLE FUTURE</span>
                </div>

                <h2
                  style={{
                    fontSize: 'clamp(21px, 2.2vw, 30px)',
                    fontWeight: '900',
                    color: '#0A1E3F',
                    lineHeight: '1.2',
                    letterSpacing: '-0.5px',
                    margin: '0 0 16px 0',
                  }}
                >
                  Growing with Responsibility.{' '}
                  <span style={{ color: '#059669' }}>Moving Towards Sustainability.</span>
                </h2>

                <p
                  style={{
                    fontSize: '15px',
                    color: '#334155',
                    lineHeight: '1.68',
                    margin: '0 0 14px 0',
                    fontWeight: '400',
                  }}
                >
                  We recognize that the future of logistics also involves responsible resource management and
                  environmental awareness.
                </p>

                <p
                  style={{
                    fontSize: '15px',
                    color: '#475569',
                    lineHeight: '1.68',
                    margin: '0 0 28px 0',
                    fontWeight: '400',
                  }}
                >
                  Our aspiration is to encourage efficient processes, explore sustainable alternatives and support
                  responsible business practices as our organization develops.
                </p>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => openModal('quote')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      backgroundColor: '#059669',
                      color: '#FFFFFF',
                      padding: '12px 22px',
                      borderRadius: '10px',
                      fontSize: '13.5px',
                      fontWeight: '700',
                      border: 'none',
                      cursor: 'pointer',
                      boxShadow: '0 4px 14px rgba(5, 150, 105, 0.35)',
                      transition: 'all 0.18s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#047857')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#059669')}
                  >
                    <span>Partner with Us</span>
                    <ArrowRight size={15} strokeWidth={2.4} />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate('support')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      backgroundColor: '#FFFFFF',
                      color: '#0A1E3F',
                      padding: '12px 18px',
                      borderRadius: '10px',
                      fontSize: '13.5px',
                      fontWeight: '700',
                      border: '1px solid #CBD5E1',
                      cursor: 'pointer',
                      transition: 'all 0.18s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#059669';
                      e.currentTarget.style.color = '#059669';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#CBD5E1';
                      e.currentTarget.style.color = '#0A1E3F';
                    }}
                  >
                    <span>Contact Global Team</span>
                  </button>
                </div>
              </div>

              {/* 3 Eco-Initiative Cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {responsibilityHighlights.map((eco) => (
                  <div
                    key={eco.title}
                    style={{
                      backgroundColor: '#F0FDF4',
                      borderRadius: '14px',
                      padding: '18px 20px',
                      border: '1px solid #D1FAE5',
                      boxShadow: '0 4px 12px rgba(5, 150, 105, 0.04)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '6px',
                      }}
                    >
                      <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#065F46', margin: 0 }}>
                        {eco.title}
                      </h4>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: '800',
                          color: '#059669',
                          backgroundColor: '#FFFFFF',
                          padding: '2px 8px',
                          borderRadius: '6px',
                          border: '1px solid #A7F3D0',
                        }}
                      >
                        {eco.badge}
                      </span>
                    </div>
                    <p style={{ fontSize: '13px', color: '#334155', lineHeight: '1.58', margin: 0 }}>
                      {eco.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7 – FINAL CTA
          THE FUTURE STARTS WITH A VISION
          Together, Let's Move Towards a Better Logistics Future.
          ========================================================================= */}
      <section
        ref={ctaRef}
        style={{
          padding: 'clamp(64px, 7vw, 96px) 0',
          backgroundColor: '#FFFFFF',
          color: '#0F172A',
          position: 'relative',
          overflow: 'hidden',
          borderTop: '1px solid #E2E8F0',
        }}
      >
        <div
          className="vision-section-container vision-section-padding"
          style={{
            position: 'relative',
            zIndex: 1,
            textAlign: 'center',
            maxWidth: '780px',
            margin: '0 auto',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '11.5px',
              fontWeight: '800',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#EA580C',
              backgroundColor: '#FFF7ED',
              border: '1px solid #FED7AA',
              padding: '6px 14px',
              borderRadius: '20px',
              marginBottom: '20px',
            }}
          >
            THE FUTURE STARTS WITH A VISION
          </div>

          <h2
            style={{
              fontSize: 'clamp(26px, 3.2vw, 42px)',
              fontWeight: '900',
              lineHeight: '1.18',
              letterSpacing: '-0.8px',
              margin: '0 0 18px 0',
              color: '#0A1E3F',
            }}
          >
            Together, Let's Move Towards a{' '}
            <span style={{ color: '#EA580C' }}>Better Logistics Future.</span>
          </h2>

          <p
            style={{
              fontSize: 'clamp(14.5px, 1.4vw, 17px)',
              color: '#475569',
              lineHeight: '1.68',
              maxWidth: '640px',
              margin: '0 auto 36px auto',
              fontWeight: '400',
            }}
          >
            Discover the values and commitment that guide KPL's journey.
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
              flexWrap: 'wrap',
            }}
          >
            <Magnet {...TILE_MAGNET_PROPS}>
              <button
                type="button"
                onClick={() => {
                  if (onNavigate) {
                    onNavigate('our-mission');
                  } else {
                    setMissionModalOpen(true);
                  }
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#EA580C',
                  color: '#FFFFFF',
                  padding: '14px 28px',
                  borderRadius: '10px',
                  fontSize: '14.5px',
                  fontWeight: '700',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 6px 20px rgba(234, 88, 12, 0.45)',
                  transition: 'all 0.18s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#C2410C';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#EA580C';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <span>Explore Our Mission</span>
                <ArrowRight size={16} strokeWidth={2.4} />
              </button>
            </Magnet>

            <button
              type="button"
              onClick={() => openModal('quote')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#FFFFFF',
                color: '#0A1E3F',
                padding: '14px 26px',
                borderRadius: '10px',
                fontSize: '14.5px',
                fontWeight: '700',
                border: '1px solid #CBD5E1',
                cursor: 'pointer',
                boxShadow: '0 2px 6px rgba(10, 30, 63, 0.04)',
                transition: 'all 0.18s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#F8FAFC';
                e.currentTarget.style.borderColor = '#EA580C';
                e.currentTarget.style.color = '#EA580C';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#FFFFFF';
                e.currentTarget.style.borderColor = '#CBD5E1';
                e.currentTarget.style.color = '#0A1E3F';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <span>Connect with KPL</span>
              <ChevronRight size={15} strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          INTERACTIVE MISSION DISCOVERY MODAL
          ========================================================================= */}
      {missionModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(10, 30, 63, 0.75)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            zIndex: 99998,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
          onClick={() => setMissionModalOpen(false)}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '680px',
              backgroundColor: '#FFFFFF',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 25px 60px -15px rgba(10, 30, 63, 0.35)',
              border: '1px solid #FED7AA',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '20px 26px',
                borderBottom: '1px solid #F1F5F9',
                backgroundColor: '#FFF7ED',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    backgroundColor: '#EA580C',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFFFFF',
                  }}
                >
                  <Target size={20} strokeWidth={2.4} />
                </div>
                <div>
                  <div style={{ fontSize: '11px', fontWeight: '800', color: '#EA580C', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    02 · OUR MISSION
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: '900', color: '#0A1E3F', margin: 0 }}>
                    Delivering Value Through Every Connection
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMissionModalOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#64748B',
                  cursor: 'pointer',
                  padding: '6px',
                  borderRadius: '8px',
                }}
              >
                <X size={20} strokeWidth={2.4} />
              </button>
            </div>

            <div style={{ padding: '26px' }}>
              <p style={{ fontSize: '15px', color: '#334155', lineHeight: '1.7', margin: '0 0 16px 0', fontWeight: '500' }}>
                Our mission is to provide dependable, customer-focused logistics solutions that support business growth.
              </p>
              <p style={{ fontSize: '14px', color: '#64748B', lineHeight: '1.65', margin: '0 0 20px 0' }}>
                Through professional operations, customer collaboration and a commitment to quality, we aim to become a dependable logistics partner for businesses.
              </p>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => {
                    setMissionModalOpen(false);
                    if (onNavigate) onNavigate('our-mission');
                  }}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '8px',
                    backgroundColor: '#EA580C',
                    color: '#FFFFFF',
                    fontSize: '13.5px',
                    fontWeight: '700',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  Go to Dedicated Our Mission Page
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Shared Track & Quote Modal */}
      <TrackModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialTab={modalType}
      />

      {/* ── 8. Global Footer ── */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
};

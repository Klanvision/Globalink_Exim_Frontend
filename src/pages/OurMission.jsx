import React, { useState, useEffect, useRef } from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { TrackModal } from '../components/common/TrackModal';
import Magnet, { CARD_MAGNET_PROPS, TILE_MAGNET_PROPS } from '../components/common/Magnet';
import {
  Home,
  Target,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  HeartHandshake,
  Users,
  Search,
  CalendarCheck,
  Truck,
  RotateCw,
  Award,
  Sparkles,
  ArrowRight,
  ChevronRight,
  PhoneCall,
  Lock,
  Headphones,
  CheckCheck,
  FileCheck,
  Layers,
  Zap,
  Building2,
  X,
  Compass,
  Boxes,
} from 'lucide-react';

export const OurMission = ({ onNavigate }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('quote');
  const [leadershipModalOpen, setLeadershipModalOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  // Smooth scroll refs
  const missionStatementRef = useRef(null);
  const processRef = useRef(null);
  const valuesRef = useRef(null);
  const commitmentRef = useRef(null);
  const peopleRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // ── SEO Meta Tags & Document Title ──
    document.title = 'Our Mission | Logistics Excellence & Customer Commitment – KPL';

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
      "Learn about KPL's mission to deliver dependable logistics solutions through customer commitment, operational excellence, innovation and trusted partnerships."
    );
    setMetaTag(
      'keywords',
      'Logistics Solutions, Logistics services, Customer-focused logistics, Supply chain efficiency, Logistics operational excellence, Reliable logistics partner'
    );
    setMetaTag('robots', 'index, follow');
    setLinkTag('canonical', 'https://www.kpl.com/about-us/our-mission');

    // OpenGraph Tags
    setMetaTag('og:title', 'Our Mission | Logistics Excellence & Customer Commitment – KPL', true);
    setMetaTag(
      'og:description',
      "Learn about KPL's mission to deliver dependable logistics solutions through customer commitment, operational excellence, innovation and trusted partnerships.",
      true
    );
    setMetaTag('og:url', 'https://www.kpl.com/about-us/our-mission', true);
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

  // Section 3: 4-Step Process Data (matches user image layout)
  const deliverySteps = [
    {
      id: 'step-01',
      num: '01',
      badge: '01 · UNDERSTAND',
      title: 'Understand Customer Requirements',
      desc: 'We focus on understanding customer expectations, shipment requirements and business priorities to identify suitable logistics solutions.',
      image: '/about/office-story.jpg',
      icon: Search,
      tag: 'Requirement Analysis',
    },
    {
      id: 'step-02',
      num: '02',
      badge: '02 · PLAN',
      title: 'Plan with Precision',
      desc: 'We aim to coordinate logistics activities, resources and processes to support efficient operations.',
      image: '/mission/mission-managers-laptop.jpg',
      icon: CalendarCheck,
      tag: 'Precision Planning',
    },
    {
      id: 'step-03',
      num: '03',
      badge: '03 · EXECUTE',
      title: 'Deliver with Commitment',
      desc: 'We emphasize responsible execution, clear communication and dependable service throughout logistics activities.',
      image: '/about/angled-fleet.jpg',
      icon: Truck,
      tag: 'Responsible Execution',
    },
    {
      id: 'step-04',
      num: '04',
      badge: '04 · IMPROVE',
      title: 'Improve Continuously',
      desc: 'We encourage learning, performance reviews and process improvements to strengthen service quality.',
      image: '/about/harbor-cranes-hd.jpg',
      icon: RotateCw,
      tag: 'Process Evolution',
    },
  ];

  // Section 4: 6 Core Values
  const coreValues = [
    {
      title: 'Integrity',
      desc: 'Acting with honesty, transparency and professional responsibility.',
      icon: ShieldCheck,
      color: '#EA580C',
      bgColor: '#FFF7ED',
      borderColor: '#FFEDD5',
    },
    {
      title: 'Trust',
      desc: 'Building dependable relationships through consistent commitments.',
      icon: HeartHandshake,
      color: '#0284C7',
      bgColor: '#F0F9FF',
      borderColor: '#BAE6FD',
    },
    {
      title: 'Teamwork',
      desc: 'Working together and respecting every contribution.',
      icon: Users,
      color: '#D97706',
      bgColor: '#FEF3C7',
      borderColor: '#FDE68A',
    },
    {
      title: 'Innovation',
      desc: 'Exploring better approaches and encouraging new ideas.',
      icon: Sparkles,
      color: '#8B5CF6',
      bgColor: '#F5F3FF',
      borderColor: '#DDD6FE',
    },
    {
      title: 'Accountability',
      desc: 'Taking ownership of responsibilities and outcomes.',
      icon: CheckCircle2,
      color: '#059669',
      bgColor: '#ECFDF5',
      borderColor: '#A7F3D0',
    },
    {
      title: 'Excellence',
      desc: 'Striving for quality and continuous improvement.',
      icon: Award,
      color: '#E11D48',
      bgColor: '#FFF1F2',
      borderColor: '#FECDD3',
    },
  ];

  // Section 5: 5 Customer Commitments
  const customerCommitments = [
    {
      label: 'Understanding',
      detail: 'Listening to customer needs and expectations.',
    },
    {
      label: 'Communication',
      detail: 'Encouraging clear and timely coordination.',
    },
    {
      label: 'Reliability',
      detail: 'Working towards consistent and dependable service.',
    },
    {
      label: 'Responsibility',
      detail: 'Taking ownership of operational commitments.',
    },
    {
      label: 'Improvement',
      detail: 'Continuously identifying ways to enhance the customer experience.',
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
        .mission-container {
          max-width: 1240px;
          margin: 0 auto;
          width: 100%;
          box-sizing: border-box;
        }

        .mission-padding {
          padding-left: var(--section-horizontal-padding, 132px) !important;
          padding-right: var(--section-horizontal-padding, 132px) !important;
          box-sizing: border-box !important;
        }

        .mission-eyebrow {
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

        .mission-two-col {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 48px;
          align-items: center;
        }

        .mission-three-col {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }

        .mission-process-timeline {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
          position: relative;
        }

        /* Connecting line for desktop timeline */
        .mission-process-timeline::before {
          content: '';
          position: absolute;
          top: 48px;
          left: 12%;
          right: 12%;
          height: 2px;
          background: linear-gradient(90deg, #EA580C 0%, #FED7AA 100%);
          z-index: 0;
        }

        .mission-step-card {
          position: relative;
          z-index: 1;
          background: #FFFFFF;
          border-radius: 18px;
          border: 1px solid #E2E8F0;
          padding: 24px 20px;
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
          transition: all 0.22s ease;
        }

        .mission-step-card:hover {
          transform: translateY(-5px);
          border-color: #EA580C;
          box-shadow: 0 16px 36px -10px rgba(234, 88, 12, 0.16);
        }

        .mission-card-hover {
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
        }

        .mission-card-hover:hover {
          transform: translateY(-5px);
          border-color: #EA580C !important;
          box-shadow: 0 16px 36px -10px rgba(234, 88, 12, 0.16) !important;
        }

        @media (max-width: 1024px) {
          .mission-two-col {
            grid-template-columns: minmax(0, 1fr);
            gap: 40px;
          }
          .mission-three-col {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .mission-process-timeline {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .mission-process-timeline::before {
            display: none;
          }
        }

        @media (max-width: 640px) {
          .mission-three-col,
          .mission-process-timeline {
            grid-template-columns: minmax(0, 1fr);
          }
          .mission-hero-actions {
            flex-direction: column;
            width: 100%;
            align-items: stretch !important;
          }
          .mission-hero-actions button {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>

      {/* ── 1. Global Navigation Header ── */}
      <Header
        onTrackClick={() => openModal('track')}
        onQuoteClick={() => openModal('quote')}
        currentRoute="our-mission"
        bgTheme="light"
        onNavigate={onNavigate}
      />

      {/* =========================================================================
          SECTION 1 – HERO BANNER
          OUR MISSION · WHAT DRIVES US
          Delivering Reliability. Creating Value. Moving Business Forward.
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
        {/* Full-width container port at night image */}
        <img
          src="/mission/hero-port-night.jpg"
          alt="Port and Container Cranes - KPL Mission"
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
            e.currentTarget.src = '/about/harbor-cranes-hd.jpg';
          }}
        />

        {/* Ambient Night Maritime Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(90deg,
              rgba(6, 21, 45, 0.98) 0%,
              rgba(6, 21, 45, 0.94) 42%,
              rgba(6, 21, 45, 0.72) 65%,
              rgba(6, 21, 45, 0.40) 100%)`,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        {/* Warm Amber Accent Glow */}
        <div
          style={{
            position: 'absolute',
            top: '22%',
            left: '10%',
            width: '460px',
            height: '320px',
            background: 'radial-gradient(circle, rgba(234, 88, 12, 0.22) 0%, rgba(6, 21, 45, 0) 70%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        {/* Content Container */}
        <div
          className="mission-container mission-padding"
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
          {/* Breadcrumb Navigation */}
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

            <span style={{ color: '#FFFFFF', fontWeight: '700' }}>Our Mission</span>
          </nav>

          {/* Eyebrow Label */}
          <div className="mission-eyebrow" style={{ fontSize: '11.5px', marginBottom: '12px' }}>
            <span style={{ width: '22px', height: '2px', backgroundColor: '#EA580C', borderRadius: '2px' }} />
            OUR MISSION · WHAT DRIVES US
          </div>

          {/* Heading */}
          <h1
            style={{
              fontSize: 'clamp(24px, 2.7vw, 38px)',
              fontWeight: '900',
              color: '#FFFFFF',
              lineHeight: '1.2',
              letterSpacing: '-0.5px',
              margin: '0 0 16px 0',
              maxWidth: '820px',
            }}
          >
            Delivering Reliability.{' '}
            <span style={{ color: '#FB923C' }}>Creating Value.</span>{' '}
            Moving Business Forward.
          </h1>

          {/* Subtitles: 2 Exact Paragraphs */}
          <div
            style={{
              maxWidth: '700px',
              margin: '0 0 20px 0',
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
              Our mission is to provide dependable, customer-focused logistics solutions through efficient operations,
              professional service and continuous improvement.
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
              We are committed to understanding business requirements, strengthening supply chain coordination and
              building relationships that create long-term value.
            </p>
          </div>

          {/* 3 Core Highlights Strip */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              flexWrap: 'wrap',
              marginBottom: '26px',
            }}
          >
            {[
              'Customer Commitment',
              'Operational Excellence',
              'Continuous Improvement',
            ].map((highlight) => (
              <div
                key={highlight}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#FED7AA',
                  fontSize: '12.5px',
                  fontWeight: '700',
                  backgroundColor: 'rgba(234, 88, 12, 0.15)',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  border: '1px solid rgba(234, 88, 12, 0.3)',
                }}
              >
                <CheckCheck size={14} color="#FB923C" strokeWidth={2.6} />
                <span>{highlight}</span>
              </div>
            ))}
          </div>

          {/* Buttons: Explore Our Values · Contact Our Team */}
          <div
            className="mission-hero-actions"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              flexWrap: 'wrap',
            }}
          >
            <Magnet {...TILE_MAGNET_PROPS}>
              <button
                type="button"
                onClick={() => scrollToSection(valuesRef)}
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
                <span>Explore Our Values</span>
                <ArrowRight size={15} strokeWidth={2.4} />
              </button>
            </Magnet>

            <button
              type="button"
              onClick={() => onNavigate && onNavigate('support')}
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
              <span>Contact Our Team</span>
              <ChevronRight size={15} strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2 – OUR MISSION STATEMENT
          OUR COMMITMENT
          Making Every Logistics Connection Count.
          ========================================================================= */}
      <section
        ref={missionStatementRef}
        style={{
          padding: 'clamp(56px, 6vw, 84px) 0',
          backgroundColor: '#FFFFFF',
          position: 'relative',
        }}
      >
        <div className="mission-container mission-padding">
          <div className="mission-two-col">
            {/* Left Narrative */}
            <div>
              <div className="mission-eyebrow">OUR COMMITMENT</div>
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
                Making Every Logistics{' '}
                <span style={{ color: '#EA580C' }}>Connection Count.</span>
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
                At KPL, our mission is built around delivering value through dependable logistics operations, strong
                customer relationships and a commitment to service quality.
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
                We aim to simplify logistics challenges by understanding customer expectations, coordinating operations
                effectively and continuously identifying opportunities to improve.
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
                We believe that every successful delivery begins with proper planning, responsible execution and a
                commitment to customer satisfaction.
              </p>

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
                  <FileCheck size={16} strokeWidth={2.4} />
                  <span>Proper Planning</span>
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
                  <ShieldCheck size={16} strokeWidth={2.4} />
                  <span>Responsible Execution</span>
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
                  <HeartHandshake size={16} strokeWidth={2.4} />
                  <span>Customer Satisfaction</span>
                </div>
              </div>
            </div>

            {/* Right: Team with tablet / screens tracking shipments */}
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
                src="/mission/mission-team-screens.jpg"
                alt="Logistic Team In Warehouse Tracks Shipments"
                style={{
                  width: '100%',
                  height: '420px',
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
              {/* Floating SLA Badge */}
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
                    Real-Time Dispatch
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: '900', color: '#FFFFFF' }}>
                    Active Multi-Modal Monitoring
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '20px', fontWeight: '900', color: '#FED7AA' }}>99.4%</div>
                  <div style={{ fontSize: '10.5px', color: '#CBD5E1', fontWeight: '700', textTransform: 'uppercase' }}>
                    SLA Adherence
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3 – HOW WE DELIVER OUR MISSION
          A four-step visual process with connected cards & horizontal timeline
          ========================================================================= */}
      <section
        ref={processRef}
        style={{
          padding: 'clamp(56px, 6vw, 84px) 0',
          backgroundColor: '#F8FAFC',
          borderTop: '1px solid #E2E8F0',
          borderBottom: '1px solid #E2E8F0',
        }}
      >
        <div className="mission-container mission-padding">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 48px auto' }}>
            <div className="mission-eyebrow" style={{ justifyContent: 'center' }}>
              OUR OPERATIONAL BLUEPRINT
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
              How We Deliver <span style={{ color: '#EA580C' }}>Our Mission</span>
            </h2>
            <p style={{ fontSize: '15px', color: '#64748B', lineHeight: '1.6', margin: 0 }}>
              A disciplined, four-step visual process engineered to provide seamless cargo execution from initiation to final delivery.
            </p>
          </div>

          <div className="mission-process-timeline">
            {deliverySteps.map((step, idx) => {
              const StepIcon = step.icon;
              return (
                <div
                  key={step.id}
                  className="mission-step-card"
                  onMouseEnter={() => setActiveStep(idx)}
                >
                  {/* Step Image Thumbnail */}
                  <div
                    style={{
                      width: '100%',
                      height: '140px',
                      borderRadius: '12px',
                      overflow: 'hidden',
                      marginBottom: '16px',
                      backgroundColor: '#E2E8F0',
                      position: 'relative',
                    }}
                  >
                    <img
                      src={step.image}
                      alt={step.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                        transition: 'transform 0.3s ease',
                      }}
                      onError={(e) => {
                        e.currentTarget.src = '/about/akpl-headquarters-hd.jpg';
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        top: '10px',
                        left: '10px',
                        width: '32px',
                        height: '32px',
                        borderRadius: '8px',
                        backgroundColor: '#EA580C',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
                      }}
                    >
                      <StepIcon size={16} strokeWidth={2.4} />
                    </div>
                  </div>

                  {/* Step Number Badge */}
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      fontSize: '11px',
                      fontWeight: '800',
                      color: '#0284C7',
                      backgroundColor: '#F0F9FF',
                      border: '1px solid #BAE6FD',
                      padding: '3px 8px',
                      borderRadius: '6px',
                      marginBottom: '10px',
                      alignSelf: 'flex-start',
                    }}
                  >
                    {step.badge}
                  </div>

                  {/* Title */}
                  <h3
                    style={{
                      fontSize: '16.5px',
                      fontWeight: '800',
                      color: '#0A1E3F',
                      lineHeight: '1.3',
                      margin: '0 0 10px 0',
                    }}
                  >
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p
                    style={{
                      fontSize: '13.5px',
                      color: '#475569',
                      lineHeight: '1.6',
                      margin: '0 0 14px 0',
                      flexGrow: 1,
                    }}
                  >
                    {step.desc}
                  </p>

                  {/* Tag */}
                  <div
                    style={{
                      fontSize: '11px',
                      fontWeight: '700',
                      color: '#64748B',
                      backgroundColor: '#F8FAFC',
                      padding: '4px 8px',
                      borderRadius: '6px',
                      border: '1px solid #E2E8F0',
                      alignSelf: 'flex-start',
                    }}
                  >
                    {step.tag}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4 – OUR CORE VALUES
          WHAT WE BELIEVE IN
          The Values Behind Everything We Do.
          ========================================================================= */}
      <section
        ref={valuesRef}
        style={{
          padding: 'clamp(56px, 6vw, 84px) 0',
          backgroundColor: '#FFFFFF',
        }}
      >
        <div className="mission-container mission-padding">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 48px auto' }}>
            <div className="mission-eyebrow" style={{ justifyContent: 'center' }}>
              WHAT WE BELIEVE IN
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
              The Values Behind{' '}
              <span style={{ color: '#EA580C' }}>Everything We Do.</span>
            </h2>
            <p style={{ fontSize: '15px', color: '#64748B', lineHeight: '1.6', margin: 0 }}>
              Our values guide our decisions, shape our working culture and influence how we build relationships with
              customers, employees and business partners.
            </p>
          </div>

          <div className="mission-three-col">
            {coreValues.map((val) => {
              const ValIcon = val.icon;
              return (
                <Magnet key={val.title} {...CARD_MAGNET_PROPS}>
                  <div
                    className="mission-card-hover"
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '18px',
                      padding: '30px 24px',
                      border: '1px solid #E2E8F0',
                      boxShadow: '0 6px 18px -4px rgba(15, 23, 42, 0.04)',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      boxSizing: 'border-box',
                    }}
                  >
                    <div
                      style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '12px',
                        backgroundColor: val.bgColor,
                        border: `1px solid ${val.borderColor}`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '18px',
                        color: val.color,
                      }}
                    >
                      <ValIcon size={22} strokeWidth={2.4} />
                    </div>

                    <h3
                      style={{
                        fontSize: '18px',
                        fontWeight: '800',
                        color: '#0A1E3F',
                        margin: '0 0 10px 0',
                      }}
                    >
                      {val.title}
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
                      {val.desc}
                    </p>
                  </div>
                </Magnet>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5 – OUR COMMITMENT TO CUSTOMERS
          Your Business Goals. Our Commitment.
          ========================================================================= */}
      <section
        ref={commitmentRef}
        style={{
          padding: 'clamp(56px, 6vw, 84px) 0',
          backgroundColor: '#F8FAFC',
          borderTop: '1px solid #E2E8F0',
          borderBottom: '1px solid #E2E8F0',
        }}
      >
        <div className="mission-container mission-padding">
          <div className="mission-two-col" style={{ alignItems: 'center' }}>
            {/* Left: Imagery of supervisors discussing issues */}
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
                src="/mission/mission-managers-laptop.jpg"
                alt="Man and woman managers discussing logistics issues in warehouse"
                style={{
                  width: '100%',
                  height: '460px',
                  objectFit: 'cover',
                  display: 'block',
                }}
                onError={(e) => {
                  e.currentTarget.src = '/mission/mission-handshake.jpg';
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(6, 21, 45, 0.88) 0%, rgba(6, 21, 45, 0.20) 50%, transparent 100%)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '20px',
                  left: '20px',
                  right: '20px',
                  backgroundColor: 'rgba(255, 255, 255, 0.96)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '12px',
                  padding: '16px 18px',
                  border: '1px solid #FED7AA',
                }}
              >
                <div style={{ fontSize: '11px', fontWeight: '800', color: '#EA580C', textTransform: 'uppercase', marginBottom: '2px' }}>
                  Client Commitment Guarantee
                </div>
                <div style={{ fontSize: '14px', fontWeight: '800', color: '#0A1E3F' }}>
                  Dedicated Global Account Managers & SLA Adherence
                </div>
              </div>
            </div>

            {/* Right: Customer Commitment List */}
            <div>
              <div className="mission-eyebrow">CLIENT-FIRST PHILOSOPHY</div>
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
                Your Business Goals.{' '}
                <span style={{ color: '#EA580C' }}>Our Commitment.</span>
              </h2>

              <p
                style={{
                  fontSize: '15px',
                  color: '#475569',
                  lineHeight: '1.68',
                  margin: '0 0 10px 0',
                  fontWeight: '400',
                }}
              >
                We recognize that reliable logistics operations play an important role in business success.
              </p>

              <p
                style={{
                  fontSize: '14px',
                  color: '#64748B',
                  fontWeight: '600',
                  margin: '0 0 24px 0',
                }}
              >
                Our customer commitment focuses on:
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {customerCommitments.map((item, idx) => (
                  <div
                    key={item.label}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '14px',
                      backgroundColor: '#FFFFFF',
                      padding: '14px 18px',
                      borderRadius: '12px',
                      border: '1px solid #E2E8F0',
                    }}
                  >
                    <div
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        backgroundColor: '#FFF7ED',
                        color: '#EA580C',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: '1px',
                      }}
                    >
                      <CheckCircle2 size={16} strokeWidth={2.4} />
                    </div>
                    <div>
                      <span style={{ fontWeight: '800', color: '#0A1E3F', fontSize: '14.5px' }}>
                        {item.label}:
                      </span>{' '}
                      <span style={{ color: '#475569', fontSize: '14px', lineHeight: '1.6' }}>
                        {item.detail}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6 – PEOPLE BEHIND OUR MISSION
          OUR PEOPLE
          Strong Teams Build Stronger Logistics.
          ========================================================================= */}
      <section
        ref={peopleRef}
        style={{
          padding: 'clamp(56px, 6vw, 84px) 0',
          backgroundColor: '#FFFFFF',
        }}
      >
        <div className="mission-container mission-padding">
          <div className="mission-two-col">
            {/* Left Narrative */}
            <div>
              <div className="mission-eyebrow">
                <Users size={16} strokeWidth={2.4} />
                <span>OUR PEOPLE</span>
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
                Strong Teams Build{' '}
                <span style={{ color: '#EA580C' }}>Stronger Logistics.</span>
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
                Our people are an important part of our mission. We believe collaboration, professional development and
                shared responsibility help create a stronger organization.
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
                We aim to encourage a working environment where employees can contribute ideas, develop their capabilities
                and work together towards common goals.
              </p>

              <Magnet {...TILE_MAGNET_PROPS}>
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate('careers')}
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
                    boxShadow: '0 4px 16px rgba(234, 88, 12, 0.4)',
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
                  <span>Discover Careers & Culture</span>
                  <ArrowRight size={15} strokeWidth={2.4} />
                </button>
              </Magnet>
            </div>

            {/* Right: Portrait of distribution warehouse team standing together */}
            <div
              style={{
                borderRadius: '20px',
                overflow: 'hidden',
                border: '1px solid #FED7AA',
                boxShadow: '0 20px 45px -12px rgba(10, 30, 63, 0.14)',
                backgroundColor: '#06152D',
              }}
            >
              <img
                src="/mission/mission-team-portrait.jpg"
                alt="Portrait of distribution warehouse team standing together"
                style={{
                  width: '100%',
                  height: '420px',
                  objectFit: 'cover',
                  display: 'block',
                }}
                onError={(e) => {
                  e.currentTarget.src = '/about/kpl-careers-culture-team.jpg';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7 – FINAL CTA
          OUR MISSION · OUR COMMITMENT
          Every Connection Matters. Every Commitment Counts.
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
          className="mission-container mission-padding"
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
            OUR MISSION · OUR COMMITMENT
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
            Every Connection Matters.{' '}
            <span style={{ color: '#EA580C' }}>Every Commitment Counts.</span>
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
            Let's work together to create dependable logistics solutions and stronger business relationships.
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
                onClick={() => setLeadershipModalOpen(true)}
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
                  boxShadow: '0 4px 16px rgba(234, 88, 12, 0.35)',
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
                <span>Meet Our Leadership</span>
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

      {/* Leadership Discovery Modal */}
      {leadershipModalOpen && (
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
          onClick={() => setLeadershipModalOpen(false)}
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
                  <Users size={20} strokeWidth={2.4} />
                </div>
                <div>
                  <div style={{ fontSize: '11px', fontWeight: '800', color: '#EA580C', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    03 · OUR PEOPLE & LEADERSHIP
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: '900', color: '#0A1E3F', margin: 0 }}>
                    Leadership That Inspires Progress
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLeadershipModalOpen(false)}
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
                Our people and leadership guide our commitment to professional growth and organizational excellence.
              </p>
              <p style={{ fontSize: '14px', color: '#64748B', lineHeight: '1.65', margin: '0 0 20px 0' }}>
                Behind every shipment is a seasoned team of freight directors, licensed customs brokers, logistics coordinators, and client advisors dedicated to making global trade seamless.
              </p>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => {
                    setLeadershipModalOpen(false);
                    if (onNavigate) onNavigate('careers');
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
                  Explore Careers & Team Culture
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

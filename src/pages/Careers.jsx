import React, { useState, useEffect, useRef } from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { TrackModal } from '../components/common/TrackModal';
import Magnet, { TILE_MAGNET_PROPS } from '../components/common/Magnet';
import {
  Users,
  Briefcase,
  Globe,
  MapPin,
  Clock,
  DollarSign,
  Heart,
  Shield,
  Zap,
  TrendingUp,
  Award,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Check,
  CheckCheck,
  Search,
  Filter,
  X,
  FileText,
  Upload,
  Send,
  Building2,
  GraduationCap,
  Plane,
  Ship,
  Truck,
  Coffee,
  Laptop,
  Smile,
  HelpCircle,
  ExternalLink,
  ChevronDown,
  Home,
  CheckCircle2,
} from 'lucide-react';

export const Careers = ({ onNavigate }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('quote');

  // Job Search & Filtering States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedExperience, setSelectedExperience] = useState('All');

  // Interactive Application Modal State
  const [activeJobForApplication, setActiveJobForApplication] = useState(null);
  const [applicationModalOpen, setApplicationModalOpen] = useState(false);
  const [applicationSubmitted, setApplicationSubmitted] = useState(false);
  const [applicationForm, setApplicationForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    currentLocation: '',
    linkedin: '',
    experienceYears: '3-5 years',
    coverNote: '',
    resumeFileName: '',
  });

  // Section references for smooth scrolling
  const openPositionsRef = useRef(null);
  const cultureRef = useRef(null);
  const benefitsRef = useRef(null);
  const processRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const scrollToSection = (ref) => {
    if (ref && ref.current) {
      const headerOffset = 100;
      const elementPosition = ref.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // 12 Comprehensive, Enterprise Logistics Job Listings
  const jobListings = [
    {
      id: 'job-01',
      title: 'Senior Ocean Freight Corridor Specialist',
      department: 'Supply Chain & Freight',
      location: 'Singapore Hub',
      country: 'Singapore',
      type: 'Full-Time',
      level: 'Senior',
      salary: '$95,000 - $130,000 + Incentive',
      posted: '2 days ago',
      tags: ['FCL / LCL', 'Trans-Pacific', 'Carrier Allocation', 'Incoterms 2020'],
      description:
        'Architect high-velocity maritime trade lanes between Asian manufacturing centers and North American container hubs. Secure preferential space allotments with Tier-1 ocean shipping alliances and manage complex bonded transshipment workflows.',
    },
    {
      id: 'job-02',
      title: 'Lead Trade Compliance & Customs Attorney',
      department: 'Customs & Compliance',
      location: 'Rotterdam Hub',
      country: 'Netherlands',
      type: 'Full-Time',
      level: 'Lead',
      salary: '€110,000 - €145,000 + Equity',
      posted: 'Just now',
      tags: ['EU Customs Code', 'AEO Certification', 'Dual-Use Goods', 'Tariff Audits'],
      description:
        'Lead our European Union regulatory compliance architecture. Guide multinational clients through cross-border VAT exemptions, anti-dumping duty mitigation, and licensed AEO bonded warehouse compliance across Rotterdam and Antwerp.',
    },
    {
      id: 'job-03',
      title: 'Director of Air Charter & Emergency Express',
      department: 'Air Freight & Charters',
      location: 'Dubai Hub',
      country: 'United Arab Emirates',
      type: 'Full-Time',
      level: 'Executive',
      salary: '$140,000 - $180,000 + Bonus',
      posted: '3 days ago',
      tags: ['B747 / B777 Charters', 'Pharma Cool-Chain', 'AOG Aircraft-on-Ground', 'IATA CEIV'],
      description:
        'Direct 24/7 global air charter operations out of Dubai International (DXB) and Al Maktoum (DWC). Orchestrate emergency aerospace, cold-chain pharmaceutical, and high-value project cargo flights across EMEA and APAC corridors.',
    },
    {
      id: 'job-04',
      title: 'Principal Supply Chain Software Engineer',
      department: 'Trade Tech & Engineering',
      location: 'Remote / Global',
      country: 'Global Remote',
      type: 'Full-Time',
      level: 'Lead',
      salary: '$150,000 - $195,000 + Equity',
      posted: '1 week ago',
      tags: ['AIS Telemetry', 'Distributed Systems', 'Go / Node.js', 'React / TypeScript'],
      description:
        'Design and scale KPL’s real-time AIS vessel telemetry and predictive multi-modal routing engine. Process millions of live satellite signals and sensor events to deliver sub-minute ETA predictions to enterprise shippers.',
    },
    {
      id: 'job-05',
      title: 'Enterprise Key Accounts Director (Americas)',
      department: 'Enterprise Sales',
      location: 'Los Angeles Hub',
      country: 'United States',
      type: 'Full-Time',
      level: 'Senior',
      salary: '$135,000 - $175,000 + Commission',
      posted: '4 days ago',
      tags: ['Fortune 500', 'Trans-Pacific Freight', 'RFP Leadership', 'Contract Logistics'],
      description:
        'Grow relationships with Fortune 500 retailers, automotive manufacturers, and tech enterprises. Position KPL’s integrated ocean, air, customs, and domestic drayage solutions as the cornerstone of their supply chain resilience.',
    },
    {
      id: 'job-06',
      title: 'Multimodal Hub Operations Manager',
      department: 'Supply Chain & Freight',
      location: 'Mumbai Hub',
      country: 'India',
      type: 'Full-Time',
      level: 'Senior',
      salary: '₹28,00,000 - ₹38,00,000 + Bonus',
      posted: '5 days ago',
      tags: ['Nhava Sheva (JNPT)', 'Container Freight Station', 'ICD Rail', 'Bonded Yard'],
      description:
        'Oversee high-volume export/import clearance and rail-intermodal connectivity connecting Maharashtra industrial clusters to Nhava Sheva deep-water berths. Champion zero-dwell container turnaround and strict safety standards.',
    },
    {
      id: 'job-07',
      title: 'Senior Cold-Chain & Perishables Specialist',
      department: 'Supply Chain & Freight',
      location: 'Rotterdam Hub',
      country: 'Netherlands',
      type: 'Full-Time',
      level: 'Senior',
      salary: '€85,000 - €115,000',
      posted: '1 week ago',
      tags: ['Reefer Cargo', 'Phytosanitary', 'Controlled Atmosphere', 'Cold Storage'],
      description:
        'Supervise temperature-controlled reefer cargo flows for fresh agricultural produce, meat, and biopharma consignments arriving via Port of Rotterdam with real-time IoT temperature logging.',
    },
    {
      id: 'job-08',
      title: 'AI Logistics & Operations Research Scientist',
      department: 'Trade Tech & Engineering',
      location: 'Singapore Hub / Hybrid',
      country: 'Singapore',
      type: 'Full-Time',
      level: 'Lead',
      salary: '$130,000 - $170,000 + Stock',
      posted: '3 days ago',
      tags: ['Machine Learning', 'Route Optimization', 'Integer Programming', 'Python / PyTorch'],
      description:
        'Invent proprietary optimization models for container stowage, bunker fuel minimization, and multi-leg freight consolidation. Turn complex global supply chain constraints into elegant, high-margin algorithmic victories.',
    },
    {
      id: 'job-09',
      title: 'Licensed In-House Customs Broker',
      department: 'Customs & Compliance',
      location: 'Los Angeles Hub',
      country: 'United States',
      type: 'Full-Time',
      level: 'Mid-Senior',
      salary: '$90,000 - $120,000',
      posted: '6 days ago',
      tags: ['US CBP License', 'HTSUS Classification', 'PGA / FDA / EPA', 'Remote Filing'],
      description:
        'File and clear high-volume maritime and air import entries directly through US Customs ACE. Perform classification audits, anti-dumping reviews, and partner government agency coordination.',
    },
    {
      id: 'job-10',
      title: 'Global Air Cargo Charter Coordinator',
      department: 'Air Freight & Charters',
      location: 'Frankfurt Hub',
      country: 'Germany',
      type: 'Full-Time',
      level: 'Mid',
      salary: '€70,000 - €90,000',
      posted: '1 week ago',
      tags: ['FRA Hub', 'ULD Palletization', 'Dangerous Goods (DGR)', 'Night Operations'],
      description:
        'Execute fast-turnaround air charter bookings, ramp handling oversight, and unit load device (ULD) optimization at Frankfurt CargoCity. Coordinate tarmac transport for high-urgency automotive components.',
    },
    {
      id: 'job-11',
      title: 'Strategic Supply Chain Solutions Architect',
      department: 'Enterprise Sales',
      location: 'Dubai Hub',
      country: 'United Arab Emirates',
      type: 'Full-Time',
      level: 'Senior',
      salary: '$115,000 - $155,000',
      posted: '4 days ago',
      tags: ['Supply Chain Redesign', 'Nearshoring', 'Tariff Engineering', 'Control Tower'],
      description:
        'Partner with enterprise prospects to diagnose structural supply chain vulnerabilities. Design bespoke cross-dock, bonded warehouse, and multi-modal distribution architectures.',
    },
    {
      id: 'job-12',
      title: 'Global People & Talent Acquisition Lead',
      department: 'People & Operations',
      location: 'Singapore Hub',
      country: 'Singapore',
      type: 'Full-Time',
      level: 'Senior',
      salary: '$85,000 - $115,000',
      posted: '2 days ago',
      tags: ['Global Mobility', 'Tech & Logistics Recruiting', 'Employer Brand', 'Executive Search'],
      description:
        'Lead our cross-border talent acquisition engine across EMEA, APAC, and the Americas. Champion our culture of radical transparency, diversity, and rapid career advancement as we scale to 2,000+ team members.',
    },
  ];

  // Unique Filter Arrays
  const departments = ['All', 'Supply Chain & Freight', 'Customs & Compliance', 'Air Freight & Charters', 'Trade Tech & Engineering', 'Enterprise Sales', 'People & Operations'];
  const locations = ['All', 'Singapore Hub', 'Rotterdam Hub', 'Dubai Hub', 'Los Angeles Hub', 'Mumbai Hub', 'Frankfurt Hub', 'Remote / Global'];
  const experienceLevels = ['All', 'Senior', 'Lead', 'Executive', 'Mid', 'Mid-Senior'];

  // Filter Computation
  const filteredJobs = jobListings.filter((job) => {
    const matchesSearch =
      searchQuery.trim() === '' ||
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesDept = selectedDept === 'All' || job.department === selectedDept;
    const matchesLoc = selectedLocation === 'All' || job.location === selectedLocation;
    const matchesExp = selectedExperience === 'All' || job.level === selectedExperience;

    return matchesSearch && matchesDept && matchesLoc && matchesExp;
  });

  const handleApplyClick = (job) => {
    setActiveJobForApplication(job);
    setApplicationSubmitted(false);
    setApplicationModalOpen(true);
  };

  const handleApplicationSubmit = (e) => {
    e.preventDefault();
    if (!applicationForm.fullName || !applicationForm.email) return;
    setApplicationSubmitted(true);
  };

  return (
    <div
      className="careers-page-root"
      style={{
        width: '100%',
        minHeight: '100vh',
        backgroundColor: '#F8FAFC',
        position: 'relative',
        overflowX: 'clip',
      }}
    >
      {/* Scoped CSS for Perfect Margins & Alignment matching Track Cargo */}
      <style>{`
        :root {
          --section-horizontal-padding: 132px;
        }
        @media (max-width: 1400px) {
          :root {
            --section-horizontal-padding: 80px;
          }
        }
        @media (max-width: 1100px) {
          :root {
            --section-horizontal-padding: 40px;
          }
          .careers-three-col-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
          .careers-four-col-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
        @media (max-width: 768px) {
          :root {
            --section-horizontal-padding: 20px;
          }
          .careers-three-col-grid {
            grid-template-columns: 1fr !important;
          }
          .careers-four-col-grid {
            grid-template-columns: 1fr !important;
          }
          .careers-two-col-grid {
            grid-template-columns: 1fr !important;
          }
          .careers-metric-strip-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>

      {/* 1. Global Navigation Header */}
      <Header
        activeRoute="careers"
        onTrackClick={() => onNavigate && onNavigate('track-shipment')}
        onQuoteClick={() => setModalOpen(true)}
        bgTheme="light"
        onNavigate={onNavigate}
      />

      {/* 2. Full-Width End-to-End Hero Banner (Edge-to-Edge) matching Track Cargo */}
      <section
        className="corporate-careers-hero-banner"
        style={{
          width: '100%',
          maxWidth: '100vw',
          position: 'relative',
          overflow: 'hidden',
          minHeight: '360px',
          maxHeight: '520px',
          height: 'clamp(380px, 34vw, 480px)',
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#E4EEF6',
        }}
      >
        {/* Full-Width Panoramic Background Image */}
        <img
          src="/about/kpl-careers-culture-team.jpg"
          alt="KPL Global Logistics Careers & Culture"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'right 20%',
            display: 'block',
            zIndex: 0,
            transform: 'translateZ(0)',
            filter: 'contrast(1.05) brightness(1.02) saturate(1.08)',
            imageRendering: 'high-quality',
          }}
          onError={(e) => {
            e.currentTarget.src = '/about/office-story.jpg';
          }}
        />

        {/* Minimized Soft Left-Side Sky Shade (fades to transparent before 68%) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(to right,
              rgba(238, 245, 252, 0.96) 0%,
              rgba(238, 245, 252, 0.88) 25%,
              rgba(238, 245, 252, 0.50) 44%,
              rgba(238, 245, 252, 0.12) 56%,
              rgba(238, 245, 252, 0.0) 68%,
              rgba(0, 0, 0, 0) 100%)`,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        {/* Text Overlay — Aligned to exact same margin guides as Track Cargo */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            width: '100%',
            padding: '0 var(--section-horizontal-padding, 132px)',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            paddingTop: '20px',
            paddingBottom: '48px',
          }}
        >
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '13px',
              color: '#334155',
              marginBottom: '20px',
            }}
          >
            <button
              onClick={() => onNavigate && onNavigate('home')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: '#0F172A',
                fontWeight: '600',
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                transition: 'color 0.15s ease',
                textShadow: '0 1px 3px rgba(255, 255, 255, 0.8)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#EA580C')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#0F172A')}
            >
              <Home size={14} color="#0F172A" strokeWidth={2.4} />
              <span>Home</span>
            </button>

            <span style={{ color: '#64748B', userSelect: 'none' }}>/</span>

            <button
              onClick={() => onNavigate && onNavigate('about')}
              style={{
                color: '#0F172A',
                fontWeight: '600',
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                transition: 'color 0.15s ease',
                textShadow: '0 1px 3px rgba(255, 255, 255, 0.8)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#EA580C')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#0F172A')}
            >
              Our Company
            </button>

            <span style={{ color: '#64748B', userSelect: 'none' }}>/</span>

            <span
              style={{
                color: '#334155',
                fontWeight: '700',
                textShadow: '0 1px 3px rgba(255, 255, 255, 0.8)',
              }}
            >
              Careers & Culture
            </span>
          </nav>

          {/* Main Hero Heading */}
          <h1
            style={{
              fontSize: 'clamp(24px, 2.6vw, 34px)',
              fontWeight: '900',
              color: '#0A1E3F',
              lineHeight: '1.16',
              letterSpacing: '-0.5px',
              margin: '0 0 6px 0',
              fontFamily: 'var(--font-heading, "Inter", sans-serif)',
              textShadow: '0 1px 2px rgba(255, 255, 255, 0.7)',
            }}
          >
            Careers & <span style={{ color: '#EA580C' }}>Culture</span>
          </h1>

          {/* Subtitle */}
          <p
            style={{
              fontSize: 'clamp(13px, 1.1vw, 14.5px)',
              color: '#1E293B',
              margin: 0,
              maxWidth: '680px',
              lineHeight: '1.45',
              fontWeight: '500',
              textShadow: '0 1px 2px rgba(255, 255, 255, 0.7)',
            }}
          >
            Explore professional pathways, cross-border mobility, and join KPL’s global logistics family moving physical commerce across 200+ countries.
          </p>
        </div>
      </section>

      {/* 3. Main Content Container matching Track Cargo's exact padding */}
      <main
        style={{
          width: '100%',
          padding: '0 var(--section-horizontal-padding, 132px) 64px var(--section-horizontal-padding, 132px)',
          boxSizing: 'border-box',
        }}
      >
        {/* =========================================================================
            CARD 1: ELEVATED CONSOLE & LIVE METRICS (Overlapping Hero by -30px)
            Matches exact layout & vertical alignment of Track Cargo Search Card
            ========================================================================= */}
        <div style={{ marginTop: '-30px', position: 'relative', zIndex: 3, marginBottom: '36px' }}>
          <div
            style={{
              backgroundColor: '#FFFFFF',
              borderRadius: '16px',
              border: '1px solid #E2E8F0',
              boxShadow: '0 10px 32px rgba(15, 23, 42, 0.08)',
              padding: '24px 30px',
              boxSizing: 'border-box',
            }}
          >
            {/* Top Eyebrow & Status Row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px',
                marginBottom: '18px',
                paddingBottom: '16px',
                borderBottom: '1.5px solid #FED7AA',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    backgroundColor: '#DCFCE7',
                    border: '1px solid #86EFAC',
                    color: '#16A34A',
                    fontSize: '11.5px',
                    fontWeight: '800',
                    padding: '4px 10px',
                    borderRadius: '20px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}
                >
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: '#16A34A' }} />
                  14 Open Positions
                </span>
                <span style={{ color: '#CBD5E1' }}>•</span>
                <span style={{ fontSize: '13px', fontWeight: '700', color: '#0A1E3F' }}>
                  Hiring Across Singapore, Rotterdam, Dubai, Mumbai, & Los Angeles
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => scrollToSection(openPositionsRef)}
                  style={{
                    backgroundColor: '#EA580C',
                    color: '#FFFFFF',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '8px 16px',
                    fontSize: '12.5px',
                    fontWeight: '800',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    boxShadow: '0 2px 8px rgba(234, 88, 12, 0.3)',
                  }}
                >
                  <span>View All Openings</span>
                  <ArrowRight size={13} strokeWidth={2.4} />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection(cultureRef)}
                  style={{
                    backgroundColor: '#FFF7ED',
                    color: '#0A1E3F',
                    border: '1.5px solid #FED7AA',
                    borderRadius: '8px',
                    padding: '8px 14px',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  Culture DNA
                </button>
              </div>
            </div>

            {/* 4 Stat Highlights in a Responsive Strip */}
            <div
              className="careers-metric-strip-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                gap: '16px',
              }}
            >
              <div
                style={{
                  backgroundColor: '#FFF7ED',
                  border: '1.5px solid #FED7AA',
                  borderRadius: '12px',
                  padding: '14px 16px',
                }}
              >
                <div style={{ fontSize: '24px', fontWeight: '900', color: '#EA580C', lineHeight: '1' }}>18+</div>
                <div style={{ fontSize: '11px', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', marginTop: '4px' }}>
                  Global Maritime & Air Hubs
                </div>
              </div>

              <div
                style={{
                  backgroundColor: '#F0F9FF',
                  border: '1.5px solid #BAE6FD',
                  borderRadius: '12px',
                  padding: '14px 16px',
                }}
              >
                <div style={{ fontSize: '24px', fontWeight: '900', color: '#0284C7', lineHeight: '1' }}>4.8 ★</div>
                <div style={{ fontSize: '11px', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', marginTop: '4px' }}>
                  Glassdoor Employee Rating
                </div>
              </div>

              <div
                style={{
                  backgroundColor: '#F0FDF4',
                  border: '1.5px solid #BBF7D0',
                  borderRadius: '12px',
                  padding: '14px 16px',
                }}
              >
                <div style={{ fontSize: '24px', fontWeight: '900', color: '#16A34A', lineHeight: '1' }}>92%</div>
                <div style={{ fontSize: '11px', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', marginTop: '4px' }}>
                  Internal Promotion Rate
                </div>
              </div>

              <div
                style={{
                  backgroundColor: '#FAF5FF',
                  border: '1.5px solid #E9D5FF',
                  borderRadius: '12px',
                  padding: '14px 16px',
                }}
              >
                <div style={{ fontSize: '24px', fontWeight: '900', color: '#8B5CF6', lineHeight: '1' }}>&lt; 48h</div>
                <div style={{ fontSize: '11px', fontWeight: '700', color: '#64748B', textTransform: 'uppercase', marginTop: '4px' }}>
                  Candidate Interview SLA
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            SECTION 1: OUR CULTURE DNA & OPERATING VALUES (6 Cards)
            Styled identically to Enterprise Visibility in Track Cargo
            ========================================================================= */}
        <div ref={cultureRef} style={{ marginBottom: '48px' }}>
          {/* Section Header */}
          <div
            style={{
              textAlign: 'center',
              maxWidth: '820px',
              margin: '0 auto 32px auto',
              padding: '0 16px',
            }}
          >
            <span
              style={{
                fontSize: '12px',
                fontWeight: '800',
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: '#EA580C',
                display: 'inline-block',
                marginBottom: '10px',
                fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
              }}
            >
              Foundational Culture DNA
            </span>
            <h2
              style={{
                fontSize: 'clamp(21px, 2.1vw, 28px)',
                fontWeight: '800',
                color: '#0A1E3F',
                lineHeight: '1.2',
                letterSpacing: '-0.025em',
                margin: '0 0 12px 0',
                fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
              }}
            >
              The principles that power our global leadership
            </h2>
            <p
              style={{
                fontSize: '15px',
                color: '#64748B',
                lineHeight: '1.55',
                margin: '0 auto',
                maxWidth: '680px',
                fontWeight: '400',
              }}
            >
              Global commerce operates around the clock. Our teams excel in high-stakes environments because our culture
              replaces bureaucracy with radical ownership, psychological safety, and mutual elevation.
            </p>
          </div>

          {/* 6 Culture Cards Grid */}
          <div
            className="careers-three-col-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: '20px',
            }}
          >
            {[
              {
                icon: Shield,
                title: 'Radical Ownership & Accountability',
                badge: 'Sacred Trust',
                color: '#EA580C',
                desc: 'When high-value cargo is in transit, excuses don’t deliver shipments. Every team member possesses the autonomy and authority to make immediate operational decisions to guarantee client success.',
                stat: '100% Decision Autonomy',
              },
              {
                icon: Globe,
                title: 'Cross-Border Global Mobility',
                badge: '5 Continents',
                color: '#0284C7',
                desc: 'We don’t believe in geographical career ceilings. Our sponsored international rotation track enables team members to live and work across Singapore, Rotterdam, Dubai, and Los Angeles.',
                stat: 'Sponsored Visas & Housing',
              },
              {
                icon: GraduationCap,
                title: 'Continuous Mastery & Licensing',
                badge: '100% Sponsored',
                color: '#16A34A',
                desc: 'KPL covers 100% of the tuition and testing fees for professional certifications including licensed Customs Brokerage (LCB), IATA Cargo, FIATA forwarding, and executive leadership diplomas.',
                stat: '$3,500 Annual Learning Grant',
              },
              {
                icon: Zap,
                title: 'High-Velocity Trade Tech Innovation',
                badge: 'Digital Freight',
                color: '#8B5CF6',
                desc: 'We aren’t just a traditional logistics provider; we write the code that powers modern supply chains. Our proprietary AIS tracking, automated tariffs, and digital customs algorithms lead the sector.',
                stat: 'In-House Tech Stack',
              },
              {
                icon: Heart,
                title: 'Whole-Person Health & Family Care',
                badge: 'Wellness First',
                color: '#EC4899',
                desc: 'Logistics requires sharp focus, which is why we care deeply for our people. Enjoy comprehensive health and dental coverage, mental wellbeing allowances, and 16 weeks of fully paid parental leave.',
                stat: 'Zero-Deductible Health Plans',
              },
              {
                icon: Award,
                title: 'Unconditional Integrity & Ethics',
                badge: 'Zero Compromise',
                color: '#D97706',
                desc: 'We operate in complex international jurisdictions with unshakeable moral clarity. Our reputation is our greatest commercial asset, and we champion ethical, sustainable global trade practices.',
                stat: 'AEO & ISO Compliant',
              },
            ].map((pillar, idx) => {
              const IconComp = pillar.icon;
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '16px',
                    padding: '24px',
                    boxShadow: '0 4px 16px rgba(15, 23, 42, 0.05)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#FED7AA';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = '0 12px 28px -6px rgba(234, 88, 12, 0.12)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#E2E8F0';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 16px rgba(15, 23, 42, 0.05)';
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                      <div
                        style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '12px',
                          backgroundColor: '#FFF7ED',
                          border: '1.5px solid #FDBA74',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 0 0 2px #FFFFFF',
                        }}
                      >
                        <IconComp size={20} color={pillar.color} strokeWidth={2.4} />
                      </div>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: '800',
                          color: '#EA580C',
                          backgroundColor: '#FFEDD5',
                          padding: '3px 10px',
                          borderRadius: '16px',
                          textTransform: 'uppercase',
                        }}
                      >
                        {pillar.badge}
                      </span>
                    </div>

                    <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0A1E3F', margin: '0 0 8px 0', lineHeight: '1.3' }}>
                      {pillar.title}
                    </h3>

                    <p style={{ fontSize: '13px', color: '#475569', lineHeight: '1.6', margin: '0 0 18px 0' }}>
                      {pillar.desc}
                    </p>
                  </div>

                  <div
                    style={{
                      borderTop: '1.5px dashed #FED7AA',
                      paddingTop: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '11.5px',
                      fontWeight: '800',
                      color: pillar.color,
                    }}
                  >
                    <CheckCheck size={15} strokeWidth={2.4} color={pillar.color} />
                    <span>{pillar.stat}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            SECTION 2: GLOBAL TOTAL REWARDS & BENEFITS MATRIX (8 Cards)
            ========================================================================= */}
        <div ref={benefitsRef} style={{ marginBottom: '48px' }}>
          <div
            style={{
              textAlign: 'center',
              maxWidth: '800px',
              margin: '0 auto 32px auto',
              padding: '0 16px',
            }}
          >
            <span
              style={{
                fontSize: '12px',
                fontWeight: '800',
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: '#EA580C',
                display: 'inline-block',
                marginBottom: '10px',
                fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
              }}
            >
              Total Rewards & Benefits
            </span>
            <h2
              style={{
                fontSize: 'clamp(21px, 2.1vw, 28px)',
                fontWeight: '800',
                color: '#0A1E3F',
                lineHeight: '1.2',
                letterSpacing: '-0.025em',
                margin: '0 0 12px 0',
                fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
              }}
            >
              Designed for life. Engineered for growth.
            </h2>
            <p
              style={{
                fontSize: '15px',
                color: '#64748B',
                lineHeight: '1.55',
                margin: '0 auto',
                maxWidth: '660px',
              }}
            >
              Our total compensation package is among the top 5% in the international freight industry, ensuring you and
              your family feel completely secure.
            </p>
          </div>

          <div
            className="careers-four-col-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: '18px',
            }}
          >
            {[
              {
                icon: DollarSign,
                title: 'Top-Tier Compensation',
                subtitle: 'Above-Market Baseline + Bonuses',
                desc: 'Highly competitive base salary, quarterly performance bonuses, and annual cost-of-living adjustments across all hubs.',
              },
              {
                icon: Heart,
                title: 'Comprehensive Health & Care',
                subtitle: 'Zero-Deductible Global Coverage',
                desc: 'Medical, dental, vision, and mental healthcare with global emergency evacuation coverage and wellness stipends.',
              },
              {
                icon: Plane,
                title: 'Relocation & Visa Sponsorship',
                subtitle: 'Seamless Cross-Border Moves',
                desc: 'Full corporate legal support, visa filing, flight stipends, and 60 days of serviced corporate housing for international moves.',
              },
              {
                icon: Laptop,
                title: 'Premier Tech & Equipment',
                subtitle: 'MacBook Pro / Dual 4K Displays',
                desc: 'Choice of high-performance workstation, ergonomic desk stipend, and monthly home internet and phone expense allowance.',
              },
              {
                icon: Coffee,
                title: 'Flexible Hybrid Work',
                subtitle: 'Autonomy Over Your Schedule',
                desc: 'Freedom to work between our ultra-modern regional command hubs and your home office with structured async collaboration.',
              },
              {
                icon: Clock,
                title: 'Generous Paid Time Off',
                subtitle: '28+ Days Vacation + Holidays',
                desc: 'Ample paid time off, paid volunteer days, wellness recharge Fridays, and 16 weeks of fully paid parental leave for all parents.',
              },
              {
                icon: GraduationCap,
                title: '$3,500 Learning Budget',
                subtitle: 'Personal Growth & Licensing',
                desc: 'Annual discretionary grant to attend international trade conventions, enroll in executive courses, or master new languages.',
              },
              {
                icon: Shield,
                title: 'Retirement & Long-Term Wealth',
                subtitle: '401(k) / Provident Match',
                desc: 'Generous company matching into regional pension and retirement funds, plus long-term equity participation for senior leaders.',
              },
            ].map((benefit, bIdx) => {
              const BIcon = benefit.icon;
              return (
                <div
                  key={bIdx}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '14px',
                    padding: '20px',
                    boxShadow: '0 2px 10px rgba(15, 23, 42, 0.04)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#FED7AA';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = '0 8px 24px -4px rgba(234, 88, 12, 0.10)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#E2E8F0';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 10px rgba(15, 23, 42, 0.04)';
                  }}
                >
                  <div
                    style={{
                      width: '38px',
                      height: '38px',
                      borderRadius: '10px',
                      backgroundColor: '#FFF7ED',
                      border: '1.5px solid #FDBA74',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '12px',
                      boxShadow: '0 0 0 2px #FFFFFF',
                    }}
                  >
                    <BIcon size={18} color="#EA580C" strokeWidth={2.4} />
                  </div>
                  <h4 style={{ fontSize: '14.5px', fontWeight: '800', color: '#0A1E3F', margin: '0 0 3px 0' }}>
                    {benefit.title}
                  </h4>
                  <div style={{ fontSize: '11px', fontWeight: '700', color: '#EA580C', marginBottom: '8px' }}>
                    {benefit.subtitle}
                  </div>
                  <p style={{ fontSize: '12px', color: '#475569', lineHeight: '1.55', margin: 0 }}>
                    {benefit.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* =========================================================================
            SECTION 3: LIVE OPEN POSITIONS BOARD (Search, Filters, & 12 Job Cards)
            ========================================================================= */}
        <div ref={openPositionsRef} style={{ marginBottom: '48px' }}>
          <div
            style={{
              textAlign: 'center',
              maxWidth: '820px',
              margin: '0 auto 32px auto',
              padding: '0 16px',
            }}
          >
            <span
              style={{
                fontSize: '12px',
                fontWeight: '800',
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: '#EA580C',
                display: 'inline-block',
                marginBottom: '10px',
                fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
              }}
            >
              Live Career Opportunities
            </span>
            <h2
              style={{
                fontSize: 'clamp(21px, 2.1vw, 28px)',
                fontWeight: '800',
                color: '#0A1E3F',
                lineHeight: '1.2',
                letterSpacing: '-0.025em',
                margin: '0 0 12px 0',
                fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
              }}
            >
              Find your place in the future of trade
            </h2>
            <p
              style={{
                fontSize: '15px',
                color: '#64748B',
                lineHeight: '1.55',
                margin: '0 auto',
                maxWidth: '680px',
              }}
            >
              Showing <strong>{filteredJobs.length}</strong> active openings across our international logistics hubs.
              All positions include full visa mobility support, comprehensive healthcare, and performance bonuses.
            </p>
          </div>

          {/* Interactive Search & Filter Console */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '16px',
              padding: '20px 24px',
              boxShadow: '0 4px 18px rgba(15, 23, 42, 0.05)',
              marginBottom: '24px',
            }}
          >
            {/* Search Input Bar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
              <div
                style={{
                  flex: 1,
                  minWidth: '260px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  backgroundColor: '#F8FAFC',
                  border: '1.5px solid #E2E8F0',
                  borderRadius: '10px',
                  padding: '10px 14px',
                }}
              >
                <Search size={17} color="#EA580C" strokeWidth={2.4} />
                <input
                  type="text"
                  placeholder="Search by role title, keyword, or skill (e.g. 'Ocean', 'Customs', 'Go', 'Charter')..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    border: 'none',
                    outline: 'none',
                    backgroundColor: 'transparent',
                    fontSize: '13.5px',
                    color: '#0A1E3F',
                    width: '100%',
                    fontWeight: '500',
                  }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', padding: 0 }}
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              {(selectedDept !== 'All' || selectedLocation !== 'All' || selectedExperience !== 'All' || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDept('All');
                    setSelectedLocation('All');
                    setSelectedExperience('All');
                    setSearchQuery('');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    backgroundColor: '#FFF7ED',
                    color: '#EA580C',
                    border: '1.5px solid #FDBA74',
                    padding: '10px 16px',
                    borderRadius: '10px',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    boxShadow: '0 0 0 2px #FFFFFF',
                  }}
                >
                  <X size={13} />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>

            {/* Department Filter Pills */}
            <div style={{ marginBottom: '14px' }}>
              <div style={{ fontSize: '11px', fontWeight: '800', color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
                Department:
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                {departments.map((dept) => {
                  const isSelected = selectedDept === dept;
                  return (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => setSelectedDept(dept)}
                      style={{
                        backgroundColor: isSelected ? '#EA580C' : '#FFFFFF',
                        color: isSelected ? '#FFFFFF' : '#334155',
                        border: isSelected ? '1.5px solid #EA580C' : '1.5px solid #FED7AA',
                        boxShadow: '0 0 0 2px #FFFFFF',
                        padding: '5px 12px',
                        borderRadius: '16px',
                        fontSize: '11.5px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      {dept}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Location & Experience Level Filters */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '11.5px', fontWeight: '700', color: '#64748B' }}>Hub Location:</span>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1.5px solid #FED7AA',
                    borderRadius: '8px',
                    padding: '5px 10px',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#0A1E3F',
                    outline: 'none',
                    cursor: 'pointer',
                  }}
                >
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '11.5px', fontWeight: '700', color: '#64748B' }}>Experience Level:</span>
                <select
                  value={selectedExperience}
                  onChange={(e) => setSelectedExperience(e.target.value)}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1.5px solid #FED7AA',
                    borderRadius: '8px',
                    padding: '5px 10px',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#0A1E3F',
                    outline: 'none',
                    cursor: 'pointer',
                  }}
                >
                  {experienceLevels.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Job Listings Cards List */}
          {filteredJobs.length === 0 ? (
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '2px dashed #FED7AA',
                borderRadius: '16px',
                padding: '40px 20px',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: '#FFF7ED',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 12px auto',
                }}
              >
                <Search size={22} color="#EA580C" />
              </div>
              <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0A1E3F', marginBottom: '6px' }}>
                No active openings found matching your criteria
              </h3>
              <p style={{ fontSize: '13px', color: '#64748B', maxWidth: '440px', margin: '0 auto 16px auto' }}>
                Try adjusting your search terms or resetting filters to explore all available positions.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDept('All');
                  setSelectedLocation('All');
                  setSelectedExperience('All');
                  setSearchQuery('');
                }}
                style={{
                  backgroundColor: '#EA580C',
                  color: '#FFFFFF',
                  padding: '9px 20px',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontWeight: '700',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                View All 14 Roles
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {filteredJobs.map((job) => (
                <div
                  key={job.id}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '16px',
                    padding: '22px 24px',
                    boxShadow: '0 2px 10px rgba(15, 23, 42, 0.04)',
                    transition: 'all 0.18s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#FED7AA';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 8px 24px -4px rgba(234, 88, 12, 0.10)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#E2E8F0';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 2px 10px rgba(15, 23, 42, 0.04)';
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '14px',
                      marginBottom: '10px',
                    }}
                  >
                    <div>
                      {/* Meta Badges */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                        <span
                          style={{
                            fontSize: '11px',
                            fontWeight: '800',
                            color: '#EA580C',
                            backgroundColor: '#FFEDD5',
                            padding: '3px 9px',
                            borderRadius: '10px',
                          }}
                        >
                          {job.department}
                        </span>

                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            fontSize: '11px',
                            fontWeight: '700',
                            color: '#0284C7',
                            backgroundColor: '#E0F2FE',
                            padding: '3px 9px',
                            borderRadius: '10px',
                          }}
                        >
                          <MapPin size={11} strokeWidth={2.4} />
                          {job.location}
                        </span>

                        <span
                          style={{
                            fontSize: '11px',
                            fontWeight: '700',
                            color: '#16A34A',
                            backgroundColor: '#DCFCE7',
                            padding: '3px 9px',
                            borderRadius: '10px',
                          }}
                        >
                          {job.type} • {job.level}
                        </span>

                        <span style={{ fontSize: '11px', color: '#94A3B8', fontWeight: '500' }}>
                          Posted {job.posted}
                        </span>
                      </div>

                      {/* Job Title */}
                      <h3
                        style={{
                          fontSize: 'clamp(17px, 1.6vw, 20px)',
                          fontWeight: '800',
                          color: '#0A1E3F',
                          margin: '0 0 6px 0',
                        }}
                      >
                        {job.title}
                      </h3>
                    </div>

                    {/* Salary & Apply CTA */}
                    <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' }}>
                      <div style={{ fontSize: '14.5px', fontWeight: '900', color: '#EA580C' }}>
                        {job.salary}
                      </div>
                      <Magnet {...TILE_MAGNET_PROPS}>
                        <button
                          type="button"
                          onClick={() => handleApplyClick(job)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            backgroundColor: '#EA580C',
                            color: '#FFFFFF',
                            padding: '9px 18px',
                            borderRadius: '8px',
                            fontSize: '13px',
                            fontWeight: '800',
                            border: 'none',
                            cursor: 'pointer',
                            boxShadow: '0 2px 10px rgba(234, 88, 12, 0.3)',
                          }}
                        >
                          <span>Apply Now</span>
                          <ArrowRight size={13} strokeWidth={2.4} />
                        </button>
                      </Magnet>
                    </div>
                  </div>

                  <p style={{ fontSize: '13px', color: '#475569', lineHeight: '1.58', margin: '0 0 12px 0' }}>
                    {job.description}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '11px', fontWeight: '700', color: '#64748B' }}>Keywords:</span>
                    {job.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        style={{
                          fontSize: '11px',
                          fontWeight: '600',
                          color: '#334155',
                          backgroundColor: '#F1F5F9',
                          padding: '2px 8px',
                          borderRadius: '6px',
                          border: '1px solid #E2E8F0',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* =========================================================================
            SECTION 4: REAL EMPLOYEE VOICES (4 Spotlight Cards)
            ========================================================================= */}
        <div style={{ marginBottom: '48px' }}>
          <div
            style={{
              textAlign: 'center',
              maxWidth: '800px',
              margin: '0 auto 32px auto',
              padding: '0 16px',
            }}
          >
            <span
              style={{
                fontSize: '12px',
                fontWeight: '800',
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: '#EA580C',
                display: 'inline-block',
                marginBottom: '10px',
                fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
              }}
            >
              Voices of KPL
            </span>
            <h2
              style={{
                fontSize: 'clamp(21px, 2.1vw, 28px)',
                fontWeight: '800',
                color: '#0A1E3F',
                lineHeight: '1.2',
                letterSpacing: '-0.025em',
                margin: '0 0 12px 0',
                fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
              }}
            >
              Meet the people behind every global voyage
            </h2>
            <p
              style={{
                fontSize: '15px',
                color: '#64748B',
                lineHeight: '1.55',
                margin: '0 auto',
                maxWidth: '660px',
              }}
            >
              Hear directly from our specialists about the projects they lead, the autonomy they command, and the lives they build at KPL.
            </p>
          </div>

          <div
            className="careers-four-col-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: '18px',
            }}
          >
            {[
              {
                name: 'Priya Nair',
                role: 'VP, Ocean Freight Operations',
                hub: 'Singapore Hub',
                tenure: '7 Years at KPL',
                avatarInitials: 'PN',
                color: '#EA580C',
                quote:
                  'I joined as an entry coordinator and was entrusted with building our entire Southeast Asia maritime feeder network. Leadership genuinely trusts your expertise.',
              },
              {
                name: 'Lukas van der Meer',
                role: 'Lead Trade Compliance Counsel',
                hub: 'Rotterdam Hub',
                tenure: '4 Years at KPL',
                avatarInitials: 'LM',
                color: '#0284C7',
                quote:
                  'Navigating complex European customs directives while building proprietary AEO automation is deeply rewarding. The cross-border teamwork is flawless.',
              },
              {
                name: 'Tariq Al-Mansoor',
                role: 'Director, Air Cargo & Charters',
                hub: 'Dubai Hub',
                tenure: '5 Years at KPL',
                avatarInitials: 'TA',
                color: '#16A34A',
                quote:
                  'When an emergency aerospace shipment needs to be chartered from Frankfurt to Dubai in 6 hours, our team makes it happen. The energy here is contagious.',
              },
              {
                name: 'Elena Rostova',
                role: 'Principal Software Architect',
                hub: 'Global Remote',
                tenure: '3 Years at KPL',
                avatarInitials: 'ER',
                color: '#8B5CF6',
                quote:
                  'Solving real-world graph optimization algorithms for container vessels moving billions of dollars in physical cargo is a developer’s dream.',
              },
            ].map((person, pIdx) => (
              <div
                key={pIdx}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '16px',
                  padding: '20px',
                  boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#FED7AA';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 10px 24px -4px rgba(234, 88, 12, 0.10)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#E2E8F0';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(15, 23, 42, 0.04)';
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '50%',
                        backgroundColor: person.color,
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '900',
                        fontSize: '14px',
                        flexShrink: 0,
                      }}
                    >
                      {person.avatarInitials}
                    </div>
                    <div>
                      <div style={{ fontSize: '14.5px', fontWeight: '800', color: '#0A1E3F', lineHeight: '1.2' }}>
                        {person.name}
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748B', fontWeight: '600', marginTop: '2px' }}>
                        {person.role}
                      </div>
                    </div>
                  </div>

                  <p
                    style={{
                      fontSize: '12.5px',
                      color: '#475569',
                      lineHeight: '1.6',
                      fontStyle: 'italic',
                      margin: '0 0 16px 0',
                    }}
                  >
                    "{person.quote}"
                  </p>
                </div>

                <div
                  style={{
                    borderTop: '1.5px dashed #FED7AA',
                    paddingTop: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '11px',
                  }}
                >
                  <span style={{ fontWeight: '800', color: '#EA580C' }}>{person.hub}</span>
                  <span style={{ fontWeight: '600', color: '#94A3B8' }}>{person.tenure}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================================
            SECTION 5: THE 4-STEP RECRUITMENT JOURNEY
            ========================================================================= */}
        <div ref={processRef} style={{ marginBottom: '48px' }}>
          <div
            style={{
              textAlign: 'center',
              maxWidth: '800px',
              margin: '0 auto 32px auto',
              padding: '0 16px',
            }}
          >
            <span
              style={{
                fontSize: '12px',
                fontWeight: '800',
                textTransform: 'uppercase',
                letterSpacing: '0.14em',
                color: '#EA580C',
                display: 'inline-block',
                marginBottom: '10px',
                fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
              }}
            >
              Candidate Experience
            </span>
            <h2
              style={{
                fontSize: 'clamp(21px, 2.1vw, 28px)',
                fontWeight: '800',
                color: '#0A1E3F',
                lineHeight: '1.2',
                letterSpacing: '-0.025em',
                margin: '0 0 12px 0',
                fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif",
              }}
            >
              The journey to joining our global ranks
            </h2>
            <p
              style={{
                fontSize: '15px',
                color: '#64748B',
                lineHeight: '1.55',
                margin: '0 auto',
                maxWidth: '660px',
              }}
            >
              We respect your time. Our hiring framework is structured to give you transparent feedback at every touchpoint,
              concluding within an average of 14 business days.
            </p>
          </div>

          <div
            className="careers-four-col-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: '18px',
            }}
          >
            {[
              {
                step: '01',
                title: 'Review & Intro Dialogue',
                time: '24 - 48 Hours',
                desc: 'A 25-minute introductory video chat with our Talent Lead to explore your goals, our culture, and mutual expectations.',
              },
              {
                step: '02',
                title: 'Technical & Domain Deep-Dive',
                time: 'Days 3 - 6',
                desc: 'Practical logistics case study or architectural review with the respective department head to showcase your real-world problem-solving.',
              },
              {
                step: '03',
                title: 'Leadership & Culture Chat',
                time: 'Days 7 - 10',
                desc: 'Informal session with a VP or Managing Director focusing on alignment with KPL core values, mentorship, and career trajectory.',
              },
              {
                step: '04',
                title: 'Transparent Offer & Relocation',
                time: 'Day 14',
                desc: 'Formal offer presentation with clear compensation, benefits details, visa filing plans, and a dedicated onboarding sponsor.',
              },
            ].map((st, sIdx) => (
              <div
                key={sIdx}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '16px',
                  padding: '20px',
                  boxShadow: '0 2px 10px rgba(15, 23, 42, 0.04)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '12px',
                  }}
                >
                  <span
                    style={{
                      fontSize: '24px',
                      fontWeight: '900',
                      color: '#EA580C',
                      lineHeight: '1',
                      fontFamily: 'var(--font-heading, sans-serif)',
                    }}
                  >
                    {st.step}
                  </span>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: '800',
                      color: '#0A1E3F',
                      backgroundColor: '#FFF7ED',
                      border: '1px solid #FED7AA',
                      padding: '2px 8px',
                      borderRadius: '6px',
                    }}
                  >
                    {st.time}
                  </span>
                </div>

                <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#0A1E3F', margin: '0 0 6px 0' }}>
                  {st.title}
                </h4>

                <p style={{ fontSize: '12.5px', color: '#475569', lineHeight: '1.55', margin: 0 }}>
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* =========================================================================
            SECTION 6: DON'T SEE YOUR ROLE? TALENT COMMUNITY BANNER
            ========================================================================= */}
        <div>
          <div
            style={{
              borderRadius: '20px',
              overflow: 'hidden',
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(255, 253, 249, 0.96) 55%, rgba(255, 247, 237, 0.92) 100%)',
              border: '1px solid #FED7AA',
              boxShadow: '0 14px 40px -10px rgba(234, 88, 12, 0.08)',
            }}
          >
            <div
              className="careers-two-col-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1.25fr) minmax(0, 1fr)',
                gap: 0,
                alignItems: 'stretch',
              }}
            >
              {/* Left Content Side */}
              <div
                style={{
                  padding: 'clamp(30px, 4vw, 48px)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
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
                    marginBottom: '10px',
                  }}
                >
                  <span style={{ width: '18px', height: '3px', backgroundColor: '#EA580C', borderRadius: '2px' }} />
                  KPL Executive Talent Community
                </div>

                <h2
                  style={{
                    fontSize: 'clamp(24px, 2.4vw, 32px)',
                    fontWeight: '900',
                    color: '#0A1E3F',
                    lineHeight: '1.2',
                    letterSpacing: '-0.5px',
                    margin: '0 0 8px 0',
                  }}
                >
                  Don't See Your Exact Role?{' '}
                  <span style={{ color: '#EA580C' }}>Let's Connect.</span>
                </h2>

                <div
                  style={{
                    fontSize: '15px',
                    fontWeight: '800',
                    color: '#C2410C',
                    marginBottom: '12px',
                  }}
                >
                  We are always seeking exceptional global logistics talent
                </div>

                <p
                  style={{
                    fontSize: '14px',
                    color: '#475569',
                    lineHeight: '1.65',
                    margin: '0 0 24px 0',
                  }}
                >
                  If you are an accomplished maritime broker, aviation charter specialist, licensed trade compliance
                  attorney, or supply chain technologist, submit your CV to our global talent pool.
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <Magnet {...TILE_MAGNET_PROPS}>
                    <button
                      type="button"
                      onClick={() =>
                        handleApplyClick({
                          id: 'general-talent',
                          title: 'General Talent Community Application',
                          department: 'Global Talent Pool',
                          location: 'All Hubs / Flexible',
                          salary: 'Competitive & Negotiable',
                        })
                      }
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '7px',
                        backgroundColor: '#EA580C',
                        color: '#FFFFFF',
                        padding: '12px 22px',
                        borderRadius: '10px',
                        fontSize: '13.5px',
                        fontWeight: '800',
                        border: 'none',
                        cursor: 'pointer',
                        boxShadow: '0 3px 14px rgba(234, 88, 12, 0.35)',
                      }}
                    >
                      <span>Join Global Talent Community</span>
                      <ArrowRight size={14} strokeWidth={2.4} />
                    </button>
                  </Magnet>

                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate('about')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      backgroundColor: '#FFFFFF',
                      color: '#0A1E3F',
                      padding: '11px 18px',
                      borderRadius: '10px',
                      fontSize: '13px',
                      fontWeight: '700',
                      border: '1.5px solid #FED7AA',
                      boxShadow: '0 0 0 2px #FFFFFF',
                      cursor: 'pointer',
                    }}
                  >
                    <Building2 size={14} strokeWidth={2.2} />
                    <span>Explore About KPL</span>
                  </button>
                </div>
              </div>

              {/* Right Handshake Image Side with Soft White Edge Blend */}
              <div
                style={{
                  position: 'relative',
                  minHeight: '280px',
                  backgroundColor: '#FFFFFF',
                }}
              >
                <img
                  src="/about/handshake-commitment-hd.jpg"
                  alt="KPL Enterprise Partnership & Talent Handshake"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                  onError={(e) => {
                    e.currentTarget.src = '/handshake-globe-hero.jpg';
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to right, rgba(255, 255, 255, 0.75) 0%, rgba(255, 255, 255, 0.15) 25%, transparent 60%)',
                    pointerEvents: 'none',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* =========================================================================
          INTERACTIVE APPLICATION MODAL
          ========================================================================= */}
      {applicationModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(10, 30, 63, 0.75)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            zIndex: 99999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
          onClick={() => setApplicationModalOpen(false)}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '600px',
              backgroundColor: '#FFFFFF',
              borderRadius: '20px',
              border: '1px solid #E2E8F0',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.22)',
              overflow: 'hidden',
              maxHeight: '90vh',
              display: 'flex',
              flexDirection: 'column',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div
              style={{
                padding: '18px 24px',
                borderBottom: '1.5px solid #FED7AA',
                backgroundColor: '#FFF7ED',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontSize: '11px', fontWeight: '800', color: '#EA580C', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {activeJobForApplication?.department || 'KPL Global Careers'}
                </div>
                <h3 style={{ fontSize: '17px', fontWeight: '900', color: '#0A1E3F', margin: '2px 0 0 0' }}>
                  {activeJobForApplication?.title || 'Apply to KPL'}
                </h3>
                <div style={{ fontSize: '12px', color: '#64748B', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                  <MapPin size={12} color="#EA580C" />
                  <span>{activeJobForApplication?.location}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setApplicationModalOpen(false)}
                style={{
                  background: 'none',
                  border: '1.5px solid #FED7AA',
                  backgroundColor: '#FFFFFF',
                  color: '#64748B',
                  cursor: 'pointer',
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '22px 24px', overflowY: 'auto' }}>
              {applicationSubmitted ? (
                <div style={{ textAlign: 'center', padding: '32px 12px' }}>
                  <div
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '50%',
                      backgroundColor: '#DCFCE7',
                      color: '#16A34A',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 16px auto',
                      boxShadow: '0 0 0 4px #FFFFFF, 0 0 0 6px #86EFAC',
                    }}
                  >
                    <CheckCircle2 size={32} strokeWidth={2.4} />
                  </div>
                  <h3 style={{ fontSize: '20px', fontWeight: '900', color: '#0A1E3F', marginBottom: '6px' }}>
                    Application Submitted Successfully!
                  </h3>
                  <p style={{ fontSize: '14px', color: '#475569', lineHeight: '1.6', maxWidth: '420px', margin: '0 auto 18px auto' }}>
                    Thank you, <strong>{applicationForm.fullName}</strong>. Our Talent Acquisition team has received your
                    dossier. You will receive an email confirmation and next steps within <strong>24 to 48 hours</strong>.
                  </p>
                  <div
                    style={{
                      display: 'inline-block',
                      backgroundColor: '#F8FAFC',
                      border: '1.5px dashed #CBD5E1',
                      borderRadius: '8px',
                      padding: '7px 14px',
                      fontSize: '12px',
                      fontWeight: '700',
                      color: '#64748B',
                      marginBottom: '20px',
                    }}
                  >
                    Application Reference: KPL-APP-{Math.floor(100000 + Math.random() * 900000)}
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => setApplicationModalOpen(false)}
                      style={{
                        backgroundColor: '#EA580C',
                        color: '#FFFFFF',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '11px 24px',
                        fontSize: '13.5px',
                        fontWeight: '800',
                        cursor: 'pointer',
                      }}
                    >
                      Done & Return to Openings
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleApplicationSubmit}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px', marginBottom: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alexander Vance"
                        value={applicationForm.fullName}
                        onChange={(e) => setApplicationForm({ ...applicationForm, fullName: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          border: '1.5px solid #CBD5E1',
                          borderRadius: '8px',
                          fontSize: '13px',
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. a.vance@company.com"
                        value={applicationForm.email}
                        onChange={(e) => setApplicationForm({ ...applicationForm, email: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          border: '1.5px solid #CBD5E1',
                          borderRadius: '8px',
                          fontSize: '13px',
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px', marginBottom: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={applicationForm.phone}
                        onChange={(e) => setApplicationForm({ ...applicationForm, phone: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          border: '1.5px solid #CBD5E1',
                          borderRadius: '8px',
                          fontSize: '13px',
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>
                        Current City & Country
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Rotterdam, Netherlands"
                        value={applicationForm.currentLocation}
                        onChange={(e) => setApplicationForm({ ...applicationForm, currentLocation: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          border: '1.5px solid #CBD5E1',
                          borderRadius: '8px',
                          fontSize: '13px',
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '12px', marginBottom: '12px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>
                        LinkedIn Profile URL
                      </label>
                      <input
                        type="url"
                        placeholder="https://linkedin.com/in/..."
                        value={applicationForm.linkedin}
                        onChange={(e) => setApplicationForm({ ...applicationForm, linkedin: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          border: '1.5px solid #CBD5E1',
                          borderRadius: '8px',
                          fontSize: '13px',
                          outline: 'none',
                          boxSizing: 'border-box',
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>
                        Relevant Experience
                      </label>
                      <select
                        value={applicationForm.experienceYears}
                        onChange={(e) => setApplicationForm({ ...applicationForm, experienceYears: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '9px 12px',
                          border: '1.5px solid #CBD5E1',
                          borderRadius: '8px',
                          fontSize: '13px',
                          outline: 'none',
                          backgroundColor: '#FFFFFF',
                          boxSizing: 'border-box',
                        }}
                      >
                        <option value="1-2 years">1 - 2 Years</option>
                        <option value="3-5 years">3 - 5 Years</option>
                        <option value="6-9 years">6 - 9 Years</option>
                        <option value="10+ years">10+ Years (Senior / Leadership)</option>
                      </select>
                    </div>
                  </div>

                  {/* Simulated Resume Upload */}
                  <div style={{ marginBottom: '12px' }}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>
                      Upload Resume / CV (PDF or DOCX)
                    </label>
                    <div
                      style={{
                        border: '2px dashed #FED7AA',
                        backgroundColor: '#FFF7ED',
                        borderRadius: '10px',
                        padding: '14px',
                        textAlign: 'center',
                        cursor: 'pointer',
                      }}
                      onClick={() =>
                        setApplicationForm({
                          ...applicationForm,
                          resumeFileName: `${applicationForm.fullName.replace(/\s+/g, '_') || 'Candidate'}_CV_2026.pdf`,
                        })
                      }
                    >
                      <Upload size={20} color="#EA580C" style={{ margin: '0 auto 4px auto' }} />
                      <div style={{ fontSize: '12.5px', fontWeight: '700', color: '#0A1E3F' }}>
                        {applicationForm.resumeFileName ? (
                          <span style={{ color: '#16A34A' }}>✓ {applicationForm.resumeFileName} Attached</span>
                        ) : (
                          'Click to Attach CV or Drag and Drop'
                        )}
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>
                        Max file size: 15MB • Confidential Submission
                      </div>
                    </div>
                  </div>

                  {/* Note */}
                  <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>
                      Why KPL? / Brief Note
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Share a brief note about what draws you to KPL Global Logistics and this corridor..."
                      value={applicationForm.coverNote}
                      onChange={(e) => setApplicationForm({ ...applicationForm, coverNote: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '9px 12px',
                        border: '1.5px solid #CBD5E1',
                        borderRadius: '8px',
                        fontSize: '12.5px',
                        outline: 'none',
                        boxSizing: 'border-box',
                        resize: 'none',
                      }}
                    />
                  </div>

                  {/* Submit Button */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '10px' }}>
                    <button
                      type="button"
                      onClick={() => setApplicationModalOpen(false)}
                      style={{
                        backgroundColor: '#F1F5F9',
                        color: '#475569',
                        border: 'none',
                        padding: '10px 18px',
                        borderRadius: '8px',
                        fontSize: '13px',
                        fontWeight: '700',
                        cursor: 'pointer',
                      }}
                    >
                      Cancel
                    </button>

                    <button
                      type="submit"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        backgroundColor: '#EA580C',
                        color: '#FFFFFF',
                        border: 'none',
                        padding: '10px 22px',
                        borderRadius: '8px',
                        fontSize: '13.5px',
                        fontWeight: '800',
                        cursor: 'pointer',
                        boxShadow: '0 3px 12px rgba(234, 88, 12, 0.35)',
                      }}
                    >
                      <span>Submit Application</span>
                      <Send size={14} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* General Freight Inquiry / Quote Modal */}
      <TrackModal isOpen={modalOpen} onClose={() => setModalOpen(false)} defaultTab={modalType} />

      {/* 4. Global Footer */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
};

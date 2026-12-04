import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { TrackModal } from '../components/common/TrackModal';
import {
  Boxes,
  Truck,
  Ship,
  Plane,
  ShieldCheck,
  Globe2,
  Cpu,
  Layers,
  ArrowRight,
  Clock,
  Sparkles,
  BarChart3,
  TrendingDown,
  ChevronRight,
  CheckCircle2,
  Sliders,
  Send,
  X,
  Workflow,
  Compass,
  FileCheck2,
  Snowflake,
  Flame,
  Award,
} from 'lucide-react';

export const Services = ({ onNavigate }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('quote');

  // Interactive Modern Modals State
  const [diagnosticModalOpen, setDiagnosticModalOpen] = useState(false);
  const [proposalModalOpen, setProposalModalOpen] = useState(false);
  const [proposalSuccessModalOpen, setProposalSuccessModalOpen] = useState(false);

  // Supply Chain Diagnostic State
  const [diagnosticForm, setDiagnosticForm] = useState({
    industry: 'automotive',
    monthlyVolume: '50-200 TEU',
    primaryBottleneck: 'port-congestion',
    urgencyPriority: 'balanced',
  });
  const [diagnosticResult, setDiagnosticResult] = useState(null);

  // Enterprise Proposal Form State
  const [proposalForm, setProposalForm] = useState({
    companyName: '',
    contactName: '',
    contactEmail: '',
    originRegion: 'East Asia (China/Vietnam)',
    destinationRegion: 'North America & Europe',
    specialRequirements: 'Temperature monitoring, Customs green-channel',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openModal = (type = 'quote') => {
    setModalType(type);
    setModalOpen(true);
  };

  // Run Real-Time Supply Chain Diagnostic Algorithm
  const handleRunDiagnostic = () => {
    let architecture = 'Hybrid Sea-Air Expedited Corridor';
    let savings = '22.4%';
    let slaTarget = '99.6%';
    let techStack = 'IoT Active Telemetry + Customs EDI Automated Clearance';

    if (diagnosticForm.industry === 'pharma') {
      architecture = 'GDP-Certified Active Thermal Cold Chain (-20°C to +4°C)';
      savings = '18.5%';
      slaTarget = '99.9% Excursion-Free';
      techStack = 'Cryogenic Loggers + Real-Time GPS Temperature Beacons';
    } else if (diagnosticForm.industry === 'automotive') {
      architecture = 'Just-In-Time (JIT) Synchronized Line-Side Feed & Milk-Run';
      savings = '28.2%';
      slaTarget = '99.8%';
      techStack = 'Kanban EDI Triggering + Dedicated Air Charter Contingency';
    } else if (diagnosticForm.industry === 'hightech') {
      architecture = 'High-Value Secured Bonded Corridor & Anti-Tamper Escort';
      savings = '24.1%';
      slaTarget = '99.7%';
      techStack = 'ISO 17712 Smart Seals + Geo-Fencing Real-Time Alerts';
    } else if (diagnosticForm.industry === 'retail') {
      architecture = 'Multi-Country Consolidation (MCC) & Cross-Dock Hubbing';
      savings = '31.5%';
      slaTarget = '99.4%';
      techStack = 'Omnichannel WMS Integration + Direct-to-Store Routing';
    }

    setDiagnosticResult({
      architecture,
      savings,
      slaTarget,
      techStack,
    });
  };

  const handleProposalSubmit = (e) => {
    if (e) e.preventDefault();
    setProposalModalOpen(false);
    setProposalSuccessModalOpen(true);
  };

  const enterprisePillars = [
    {
      id: '4pl',
      title: '4PL & Lead Logistics Provider (LLP)',
      tagline: 'End-to-End Neutral Supply Chain Orchestration',
      description: 'Centralized control tower managing your multi-carrier contracts, freight rate tenders, and unified ERP integrations across every tier.',
      icon: Workflow,
      metrics: 'Average 19.3% Freight Cost Reduction',
      features: [
        'Single-window visibility across ocean, air, rail, and road',
        'Carrier-neutral freight procurement & annual contract tenders',
        'Automated demurrage & detention audit recovery',
        'Custom EDI / API integration directly into SAP & Oracle NetSuite',
      ],
      route: 'freight',
    },
    {
      id: 'coldchain',
      title: 'GDP Pharma & Perishable Cold Chain',
      tagline: 'Active & Passive Thermal Integrity (-80°C to +25°C)',
      description: 'Certified Good Distribution Practice (GDP) infrastructure for temperature-sensitive life sciences, vaccines, active ingredients, and perishables.',
      icon: Snowflake,
      metrics: '0.02% Excursion Rate Across 14,000+ Shipments',
      features: [
        'Active dry ice & liquid nitrogen cryogenic packaging',
        'Reefer container pre-cooling and 24/7 telemetry monitoring',
        'Priority green-channel customs clearance at airport tarmac',
        'Validated cold rooms in Singapore, Frankfurt, and Dubai',
      ],
      route: 'customs-compliance',
    },
    {
      id: 'critical',
      title: 'Time-Critical & Aerospace AOG',
      tagline: 'Next-Flight-Out (NFO) & On-Board Courier (OBC)',
      description: 'When minutes count: dedicated air charter and hand-carry couriers for manufacturing line-down emergencies and aerospace components.',
      icon: Plane,
      metrics: '15-Minute Dedicated Hotline Response SLA',
      features: [
        'Full aircraft charters (B747F, B777F, AN-124 heavy lifters)',
        'Personal hand-carry on commercial flights with customs escort',
        'Immediate tarmac ramp pickup and dedicated bonded sprinter van',
        'Full real-time GPS milestoning with milestone SMS updates',
      ],
      route: 'freight',
    },
    {
      id: 'crossborder',
      title: 'Cross-Border Bonded Warehousing',
      tagline: 'Duty Deferment & Free Trade Zone Hubbing',
      description: 'Strategically located bonded logistics centers in Rotterdam, Singapore, Jebel Ali, and Shanghai for tariff-deferred inventory buffering.',
      icon: Boxes,
      metrics: 'Zero Import Duties Until Cargo Leaves FTZ',
      features: [
        'Bonded repacking, labeling, kitting, and quality re-inspection',
        'Tax-deferred distribution across neighboring sovereign markets',
        'Pick, pack, and direct parcel dispatch into e-commerce networks',
        'High-security biometric perimeter and 24/7 CCTV surveillance',
      ],
      route: 'procurement',
    },
  ];

  return (
    <div
      className="services-page-root"
      style={{
        width: '100%',
        maxWidth: '100%',
        margin: '0',
        minHeight: '100vh',
        background: '#FAFBFD',
        position: 'relative',
        boxShadow: '0 0 40px rgba(0,0,0,0.12)',
        overflowX: 'clip',
      }}
    >
      {/* 1. Global Navigation Header */}
      <Header
        onTrackClick={() => openModal('track')}
        onQuoteClick={() => openModal('quote')}
        currentRoute="services"
        bgTheme="light"
        onNavigate={onNavigate}
      />

      <main>
        {/* =========================================================================
            1. HERO SECTION - ENTERPRISE SUPPLY CHAIN SOLUTIONS
            ========================================================================= */}
        <section
          style={{
            position: 'relative',
            background: 'linear-gradient(135deg, #061838 0%, #0D2654 50%, #163875 100%)',
            color: '#FFFFFF',
            padding: '52px var(--section-horizontal-padding, 132px) 56px var(--section-horizontal-padding, 132px)',
            borderBottom: '1px solid rgba(255, 111, 0, 0.2)',
          }}
        >
          <div style={{ position: 'relative', zIndex: 2, maxWidth: '1240px', margin: '0 auto' }}>
            {/* Breadcrumbs */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                borderRadius: '9999px',
                background: 'rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                marginBottom: '20px',
                fontSize: '13px',
                color: '#FED7AA',
              }}
            >
              <button
                onClick={() => onNavigate && onNavigate('home')}
                style={{ background: 'none', border: 'none', color: '#CBD5E1', cursor: 'pointer', padding: 0 }}
              >
                Home
              </button>
              <ChevronRight size={13} color="#94A3B8" />
              <span style={{ color: '#FED7AA', fontWeight: 600 }}>Enterprise Logistics Services</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '32px', alignItems: 'center' }}>
              <div>
                <h1
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(24px, 2.6vw, 34px)',
                    fontWeight: 800,
                    lineHeight: 1.15,
                    marginBottom: '16px',
                    letterSpacing: '-0.02em',
                  }}
                >
                  End-to-End Enterprise{' '}
                  <span
                    style={{
                      background: 'linear-gradient(90deg, #F97316 0%, #FB923C 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Logistics Architecture
                  </span>
                </h1>
                <p
                  style={{
                    fontSize: '14.5px',
                    lineHeight: 1.6,
                    color: '#E2E8F0',
                    maxWidth: '780px',
                    marginBottom: '28px',
                  }}
                >
                  Transforming fragmented freight forwarding into unified 4PL control towers.
                  We synchronize multimodal shipping, bonded warehousing, predictive customs clearance,
                  and real-time IoT inventory telemetry for multinational enterprises.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                  <button
                    onClick={() => {
                      handleRunDiagnostic();
                      setDiagnosticModalOpen(true);
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '14px 26px',
                      borderRadius: '8px',
                      background: 'linear-gradient(90deg, #EA580C 0%, #F97316 100%)',
                      color: '#FFFFFF',
                      fontSize: '15px',
                      fontWeight: 700,
                      border: 'none',
                      cursor: 'pointer',
                      boxShadow: '0 8px 24px rgba(234, 88, 12, 0.35)',
                    }}
                  >
                    <BarChart3 size={18} />
                    Run Supply Chain Diagnostics
                  </button>

                  <button
                    onClick={() => setProposalModalOpen(true)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '10px',
                      padding: '14px 24px',
                      borderRadius: '8px',
                      background: 'rgba(255, 255, 255, 0.1)',
                      color: '#FFFFFF',
                      fontSize: '15px',
                      fontWeight: 600,
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      cursor: 'pointer',
                      backdropFilter: 'blur(6px)',
                    }}
                  >
                    <Workflow size={18} color="#FED7AA" />
                    Request Custom 4PL Proposal
                  </button>
                </div>
              </div>

              {/* Verified Enterprise Metric Badge */}
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.06)',
                  backdropFilter: 'blur(14px)',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                  borderRadius: '16px',
                  padding: '24px 28px',
                  minWidth: '280px',
                  boxShadow: '0 12px 36px rgba(0, 0, 0, 0.3)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                  <Award size={20} color="#F97316" />
                  <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', color: '#FED7AA', textTransform: 'uppercase' }}>
                    Global Trade Scale
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>$4.8B+</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Annual Freight Cargo Value Managed</div>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)' }} />
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>99.6%</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>On-Time Multi-Modal Delivery SLA</div>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)' }} />
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>200+</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Connected Sovereign Border Crossings</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            2. FOUR ENTERPRISE SOLUTIONS PILLARS
            ========================================================================= */}
        <section
          style={{
            padding: '56px var(--section-horizontal-padding, 132px)',
            maxWidth: '1240px',
            margin: '0 auto',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '44px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '4px 12px',
                borderRadius: '9999px',
                background: '#FFF7ED',
                border: '1px solid #FFEDD5',
                color: '#EA580C',
                fontSize: '12px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                marginBottom: '12px',
              }}
            >
              <Cpu size={14} />
              Unified Logistics Engineering
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(21px, 2.1vw, 28px)',
                fontWeight: 800,
                color: '#0A1E3F',
                letterSpacing: '-0.02em',
                marginBottom: '12px',
              }}
            >
              Strategic Solutions for Complex Supply Chains
            </h2>
            <p style={{ fontSize: '16px', color: '#64748B', maxWidth: '720px', margin: '0 auto' }}>
              Engineered for high-volume manufacturers, tier-1 suppliers, and global commodity traders.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
            }}
          >
            {enterprisePillars.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.id}
                  style={{
                    background: '#FFFFFF',
                    borderRadius: '14px',
                    border: '1px solid #E2E8F0',
                    padding: '28px 24px',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.25s ease',
                    boxShadow: '0 4px 16px rgba(10, 30, 63, 0.04)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#FED7AA';
                    e.currentTarget.style.boxShadow = '0 12px 28px rgba(234, 88, 12, 0.09)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#E2E8F0';
                    e.currentTarget.style.boxShadow = '0 4px 16px rgba(10, 30, 63, 0.04)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '10px',
                      background: '#FFF7ED',
                      border: '1px solid #FFEDD5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#EA580C',
                      marginBottom: '18px',
                    }}
                  >
                    <IconComp size={24} />
                  </div>

                  <h3 style={{ fontSize: '19px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                    {item.title}
                  </h3>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#EA580C', marginBottom: '12px' }}>
                    {item.tagline}
                  </div>
                  <p style={{ fontSize: '13px', color: '#64748B', lineHeight: 1.5, marginBottom: '16px' }}>
                    {item.description}
                  </p>

                  <div
                    style={{
                      padding: '8px 12px',
                      borderRadius: '6px',
                      background: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      fontSize: '12px',
                      fontWeight: 700,
                      color: '#0A1E3F',
                      marginBottom: '20px',
                    }}
                  >
                    {item.metrics}
                  </div>

                  <div style={{ height: '1px', background: '#F1F5F9', marginBottom: '18px' }} />

                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: '10px', flexGrow: 1 }}>
                    {item.features.map((feat, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '13px', color: '#334155', lineHeight: 1.45 }}>
                        <CheckCircle2 size={15} color="#EA580C" style={{ marginTop: '2px', flexShrink: 0 }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => {
                      if (onNavigate) onNavigate(item.route);
                    }}
                    style={{
                      width: '100%',
                      padding: '11px 16px',
                      borderRadius: '8px',
                      background: '#F8FAFC',
                      border: '1px solid #CBD5E1',
                      color: '#0A1E3F',
                      fontSize: '13px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#EA580C';
                      e.currentTarget.style.borderColor = '#EA580C';
                      e.currentTarget.style.color = '#FFFFFF';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = '#F8FAFC';
                      e.currentTarget.style.borderColor = '#CBD5E1';
                      e.currentTarget.style.color = '#0A1E3F';
                    }}
                  >
                    Explore Architecture <ArrowRight size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* =========================================================================
            3. SUPPLY CHAIN CONTROL TOWER DIAGNOSTICS CTA
            ========================================================================= */}
        <section
          style={{
            background: '#FFFFFF',
            borderTop: '1px solid #E2E8F0',
            borderBottom: '1px solid #E2E8F0',
            padding: '56px var(--section-horizontal-padding, 132px)',
          }}
        >
          <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '48px', alignItems: 'center' }}>
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '4px 12px',
                    borderRadius: '9999px',
                    background: '#FFF7ED',
                    color: '#EA580C',
                    fontSize: '12px',
                    fontWeight: 700,
                    marginBottom: '14px',
                  }}
                >
                  <Sparkles size={14} /> Intelligent Freight Optimization
                </div>
                <h2
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(20px, 1.8vw, 26px)',
                    fontWeight: 800,
                    color: '#0A1E3F',
                    letterSpacing: '-0.02em',
                    marginBottom: '16px',
                  }}
                >
                  Diagnose Your Freight Bottlenecks in Real Time
                </h2>
                <p style={{ fontSize: '15px', color: '#475569', lineHeight: 1.6, marginBottom: '24px' }}>
                  Select your industrial vertical and operational pain points. Our diagnostic engine evaluates
                  historical port dwell times, carrier reliability indexes, and bonded corridor savings to
                  recommend your optimized global routing architecture.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '28px' }}>
                  <div style={{ padding: '16px', borderRadius: '10px', background: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748B' }}>CARRIER NEUTRALITY</div>
                    <div style={{ fontSize: '15px', fontWeight: 700, color: '#0A1E3F', marginTop: '4px' }}>
                      24 Ocean & 18 Air Alliances
                    </div>
                  </div>
                  <div style={{ padding: '16px', borderRadius: '10px', background: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748B' }}>PREDICTIVE SLA</div>
                    <div style={{ fontSize: '15px', fontWeight: 700, color: '#0A1E3F', marginTop: '4px' }}>
                      99.6% Transit Reliability
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    handleRunDiagnostic();
                    setDiagnosticModalOpen(true);
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '14px 24px',
                    borderRadius: '8px',
                    background: 'linear-gradient(90deg, #EA580C 0%, #F97316 100%)',
                    color: '#FFFFFF',
                    fontSize: '15px',
                    fontWeight: 700,
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 6px 20px rgba(234, 88, 12, 0.3)',
                  }}
                >
                  <Sliders size={18} /> Launch Supply Chain Diagnostics
                </button>
              </div>

              {/* Control Tower Architecture Visual */}
              <div
                style={{
                  background: 'linear-gradient(145deg, #0A1E3F 0%, #152A50 100%)',
                  borderRadius: '16px',
                  padding: '28px',
                  color: '#FFFFFF',
                  boxShadow: '0 16px 36px rgba(10, 30, 63, 0.18)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#FED7AA', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    KPL 4PL Control Tower
                  </span>
                  <span style={{ fontSize: '11px', background: '#16A34A', color: '#FFFFFF', padding: '2px 8px', borderRadius: '4px', fontWeight: 700 }}>
                    ACTIVE
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                  {[
                    { step: '01', title: 'Supplier PO & EDI Sync', desc: 'Direct ERP connection with manufacturer schedules' },
                    { step: '02', title: 'Multimodal Booking & Dynamic Drayage', desc: 'Optimal ocean/air booking with automated port trucking' },
                    { step: '03', title: 'Pre-Arrival Customs Green Channel', desc: 'Electronic declaration 72h prior to vessel berthing' },
                    { step: '04', title: 'Bonded Warehouse or Final Dock', desc: 'Zero demurrage guarantee with real-time POD receipt' },
                  ].map((s) => (
                    <div
                      key={s.step}
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        padding: '12px 14px',
                        borderRadius: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                      }}
                    >
                      <span style={{ fontSize: '12px', fontWeight: 800, color: '#F97316' }}>{s.step}</span>
                      <div>
                        <div style={{ fontSize: '13px', fontWeight: 700, color: '#FFFFFF' }}>{s.title}</div>
                        <div style={{ fontSize: '11px', color: '#94A3B8' }}>{s.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setProposalModalOpen(true)}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    background: 'rgba(255, 255, 255, 0.12)',
                    color: '#FFFFFF',
                    fontSize: '13px',
                    fontWeight: 600,
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    cursor: 'pointer',
                  }}
                >
                  Consult a 4PL Solutions Architect &rarr;
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 4. Global Footer */}
      <Footer onNavigate={onNavigate} />

      {/* =========================================================================
          MODAL 1: SUPPLY CHAIN DIAGNOSTIC & SOLUTION BUILDER
          ========================================================================= */}
      <AnimatePresence>
        {diagnosticModalOpen && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDiagnosticModalOpen(false)}
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(10, 30, 63, 0.75)',
                backdropFilter: 'blur(8px)',
              }}
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              style={{
                position: 'relative',
                zIndex: 10,
                width: '100%',
                maxWidth: '680px',
                background: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid #E2E8F0',
                boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
                overflow: 'hidden',
                maxHeight: '90vh',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  padding: '20px 24px',
                  background: 'linear-gradient(90deg, #0A1E3F 0%, #152A50 100%)',
                  color: '#FFFFFF',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>
                    Enterprise Supply Chain Diagnostics
                  </h3>
                  <div style={{ fontSize: '12px', color: '#FED7AA' }}>
                    Instant routing architecture & cost optimization report
                  </div>
                </div>
                <button
                  onClick={() => setDiagnosticModalOpen(false)}
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    border: 'none',
                    color: '#FFFFFF',
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              <div style={{ padding: '24px', overflowY: 'auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Industry Vertical
                    </label>
                    <select
                      value={diagnosticForm.industry}
                      onChange={(e) => {
                        setDiagnosticForm({ ...diagnosticForm, industry: e.target.value });
                        setTimeout(handleRunDiagnostic, 50);
                      }}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '14px',
                      }}
                    >
                      <option value="automotive">Automotive & Aerospace (JIT / AOG)</option>
                      <option value="pharma">Pharmaceutical & Healthcare (GDP Cold Chain)</option>
                      <option value="hightech">High-Tech Electronics & Semiconductors</option>
                      <option value="retail">FMCG, Retail & E-Commerce Cross-Border</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Monthly Volume
                    </label>
                    <select
                      value={diagnosticForm.monthlyVolume}
                      onChange={(e) => {
                        setDiagnosticForm({ ...diagnosticForm, monthlyVolume: e.target.value });
                        setTimeout(handleRunDiagnostic, 50);
                      }}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '14px',
                      }}
                    >
                      <option value="10-50 TEU">10 - 50 TEU (Growing Exporter)</option>
                      <option value="50-200 TEU">50 - 200 TEU (Mid-Scale Enterprise)</option>
                      <option value="200+ TEU">200+ TEU (Multinational Tier-1)</option>
                    </select>
                  </div>
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                    Critical Pain Point to Eliminate
                  </label>
                  <select
                    value={diagnosticForm.primaryBottleneck}
                    onChange={(e) => {
                      setDiagnosticForm({ ...diagnosticForm, primaryBottleneck: e.target.value });
                      setTimeout(handleRunDiagnostic, 50);
                    }}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #CBD5E1',
                      fontSize: '14px',
                    }}
                  >
                    <option value="port-congestion">Demurrage, Detention & Berthing Congestion</option>
                    <option value="customs-delays">Sovereign Customs Holds & Tariff Inefficiencies</option>
                    <option value="visibility">Lack of Real-Time Temperature & Cargo GPS Telemetry</option>
                    <option value="carrier-volatility">High Spot Freight Volatility & Rolled Containers</option>
                  </select>
                </div>

                {/* Live Diagnostic Evaluation Result */}
                {diagnosticResult && (
                  <div
                    style={{
                      background: '#F8FAFC',
                      border: '1px solid #E2E8F0',
                      borderRadius: '12px',
                      padding: '20px',
                      marginBottom: '24px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                      <CheckCircle2 size={18} color="#EA580C" />
                      <span style={{ fontSize: '14px', fontWeight: 700, color: '#0A1E3F' }}>
                        Custom Solution Recommendation
                      </span>
                    </div>

                    <div style={{ fontSize: '17px', fontWeight: 800, color: '#EA580C', marginBottom: '8px' }}>
                      {diagnosticResult.architecture}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                      <div style={{ background: '#FFFFFF', padding: '12px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                        <div style={{ fontSize: '11px', color: '#64748B' }}>Projected Cost Optimization</div>
                        <div style={{ fontSize: '20px', fontWeight: 800, color: '#16A34A' }}>-{diagnosticResult.savings}</div>
                      </div>
                      <div style={{ background: '#FFFFFF', padding: '12px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                        <div style={{ fontSize: '11px', color: '#64748B' }}>Target Delivery SLA</div>
                        <div style={{ fontSize: '20px', fontWeight: 800, color: '#0A1E3F' }}>{diagnosticResult.slaTarget}</div>
                      </div>
                    </div>

                    <div style={{ fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>
                      <strong>Active Technology:</strong> {diagnosticResult.techStack}
                    </div>
                  </div>
                )}

                <button
                  onClick={() => {
                    setDiagnosticModalOpen(false);
                    setProposalModalOpen(true);
                  }}
                  style={{
                    width: '100%',
                    padding: '14px',
                    borderRadius: '8px',
                    background: 'linear-gradient(90deg, #EA580C 0%, #F97316 100%)',
                    color: '#FFFFFF',
                    fontSize: '15px',
                    fontWeight: 700,
                    border: 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    boxShadow: '0 6px 20px rgba(234, 88, 12, 0.3)',
                  }}
                >
                  <Send size={16} /> Request Formal Implementation Proposal
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 2: CUSTOM 4PL PROPOSAL INQUIRY MODAL
          ========================================================================= */}
      <AnimatePresence>
        {proposalModalOpen && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setProposalModalOpen(false)}
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(10, 30, 63, 0.75)',
                backdropFilter: 'blur(8px)',
              }}
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              style={{
                position: 'relative',
                zIndex: 10,
                width: '100%',
                maxWidth: '640px',
                background: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid #E2E8F0',
                boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
                overflow: 'hidden',
                maxHeight: '90vh',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  padding: '20px 24px',
                  background: 'linear-gradient(90deg, #0A1E3F 0%, #152A50 100%)',
                  color: '#FFFFFF',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>
                    Request Custom 4PL Proposal
                  </h3>
                  <div style={{ fontSize: '12px', color: '#FED7AA' }}>
                    Confidential audit and SLA architecture tailored to your volume
                  </div>
                </div>
                <button
                  onClick={() => setProposalModalOpen(false)}
                  style={{
                    background: 'rgba(255,255,255,0.1)',
                    border: 'none',
                    color: '#FFFFFF',
                    width: '32px',
                    height: '32px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleProposalSubmit} style={{ padding: '24px', overflowY: 'auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Global Industries"
                      value={proposalForm.companyName}
                      onChange={(e) => setProposalForm({ ...proposalForm, companyName: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '14px',
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Contact Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rachel Sterling"
                      value={proposalForm.contactName}
                      onChange={(e) => setProposalForm({ ...proposalForm, contactName: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '14px',
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                    Corporate Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. supplychain@apexindustries.com"
                    value={proposalForm.contactEmail}
                    onChange={(e) => setProposalForm({ ...proposalForm, contactEmail: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #CBD5E1',
                      fontSize: '14px',
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Primary Origin Region
                    </label>
                    <input
                      type="text"
                      value={proposalForm.originRegion}
                      onChange={(e) => setProposalForm({ ...proposalForm, originRegion: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '14px',
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Primary Destination Region
                    </label>
                    <input
                      type="text"
                      value={proposalForm.destinationRegion}
                      onChange={(e) => setProposalForm({ ...proposalForm, destinationRegion: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '14px',
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '24px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                    Special Operational Directives & Pain Points
                  </label>
                  <textarea
                    rows={2}
                    value={proposalForm.specialRequirements}
                    onChange={(e) => setProposalForm({ ...proposalForm, specialRequirements: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #CBD5E1',
                      fontSize: '13px',
                      resize: 'none',
                    }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    width: '100%',
                    padding: '14px',
                    borderRadius: '8px',
                    background: 'linear-gradient(90deg, #EA580C 0%, #F97316 100%)',
                    color: '#FFFFFF',
                    fontSize: '15px',
                    fontWeight: 700,
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 6px 20px rgba(234, 88, 12, 0.3)',
                  }}
                >
                  Submit 4PL Proposal Request
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 3: PROPOSAL DISPATCH CONFIRMATION
          ========================================================================= */}
      <AnimatePresence>
        {proposalSuccessModalOpen && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setProposalSuccessModalOpen(false)}
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(10, 30, 63, 0.75)',
                backdropFilter: 'blur(8px)',
              }}
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              style={{
                position: 'relative',
                zIndex: 10,
                width: '100%',
                maxWidth: '480px',
                background: '#FFFFFF',
                borderRadius: '16px',
                padding: '32px 28px',
                textAlign: 'center',
                boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
                border: '1px solid #E2E8F0',
              }}
            >
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: '#DCFCE7',
                  border: '2px solid #86EFAC',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px auto',
                  color: '#16A34A',
                }}
              >
                <CheckCircle2 size={36} />
              </div>

              <h3 style={{ fontSize: '22px', fontWeight: 800, color: '#0A1E3F', marginBottom: '8px' }}>
                4PL Solutions Request Received
              </h3>
              <p style={{ fontSize: '14px', color: '#64748B', lineHeight: 1.5, marginBottom: '20px' }}>
                Docket <strong>#KPL-4PL-2026-7712</strong> has been logged. Our Senior Enterprise Logistics Architect
                will prepare a benchmarked rate & routing dossier for <strong>{proposalForm.companyName || 'your organization'}</strong>.
              </p>

              <div
                style={{
                  background: '#F8FAFC',
                  borderRadius: '10px',
                  border: '1px solid #E2E8F0',
                  padding: '14px',
                  fontSize: '13px',
                  color: '#334155',
                  textAlign: 'left',
                  marginBottom: '24px',
                }}
              >
                <div><strong>Lead Architect SLA:</strong> Outreach within 2 business hours.</div>
                <div><strong>Corridor Analysis:</strong> {proposalForm.originRegion} &rarr; {proposalForm.destinationRegion}</div>
                <div><strong>Deliverables:</strong> Comprehensive lane breakdown, demurrage audit, and SLA contract.</div>
              </div>

              <button
                onClick={() => setProposalSuccessModalOpen(false)}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '8px',
                  background: '#0A1E3F',
                  color: '#FFFFFF',
                  fontSize: '14px',
                  fontWeight: 700,
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                Done & Return to Services
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <TrackModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultType={modalType}
      />
    </div>
  );
};

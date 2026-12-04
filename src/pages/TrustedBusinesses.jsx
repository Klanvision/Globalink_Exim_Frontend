import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { TrackModal } from '../components/common/TrackModal';
import {
  Building2,
  Award,
  CheckCircle2,
  Star,
  Quote,
  ArrowRight,
  ChevronRight,
  TrendingUp,
  ShieldCheck,
  Globe2,
  FileText,
  X,
  Send,
  Sparkles,
  Sliders,
  DollarSign,
  Clock,
} from 'lucide-react';

export const TrustedBusinesses = ({ onNavigate }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('quote');

  // Interactive Modern Modals State
  const [caseStudyModalOpen, setCaseStudyModalOpen] = useState(false);
  const [selectedCase, setSelectedCase] = useState(null);
  const [referenceModalOpen, setReferenceModalOpen] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);

  // Filter State
  const [selectedIndustry, setSelectedIndustry] = useState('all');

  // Reference Request Form State
  const [refForm, setRefForm] = useState({
    companyName: '',
    contactName: '',
    contactEmail: '',
    industrySector: 'Renewable Energy & Solar',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openModal = (type = 'quote') => {
    setModalType(type);
    setModalOpen(true);
  };

  const caseStudies = [
    {
      id: 'solar-epc',
      industry: 'clean-energy',
      industryLabel: 'Renewable Energy',
      client: 'SunPower Global EPC',
      region: 'North America / China',
      title: '1,400 Containers Delivered with Zero Demurrage across Transpacific Corridor',
      challenge: 'High demurrage costs and customs tariff holds on 50kW-125kW solar inverters imported through the Port of Los Angeles during peak congestions.',
      solution: 'KPL deployed 72h pre-arrival customs green-channel EDI filing, dedicated off-dock container drayage, and ANSI AQL 2.5 factory-gate testing before dispatch.',
      metrics: {
        savings: '$1.42M Saved in Demurrage',
        transitTime: '14.2 Days Avg Transpacific',
        passRate: '100% Customs Release Rate',
      },
      quote: 'KPL’s carrier-neutral procurement and pre-arrival customs filings transformed our transpacific logistics from an unpredictable risk into our biggest operational edge.',
      author: 'Marcus Vance',
      role: 'VP Global Supply Chain, SunPower EPC',
    },
    {
      id: 'automotive-jit',
      industry: 'automotive',
      industryLabel: 'Automotive & Aerospace',
      client: 'Vanguard Powertrain Systems',
      region: 'Germany / Japan',
      title: 'Time-Critical AOG Air Charter Prevents Tier-1 Assembly Line Shutdown',
      challenge: 'Machining breakdown at an overseas sub-supplier threatened to shut down an EV powertrain assembly line in Frankfurt costing €180,000 per hour.',
      solution: 'Dispatched dedicated B777F emergency charter from Tokyo Haneda (HND) to Frankfurt (FRA) with personal tarmac ramp escort and immediate green-channel customs release.',
      metrics: {
        savings: '€2.1M Downtime Prevented',
        transitTime: '17 Hours Door-to-Line',
        passRate: 'Zero Assembly Interruption',
      },
      quote: 'Within 45 minutes of our emergency call, KPL had a full B777F cargo aircraft locked in and on the tarmac. No other forwarder could match that operational speed.',
      author: 'Dr. Dieter Becker',
      role: 'Director of Manufacturing Logistics, Vanguard Powertrain',
    },
    {
      id: 'agro-bulk',
      industry: 'agro',
      industryLabel: 'Agro-Commodities',
      client: 'Harvest Agro International',
      region: 'India / UAE / Europe',
      title: '60,000 Metric Tons of Organic Sesame & Pulses Shipped Under Bilateral Escrow',
      challenge: 'Complex phytosanitary compliance and counterparty payment risk across cross-border agricultural trade lanes.',
      solution: 'Structured bilateral Citibank escrow trust releasing funds only after SGS/KPL on-ground lab testing and clean bill of lading endorsement.',
      metrics: {
        savings: '0% Default Rate Across 32 Shipments',
        transitTime: '8.4 Days Nhava Sheva to Jebel Ali',
        passRate: '100% Phytosanitary Clearance',
      },
      quote: 'The bilateral escrow framework eliminated supplier non-performance risks entirely. Both our buyers and growers now trade with absolute confidence.',
      author: 'Rajiv Singhania',
      role: 'Managing Director, Harvest Agro Group',
    },
  ];

  const filteredStudies = caseStudies.filter(
    (c) => selectedIndustry === 'all' || c.industry === selectedIndustry
  );

  const handleOpenCase = (c) => {
    setSelectedCase(c);
    setCaseStudyModalOpen(true);
  };

  const handleRefSubmit = (e) => {
    if (e) e.preventDefault();
    setReferenceModalOpen(false);
    setSuccessModalOpen(true);
  };

  return (
    <div
      className="trusted-businesses-page-root"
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
        currentRoute="trusted-businesses"
        bgTheme="light"
        onNavigate={onNavigate}
      />

      <main>
        {/* =========================================================================
            1. HERO SECTION - TRUSTED BY ENTERPRISES WORLDWIDE
            ========================================================================= */}
        <section
          style={{
            position: 'relative',
            background: 'linear-gradient(135deg, #07152B 0%, #0E2750 55%, #143C78 100%)',
            color: '#FFFFFF',
            padding: '24px var(--section-horizontal-padding, 132px) 64px var(--section-horizontal-padding, 132px)',
            borderBottom: '1px solid rgba(255, 111, 0, 0.2)',
          }}
        >
          <div style={{ position: 'relative', zIndex: 2, maxWidth: '1240px', margin: '0 auto' }}>
            {/* Breadcrumb */}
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
                marginBottom: '24px',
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
              <button
                onClick={() => onNavigate && onNavigate('about')}
                style={{ background: 'none', border: 'none', color: '#CBD5E1', cursor: 'pointer', padding: 0 }}
              >
                Our Company
              </button>
              <ChevronRight size={13} color="#94A3B8" />
              <span style={{ color: '#FED7AA', fontWeight: 600 }}>Trusted Businesses Worldwide</span>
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
                  Proven Impact Across{' '}
                  <span
                    style={{
                      background: 'linear-gradient(90deg, #F97316 0%, #FB923C 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Global Trade Corridors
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
                  Over 12,000 multinational corporations, renewable energy developers, automotive OEMs,
                  and agricultural conglomerates trust KPL with their mission-critical supply chains.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                  <button
                    onClick={() => {
                      if (caseStudies.length > 0) handleOpenCase(caseStudies[0]);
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
                    <FileText size={18} />
                    Inspect Enterprise Case Dossier
                  </button>

                  <button
                    onClick={() => setReferenceModalOpen(true)}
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
                    <Building2 size={18} color="#FED7AA" />
                    Request Peer Client Reference
                  </button>
                </div>
              </div>

              {/* Verified Performance Metrics */}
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
                    Enterprise Trust
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>12,400+</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Active Enterprise Clients</div>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)' }} />
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>98.7%</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Annual Contract Renewal Rate</div>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)' }} />
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>$4.8B+</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Annual Cargo Protected</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            2. DETAILED CASE STUDIES SECTION
            ========================================================================= */}
        <section
          style={{
            padding: '56px var(--section-horizontal-padding, 132px)',
            maxWidth: '1240px',
            margin: '0 auto',
          }}
        >
          {/* Header Controls */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '36px',
            }}
          >
            <div>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '28px',
                  fontWeight: 800,
                  color: '#0A1E3F',
                  letterSpacing: '-0.02em',
                  marginBottom: '6px',
                }}
              >
                In-Depth Enterprise Case Studies
              </h2>
              <p style={{ fontSize: '14px', color: '#64748B', margin: 0 }}>
                Real data, verified logistics architectures, and contractual SLA results.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              {[
                { id: 'all', label: 'All Industries' },
                { id: 'clean-energy', label: 'Renewable Energy' },
                { id: 'automotive', label: 'Automotive' },
                { id: 'agro', label: 'Agro-Commodities' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedIndustry(tab.id)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '8px',
                    border: '1px solid',
                    borderColor: selectedIndustry === tab.id ? '#EA580C' : '#CBD5E1',
                    background: selectedIndustry === tab.id ? '#EA580C' : '#FFFFFF',
                    color: selectedIndustry === tab.id ? '#FFFFFF' : '#475569',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Case Study Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            {filteredStudies.map((study) => (
              <div
                key={study.id}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '16px',
                  border: '1px solid #E2E8F0',
                  padding: '32px',
                  display: 'grid',
                  gridTemplateColumns: '1.2fr 0.8fr',
                  gap: '32px',
                  alignItems: 'center',
                  boxShadow: '0 4px 16px rgba(10, 30, 63, 0.04)',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#FED7AA';
                  e.currentTarget.style.boxShadow = '0 12px 28px rgba(234, 88, 12, 0.09)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#E2E8F0';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(10, 30, 63, 0.04)';
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                    <span
                      style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        background: '#FFF7ED',
                        color: '#EA580C',
                        fontSize: '11px',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        border: '1px solid #FFEDD5',
                      }}
                    >
                      {study.industryLabel}
                    </span>
                    <span style={{ fontSize: '12px', color: '#64748B', fontWeight: 600 }}>
                      {study.client} • {study.region}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#0A1E3F', marginBottom: '12px', lineHeight: 1.3 }}>
                    {study.title}
                  </h3>

                  <div style={{ marginBottom: '12px' }}>
                    <strong style={{ color: '#0A1E3F', fontSize: '13px' }}>The Bottleneck: </strong>
                    <span style={{ color: '#64748B', fontSize: '13px', lineHeight: 1.5 }}>{study.challenge}</span>
                  </div>
                  <div style={{ marginBottom: '20px' }}>
                    <strong style={{ color: '#0A1E3F', fontSize: '13px' }}>The KPL Solution: </strong>
                    <span style={{ color: '#64748B', fontSize: '13px', lineHeight: 1.5 }}>{study.solution}</span>
                  </div>

                  {/* Quote block */}
                  <div
                    style={{
                      background: '#F8FAFC',
                      borderLeft: '4px solid #EA580C',
                      padding: '12px 16px',
                      borderRadius: '0 8px 8px 0',
                      marginBottom: '16px',
                    }}
                  >
                    <p style={{ fontSize: '13px', fontStyle: 'italic', color: '#334155', margin: '0 0 6px 0', lineHeight: 1.5 }}>
                      "{study.quote}"
                    </p>
                    <div style={{ fontSize: '12px', fontWeight: 700, color: '#0A1E3F' }}>
                      {study.author} — <span style={{ color: '#64748B', fontWeight: 500 }}>{study.role}</span>
                    </div>
                  </div>
                </div>

                {/* Metrics Column */}
                <div
                  style={{
                    background: 'linear-gradient(145deg, #0A1E3F 0%, #152A50 100%)',
                    borderRadius: '14px',
                    padding: '24px',
                    color: '#FFFFFF',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#FED7AA', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px' }}>
                    Contractual Results
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
                    <div>
                      <div style={{ fontSize: '20px', fontWeight: 800, color: '#86EFAC' }}>{study.metrics.savings}</div>
                      <div style={{ fontSize: '12px', color: '#94A3B8' }}>Financial Capital Preserved</div>
                    </div>
                    <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)' }} />
                    <div>
                      <div style={{ fontSize: '20px', fontWeight: 800, color: '#FFFFFF' }}>{study.metrics.transitTime}</div>
                      <div style={{ fontSize: '12px', color: '#94A3B8' }}>Average Transit SLA</div>
                    </div>
                    <div style={{ height: '1px', background: 'rgba(255,255,255,0.08)' }} />
                    <div>
                      <div style={{ fontSize: '20px', fontWeight: 800, color: '#FED7AA' }}>{study.metrics.passRate}</div>
                      <div style={{ fontSize: '12px', color: '#94A3B8' }}>Zero-Hold Compliance Target</div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleOpenCase(study)}
                    style={{
                      width: '100%',
                      padding: '11px',
                      borderRadius: '8px',
                      background: 'linear-gradient(90deg, #EA580C 0%, #F97316 100%)',
                      color: '#FFFFFF',
                      fontSize: '13px',
                      fontWeight: 700,
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    View Technical Architecture &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 3. Global Footer */}
      <Footer onNavigate={onNavigate} />

      {/* =========================================================================
          MODAL 1: TECHNICAL ARCHITECTURE CASE DOSSIER
          ========================================================================= */}
      <AnimatePresence>
        {caseStudyModalOpen && selectedCase && (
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
              onClick={() => setCaseStudyModalOpen(false)}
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
                    Technical Case Dossier
                  </h3>
                  <div style={{ fontSize: '12px', color: '#FED7AA' }}>
                    {selectedCase.client} ({selectedCase.region})
                  </div>
                </div>
                <button
                  onClick={() => setCaseStudyModalOpen(false)}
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
                <h4 style={{ fontSize: '18px', fontWeight: 700, color: '#0A1E3F', marginBottom: '14px' }}>
                  {selectedCase.title}
                </h4>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '20px' }}>
                  <div style={{ background: '#F8FAFC', padding: '12px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: '11px', color: '#64748B' }}>Primary Metric</div>
                    <div style={{ fontSize: '16px', fontWeight: 800, color: '#16A34A' }}>{selectedCase.metrics.savings}</div>
                  </div>
                  <div style={{ background: '#F8FAFC', padding: '12px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: '11px', color: '#64748B' }}>Transit Average</div>
                    <div style={{ fontSize: '16px', fontWeight: 800, color: '#0A1E3F' }}>{selectedCase.metrics.transitTime}</div>
                  </div>
                  <div style={{ background: '#F8FAFC', padding: '12px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: '11px', color: '#64748B' }}>Regulatory Result</div>
                    <div style={{ fontSize: '16px', fontWeight: 800, color: '#EA580C' }}>{selectedCase.metrics.passRate}</div>
                  </div>
                </div>

                <div style={{ fontSize: '13px', color: '#334155', lineHeight: 1.6, marginBottom: '24px' }}>
                  <p><strong>Operational Architecture:</strong> {selectedCase.solution}</p>
                  <p><strong>Executive Feedback:</strong> "{selectedCase.quote}" — {selectedCase.author}, {selectedCase.role}</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <button
                    onClick={() => {
                      setCaseStudyModalOpen(false);
                      setReferenceModalOpen(true);
                    }}
                    style={{
                      padding: '12px',
                      borderRadius: '8px',
                      background: 'linear-gradient(90deg, #EA580C 0%, #F97316 100%)',
                      color: '#FFFFFF',
                      fontSize: '14px',
                      fontWeight: 700,
                      border: 'none',
                      cursor: 'pointer',
                    }}
                  >
                    Request Client Reference Call
                  </button>

                  <button
                    onClick={() => setCaseStudyModalOpen(false)}
                    style={{
                      padding: '12px',
                      borderRadius: '8px',
                      background: '#F1F5F9',
                      color: '#0A1E3F',
                      fontSize: '14px',
                      fontWeight: 600,
                      border: '1px solid #CBD5E1',
                      cursor: 'pointer',
                    }}
                  >
                    Close Dossier
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 2: REQUEST CLIENT REFERENCE CALL
          ========================================================================= */}
      <AnimatePresence>
        {referenceModalOpen && (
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
              onClick={() => setReferenceModalOpen(false)}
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
                maxWidth: '600px',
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
                    Request Client Reference Call
                  </h3>
                  <div style={{ fontSize: '12px', color: '#FED7AA' }}>
                    Speak directly with a peer enterprise supply chain executive
                  </div>
                </div>
                <button
                  onClick={() => setReferenceModalOpen(false)}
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

              <form onSubmit={handleRefSubmit} style={{ padding: '24px', overflowY: 'auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Your Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Pinnacle Industrial Group"
                      value={refForm.companyName}
                      onChange={(e) => setRefForm({ ...refForm, companyName: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Contact Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Arthur Pendelton"
                      value={refForm.contactName}
                      onChange={(e) => setRefForm({ ...refForm, contactName: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px' }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                    Corporate Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. apendelton@pinnaclegroup.com"
                    value={refForm.contactEmail}
                    onChange={(e) => setRefForm({ ...refForm, contactEmail: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px' }}
                  />
                </div>

                <div style={{ marginBottom: '22px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                    Industry Peer Desired
                  </label>
                  <select
                    value={refForm.industrySector}
                    onChange={(e) => setRefForm({ ...refForm, industrySector: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px' }}
                  >
                    <option value="Renewable Energy & Solar">Renewable Energy & Solar Inverters</option>
                    <option value="Automotive & Aerospace">Automotive & Aerospace (JIT / AOG)</option>
                    <option value="Agro-Commodities">Agro-Commodities & Food Processing</option>
                  </select>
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
                  }}
                >
                  Confirm Reference Call Request
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 3: REFERENCE SUCCESS DIALOG
          ========================================================================= */}
      <AnimatePresence>
        {successModalOpen && (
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
              onClick={() => setSuccessModalOpen(false)}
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
                Reference Request Received
              </h3>
              <p style={{ fontSize: '14px', color: '#64748B', lineHeight: 1.5, marginBottom: '20px' }}>
                Docket <strong>#KPL-REF-2026-4410</strong> logged. Our executive liaison will coordinate mutual
                availability with a verified {refForm.industrySector} peer client.
              </p>

              <button
                onClick={() => setSuccessModalOpen(false)}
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
                Done & Return to Case Studies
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

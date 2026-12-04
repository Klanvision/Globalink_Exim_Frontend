import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { TrackModal } from '../components/common/TrackModal';
import {
  Award,
  ShieldCheck,
  TrendingDown,
  Clock,
  Globe2,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  Sparkles,
  Sliders,
  X,
  Send,
  Building2,
  Calculator,
  Lock,
  Layers,
  Scale,
} from 'lucide-react';

export const WhyBusinessesChooseUs = ({ onNavigate }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('quote');

  // Interactive Modern Modals State
  const [roiModalOpen, setRoiModalOpen] = useState(false);
  const [slaModalOpen, setSlaModalOpen] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);

  // ROI Calculator State
  const [annualTeu, setAnnualTeu] = useState(120);
  const [avgFreightPerTeu, setAvgFreightPerTeu] = useState(2400);
  const [currentDemurragePerYear, setCurrentDemurragePerYear] = useState(18000);

  // SLA Inquiry State
  const [slaForm, setSlaForm] = useState({
    companyName: '',
    contactName: '',
    contactEmail: '',
    shippingProfile: 'Multi-modal Ocean + Air',
    annualSpend: '$5M - $20M USD',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openModal = (type = 'quote') => {
    setModalType(type);
    setModalOpen(true);
  };

  // Compute Projected ROI
  const totalSpend = annualTeu * avgFreightPerTeu;
  const freightSavings = Math.round(totalSpend * 0.185); // 18.5% benchmark savings
  const demurrageSavings = Math.round(currentDemurragePerYear * 0.92); // 92% reduction in demurrage
  const totalAnnualBenefit = freightSavings + demurrageSavings;

  const handleSlaSubmit = (e) => {
    if (e) e.preventDefault();
    setSlaModalOpen(false);
    setSuccessModalOpen(true);
  };

  const coreAdvantages = [
    {
      id: 'neutrality',
      title: 'Carrier-Neutral Procurement',
      subtitle: 'Tendered Across 24 Ocean & 18 Air Alliances',
      desc: 'We are not bound to a single shipping line. Our procurement algorithms dynamically pit 2M, Ocean Alliance, and THE Alliance against each other for the sharpest spot rates and guaranteed allocations.',
      stats: '18.5% Average Rate Reduction',
    },
    {
      id: 'escrow',
      title: 'Bilateral Trade Escrow Protection',
      subtitle: 'Insured Commercial Capital Holding',
      desc: 'Eliminate cross-border supplier payment risk. Capital is held in institutional trust accounts (Citibank / HSBC) and released only upon clean PSI inspection certificates and carrier bills of lading.',
      stats: 'Zero Supplier Default Record',
    },
    {
      id: 'customs',
      title: 'Pre-Berth Customs Green-Channel',
      subtitle: 'Electronic EDI Pre-Declaration 72h Prior',
      desc: 'Our AEO-F and C-TPAT certified customs broker desks submit clearance documentation before vessels touch port, eliminating container demurrage and detention charges.',
      stats: '99.4% Pre-Arrival Clearance Rate',
    },
    {
      id: 'inspection',
      title: 'ISO/IEC 17020 Inspection Network',
      subtitle: 'ANSI/ASQ Z1.4 On-Site Factory Engineers',
      desc: 'Technical inspectors stationed across 120+ manufacturing districts verify workmanship, functional specs, barcode readability, and packaging integrity before container stuffing.',
      stats: '< 24h Digital Photo Report Delivery',
    },
    {
      id: 'control-tower',
      title: '24/7 Unified 4PL Control Tower',
      subtitle: 'Single-Window Telemetry & ERP Integration',
      desc: 'Monitor multi-carrier ocean, air, and rail movements through real-time GPS, temperature loggers, and automated milestone webhooks directly connected to your SAP or Oracle NetSuite.',
      stats: 'Full API & Webhook Integration',
    },
    {
      id: 'dedicated',
      title: 'Dedicated Senior Account Architect',
      subtitle: 'Direct Strategic Cell, No Call Center Queues',
      desc: 'Multinational enterprises are paired with an experienced logistics architect with authority to re-route freight, dispatch air charters, and solve sovereign border disputes immediately.',
      stats: '15-Minute Critical Incident SLA',
    },
  ];

  return (
    <div
      className="why-choose-us-page-root"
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
        currentRoute="why-choose-us"
        bgTheme="light"
        onNavigate={onNavigate}
      />

      <main>
        {/* =========================================================================
            1. HERO SECTION - WHY BUSINESSES CHOOSE US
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
              <span style={{ color: '#FED7AA', fontWeight: 600 }}>Why Businesses Choose Us</span>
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
                  Engineered for Reliability.{' '}
                  <span
                    style={{
                      background: 'linear-gradient(90deg, #F97316 0%, #FB923C 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Guaranteed by Contract.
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
                  In global supply chains, excuses cost millions. KPL delivers institutional certainty:
                  carrier-neutral tenders, zero-demurrage customs clearance, bilateral escrow protection,
                  and accredited quality inspection before cargo leaves the dock.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                  <button
                    onClick={() => setRoiModalOpen(true)}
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
                    <Calculator size={18} />
                    Calculate Enterprise Supply Chain ROI
                  </button>

                  <button
                    onClick={() => setSlaModalOpen(true)}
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
                    <ShieldCheck size={18} color="#FED7AA" />
                    Request Master SLA Agreement
                  </button>
                </div>
              </div>

              {/* Verified SLA Telemetry Card */}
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
                    SLA Guarantees
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>99.6%</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>On-Time Multi-Modal Delivery SLA</div>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)' }} />
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>-85%</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Average Demurrage Expense Drop</div>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)' }} />
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>15 Min</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Emergency Architect Escalation SLA</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            2. SIX STRATEGIC ADVANTAGES GRID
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
              <Award size={14} />
              The KPL Edge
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
              Why Leading Enterprises Switch to KPL
            </h2>
            <p style={{ fontSize: '16px', color: '#64748B', maxWidth: '720px', margin: '0 auto' }}>
              Solving the structural pain points of traditional freight forwarding with modern logistics engineering.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
              gap: '24px',
            }}
          >
            {coreAdvantages.map((adv) => (
              <div
                key={adv.id}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '14px',
                  border: '1px solid #E2E8F0',
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.25s ease',
                  boxShadow: '0 4px 16px rgba(10, 30, 63, 0.04)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#FED7AA';
                  e.currentTarget.style.boxShadow = '0 12px 28px rgba(234, 88, 12, 0.09)';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#E2E8F0';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(10, 30, 63, 0.04)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: '6px',
                      background: '#FFF7ED',
                      color: '#EA580C',
                      fontSize: '11px',
                      fontWeight: 700,
                      border: '1px solid #FFEDD5',
                    }}
                  >
                    {adv.stats}
                  </span>
                </div>

                <h3 style={{ fontSize: '19px', fontWeight: 700, color: '#0A1E3F', marginBottom: '4px' }}>
                  {adv.title}
                </h3>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#EA580C', marginBottom: '12px' }}>
                  {adv.subtitle}
                </div>
                <p style={{ fontSize: '13px', color: '#64748B', lineHeight: 1.6, margin: '0 0 20px 0', flexGrow: 1 }}>
                  {adv.desc}
                </p>

                <button
                  onClick={() => setSlaModalOpen(true)}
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
                  Verify SLA Terms &rarr;
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 3. Global Footer */}
      <Footer onNavigate={onNavigate} />

      {/* =========================================================================
          MODAL 1: ENTERPRISE ROI & SAVINGS CALCULATOR
          ========================================================================= */}
      <AnimatePresence>
        {roiModalOpen && (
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
              onClick={() => setRoiModalOpen(false)}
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
                    Enterprise Supply Chain ROI Calculator
                  </h3>
                  <div style={{ fontSize: '12px', color: '#FED7AA' }}>
                    Benchmark freight rate tenders and demurrage elimination
                  </div>
                </div>
                <button
                  onClick={() => setRoiModalOpen(false)}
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
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', marginBottom: '20px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Annual TEU Volume
                    </label>
                    <input
                      type="number"
                      value={annualTeu}
                      onChange={(e) => setAnnualTeu(Math.max(1, parseInt(e.target.value) || 1))}
                      style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px', fontWeight: 600 }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Current Freight / TEU ($)
                    </label>
                    <input
                      type="number"
                      value={avgFreightPerTeu}
                      onChange={(e) => setAvgFreightPerTeu(Math.max(1, parseInt(e.target.value) || 1))}
                      style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px', fontWeight: 600 }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Annual Demurrage ($)
                    </label>
                    <input
                      type="number"
                      value={currentDemurragePerYear}
                      onChange={(e) => setCurrentDemurragePerYear(Math.max(0, parseInt(e.target.value) || 0))}
                      style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px', fontWeight: 600 }}
                    />
                  </div>
                </div>

                {/* Live Computed ROI Results */}
                <div
                  style={{
                    background: '#F0FDF4',
                    border: '1px solid #BBF7D0',
                    borderRadius: '12px',
                    padding: '20px',
                    marginBottom: '24px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                    <CheckCircle2 size={18} color="#16A34A" />
                    <span style={{ fontSize: '14px', fontWeight: 700, color: '#166534' }}>
                      Projected Annual Direct Capital Savings
                    </span>
                  </div>

                  <div style={{ fontSize: '28px', fontWeight: 800, color: '#16A34A', marginBottom: '16px' }}>
                    ${totalAnnualBenefit.toLocaleString()} USD / year
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '13px' }}>
                    <div style={{ background: '#FFFFFF', padding: '12px', borderRadius: '8px', border: '1px solid #DCFCE7' }}>
                      <div style={{ color: '#64748B' }}>Carrier-Neutral Freight Savings (18.5%):</div>
                      <strong style={{ fontSize: '16px', color: '#0A1E3F' }}>${freightSavings.toLocaleString()} USD</strong>
                    </div>
                    <div style={{ background: '#FFFFFF', padding: '12px', borderRadius: '8px', border: '1px solid #DCFCE7' }}>
                      <div style={{ color: '#64748B' }}>Demurrage Elimination (92%):</div>
                      <strong style={{ fontSize: '16px', color: '#0A1E3F' }}>${demurrageSavings.toLocaleString()} USD</strong>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setRoiModalOpen(false);
                    setSlaModalOpen(true);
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
                  }}
                >
                  Request Master SLA Agreement with This ROI Benchmark
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 2: REQUEST MASTER SLA AGREEMENT
          ========================================================================= */}
      <AnimatePresence>
        {slaModalOpen && (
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
              onClick={() => setSlaModalOpen(false)}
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
                    Master SLA Agreement Inquiry
                  </h3>
                  <div style={{ fontSize: '12px', color: '#FED7AA' }}>
                    Guaranteed on-time transit performance backed by penalties
                  </div>
                </div>
                <button
                  onClick={() => setSlaModalOpen(false)}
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

              <form onSubmit={handleSlaSubmit} style={{ padding: '24px', overflowY: 'auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex International"
                      value={slaForm.companyName}
                      onChange={(e) => setSlaForm({ ...slaForm, companyName: e.target.value })}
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
                      placeholder="e.g. David Vance"
                      value={slaForm.contactName}
                      onChange={(e) => setSlaForm({ ...slaForm, contactName: e.target.value })}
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
                    placeholder="e.g. dvance@apexinternational.com"
                    value={slaForm.contactEmail}
                    onChange={(e) => setSlaForm({ ...slaForm, contactEmail: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px' }}
                  />
                </div>

                <div style={{ marginBottom: '22px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                    Annual Trade Budget Bracket
                  </label>
                  <select
                    value={slaForm.annualSpend}
                    onChange={(e) => setSlaForm({ ...slaForm, annualSpend: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px' }}
                  >
                    <option value="$1M - $5M USD">$1M - $5M USD</option>
                    <option value="$5M - $20M USD">$5M - $20M USD</option>
                    <option value="$20M+ USD">$20M+ USD</option>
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
                  Generate Master SLA Contract Terms
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 3: SLA SUCCESS CONFIRMATION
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
                SLA Dossier Prepared
              </h3>
              <p style={{ fontSize: '14px', color: '#64748B', lineHeight: 1.5, marginBottom: '20px' }}>
                Your tailored SLA proposal <strong>#KPL-SLA-2026-1049</strong> has been generated and dispatched to
                <strong> {slaForm.contactEmail}</strong>.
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
                Done & Return to Overview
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

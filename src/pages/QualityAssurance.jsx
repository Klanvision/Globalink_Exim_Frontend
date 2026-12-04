import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { TrackModal } from '../components/common/TrackModal';
import {
  ShieldCheck,
  CheckCircle2,
  FileCheck2,
  ClipboardList,
  Search,
  Scale,
  Award,
  AlertTriangle,
  Layers,
  ArrowRight,
  Clock,
  Building2,
  Check,
  X,
  Sparkles,
  ChevronRight,
  Sliders,
  Send,
  Eye,
  Microscope,
  FileSpreadsheet,
  Download,
  Flame,
  Zap,
} from 'lucide-react';

export const QualityAssurance = ({ onNavigate }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('quote');

  // Interactive Modern Modals State
  const [aqlModalOpen, setAqlModalOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingSuccessModalOpen, setBookingSuccessModalOpen] = useState(false);

  // AQL Calculator State (ANSI/ASQ Z1.4 / ISO 2859-1)
  const [lotSize, setLotSize] = useState(5000);
  const [inspectionLevel, setInspectionLevel] = useState('II'); // I, II, III
  const [aqlMajor, setAqlMajor] = useState(2.5);
  const [aqlMinor, setAqlMinor] = useState(4.0);

  // Inspection Booking Form State
  const [bookingForm, setBookingForm] = useState({
    inspectionType: 'Pre-Shipment Inspection (PSI)',
    factoryName: 'Guangdong Precision Electronics Ltd',
    country: 'China',
    city: 'Shenzhen',
    targetDate: '2026-11-28',
    productDescription: 'Commercial Solar Inverter Power Units (3.5kW)',
    quantity: '5,000 units',
    sampleSizeCalculated: '200 units',
    testingRequirements: 'Drop test, Hi-pot electrical insulation, Barcode readability',
    contactName: '',
    contactEmail: '',
    notes: '',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openModal = (type = 'quote') => {
    setModalType(type);
    setModalOpen(true);
  };

  // ANSI/ASQ Z1.4 (ISO 2859-1) Single Normal Sampling Calculation Logic
  const calculateAqlData = () => {
    const lot = Number(lotSize) || 1;
    let codeLetter = 'A';
    let sampleSize = 2;

    if (inspectionLevel === 'II') {
      if (lot <= 8) { codeLetter = 'A'; sampleSize = 2; }
      else if (lot <= 15) { codeLetter = 'B'; sampleSize = 3; }
      else if (lot <= 25) { codeLetter = 'C'; sampleSize = 5; }
      else if (lot <= 50) { codeLetter = 'D'; sampleSize = 8; }
      else if (lot <= 90) { codeLetter = 'E'; sampleSize = 13; }
      else if (lot <= 150) { codeLetter = 'F'; sampleSize = 20; }
      else if (lot <= 280) { codeLetter = 'G'; sampleSize = 32; }
      else if (lot <= 500) { codeLetter = 'H'; sampleSize = 50; }
      else if (lot <= 1200) { codeLetter = 'J'; sampleSize = 80; }
      else if (lot <= 3200) { codeLetter = 'K'; sampleSize = 125; }
      else if (lot <= 10000) { codeLetter = 'L'; sampleSize = 200; }
      else if (lot <= 35000) { codeLetter = 'M'; sampleSize = 315; }
      else if (lot <= 150000) { codeLetter = 'N'; sampleSize = 500; }
      else if (lot <= 500000) { codeLetter = 'P'; sampleSize = 800; }
      else { codeLetter = 'Q'; sampleSize = 1250; }
    } else if (inspectionLevel === 'I') {
      if (lot <= 15) { codeLetter = 'A'; sampleSize = 2; }
      else if (lot <= 50) { codeLetter = 'B'; sampleSize = 3; }
      else if (lot <= 150) { codeLetter = 'D'; sampleSize = 8; }
      else if (lot <= 500) { codeLetter = 'F'; sampleSize = 20; }
      else if (lot <= 1200) { codeLetter = 'G'; sampleSize = 32; }
      else if (lot <= 3200) { codeLetter = 'H'; sampleSize = 50; }
      else if (lot <= 10000) { codeLetter = 'J'; sampleSize = 80; }
      else if (lot <= 35000) { codeLetter = 'K'; sampleSize = 125; }
      else { codeLetter = 'L'; sampleSize = 200; }
    } else {
      // Level III
      if (lot <= 15) { codeLetter = 'C'; sampleSize = 5; }
      else if (lot <= 50) { codeLetter = 'E'; sampleSize = 13; }
      else if (lot <= 150) { codeLetter = 'G'; sampleSize = 32; }
      else if (lot <= 500) { codeLetter = 'J'; sampleSize = 80; }
      else if (lot <= 1200) { codeLetter = 'K'; sampleSize = 125; }
      else if (lot <= 3200) { codeLetter = 'L'; sampleSize = 200; }
      else if (lot <= 10000) { codeLetter = 'M'; sampleSize = 315; }
      else if (lot <= 35000) { codeLetter = 'N'; sampleSize = 500; }
      else { codeLetter = 'P'; sampleSize = 800; }
    }

    // Standard Acceptable (Ac) & Rejection (Re) thresholds for 2.5 Major and 4.0 Minor
    let majorAc = 1;
    let majorRe = 2;
    let minorAc = 2;
    let minorRe = 3;

    if (sampleSize <= 8) {
      majorAc = 0; majorRe = 1; minorAc = 1; minorRe = 2;
    } else if (sampleSize <= 20) {
      majorAc = 1; majorRe = 2; minorAc = 2; minorRe = 3;
    } else if (sampleSize <= 50) {
      majorAc = 3; majorRe = 4; minorAc = 5; minorRe = 6;
    } else if (sampleSize <= 80) {
      majorAc = 5; majorRe = 6; minorAc = 7; minorRe = 8;
    } else if (sampleSize <= 125) {
      majorAc = 7; majorRe = 8; minorAc = 10; minorRe = 11;
    } else if (sampleSize <= 200) {
      majorAc = 10; majorRe = 11; minorAc = 14; minorRe = 15;
    } else if (sampleSize <= 315) {
      majorAc = 14; majorRe = 15; minorAc = 21; minorRe = 22;
    } else {
      majorAc = 21; majorRe = 22; minorAc = 21; minorRe = 22;
    }

    return {
      lot,
      codeLetter,
      sampleSize,
      criticalAc: 0,
      criticalRe: 1,
      majorAc,
      majorRe,
      minorAc,
      minorRe,
    };
  };

  const aqlData = calculateAqlData();

  const handleBookWithAql = () => {
    setBookingForm({
      ...bookingForm,
      quantity: `${lotSize.toLocaleString()} units`,
      sampleSizeCalculated: `${aqlData.sampleSize} units (Code ${aqlData.codeLetter})`,
    });
    setAqlModalOpen(false);
    setBookingModalOpen(true);
  };

  const handleInspectionSubmit = (e) => {
    if (e) e.preventDefault();
    setBookingModalOpen(false);
    setBookingSuccessModalOpen(true);
  };

  const inspectionDisciplines = [
    {
      id: 'psi',
      code: 'PSI',
      title: 'Pre-Shipment Inspection',
      subtitle: 'Final Verification Before Container Loading',
      timing: 'Conducted when 100% of goods are produced & min. 80% packaged.',
      icon: CheckCircle2,
      features: [
        'ANSI/ASQ Z1.4 sampling protocol with photographic evidence',
        'Workmanship, cosmetic flaws, and structural assembly checks',
        'Barcode readability, shipping marks & carton drop test',
        'Functional performance & safety interlock testing',
        'Official 24-Hour Pass/Fail Inspection Certificate',
      ],
      badge: '98.6% of Clients Require PSI',
    },
    {
      id: 'dupro',
      code: 'DUPRO',
      title: 'During Production Inspection',
      subtitle: 'In-Line Quality Audit at 20% to 50% Assembly',
      timing: 'Conducted mid-run to detect systemic defects early.',
      icon: Microscope,
      features: [
        'Verification of raw materials against approved golden samples',
        'Machining tolerances, scrap rate, and tooling calibration audit',
        'Factory assembly line speed and yield efficiency tracking',
        'Early corrective action request (CAR) issuance to plant manager',
        'Prevents mass rework or costly delivery delays downstream',
      ],
      badge: 'Zero Production Blindspots',
    },
    {
      id: 'cls',
      code: 'CLS',
      title: 'Container Loading Supervision',
      subtitle: 'Secure Port & Warehouse Stowing Protocol',
      timing: 'Conducted on-site during actual stuffing into ISO containers.',
      icon: FileSpreadsheet,
      features: [
        'Container condition check (weather-tight, odor-free, floor integrity)',
        'Carton stacking patterns, weight balance & dunnage placement',
        'Verification of carton count against commercial packing list',
        'Reefer cold-chain pre-cooling set-point & data logger activation',
        'Tamper-evident ISO 17712 High Security Bolt Seal affixation',
      ],
      badge: 'Tamper-Evident Chain of Custody',
    },
    {
      id: 'audit',
      code: 'SMETA / ISO',
      title: 'Factory & Ethical Audits',
      subtitle: 'Comprehensive Vendor Due Diligence & Vetting',
      timing: 'Conducted prior to initial PO issuance or periodic supplier review.',
      icon: Building2,
      features: [
        'SMETA 4-Pillar ethical standards (Labor, Health & Safety, Environment, Ethics)',
        'ISO 9001:2015 Quality Management System implementation check',
        'Factory machinery capacity, tooling ownership & financial stability',
        'C-TPAT physical perimeter & cargo facility security assessment',
        'Bilateral scorecards with corrective remediation timeline',
      ],
      badge: 'Tier-1 Certified Auditor Network',
    },
  ];

  return (
    <div
      className="quality-page-root"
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
      {/* 1. Shared Global Navigation Header */}
      <Header
        onTrackClick={() => openModal('track')}
        onQuoteClick={() => openModal('quote')}
        currentRoute="quality"
        bgTheme="light"
        onNavigate={onNavigate}
      />

      <main>
        {/* =========================================================================
            1. HERO SECTION - INDUSTRIAL QUALITY CONTROL & INSPECTION
            ========================================================================= */}
        <section
          style={{
            position: 'relative',
            background: 'linear-gradient(135deg, #07152B 0%, #0D234A 55%, #13336B 100%)',
            color: '#FFFFFF',
            padding: '52px var(--section-horizontal-padding, 132px) 56px var(--section-horizontal-padding, 132px)',
            borderBottom: '1px solid rgba(255, 111, 0, 0.2)',
          }}
        >
          {/* Subtle geometric pattern overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              opacity: 0.08,
              backgroundImage: `radial-gradient(circle at 20% 30%, #EA580C 2px, transparent 2px), radial-gradient(circle at 80% 70%, #FFFFFF 2px, transparent 2px)`,
              backgroundSize: '40px 40px',
              pointerEvents: 'none',
            }}
          />

          <div style={{ position: 'relative', zIndex: 2, maxWidth: '1240px', margin: '0 auto' }}>
            {/* Breadcrumb Navigation */}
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
              <button
                onClick={() => onNavigate && onNavigate('services')}
                style={{ background: 'none', border: 'none', color: '#CBD5E1', cursor: 'pointer', padding: 0 }}
              >
                Enterprise Logistics
              </button>
              <ChevronRight size={13} color="#94A3B8" />
              <span style={{ color: '#FED7AA', fontWeight: 600 }}>Quality Assurance & Audits</span>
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
                  Global Quality Assurance &{' '}
                  <span
                    style={{
                      background: 'linear-gradient(90deg, #F97316 0%, #FB923C 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Cargo Inspection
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
                  Safeguarding international trade with on-ground technical inspectors across 120+ export hubs.
                  Zero-defect sampling using ANSI/ASQ Z1.4 (ISO 2859-1) protocols, certified factory audits, and
                  comprehensive 24-hour tamper-evident photo reports.
                </p>

                {/* Primary Action Buttons */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                  <button
                    onClick={() => setAqlModalOpen(true)}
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
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <Scale size={18} />
                    Launch Interactive AQL Calculator
                  </button>

                  <button
                    onClick={() => setBookingModalOpen(true)}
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
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <ClipboardList size={18} color="#FED7AA" />
                    Book an On-Site Inspection
                  </button>
                </div>
              </div>

              {/* Verified Trust Telemetry Card */}
              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  backdropFilter: 'blur(14px)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  borderRadius: '16px',
                  padding: '24px 28px',
                  minWidth: '280px',
                  boxShadow: '0 12px 36px rgba(0, 0, 0, 0.3)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                  <Award size={20} color="#F97316" />
                  <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', color: '#FED7AA', textTransform: 'uppercase' }}>
                    QA Operations SLA
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>99.85%</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Inspection Accuracy SLA</div>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)' }} />
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>&lt; 24 Hours</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Digital Photo Report Delivery</div>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)' }} />
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>4,200+</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>ISO/IEC 17020 Audited Facilities</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            2. FOUR CORE INSPECTION SERVICES GRID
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
              <ShieldCheck size={14} />
              Sovereign Cargo Defense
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
              Four Pillars of International Quality Control
            </h2>
            <p style={{ fontSize: '16px', color: '#64748B', maxWidth: '720px', margin: '0 auto' }}>
              Rigorous on-site testing protocols executed by licensed quality engineers before capital is transferred.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
              gap: '24px',
            }}
          >
            {inspectionDisciplines.map((item) => {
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
                    position: 'relative',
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
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '10px',
                        background: '#FFF7ED',
                        border: '1px solid #FFEDD5',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#EA580C',
                      }}
                    >
                      <IconComp size={22} />
                    </div>
                    <span
                      style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        background: '#0A1E3F',
                        color: '#FFFFFF',
                        fontSize: '11px',
                        fontWeight: 700,
                        letterSpacing: '0.04em',
                      }}
                    >
                      {item.code}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '19px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                    {item.title}
                  </h3>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#EA580C', marginBottom: '12px' }}>
                    {item.subtitle}
                  </div>
                  <p style={{ fontSize: '13px', color: '#64748B', lineHeight: 1.5, marginBottom: '20px' }}>
                    {item.timing}
                  </p>

                  <div style={{ height: '1px', background: '#F1F5F9', marginBottom: '18px' }} />

                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: '10px', flexGrow: 1 }}>
                    {item.features.map((feat, idx) => (
                      <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '13px', color: '#334155', lineHeight: 1.45 }}>
                        <Check size={15} color="#16A34A" style={{ marginTop: '2px', flexShrink: 0 }} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => {
                      setBookingForm({
                        ...bookingForm,
                        inspectionType: `${item.title} (${item.code})`,
                      });
                      setBookingModalOpen(true);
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
                    Schedule {item.code} <ArrowRight size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* =========================================================================
            3. INTERACTIVE AQL SAMPLING METHODOLOGY EXPLAINER SECTION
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
                    background: '#EFF6FF',
                    color: '#2563EB',
                    fontSize: '12px',
                    fontWeight: 700,
                    marginBottom: '14px',
                  }}
                >
                  <Scale size={14} /> ANSI/ASQ Z1.4 & ISO 2859-1 Standards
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
                  Statistical Sampling Science, Not Guesswork
                </h2>
                <p style={{ fontSize: '15px', color: '#475569', lineHeight: 1.6, marginBottom: '20px' }}>
                  Rather than opening every single box—which is cost-prohibitive and impractical—global logistics
                  inspectors follow the <strong>Acceptable Quality Limit (AQL)</strong> standard developed by ISO
                  and the American National Standards Institute.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '28px' }}>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#EF4444', marginTop: '6px' }} />
                    <div>
                      <strong style={{ color: '#0A1E3F', fontSize: '14px' }}>Critical Defects (AQL 0.0):</strong>
                      <span style={{ color: '#64748B', fontSize: '14px' }}> 0 units allowed. Breaches safety standards, electrical isolation failure, sharp edges, or import legality.</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#F59E0B', marginTop: '6px' }} />
                    <div>
                      <strong style={{ color: '#0A1E3F', fontSize: '14px' }}>Major Defects (AQL 2.5):</strong>
                      <span style={{ color: '#64748B', fontSize: '14px' }}> Affects product usability, mechanical function, or cosmetic integrity resulting in consumer return.</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#3B82F6', marginTop: '6px' }} />
                    <div>
                      <strong style={{ color: '#0A1E3F', fontSize: '14px' }}>Minor Defects (AQL 4.0):</strong>
                      <span style={{ color: '#64748B', fontSize: '14px' }}> Slight deviation from quality specs (e.g. minor color variation, dust on outer box) not reducing functionality.</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setAqlModalOpen(true)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px 22px',
                    borderRadius: '8px',
                    background: '#0A1E3F',
                    color: '#FFFFFF',
                    fontSize: '14px',
                    fontWeight: 600,
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  <Sliders size={16} color="#FED7AA" /> Configure Live AQL Matrix <ArrowRight size={14} />
                </button>
              </div>

              {/* Live AQL Preview Card */}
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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#FED7AA', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Live AQL Inspection Spec
                  </span>
                  <span style={{ fontSize: '11px', background: 'rgba(234, 88, 12, 0.25)', color: '#F97316', padding: '3px 8px', borderRadius: '4px', fontWeight: 700 }}>
                    ANSI Level II
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                  <div style={{ background: 'rgba(255, 255, 255, 0.06)', borderRadius: '10px', padding: '14px' }}>
                    <div style={{ fontSize: '12px', color: '#94A3B8' }}>Total Production Lot</div>
                    <div style={{ fontSize: '20px', fontWeight: 700, color: '#FFFFFF' }}>{lotSize.toLocaleString()} pcs</div>
                  </div>
                  <div style={{ background: 'rgba(255, 255, 255, 0.06)', borderRadius: '10px', padding: '14px' }}>
                    <div style={{ fontSize: '12px', color: '#94A3B8' }}>Random Sample Size</div>
                    <div style={{ fontSize: '20px', fontWeight: 700, color: '#FED7AA' }}>{aqlData.sampleSize} pcs (Code {aqlData.codeLetter})</div>
                  </div>
                </div>

                <div style={{ background: 'rgba(255, 255, 255, 0.04)', borderRadius: '10px', padding: '16px', marginBottom: '20px' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#E2E8F0', marginBottom: '10px' }}>Defect Acceptance Thresholds</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px' }}>
                    <span style={{ color: '#FCA5A5' }}>Critical (0.0):</span>
                    <span>Max Accept: <strong>0</strong> | Reject at: <strong>1</strong></span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px' }}>
                    <span style={{ color: '#FCD34D' }}>Major (2.5):</span>
                    <span>Max Accept: <strong>{aqlData.majorAc}</strong> | Reject at: <strong>{aqlData.majorRe}</strong></span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                    <span style={{ color: '#93C5FD' }}>Minor (4.0):</span>
                    <span>Max Accept: <strong>{aqlData.minorAc}</strong> | Reject at: <strong>{aqlData.minorRe}</strong></span>
                  </div>
                </div>

                <button
                  onClick={handleBookWithAql}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    background: 'linear-gradient(90deg, #EA580C 0%, #F97316 100%)',
                    color: '#FFFFFF',
                    fontSize: '14px',
                    fontWeight: 700,
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(234, 88, 12, 0.3)',
                  }}
                >
                  Book On-Site Inspection ({aqlData.sampleSize} units)
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            4. CERTIFICATIONS & ACCREDITATION BANNER
            ========================================================================= */}
        <section
          style={{
            padding: '48px var(--section-horizontal-padding, 132px)',
            maxWidth: '1240px',
            margin: '0 auto',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748B', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '24px' }}>
            International Standards & Testing Laboratory Affiliations
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '32px',
            }}
          >
            {[
              'ISO/IEC 17020 Accredited Inspection Body',
              'ISO 9001:2015 Quality Management',
              'SMETA Sedex Affiliate Audit Company',
              'C-TPAT Tier 3 Verified Security Profile',
              'CE & RoHS Conformity Verification',
              'FDA 21 CFR Food & Medical Compliance',
            ].map((badge, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 18px',
                  borderRadius: '9999px',
                  background: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#0A1E3F',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
                }}
              >
                <CheckCircle2 size={16} color="#EA580C" />
                <span>{badge}</span>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 5. Shared Global Footer */}
      <Footer onNavigate={onNavigate} />

      {/* =========================================================================
          MODAL 1: INTERACTIVE AQL SAMPLING CALCULATOR MODAL
          ========================================================================= */}
      <AnimatePresence>
        {aqlModalOpen && (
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
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAqlModalOpen(false)}
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(10, 30, 63, 0.75)',
                backdropFilter: 'blur(8px)',
              }}
            />

            {/* Modal Card */}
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
              {/* Modal Header */}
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
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Scale size={20} color="#F97316" />
                  <div>
                    <h3 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>
                      AQL Sampling Calculator (ISO 2859-1)
                    </h3>
                    <div style={{ fontSize: '12px', color: '#FED7AA' }}>
                      Calculate statistically sound sample sizes & acceptance criteria
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setAqlModalOpen(false)}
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

              {/* Modal Body */}
              <div style={{ padding: '24px', overflowY: 'auto' }}>
                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '8px' }}>
                    1. Total Batch / Production Lot Size (Units)
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="1000000"
                    value={lotSize}
                    onChange={(e) => setLotSize(Math.max(1, parseInt(e.target.value) || 1))}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '8px',
                      border: '1px solid #CBD5E1',
                      fontSize: '15px',
                      fontWeight: 600,
                      color: '#0A1E3F',
                      outline: 'none',
                    }}
                  />
                  {/* Preset quick buttons */}
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    {[500, 1500, 5000, 15000, 50000].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setLotSize(preset)}
                        style={{
                          padding: '4px 10px',
                          borderRadius: '6px',
                          border: '1px solid #E2E8F0',
                          background: lotSize === preset ? '#EA580C' : '#F8FAFC',
                          color: lotSize === preset ? '#FFFFFF' : '#475569',
                          fontSize: '12px',
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        {preset.toLocaleString()}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '8px' }}>
                      2. Inspection Level
                    </label>
                    <select
                      value={inspectionLevel}
                      onChange={(e) => setInspectionLevel(e.target.value)}
                      style={{
                        width: '100%',
                        padding: '12px 14px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '14px',
                        fontWeight: 600,
                        color: '#0A1E3F',
                        outline: 'none',
                      }}
                    >
                      <option value="I">Level I (Reduced Cost / Proven Supplier)</option>
                      <option value="II">Level II (Normal - Industry Standard)</option>
                      <option value="III">Level III (Tightened / High-Risk Products)</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '8px' }}>
                      3. Standard AQL Limits
                    </label>
                    <div
                      style={{
                        padding: '11px 14px',
                        borderRadius: '8px',
                        border: '1px solid #E2E8F0',
                        background: '#F8FAFC',
                        fontSize: '13px',
                        fontWeight: 600,
                        color: '#334155',
                      }}
                    >
                      Major: 2.5 | Minor: 4.0 (Global Standard)
                    </div>
                  </div>
                </div>

                {/* Live Computed Output Panel */}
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
                      Official ANSI/ASQ Z1.4 Result
                    </span>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '14px' }}>
                    <div style={{ background: '#FFFFFF', padding: '12px', borderRadius: '8px', border: '1px solid #DCFCE7' }}>
                      <div style={{ fontSize: '11px', color: '#64748B' }}>Code Letter</div>
                      <div style={{ fontSize: '20px', fontWeight: 800, color: '#0A1E3F' }}>{aqlData.codeLetter}</div>
                    </div>
                    <div style={{ background: '#FFFFFF', padding: '12px', borderRadius: '8px', border: '1px solid #DCFCE7' }}>
                      <div style={{ fontSize: '11px', color: '#64748B' }}>Sample Size to Inspect</div>
                      <div style={{ fontSize: '20px', fontWeight: 800, color: '#EA580C' }}>{aqlData.sampleSize} units</div>
                    </div>
                    <div style={{ background: '#FFFFFF', padding: '12px', borderRadius: '8px', border: '1px solid #DCFCE7' }}>
                      <div style={{ fontSize: '11px', color: '#64748B' }}>Sampling Ratio</div>
                      <div style={{ fontSize: '20px', fontWeight: 800, color: '#0A1E3F' }}>
                        {((aqlData.sampleSize / lotSize) * 100).toFixed(1)}%
                      </div>
                    </div>
                  </div>

                  <div style={{ fontSize: '13px', color: '#14532D', lineHeight: 1.5 }}>
                    <strong>Verdict Protocol:</strong> Inspector pulls <strong>{aqlData.sampleSize} units</strong> at random across cartons.
                    Batch PASSES if Major defects ≤ <strong>{aqlData.majorAc}</strong> and Minor defects ≤ <strong>{aqlData.minorAc}</strong>.
                    Batch REJECTS if Major defects ≥ <strong>{aqlData.majorRe}</strong> or if any Critical defect (0.0) is detected.
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleBookWithAql}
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
                    boxShadow: '0 6px 20px rgba(234, 88, 12, 0.35)',
                  }}
                >
                  <Send size={16} /> Proceed to Book Inspection with This Sampling Spec
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 2: INSPECTION BOOKING & DISPATCH MODAL
          ========================================================================= */}
      <AnimatePresence>
        {bookingModalOpen && (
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
              onClick={() => setBookingModalOpen(false)}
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
                    Book On-Ground Inspection
                  </h3>
                  <div style={{ fontSize: '12px', color: '#FED7AA' }}>
                    Certified inspector dispatched within 48 hours to factory site
                  </div>
                </div>
                <button
                  onClick={() => setBookingModalOpen(false)}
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

              <form onSubmit={handleInspectionSubmit} style={{ padding: '24px', overflowY: 'auto' }}>
                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                    Inspection Service Type
                  </label>
                  <input
                    type="text"
                    value={bookingForm.inspectionType}
                    onChange={(e) => setBookingForm({ ...bookingForm, inspectionType: e.target.value })}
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
                      Factory Country
                    </label>
                    <input
                      type="text"
                      value={bookingForm.country}
                      onChange={(e) => setBookingForm({ ...bookingForm, country: e.target.value })}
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
                      City / Industrial District
                    </label>
                    <input
                      type="text"
                      value={bookingForm.city}
                      onChange={(e) => setBookingForm({ ...bookingForm, city: e.target.value })}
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

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Target Inspection Date
                    </label>
                    <input
                      type="date"
                      value={bookingForm.targetDate}
                      onChange={(e) => setBookingForm({ ...bookingForm, targetDate: e.target.value })}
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
                      Sample Size Allocation
                    </label>
                    <input
                      type="text"
                      readOnly
                      value={bookingForm.sampleSizeCalculated}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        background: '#F8FAFC',
                        fontSize: '14px',
                        fontWeight: 600,
                        color: '#EA580C',
                      }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                    Product Description & Special Testing Protocol
                  </label>
                  <textarea
                    rows={2}
                    value={bookingForm.testingRequirements}
                    onChange={(e) => setBookingForm({ ...bookingForm, testingRequirements: e.target.value })}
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

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '22px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Contact Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. David Harrison"
                      value={bookingForm.contactName}
                      onChange={(e) => setBookingForm({ ...bookingForm, contactName: e.target.value })}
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
                      Corporate Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. procurement@enterprise.com"
                      value={bookingForm.contactEmail}
                      onChange={(e) => setBookingForm({ ...bookingForm, contactEmail: e.target.value })}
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
                  Confirm & Dispatch Inspection Order
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 3: INSPECTION BOOKING SUCCESS DIALOG
          ========================================================================= */}
      <AnimatePresence>
        {bookingSuccessModalOpen && (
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
              onClick={() => setBookingSuccessModalOpen(false)}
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
                Inspection Mission Dispatched
              </h3>
              <p style={{ fontSize: '14px', color: '#64748B', lineHeight: 1.5, marginBottom: '20px' }}>
                Your inspection docket <strong>#KPL-QA-2026-9481</strong> has been confirmed. Our ISO/IEC 17020
                lead auditor has been assigned for <strong>{bookingForm.targetDate}</strong>.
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
                <div><strong>Location:</strong> {bookingForm.city}, {bookingForm.country}</div>
                <div><strong>Service:</strong> {bookingForm.inspectionType}</div>
                <div><strong>Sample Size:</strong> {bookingForm.sampleSizeCalculated}</div>
                <div><strong>Report SLA:</strong> Delivered within 24h after completion with HD photo log.</div>
              </div>

              <button
                onClick={() => setBookingSuccessModalOpen(false)}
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
                Done & Return to Quality Portal
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Global Track / Quote Modal */}
      <TrackModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultType={modalType}
      />
    </div>
  );
};

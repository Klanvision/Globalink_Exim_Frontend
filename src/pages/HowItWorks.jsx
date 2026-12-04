import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { TrackModal } from '../components/common/TrackModal';
import {
  Workflow,
  CheckCircle2,
  Ship,
  Plane,
  Truck,
  ShieldCheck,
  FileCheck2,
  Layers,
  ArrowRight,
  ChevronRight,
  Sparkles,
  Search,
  Scale,
  Lock,
  Building2,
  Clock,
  X,
  Send,
  Calendar,
  Sliders,
  Award,
} from 'lucide-react';

export const HowItWorks = ({ onNavigate }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('quote');

  // Interactive Modern Modals State
  const [simulatorModalOpen, setSimulatorModalOpen] = useState(false);
  const [consultModalOpen, setConsultModalOpen] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);

  // Simulation State
  const [simOrigin, setSimOrigin] = useState('Shanghai (CNSHA)');
  const [simDestination, setSimDestination] = useState('Rotterdam (NLRTM)');
  const [simMode, setSimMode] = useState('Ocean FCL');

  // Consultation State
  const [consultForm, setConsultForm] = useState({
    companyName: '',
    contactName: '',
    contactEmail: '',
    tradeVolume: '10 - 50 TEU / month',
    preferredDate: '2026-11-26',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openModal = (type = 'quote') => {
    setModalType(type);
    setModalOpen(true);
  };

  const handleConsultSubmit = (e) => {
    if (e) e.preventDefault();
    setConsultModalOpen(false);
    setSuccessModalOpen(true);
  };

  const tradeLifecycle = [
    {
      step: '01',
      title: 'Commercial PO & Tariff Verification',
      category: 'Procurement & Escrow',
      desc: 'Purchase order terms, Incoterms 2020 definitions, and 6-digit WCO HS code classifications are audited. PO capital is deposited into an insured bilateral escrow vault.',
      deliverables: ['Proforma Invoice Verification', 'Tariff & Landed Cost Schedule', 'Escrow Trust Deposit Receipt'],
      sla: 'Completed in < 24 Hours',
    },
    {
      step: '02',
      title: 'Factory-Gate Quality & ANSI AQL Audit',
      category: 'Quality Control',
      desc: 'Certified ISO/IEC 17020 technical inspectors arrive on-site at the manufacturing facility. Zero-defect sampling (ANSI/ASQ Z1.4) is executed with full photo logging.',
      deliverables: ['Official Pass/Fail Inspection Certificate', 'Defect Breakdown Dossier', 'Packaging & Drop-Test Report'],
      sla: 'Conducted 48h Prior to Stuffing',
    },
    {
      step: '03',
      title: 'Container Loading & Carrier Allocation',
      category: 'Multimodal Freight',
      desc: 'Containers are inspected for weather-tightness and structural integrity. High-security ISO 17712 bolt seals are affixed before transport to ocean terminal or air tarmac.',
      deliverables: ['SOLAS Verified Gross Mass (VGM)', 'Container Stuffing Photo Log', 'Original Ocean B/L or e-AWB'],
      sla: 'Guaranteed Space Reservation',
    },
    {
      step: '04',
      title: 'Pre-Arrival Customs Green-Channel',
      category: 'Trade Compliance',
      desc: 'Electronic declaration (EDI) is submitted to destination customs 72 hours prior to vessel berthing. AEO-F and C-TPAT fast-track status prevents terminal demurrage holds.',
      deliverables: ['Sovereign Customs Green-Channel Release', 'Duty & Tax Assessment Receipt', 'Import Entry Summary (7501 / SAD)'],
      sla: '100% Pre-Berth Clearance Target',
    },
    {
      step: '05',
      title: 'Final Mile Delivery & Escrow Release',
      category: 'Settlement & Fulfillment',
      desc: 'Cargo is drayed via GPS-monitored fleet directly to consignee warehouse or cross-docked into bonded storage. Clean proof of delivery triggers bilateral escrow release.',
      deliverables: ['Signed Proof of Delivery (POD)', 'Bilateral Escrow Capital Release', 'Comprehensive Supply Chain Audit Dossier'],
      sla: 'Real-Time Electronic POD',
    },
  ];

  return (
    <div
      className="how-it-works-root"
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
        currentRoute="how-it-works"
        bgTheme="light"
        onNavigate={onNavigate}
      />

      <main>
        {/* =========================================================================
            1. HERO SECTION - HOW GLOBAL LINK WORKS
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
              <span style={{ color: '#FED7AA', fontWeight: 600 }}>How Global Link Works</span>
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
                  The Five Stages of{' '}
                  <span
                    style={{
                      background: 'linear-gradient(90deg, #F97316 0%, #FB923C 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    International Trade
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
                  From factory floor to final destination dock. Explore our battle-tested operational
                  lifecycle designed to guarantee 99.6% on-time transit, eliminate customs demurrage,
                  and safeguard commercial capital with bilateral escrow.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                  <button
                    onClick={() => setSimulatorModalOpen(true)}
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
                    <Sliders size={18} />
                    Simulate Your Trade Journey
                  </button>

                  <button
                    onClick={() => setConsultModalOpen(true)}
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
                    <Calendar size={18} color="#FED7AA" />
                    Book Operational Walkthrough
                  </button>
                </div>
              </div>

              {/* Verified Process Telemetry Card */}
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
                    Process Governance
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>5 Milestones</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Strict Quality & Audit Signoffs</div>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)' }} />
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>0 Demurrage</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Pre-Clearance Customs Guarantee</div>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)' }} />
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>24/7 Telemetry</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Active GPS & Condition Tracking</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            2. THE 5-STAGE OPERATIONAL LIFECYCLE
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
              <Workflow size={14} />
              End-to-End Orchestration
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
              The End-to-End Trade Lifecycle
            </h2>
            <p style={{ fontSize: '16px', color: '#64748B', maxWidth: '720px', margin: '0 auto' }}>
              How KPL coordinates factory audits, multi-carrier logistics, and customs clearance into a frictionless single-window.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {tradeLifecycle.map((stage) => (
              <div
                key={stage.step}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '14px',
                  border: '1px solid #E2E8F0',
                  padding: '28px 32px',
                  display: 'grid',
                  gridTemplateColumns: '80px 1.4fr 1fr',
                  gap: '28px',
                  alignItems: 'center',
                  transition: 'all 0.25s ease',
                  boxShadow: '0 4px 16px rgba(10, 30, 63, 0.04)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#FED7AA';
                  e.currentTarget.style.boxShadow = '0 12px 28px rgba(234, 88, 12, 0.09)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#E2E8F0';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(10, 30, 63, 0.04)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {/* Step Number Circle */}
                <div
                  style={{
                    width: '64px',
                    height: '64px',
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, #0A1E3F 0%, #152A50 100%)',
                    color: '#FED7AA',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '24px',
                    fontWeight: 800,
                    boxShadow: '0 6px 16px rgba(10, 30, 63, 0.25)',
                  }}
                >
                  {stage.step}
                </div>

                {/* Main Description */}
                <div>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#EA580C', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>
                    {stage.category}
                  </div>
                  <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#0A1E3F', marginBottom: '8px' }}>
                    {stage.title}
                  </h3>
                  <p style={{ fontSize: '14px', color: '#64748B', lineHeight: 1.6, margin: 0 }}>
                    {stage.desc}
                  </p>
                </div>

                {/* Deliverables & SLA */}
                <div
                  style={{
                    background: '#F8FAFC',
                    borderRadius: '10px',
                    border: '1px solid #E2E8F0',
                    padding: '16px 20px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', textTransform: 'uppercase' }}>
                      Key Deliverables
                    </span>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#16A34A', background: '#DCFCE7', padding: '2px 8px', borderRadius: '4px' }}>
                      {stage.sla}
                    </span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {stage.deliverables.map((d, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#334155' }}>
                        <CheckCircle2 size={13} color="#EA580C" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 3. Global Footer */}
      <Footer onNavigate={onNavigate} />

      {/* =========================================================================
          MODAL 1: TRADE JOURNEY SIMULATOR
          ========================================================================= */}
      <AnimatePresence>
        {simulatorModalOpen && (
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
              onClick={() => setSimulatorModalOpen(false)}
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
                    Trade Journey Simulator
                  </h3>
                  <div style={{ fontSize: '12px', color: '#FED7AA' }}>
                    Simulate cargo timeline, milestones, and document triggers
                  </div>
                </div>
                <button
                  onClick={() => setSimulatorModalOpen(false)}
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
                      Origin Hub
                    </label>
                    <select
                      value={simOrigin}
                      onChange={(e) => setSimOrigin(e.target.value)}
                      style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px' }}
                    >
                      <option value="Shanghai (CNSHA)">Shanghai (CNSHA)</option>
                      <option value="Singapore (SGSIN)">Singapore (SGSIN)</option>
                      <option value="Mumbai (INNSA)">Nhava Sheva (INNSA)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Destination Port
                    </label>
                    <select
                      value={simDestination}
                      onChange={(e) => setSimDestination(e.target.value)}
                      style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px' }}
                    >
                      <option value="Rotterdam (NLRTM)">Rotterdam (NLRTM)</option>
                      <option value="Los Angeles (USLAX)">Los Angeles (USLAX)</option>
                      <option value="Dubai (AEJEA)">Jebel Ali (AEJEA)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Transport Mode
                    </label>
                    <select
                      value={simMode}
                      onChange={(e) => setSimMode(e.target.value)}
                      style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px' }}
                    >
                      <option value="Ocean FCL">Ocean FCL (Standard)</option>
                      <option value="Air Priority">Air Priority (Express)</option>
                      <option value="Silk Road Rail">Silk Road Rail</option>
                    </select>
                  </div>
                </div>

                {/* Simulated Timeline Output */}
                <div
                  style={{
                    background: '#F8FAFC',
                    borderRadius: '12px',
                    border: '1px solid #E2E8F0',
                    padding: '18px 20px',
                    marginBottom: '24px',
                  }}
                >
                  <div style={{ fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '14px' }}>
                    Simulated Route: {simOrigin} &rarr; {simDestination} ({simMode})
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#64748B' }}>Day 1 - 2:</span>
                      <strong>Factory PSI Inspection & AQL Certificate Issued</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#64748B' }}>Day 3:</span>
                      <strong>ISO 17712 Bolt Seal Stuffed & Terminal Gate-In</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#64748B' }}>Day 4 - 28:</span>
                      <strong>Mainline Maritime Transit & Real-Time IoT GPS Active</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#64748B' }}>Day 25:</span>
                      <strong style={{ color: '#16A34A' }}>Pre-Arrival Customs Green-Channel Entry Approved</strong>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#64748B' }}>Day 29:</span>
                      <strong style={{ color: '#EA580C' }}>Final Dock Delivery & Bilateral Escrow Released</strong>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSimulatorModalOpen(false);
                    if (onNavigate) onNavigate('freight');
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
                  Book This Simulated Route Corridor
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 2: OPERATIONAL WALKTHROUGH CONSULTATION
          ========================================================================= */}
      <AnimatePresence>
        {consultModalOpen && (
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
              onClick={() => setConsultModalOpen(false)}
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
                    Book Operational Walkthrough
                  </h3>
                  <div style={{ fontSize: '12px', color: '#FED7AA' }}>
                    1-on-1 session with a Senior Trade Architect
                  </div>
                </div>
                <button
                  onClick={() => setConsultModalOpen(false)}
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

              <form onSubmit={handleConsultSubmit} style={{ padding: '24px', overflowY: 'auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sterling Logistics"
                      value={consultForm.companyName}
                      onChange={(e) => setConsultForm({ ...consultForm, companyName: e.target.value })}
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
                      placeholder="e.g. Sarah Jenkins"
                      value={consultForm.contactName}
                      onChange={(e) => setConsultForm({ ...consultForm, contactName: e.target.value })}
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
                    placeholder="e.g. sjenkins@sterlinglogistics.com"
                    value={consultForm.contactEmail}
                    onChange={(e) => setConsultForm({ ...consultForm, contactEmail: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '22px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Monthly Shipping Volume
                    </label>
                    <select
                      value={consultForm.tradeVolume}
                      onChange={(e) => setConsultForm({ ...consultForm, tradeVolume: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px' }}
                    >
                      <option value="1 - 10 TEU / month">1 - 10 TEU / month</option>
                      <option value="10 - 50 TEU / month">10 - 50 TEU / month</option>
                      <option value="50+ TEU / month">50+ TEU / month</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Preferred Session Date
                    </label>
                    <input
                      type="date"
                      value={consultForm.preferredDate}
                      onChange={(e) => setConsultForm({ ...consultForm, preferredDate: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px' }}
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
                  }}
                >
                  Confirm Operational Briefing
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 3: SUCCESS CONFIRMATION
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
                Walkthrough Scheduled
              </h3>
              <p style={{ fontSize: '14px', color: '#64748B', lineHeight: 1.5, marginBottom: '20px' }}>
                Your operational briefing docket <strong>#KPL-WKT-2026-9041</strong> is confirmed. A calendar invitation
                has been delivered to <strong>{consultForm.contactEmail}</strong>.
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

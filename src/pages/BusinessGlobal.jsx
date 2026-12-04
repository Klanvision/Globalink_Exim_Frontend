import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { TrackModal } from '../components/common/TrackModal';
import {
  Globe2,
  MapPin,
  Phone,
  Mail,
  Clock,
  Building2,
  ShieldCheck,
  Send,
  ArrowRight,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  X,
  MessageSquare,
  Award,
  Layers,
  Headphones,
} from 'lucide-react';

export const BusinessGlobal = ({ onNavigate }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('quote');

  // Interactive Modern Modals State
  const [advisoryModalOpen, setAdvisoryModalOpen] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);

  // Advisory Form State
  const [advisoryForm, setAdvisoryForm] = useState({
    companyName: '',
    contactName: '',
    contactEmail: '',
    phone: '',
    advisoryScope: 'New Trade Lane Evaluation & Customs Optimization',
    annualTradeBudget: '$5M - $20M USD',
    notes: '',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openModal = (type = 'quote') => {
    setModalType(type);
    setModalOpen(true);
  };

  const handleAdvisorySubmit = (e) => {
    if (e) e.preventDefault();
    setAdvisoryModalOpen(false);
    setSuccessModalOpen(true);
  };

  const globalCommands = [
    {
      region: 'Asia-Pacific Headquarters',
      city: 'Singapore & Shanghai',
      address: 'Marina Bay Financial Centre, Tower 2, Level 38, Singapore 018983',
      phone: '+65 6718 2900',
      email: 'apac.command@kplglobal.com',
      coverage: 'China, Southeast Asia, Japan, Korea, Australia',
      capabilities: 'Mainline FCL/LCL ocean bookings, on-ground ISO/IEC 17020 factory audits, bonded FTZ consolidation, and air cargo tarmac access.',
    },
    {
      region: 'European Operations Command',
      city: 'Rotterdam & Frankfurt',
      address: 'Wilhelminakade 953, 3072 AP Rotterdam, Netherlands',
      phone: '+31 10 798 4400',
      email: 'europe.command@kplglobal.com',
      coverage: 'European Union, United Kingdom, Switzerland, Scandinavia',
      capabilities: 'AEO-F fast-track customs clearance, Maasvlakte deepwater terminal drayage, electrified Rhine rail shuttles, and GDP pharma cold chain.',
    },
    {
      region: 'North American Hub',
      city: 'Los Angeles & Chicago',
      address: 'One World Trade Center, Suite 800, Long Beach, CA 90831',
      phone: '+1 (800) 584-9102',
      email: 'americas.command@kplglobal.com',
      coverage: 'United States, Canada, Mexico (USMCA Corridors)',
      capabilities: 'Transpacific fast-berth discharge, C-TPAT Tier 3 green-channel, Class 1 intermodal rail interchange, and cross-border bonded transport.',
    },
    {
      region: 'Middle East & South Asia Center',
      city: 'Dubai & Mumbai',
      address: 'Jafza One, Jebel Ali Free Zone, Dubai, United Arab Emirates',
      phone: '+971 4 881 7200',
      email: 'mesa.command@kplglobal.com',
      coverage: 'GCC, Middle East, India, Sri Lanka, East Africa',
      capabilities: 'Jebel Ali sea-air rapid transshipment, Western Dedicated Freight Corridor (DFC) rail, bilateral agricultural escrow, and chemical IMO handling.',
    },
  ];

  return (
    <div
      className="business-global-page-root"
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
        currentRoute="business-global"
        bgTheme="light"
        onNavigate={onNavigate}
      />

      <main>
        {/* =========================================================================
            1. HERO SECTION - GLOBAL TRADE COMMAND & ADVISORY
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
              <span style={{ color: '#FED7AA', fontWeight: 600 }}>Contact Global Team</span>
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
                  Global Trade Advisory &{' '}
                  <span
                    style={{
                      background: 'linear-gradient(90deg, #F97316 0%, #FB923C 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Operations Command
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
                  Connect with our regional command directors across Singapore, Rotterdam, Los Angeles, and Dubai.
                  Whether initiating a 4PL annual tender or resolving urgent sovereign customs clearance,
                  our senior trade architects stand ready 24/7.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                  <button
                    onClick={() => setAdvisoryModalOpen(true)}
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
                    <MessageSquare size={18} />
                    Initiate Enterprise Trade Consultation
                  </button>

                  <button
                    onClick={() => onNavigate && onNavigate('freight')}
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
                    <Globe2 size={18} color="#FED7AA" />
                    Book Freight Services
                  </button>
                </div>
              </div>

              {/* Verified Hotline Card */}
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
                  <Headphones size={20} color="#F97316" />
                  <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', color: '#FED7AA', textTransform: 'uppercase' }}>
                    Critical Response Desk
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <div style={{ fontSize: '20px', fontWeight: 800, color: '#FFFFFF' }}>+1 (800) 584-9102</div>
                    <div style={{ fontSize: '12px', color: '#94A3B8' }}>24/7 Global AOG & Priority Hotline</div>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)' }} />
                  <div>
                    <div style={{ fontSize: '15px', fontWeight: 700, color: '#FED7AA' }}>operations@kplglobal.com</div>
                    <div style={{ fontSize: '12px', color: '#94A3B8' }}>15-Minute Critical Incident SLA</div>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)' }} />
                  <div>
                    <div style={{ fontSize: '15px', fontWeight: 700, color: '#86EFAC' }}>Active All 24 Time Zones</div>
                    <div style={{ fontSize: '12px', color: '#94A3B8' }}>Seamless Global Shift Handover</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            2. FOUR REGIONAL OPERATIONS COMMANDS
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
              <Globe2 size={14} />
              Strategic Footprint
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
              Regional Operations Commands
            </h2>
            <p style={{ fontSize: '16px', color: '#64748B', maxWidth: '720px', margin: '0 auto' }}>
              Full physical infrastructure, licensed customs brokers, and dedicated terminal teams on the ground.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
            }}
          >
            {globalCommands.map((cmd, idx) => (
              <div
                key={idx}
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
                <div
                  style={{
                    padding: '4px 10px',
                    borderRadius: '6px',
                    background: '#0A1E3F',
                    color: '#FED7AA',
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                    display: 'inline-block',
                    marginBottom: '14px',
                    alignSelf: 'flex-start',
                  }}
                >
                  {cmd.region}
                </div>

                <h3 style={{ fontSize: '19px', fontWeight: 800, color: '#0A1E3F', marginBottom: '6px' }}>
                  {cmd.city}
                </h3>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '13px', color: '#64748B', marginBottom: '14px', lineHeight: 1.45 }}>
                  <MapPin size={16} color="#EA580C" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <span>{cmd.address}</span>
                </div>

                <div style={{ height: '1px', background: '#F1F5F9', marginBottom: '14px' }} />

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', marginBottom: '18px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0A1E3F', fontWeight: 600 }}>
                    <Phone size={14} color="#EA580C" /> {cmd.phone}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#0A1E3F', fontWeight: 600 }}>
                    <Mail size={14} color="#EA580C" /> {cmd.email}
                  </div>
                </div>

                <p style={{ fontSize: '12px', color: '#64748B', lineHeight: 1.5, margin: '0 0 20px 0', flexGrow: 1 }}>
                  <strong>Operational Capabilities:</strong> {cmd.capabilities}
                </p>

                <button
                  onClick={() => {
                    setAdvisoryForm({
                      ...advisoryForm,
                      notes: `Direct routing inquiry for ${cmd.region} (${cmd.city})`,
                    });
                    setAdvisoryModalOpen(true);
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
                  Contact {cmd.city} Command &rarr;
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* 3. Global Footer */}
      <Footer onNavigate={onNavigate} />

      {/* =========================================================================
          MODAL 1: ENTERPRISE ADVISORY INTAKE MODAL
          ========================================================================= */}
      <AnimatePresence>
        {advisoryModalOpen && (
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
              onClick={() => setAdvisoryModalOpen(false)}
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
                    Enterprise Trade Consultation
                  </h3>
                  <div style={{ fontSize: '12px', color: '#FED7AA' }}>
                    Confidential session with a Senior Trade Architect
                  </div>
                </div>
                <button
                  onClick={() => setAdvisoryModalOpen(false)}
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

              <form onSubmit={handleAdvisorySubmit} style={{ padding: '24px', overflowY: 'auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Company Legal Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Global Industries"
                      value={advisoryForm.companyName}
                      onChange={(e) => setAdvisoryForm({ ...advisoryForm, companyName: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Contact Executive Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Eleanor Vance"
                      value={advisoryForm.contactName}
                      onChange={(e) => setAdvisoryForm({ ...advisoryForm, contactName: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Corporate Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. evance@apexindustries.com"
                      value={advisoryForm.contactEmail}
                      onChange={(e) => setAdvisoryForm({ ...advisoryForm, contactEmail: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Direct Telephone
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +1 555 284 9012"
                      value={advisoryForm.phone}
                      onChange={(e) => setAdvisoryForm({ ...advisoryForm, phone: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px' }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                    Primary Advisory Scope
                  </label>
                  <select
                    value={advisoryForm.advisoryScope}
                    onChange={(e) => setAdvisoryForm({ ...advisoryForm, advisoryScope: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '14px' }}
                  >
                    <option value="New Trade Lane Evaluation & Customs Optimization">New Trade Lane Evaluation & Customs Optimization</option>
                    <option value="4PL Control Tower Tender & Multi-Carrier Integration">4PL Control Tower Tender & Multi-Carrier Integration</option>
                    <option value="Bilateral Escrow Sourcing & Factory Audit Deployment">Bilateral Escrow Sourcing & Factory Audit Deployment</option>
                    <option value="Cold Chain GDP Thermal Compliance Architecture">Cold Chain GDP Thermal Compliance Architecture</option>
                  </select>
                </div>

                <div style={{ marginBottom: '22px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                    Specific Corridor or Cargo Requirements
                  </label>
                  <textarea
                    rows={2}
                    value={advisoryForm.notes}
                    onChange={(e) => setAdvisoryForm({ ...advisoryForm, notes: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #CBD5E1', fontSize: '13px', resize: 'none' }}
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
                  Schedule Strategic Advisory Session
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 2: SUCCESS DIALOG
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
                Consultation Request Received
              </h3>
              <p style={{ fontSize: '14px', color: '#64748B', lineHeight: 1.5, marginBottom: '20px' }}>
                Docket <strong>#KPL-ADV-2026-8802</strong> logged. Our Senior Trade Architect for your corridor
                will reach out directly to <strong>{advisoryForm.contactEmail}</strong> within 2 business hours.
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

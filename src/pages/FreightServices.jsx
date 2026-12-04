import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { TrackModal } from '../components/common/TrackModal';
import {
  Ship,
  Plane,
  Truck,
  TrainFront,
  Globe,
  Anchor,
  Compass,
  Layers,
  ArrowRight,
  Clock,
  ShieldCheck,
  Zap,
  Calculator,
  Box,
  Leaf,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  X,
  ChevronRight,
  Sparkles,
  BarChart3,
  DollarSign,
  Search,
  Sliders,
  Send,
  Building2,
  FileCheck2,
  Radio,
  Snowflake,
} from 'lucide-react';

export const FreightServices = ({ onNavigate }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('quote');

  // Active Transport Mode Tab
  const [activeTab, setActiveTab] = useState('ocean');

  // Interactive Modern Modals State
  const [rateModalOpen, setRateModalOpen] = useState(false);
  const [cbmModalOpen, setCbmModalOpen] = useState(false);
  const [carbonModalOpen, setCarbonModalOpen] = useState(false);
  const [bookingSuccessModalOpen, setBookingSuccessModalOpen] = useState(false);

  // Rate Estimator State
  const [rateForm, setRateForm] = useState({
    origin: 'Singapore (SGSIN)',
    destination: 'Rotterdam (NLRTM)',
    mode: 'ocean-fcl',
    containerType: '40ft Standard (40GP)',
    weightKg: '18500',
    commodity: 'General Commercial Merchandise',
    hazardous: false,
    temperatureControlled: false,
  });
  const [calculatedQuote, setCalculatedQuote] = useState(null);

  // CBM & Volumetric Calculator State
  const [cbmForm, setCbmForm] = useState({
    lengthCm: 120,
    widthCm: 80,
    heightCm: 160,
    pieces: 24,
    weightKgPerPiece: 45,
    mode: 'ocean',
  });

  // Carbon Estimator State
  const [carbonDistanceKm, setCarbonDistanceKm] = useState(11500);
  const [carbonWeightTons, setCarbonWeightTons] = useState(15);
  const [carbonMode, setCarbonMode] = useState('ocean');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openModal = (type) => {
    setModalType(type);
    setModalOpen(true);
  };

  // Calculate live freight rate estimate
  const handleCalculateRate = (e) => {
    if (e) e.preventDefault();
    const isAir = rateForm.mode.includes('air');
    const isLcl = rateForm.mode.includes('lcl');
    const isReefer = rateForm.temperatureControlled;

    let baseRate = 2450;
    let transitDays = '24 - 28 Days';

    if (rateForm.mode === 'ocean-fcl') {
      baseRate = rateForm.containerType.includes('40') ? 3850 : 2250;
      if (isReefer) baseRate += 1600;
      transitDays = '22 - 26 Days';
    } else if (rateForm.mode === 'ocean-lcl') {
      const cbmEst = Math.max(2, Math.round(Number(rateForm.weightKg) / 350));
      baseRate = cbmEst * 145;
      transitDays = '28 - 34 Days';
    } else if (rateForm.mode === 'air-priority') {
      const kg = Number(rateForm.weightKg) || 500;
      baseRate = Math.round(kg * 4.85);
      transitDays = '2 - 4 Days';
    } else if (rateForm.mode === 'air-economy') {
      const kg = Number(rateForm.weightKg) || 500;
      baseRate = Math.round(kg * 3.4);
      transitDays = '5 - 7 Days';
    } else if (rateForm.mode === 'rail-intermodal') {
      baseRate = 4200;
      transitDays = '16 - 19 Days';
    }

    const bafSurcharge = Math.round(baseRate * 0.12);
    const terminalHandling = 320;
    const customsDocsFee = 110;
    const totalEst = baseRate + bafSurcharge + terminalHandling + customsDocsFee;

    setCalculatedQuote({
      baseRate,
      bafSurcharge,
      terminalHandling,
      customsDocsFee,
      totalEst,
      transitDays,
      co2Kg: Math.round(totalEst * 0.65),
      validity: '14 Days Guaranteed',
    });
  };

  // Trade Corridors Matrix Data (Kuehne+Nagel & DHL benchmark)
  const tradeCorridors = [
    {
      id: 'corridor-01',
      origin: 'Shanghai, China (CNSHA)',
      destination: 'Rotterdam, Netherlands (NLRTM)',
      carrierAlliances: '2M / Ocean Alliance',
      mode: 'Ocean FCL / LCL',
      transit: '26 - 30 Days',
      frequency: '6 Sailings / Week',
      reliability: '98.6%',
      rateFrom: '$2,150 / 40HC',
      type: 'ocean',
    },
    {
      id: 'corridor-02',
      origin: 'Singapore (SGSIN)',
      destination: 'Los Angeles, USA (USLAX)',
      carrierAlliances: 'THE Alliance / Maersk',
      mode: 'Ocean FCL / LCL',
      transit: '18 - 22 Days',
      frequency: '5 Sailings / Week',
      reliability: '97.9%',
      rateFrom: '$2,480 / 40HC',
      type: 'ocean',
    },
    {
      id: 'corridor-03',
      origin: 'Mumbai (INNSA)',
      destination: 'Jebel Ali, Dubai (AEJEA)',
      carrierAlliances: 'Direct Feeder & Vessel Sharing',
      mode: 'Ocean FCL / LCL',
      transit: '4 - 6 Days',
      frequency: 'Daily Departures',
      reliability: '99.2%',
      rateFrom: '$680 / 20GP',
      type: 'ocean',
    },
    {
      id: 'corridor-04',
      origin: 'Tokyo, Japan (HND)',
      destination: 'Frankfurt, Germany (FRA)',
      carrierAlliances: 'Lufthansa Cargo / ANA Alliances',
      mode: 'Air Freight Priority',
      transit: '24 - 36 Hours',
      frequency: '3 Daily Flights',
      reliability: '99.8%',
      rateFrom: '$4.20 / kg',
      type: 'air',
    },
    {
      id: 'corridor-05',
      origin: 'Seoul, South Korea (ICN)',
      destination: 'Chicago O’Hare, USA (ORD)',
      carrierAlliances: 'Korean Air / Polar Air',
      mode: 'Air Freight Standard',
      transit: '48 - 72 Hours',
      frequency: '4 Flights / Week',
      reliability: '99.4%',
      rateFrom: '$3.75 / kg',
      type: 'air',
    },
    {
      id: 'corridor-06',
      origin: 'Yiwu, China (Rail Hub)',
      destination: 'Duisburg, Germany (Intermodal)',
      carrierAlliances: 'Eurasian Landbridge Corridor',
      mode: 'Direct Intermodal Rail',
      transit: '14 - 16 Days',
      frequency: '4 Trains / Week',
      reliability: '96.5%',
      rateFrom: '$3,800 / 40HC',
      type: 'rail',
    },
  ];

  // Calculated CBM Metrics
  const singleVolCbm = (cbmForm.lengthCm * cbmForm.widthCm * cbmForm.heightCm) / 1000000;
  const totalCbm = Number((singleVolCbm * cbmForm.pieces).toFixed(2));
  const totalGrossWeightKg = cbmForm.weightKgPerPiece * cbmForm.pieces;
  // Air volumetric factor is 1:6000 (1 CBM = 167 kg); Sea is 1:1000 (1 CBM = 1000 kg)
  const airVolWeightKg = Number(((totalCbm * 1000000) / 6000).toFixed(1));
  const chargeableAirWeightKg = Math.max(totalGrossWeightKg, airVolWeightKg);
  const containerUtilization20ft = Math.min(100, Math.round((totalCbm / 33.2) * 100));
  const containerUtilization40ft = Math.min(100, Math.round((totalCbm / 67.7) * 100));

  // Calculated Carbon Footprint (EcoTransIT / GLEC 3.2 Framework)
  const emissionFactorKgPerTonKm = carbonMode === 'air' ? 0.602 : carbonMode === 'ocean' ? 0.018 : 0.085;
  const calculatedCo2Tons = Number(((carbonDistanceKm * carbonWeightTons * emissionFactorKgPerTonKm) / 1000).toFixed(2));

  return (
    <div
      style={{
        width: '100%',
        maxWidth: '100%',
        margin: '0',
        minHeight: '100vh',
        background: '#FFFFFF',
        position: 'relative',
        boxSizing: 'border-box',
      }}
    >
      {/* 1. Shared Navigation Header */}
      <Header
        onTrackClick={() => openModal('track')}
        onQuoteClick={() => setRateModalOpen(true)}
        currentRoute="freight"
        bgTheme="light"
        onNavigate={onNavigate}
      />

      {/* 2. Edge-to-Edge Hero Banner */}
      <section
        style={{
          position: 'relative',
          width: '100%',
          background: 'linear-gradient(135deg, #0A1E3F 0%, #0F294D 60%, #1E3A5F 100%)',
          color: '#FFFFFF',
          padding: '60px var(--section-horizontal-padding, 132px) 68px var(--section-horizontal-padding, 132px)',
          boxSizing: 'border-box',
          overflow: 'hidden',
          borderBottom: '1px solid rgba(255, 111, 0, 0.16)',
        }}
      >
        {/* Subtle Geometric Overlay Lines */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'radial-gradient(rgba(255, 111, 0, 0.12) 1.5px, transparent 1.5px), linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px)',
            backgroundSize: '36px 36px, 120px 120px',
            opacity: 0.6,
            pointerEvents: 'none',
          }}
        />

        <div style={{ position: 'relative', zIndex: 2, maxWidth: '960px' }}>
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '12.5px',
              color: '#94A3B8',
              marginBottom: '16px',
            }}
          >
            <button
              onClick={() => onNavigate && onNavigate('home')}
              style={{
                background: 'none',
                border: 'none',
                color: '#94A3B8',
                cursor: 'pointer',
                padding: 0,
                fontSize: '12.5px',
                fontWeight: '500',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#FFA800')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#94A3B8')}
            >
              Home
            </button>
            <span>/</span>
            <span>Book</span>
            <span>/</span>
            <span style={{ color: '#FFB74D', fontWeight: '700' }}>Air & Ocean Freight</span>
          </nav>

          {/* Eyebrow Pill */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '999px',
              backgroundColor: 'rgba(255, 111, 0, 0.16)',
              border: '1px solid rgba(255, 111, 0, 0.35)',
              color: '#FFB74D',
              fontSize: '11px',
              fontWeight: '800',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '18px',
            }}
          >
            <Compass size={13} strokeWidth={2.4} />
            <span>GLOBAL MULTIMODAL FORWARDING &bull; TIER-1 CARRIER DIRECT</span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(25px, 2.7vw, 36px)',
              fontWeight: '900',
              lineHeight: '1.18',
              letterSpacing: '-0.02em',
              margin: '0 0 14px 0',
              fontFamily: 'var(--font-heading, "Inter", sans-serif)',
            }}
          >
            Precision Multimodal Freight. <br />
            <span style={{ color: '#FF8C00' }}>Every Ocean. Every Airway. Every Border.</span>
          </h1>

          <p
            style={{
              fontSize: 'clamp(13.5px, 1.1vw, 15px)',
              lineHeight: '1.6',
              color: '#E2E8F0',
              maxWidth: '740px',
              margin: '0 0 24px 0',
            }}
          >
            Accelerate your cross-border commerce with guaranteed space allotments across premier ocean alliances, expedited air cargo corridors, and bonded intermodal rail. Verified live telemetry, zero-friction customs handling, and instant spot tariffs.
          </p>

          {/* Action CTAs */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <button
              onClick={() => {
                handleCalculateRate();
                setRateModalOpen(true);
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '13px 26px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #FF6F00 0%, #FFA800 100%)',
                color: '#FFFFFF',
                border: 'none',
                fontSize: '14px',
                fontWeight: '700',
                cursor: 'pointer',
                boxShadow: '0 6px 20px rgba(255, 111, 0, 0.35)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-2px)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
            >
              <Calculator size={17} strokeWidth={2.4} />
              <span>Get Instant Spot Tariff</span>
            </button>

            <button
              onClick={() => setCbmModalOpen(true)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '13px 24px',
                borderRadius: '10px',
                background: 'rgba(255, 255, 255, 0.1)',
                color: '#FFFFFF',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.18)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
              }}
            >
              <Box size={16} strokeWidth={2.2} />
              <span>Container CBM Calculator</span>
            </button>

            <button
              onClick={() => setCarbonModalOpen(true)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '13px 24px',
                borderRadius: '10px',
                background: 'rgba(34, 197, 94, 0.14)',
                color: '#86EFAC',
                border: '1px solid rgba(34, 197, 94, 0.3)',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(34, 197, 94, 0.22)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(34, 197, 94, 0.14)')}
            >
              <Leaf size={16} strokeWidth={2.2} />
              <span>Eco-Transit CO₂e</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Live Operational Telemetry Bar */}
      <section
        style={{
          width: '100%',
          backgroundColor: '#F8FAFC',
          borderBottom: '1px solid rgba(255, 111, 0, 0.16)',
          padding: '18px var(--section-horizontal-padding, 132px)',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '20px',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '8px', backgroundColor: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB' }}>
              <Ship size={20} />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>500+ Sea Ports</div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: '500' }}>Direct Berthing Corridors</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '8px', backgroundColor: '#FFF7ED', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#EA580C' }}>
              <Plane size={20} />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>1,400+ Air Lanes</div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: '500' }}>Charter & Scheduled Flights</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '8px', backgroundColor: '#F0FDF4', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#16A34A' }}>
              <ShieldCheck size={20} />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>99.4% On-Time</div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: '500' }}>SLA Contractual Guarantee</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '8px', backgroundColor: '#FAF5FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9333EA' }}>
              <Radio size={20} />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>IoT Telemetry</div>
              <div style={{ fontSize: '11px', color: '#64748B', fontWeight: '500' }}>Real-time GPS & Temp Logs</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Transport Modes Suite */}
      <section
        style={{
          width: '100%',
          padding: '48px var(--section-horizontal-padding, 132px) 44px var(--section-horizontal-padding, 132px)',
          boxSizing: 'border-box',
          borderBottom: '1px solid rgba(255, 111, 0, 0.16)',
          background: 'linear-gradient(180deg, #FFFFFF 0%, #FFFDF9 50%, #FFF8F0 100%)',
        }}
      >
        <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 36px auto' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              borderRadius: '999px',
              backgroundColor: 'rgba(255, 111, 0, 0.08)',
              color: '#EA580C',
              fontSize: '11px',
              fontWeight: '800',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              marginBottom: '10px',
            }}
          >
            <span>Multimodal Solutions Spectrum</span>
          </div>
          <h2 style={{ fontSize: 'clamp(26px, 2.6vw, 36px)', fontWeight: '800', color: '#0F172A', margin: '0 0 10px 0' }}>
            Comprehensive Global Carrier Networks
          </h2>
          <p style={{ fontSize: '14.5px', color: '#64748B', margin: 0, lineHeight: '1.6' }}>
            Select a mode to inspect enterprise capacity allocations, container equipment specifications, and service tier agreements.
          </p>
        </div>

        {/* Mode Selector Tabs */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            marginBottom: '36px',
            flexWrap: 'wrap',
          }}
        >
          {[
            { id: 'ocean', label: 'Ocean Freight (FCL & LCL)', icon: Ship },
            { id: 'air', label: 'Air Freight (Express & Cargo)', icon: Plane },
            { id: 'land', label: 'Overland Road & Rail', icon: Truck },
            { id: 'project', label: 'Project Cargo & Heavy Lift', icon: Anchor },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '11px 22px',
                  borderRadius: '10px',
                  backgroundColor: isSelected ? '#EA580C' : '#FFFFFF',
                  color: isSelected ? '#FFFFFF' : '#334155',
                  border: isSelected ? '1px solid #EA580C' : '1px solid #E2E8F0',
                  fontSize: '13.5px',
                  fontWeight: isSelected ? '700' : '600',
                  cursor: 'pointer',
                  boxShadow: isSelected ? '0 4px 14px rgba(234, 88, 12, 0.25)' : 'none',
                  transition: 'all 0.18s ease',
                }}
              >
                <Icon size={16} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Mode Tab Content Card */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            border: '1px solid #E2E8F0',
            boxShadow: '0 8px 30px rgba(15, 23, 42, 0.04)',
            padding: '36px',
            boxSizing: 'border-box',
          }}
        >
          {activeTab === 'ocean' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#0F172A', margin: '0 0 12px 0' }}>
                  Ocean Freight: Maritime Commercial Corridors
                </h3>
                <p style={{ fontSize: '14px', color: '#475569', lineHeight: '1.6', margin: '0 0 20px 0' }}>
                  KPL secures direct vessel space allotments across Tier-1 alliances (2M, Ocean Alliance, THE Alliance). Whether shipping standard containers, bonded LCL consolidation, or temperature-critical reefer units, we provide transparent port-to-port and door-to-door execution.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                  {[
                    'Full Container Load (FCL): 20GP, 40GP, 40HC, and 45HC high-cube space.',
                    'Less than Container Load (LCL): Bi-weekly consolidated departures with zero volume penalty.',
                    'Reefer & Cold Chain: Controlled atmosphere (-30°C to +30°C) with telemetric data loggers.',
                    'Direct Port Clearance: Bonded docks in Shanghai, Rotterdam, Singapore, and Los Angeles.',
                  ].map((bullet, bIdx) => (
                    <div key={bIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <CheckCircle2 size={16} color="#16A34A" style={{ marginTop: '3px', flexShrink: 0 }} />
                      <span style={{ fontSize: '13px', color: '#334155', lineHeight: '1.5' }}>{bullet}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => {
                    setRateForm((prev) => ({ ...prev, mode: 'ocean-fcl' }));
                    handleCalculateRate();
                    setRateModalOpen(true);
                  }}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '8px',
                    backgroundColor: '#0F172A',
                    color: '#FFFFFF',
                    border: 'none',
                    fontSize: '13px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span>Book Ocean Space</span>
                  <ArrowRight size={14} />
                </button>
              </div>

              {/* Equipment Matrix Preview */}
              <div style={{ backgroundColor: '#F8FAFC', borderRadius: '12px', padding: '24px', border: '1px solid #E2E8F0' }}>
                <h4 style={{ fontSize: '14px', fontWeight: '800', color: '#0F172A', textTransform: 'uppercase', letterSpacing: '0.04em', margin: '0 0 16px 0' }}>
                  Standard ISO Container Specs
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[
                    { type: "20' Standard (20GP)", cbm: '33.2 CBM', maxPayload: '28,180 kg', ideal: 'Dense, heavy freight (metals, raw commodities, minerals)' },
                    { type: "40' Standard (40GP)", cbm: '67.7 CBM', maxPayload: '26,680 kg', ideal: 'Consumer packaged goods, electronics, general merchandise' },
                    { type: "40' High Cube (40HC)", cbm: '76.4 CBM', maxPayload: '26,580 kg', ideal: 'Lightweight voluminous freight, garments, furniture' },
                    { type: "40' Reefer (Cold)", cbm: '67.0 CBM', maxPayload: '29,400 kg', ideal: 'Perishables, pharmaceuticals, biologics (-30°C to +30°C)' },
                  ].map((eq, eIdx) => (
                    <div key={eIdx} style={{ backgroundColor: '#FFFFFF', padding: '12px 14px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <span style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A' }}>{eq.type}</span>
                        <span style={{ fontSize: '12px', fontWeight: '800', color: '#EA580C' }}>{eq.cbm}</span>
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748B', display: 'flex', justifyContent: 'space-between' }}>
                        <span>Max Payload: {eq.maxPayload}</span>
                        <span style={{ color: '#475569' }}>{eq.ideal}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'air' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#0F172A', margin: '0 0 12px 0' }}>
                  Air Cargo: Global Velocity & Guaranteed Uplift
                </h3>
                <p style={{ fontSize: '14px', color: '#475569', lineHeight: '1.6', margin: '0 0 20px 0' }}>
                  Engineered for time-critical, high-value shipments, aerospace AOG components, and temperature-sensitive biologicals. KPL leverages scheduled commercial belly capacity alongside dedicated cargo freighters (Boeing 777F / 747-8F).
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                  {[
                    'AirPriority: Next-Flight-Out uplift with 24-48 hour delivery windows.',
                    'AirConnect: Consolidated scheduled air freight for cost-optimal velocity.',
                    'AirCharter: Full and partial aircraft chartering for out-of-gauge or urgent cargo.',
                    'GDP Certified Pharma: Validated passive and active dry ice packaging.',
                  ].map((bullet, bIdx) => (
                    <div key={bIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <CheckCircle2 size={16} color="#16A34A" style={{ marginTop: '3px', flexShrink: 0 }} />
                      <span style={{ fontSize: '13px', color: '#334155', lineHeight: '1.5' }}>{bullet}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => {
                    setRateForm((prev) => ({ ...prev, mode: 'air-priority' }));
                    handleCalculateRate();
                    setRateModalOpen(true);
                  }}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '8px',
                    backgroundColor: '#EA580C',
                    color: '#FFFFFF',
                    border: 'none',
                    fontSize: '13px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span>Book Air Cargo Uplift</span>
                  <ArrowRight size={14} />
                </button>
              </div>

              {/* Service Tiers Table */}
              <div style={{ backgroundColor: '#F8FAFC', borderRadius: '12px', padding: '24px', border: '1px solid #E2E8F0' }}>
                <h4 style={{ fontSize: '14px', fontWeight: '800', color: '#0F172A', textTransform: 'uppercase', letterSpacing: '0.04em', margin: '0 0 16px 0' }}>
                  Air Freight Service Level Agreements
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[
                    { tier: 'AirPriority Express', transit: '24 - 48 Hours', handling: 'First on / First off', customs: 'Pre-Arrival Clearance' },
                    { tier: 'AirConnect Standard', transit: '3 - 5 Days', handling: 'Standard Consolidated', customs: 'Standard Brokerage' },
                    { tier: 'AirEconomy Deferred', transit: '5 - 7 Days', handling: 'Flexible routing uplift', customs: 'Bulk Customs Clearance' },
                    { tier: 'Dedicated Air Charter', transit: 'Tailored SLA', handling: 'Dedicated Ramp Operations', customs: 'Bespoke Sovereign Escort' },
                  ].map((tier, tIdx) => (
                    <div key={tIdx} style={{ backgroundColor: '#FFFFFF', padding: '12px 14px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <span style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A' }}>{tier.tier}</span>
                        <span style={{ fontSize: '12px', fontWeight: '800', color: '#2563EB' }}>{tier.transit}</span>
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748B', display: 'flex', justifyContent: 'space-between' }}>
                        <span>Ramp: {tier.handling}</span>
                        <span style={{ color: '#059669' }}>{tier.customs}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'land' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#0F172A', margin: '0 0 12px 0' }}>
                  Overland Road & Eurasian Intermodal Rail
                </h3>
                <p style={{ fontSize: '14px', color: '#475569', lineHeight: '1.6', margin: '0 0 20px 0' }}>
                  Seamless cross-border freight bridging maritime seaports directly to industrial hinterlands. Features GPS-monitored Full Truckload (FTL), Less Than Truckload (LTL) groupage, and direct block trains running across the Silk Road corridors.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                  {[
                    'Eurasian Rail Corridor: 14-16 days transit between China and Western Europe (50% faster than sea, 70% cheaper than air).',
                    'Cross-Border Bonded Trucking: T1/TIR carnet customs transit with sealed electronic geofencing.',
                    'Heavy Haulage & Low-Loader Fleets: Specialized multi-axle trailers for industrial turbines and machinery.',
                    'Last-Mile Fulfillment: Dedicated tail-lift and dock-leveler distribution into consumer fulfillment hubs.',
                  ].map((bullet, bIdx) => (
                    <div key={bIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <CheckCircle2 size={16} color="#16A34A" style={{ marginTop: '3px', flexShrink: 0 }} />
                      <span style={{ fontSize: '13px', color: '#334155', lineHeight: '1.5' }}>{bullet}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => {
                    setRateForm((prev) => ({ ...prev, mode: 'rail-intermodal' }));
                    handleCalculateRate();
                    setRateModalOpen(true);
                  }}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '8px',
                    backgroundColor: '#0F172A',
                    color: '#FFFFFF',
                    border: 'none',
                    fontSize: '13px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span>Book Overland / Rail Corridor</span>
                  <ArrowRight size={14} />
                </button>
              </div>

              {/* Road & Rail Hub Network */}
              <div style={{ backgroundColor: '#F8FAFC', borderRadius: '12px', padding: '24px', border: '1px solid #E2E8F0' }}>
                <h4 style={{ fontSize: '14px', fontWeight: '800', color: '#0F172A', textTransform: 'uppercase', letterSpacing: '0.04em', margin: '0 0 16px 0' }}>
                  Key Inland Intermodal Hubs
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[
                    { hub: 'Duisburg & Hamburg Terminals', region: 'Germany (Central Europe)', focus: 'Block train reception, barge transshipment, bonded storage' },
                    { hub: 'Yiwu & Chengdu Hubs', region: 'China (Sino-European Rail)', focus: 'Export consolidation, electronic customs release, daily block trains' },
                    { hub: 'Nhava Sheva ICD Tughlakabad', region: 'India Inland Corridor', focus: 'Double-stack container rail, direct factory bonded shuttles' },
                    { hub: 'Chicago Logistics Park', region: 'United States Mid-West', focus: 'Class I railroad intermodal links, automated container crane staging' },
                  ].map((hub, hIdx) => (
                    <div key={hIdx} style={{ backgroundColor: '#FFFFFF', padding: '12px 14px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2px' }}>
                        <span style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A' }}>{hub.hub}</span>
                        <span style={{ fontSize: '11px', fontWeight: '700', color: '#D97706' }}>{hub.region}</span>
                      </div>
                      <p style={{ fontSize: '11.5px', color: '#64748B', margin: 0 }}>{hub.focus}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'project' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#0F172A', margin: '0 0 12px 0' }}>
                  Project Cargo & Heavy Engineering Logistics
                </h3>
                <p style={{ fontSize: '14px', color: '#475569', lineHeight: '1.6', margin: '0 0 20px 0' }}>
                  End-to-end industrial transport for oversized, breakbulk, and heavy-lift equipment. From route topographic surveys and bridge load assessments to chartered heavy-lift vessels and police escort logistics.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
                  {[
                    'Chartered Heavy-Lift Vessels: Heavy cranes onboard (up to 1,500-ton single lift).',
                    'Engineering & Route Surveys: Bridge strength validation, overhead obstruction removal, bypass planning.',
                    'Oil & Gas / Energy Sector: Offshore rig parts, wind turbine blades, transformers, petrochemical reactors.',
                    'On-Site Rigging & Jacking: Engineered hydraulic skidding and gantry crane positioning.',
                  ].map((bullet, bIdx) => (
                    <div key={bIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <CheckCircle2 size={16} color="#16A34A" style={{ marginTop: '3px', flexShrink: 0 }} />
                      <span style={{ fontSize: '13px', color: '#334155', lineHeight: '1.5' }}>{bullet}</span>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => openModal('quote')}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '8px',
                    backgroundColor: '#EA580C',
                    color: '#FFFFFF',
                    border: 'none',
                    fontSize: '13px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span>Request Engineering Survey</span>
                  <ArrowRight size={14} />
                </button>
              </div>

              {/* Project Logistics Capabilities */}
              <div style={{ backgroundColor: '#F8FAFC', borderRadius: '12px', padding: '24px', border: '1px solid #E2E8F0' }}>
                <h4 style={{ fontSize: '14px', fontWeight: '800', color: '#0F172A', textTransform: 'uppercase', letterSpacing: '0.04em', margin: '0 0 16px 0' }}>
                  Project Cargo Certifications & Standards
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {[
                    { title: 'ISO 9001 / ISO 14001 / ISO 45001', desc: 'Integrated Quality, Environmental, and Occupational Safety framework.' },
                    { title: 'Bespoke Marine Warranty Surveys (MWS)', desc: 'Independent lashing and securing validation before vessel voyage departure.' },
                    { title: 'Cargo Insurance up to $50M', desc: 'Comprehensive all-risk marine and engineering transit liability indemnity.' },
                    { title: 'Real-Time Dynamic Tilt/Shock Loggers', desc: 'Calibrated tri-axial accelerometer logs permanently mounted on each critical machine.' },
                  ].map((cert, cIdx) => (
                    <div key={cIdx} style={{ backgroundColor: '#FFFFFF', padding: '12px 14px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                      <div style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A', marginBottom: '2px' }}>{cert.title}</div>
                      <div style={{ fontSize: '11.5px', color: '#64748B' }}>{cert.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. Live Trade Corridors Matrix Table (Kuehne+Nagel & DHL benchmark) */}
      <section
        style={{
          width: '100%',
          padding: '48px var(--section-horizontal-padding, 132px) 44px var(--section-horizontal-padding, 132px)',
          boxSizing: 'border-box',
          borderBottom: '1px solid rgba(255, 111, 0, 0.16)',
          background: 'linear-gradient(180deg, #FFFFFF 0%, #FFFDF9 50%, #FFF9F2 100%)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div style={{ fontSize: '11px', fontWeight: '800', color: '#EA580C', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '6px' }}>
              Direct Vessel & Flight Schedules
            </div>
            <h2 style={{ fontSize: '28px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
              High-Velocity Commercial Trade Corridors
            </h2>
          </div>
          <button
            onClick={() => {
              handleCalculateRate();
              setRateModalOpen(true);
            }}
            style={{
              padding: '9px 18px',
              borderRadius: '8px',
              backgroundColor: '#EA580C',
              color: '#FFFFFF',
              border: 'none',
              fontSize: '13px',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Calculator size={15} />
            <span>Open Spot Tariff Engine</span>
          </button>
        </div>

        {/* Responsive Table Container */}
        <div
          style={{
            overflowX: 'auto',
            borderRadius: '12px',
            border: '1px solid #E2E8F0',
            backgroundColor: '#FFFFFF',
            boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)',
          }}
        >
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '850px' }}>
            <thead>
              <tr style={{ backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
                <th style={{ padding: '14px 18px', fontSize: '11.5px', fontWeight: '800', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Trade Lane / Corridor</th>
                <th style={{ padding: '14px 18px', fontSize: '11.5px', fontWeight: '800', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Mode & Carrier Alliances</th>
                <th style={{ padding: '14px 18px', fontSize: '11.5px', fontWeight: '800', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Transit Time</th>
                <th style={{ padding: '14px 18px', fontSize: '11.5px', fontWeight: '800', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Frequency</th>
                <th style={{ padding: '14px 18px', fontSize: '11.5px', fontWeight: '800', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Reliability</th>
                <th style={{ padding: '14px 18px', fontSize: '11.5px', fontWeight: '800', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Indicative Rate</th>
                <th style={{ padding: '14px 18px', fontSize: '11.5px', fontWeight: '800', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.06em', textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {tradeCorridors.map((c, idx) => (
                <tr
                  key={c.id}
                  style={{
                    borderBottom: idx === tradeCorridors.length - 1 ? 'none' : '1px solid #F1F5F9',
                    backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#FCFDFE',
                    transition: 'background-color 0.15s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#FFFBF5')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = idx % 2 === 0 ? '#FFFFFF' : '#FCFDFE')}
                >
                  <td style={{ padding: '14px 18px' }}>
                    <div style={{ fontWeight: '700', fontSize: '13px', color: '#0F172A' }}>{c.origin}</div>
                    <div style={{ fontSize: '12px', color: '#64748B' }}>&rarr; {c.destination}</div>
                  </td>
                  <td style={{ padding: '14px 18px' }}>
                    <div style={{ fontSize: '13px', fontWeight: '600', color: '#0F172A' }}>{c.mode}</div>
                    <div style={{ fontSize: '11.5px', color: '#94A3B8' }}>{c.carrierAlliances}</div>
                  </td>
                  <td style={{ padding: '14px 18px', fontSize: '13px', fontWeight: '600', color: '#2563EB' }}>
                    {c.transit}
                  </td>
                  <td style={{ padding: '14px 18px', fontSize: '12.5px', color: '#475569' }}>
                    {c.frequency}
                  </td>
                  <td style={{ padding: '14px 18px' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '3px 8px', borderRadius: '6px', backgroundColor: '#ECFDF5', color: '#059669', fontSize: '11.5px', fontWeight: '700' }}>
                      <CheckCircle2 size={12} />
                      {c.reliability}
                    </span>
                  </td>
                  <td style={{ padding: '14px 18px', fontSize: '13px', fontWeight: '800', color: '#EA580C' }}>
                    {c.rateFrom}
                  </td>
                  <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                    <button
                      onClick={() => {
                        setRateForm((prev) => ({
                          ...prev,
                          origin: c.origin,
                          destination: c.destination,
                          mode: c.type === 'air' ? 'air-priority' : c.type === 'rail' ? 'rail-intermodal' : 'ocean-fcl',
                        }));
                        handleCalculateRate();
                        setRateModalOpen(true);
                      }}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '6px',
                        backgroundColor: '#0F172A',
                        color: '#FFFFFF',
                        border: 'none',
                        fontSize: '12px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#EA580C')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#0F172A')}
                    >
                      Instant Quote
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. MODERN INTERACTIVE MODAL: Instant Freight Rate Estimator */}
      <AnimatePresence>
        {rateModalOpen && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.65)',
              backdropFilter: 'blur(8px)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
            onClick={() => setRateModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.22 }}
              style={{
                width: '100%',
                maxWidth: '720px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid #E2E8F0',
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.25)',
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
                  padding: '20px 24px',
                  borderBottom: '1px solid #E2E8F0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: '#F8FAFC',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: '#FFF7ED', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#EA580C' }}>
                    <Calculator size={19} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
                      Instant Freight Rate & Route Engine
                    </h3>
                    <div style={{ fontSize: '12px', color: '#64748B' }}>
                      Aligned with Kuehne+Nagel & DHL spot market indices
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setRateModalOpen(false)}
                  style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', padding: '4px' }}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Body */}
              <div style={{ padding: '24px', overflowY: 'auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '6px' }}>
                      Origin Port / Gateway
                    </label>
                    <select
                      value={rateForm.origin}
                      onChange={(e) => setRateForm({ ...rateForm, origin: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '13px',
                        backgroundColor: '#FFFFFF',
                        color: '#0F172A',
                      }}
                    >
                      <option value="Singapore (SGSIN)">Singapore Port (SGSIN)</option>
                      <option value="Shanghai, China (CNSHA)">Shanghai Port (CNSHA)</option>
                      <option value="Mumbai, India (INNSA)">Nhava Sheva, Mumbai (INNSA)</option>
                      <option value="Tokyo, Japan (HND/TYO)">Tokyo Bay & Haneda (TYO)</option>
                      <option value="Dubai, UAE (AEJEA)">Jebel Ali, Dubai (AEJEA)</option>
                      <option value="Rotterdam (NLRTM)">Rotterdam Mainport (NLRTM)</option>
                      <option value="Los Angeles, USA (USLAX)">Los Angeles Port (USLAX)</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '6px' }}>
                      Destination Port / Gateway
                    </label>
                    <select
                      value={rateForm.destination}
                      onChange={(e) => setRateForm({ ...rateForm, destination: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '13px',
                        backgroundColor: '#FFFFFF',
                        color: '#0F172A',
                      }}
                    >
                      <option value="Rotterdam (NLRTM)">Rotterdam Mainport (NLRTM)</option>
                      <option value="Hamburg, Germany (DEHAM)">Hamburg Port (DEHAM)</option>
                      <option value="Los Angeles, USA (USLAX)">Los Angeles Port (USLAX)</option>
                      <option value="New York / New Jersey (USNYC)">New York / NJ Port (USNYC)</option>
                      <option value="Dubai, UAE (AEJEA)">Jebel Ali, Dubai (AEJEA)</option>
                      <option value="Singapore (SGSIN)">Singapore Hub (SGSIN)</option>
                      <option value="Antwerp, Belgium (BEANR)">Antwerp Port (BEANR)</option>
                    </select>
                  </div>
                </div>

                {/* Mode & Equipment */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '6px' }}>
                      Transport Mode
                    </label>
                    <select
                      value={rateForm.mode}
                      onChange={(e) => setRateForm({ ...rateForm, mode: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '13px',
                        backgroundColor: '#FFFFFF',
                        color: '#0F172A',
                      }}
                    >
                      <option value="ocean-fcl">Ocean FCL (Full Container)</option>
                      <option value="ocean-lcl">Ocean LCL (Shared Consolidation)</option>
                      <option value="air-priority">Air Freight Priority (Express)</option>
                      <option value="air-economy">Air Freight Economy</option>
                      <option value="rail-intermodal">Rail Intermodal Silk Road</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '6px' }}>
                      Equipment / Size
                    </label>
                    <select
                      value={rateForm.containerType}
                      onChange={(e) => setRateForm({ ...rateForm, containerType: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '13px',
                        backgroundColor: '#FFFFFF',
                        color: '#0F172A',
                      }}
                    >
                      <option value="40ft Standard (40GP)">40ft Standard (40GP)</option>
                      <option value="40ft High Cube (40HC)">40ft High Cube (40HC)</option>
                      <option value="20ft Standard (20GP)">20ft Standard (20GP)</option>
                      <option value="40ft Reefer Unit">40ft Reefer (-25°C)</option>
                      <option value="LCL Loose Pallets">LCL Loose Cargo Pallets</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '6px' }}>
                      Gross Weight (kg)
                    </label>
                    <input
                      type="number"
                      value={rateForm.weightKg}
                      onChange={(e) => setRateForm({ ...rateForm, weightKg: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '13px',
                        boxSizing: 'border-box',
                      }}
                    />
                  </div>
                </div>

                {/* Toggles */}
                <div style={{ display: 'flex', gap: '24px', marginBottom: '20px', flexWrap: 'wrap' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#334155', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={rateForm.temperatureControlled}
                      onChange={(e) => setRateForm({ ...rateForm, temperatureControlled: e.target.checked })}
                    />
                    <span>Reefer / Temperature Controlled</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#334155', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={rateForm.hazardous}
                      onChange={(e) => setRateForm({ ...rateForm, hazardous: e.target.checked })}
                    />
                    <span>IMO Hazardous / Dangerous Goods (DG)</span>
                  </label>
                </div>

                <button
                  onClick={handleCalculateRate}
                  style={{
                    width: '100%',
                    padding: '12px',
                    borderRadius: '8px',
                    backgroundColor: '#EA580C',
                    color: '#FFFFFF',
                    border: 'none',
                    fontSize: '14px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    boxShadow: '0 4px 14px rgba(234, 88, 12, 0.25)',
                    marginBottom: '20px',
                  }}
                >
                  <Calculator size={16} />
                  <span>Compute Real-Time Spot Tariff</span>
                </button>

                {/* Calculation Breakdown Result */}
                {calculatedQuote && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{
                      backgroundColor: '#F8FAFC',
                      borderRadius: '12px',
                      padding: '20px',
                      border: '1px solid #E2E8F0',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
                      <div>
                        <div style={{ fontSize: '11px', fontWeight: '800', color: '#059669', textTransform: 'uppercase' }}>
                          Verified Live Spot Rate
                        </div>
                        <div style={{ fontSize: '26px', fontWeight: '900', color: '#0F172A' }}>
                          ${calculatedQuote.totalEst.toLocaleString()} USD
                        </div>
                        <div style={{ fontSize: '12px', color: '#64748B' }}>
                          Estimated Transit: <strong>{calculatedQuote.transitDays}</strong> &bull; Validity: {calculatedQuote.validity}
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setRateModalOpen(false);
                          setBookingSuccessModalOpen(true);
                        }}
                        style={{
                          padding: '10px 20px',
                          borderRadius: '8px',
                          backgroundColor: '#16A34A',
                          color: '#FFFFFF',
                          border: 'none',
                          fontSize: '13px',
                          fontWeight: '700',
                          cursor: 'pointer',
                        }}
                      >
                        Book Space Instantly
                      </button>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '10px', fontSize: '12px' }}>
                      <div style={{ backgroundColor: '#FFFFFF', padding: '8px 12px', borderRadius: '6px', border: '1px solid #E2E8F0' }}>
                        <div style={{ color: '#64748B' }}>Base Sea/Air Freight</div>
                        <div style={{ fontWeight: '700', color: '#0F172A' }}>${calculatedQuote.baseRate.toLocaleString()}</div>
                      </div>
                      <div style={{ backgroundColor: '#FFFFFF', padding: '8px 12px', borderRadius: '6px', border: '1px solid #E2E8F0' }}>
                        <div style={{ color: '#64748B' }}>Bunker Fuel (BAF)</div>
                        <div style={{ fontWeight: '700', color: '#0F172A' }}>${calculatedQuote.bafSurcharge.toLocaleString()}</div>
                      </div>
                      <div style={{ backgroundColor: '#FFFFFF', padding: '8px 12px', borderRadius: '6px', border: '1px solid #E2E8F0' }}>
                        <div style={{ color: '#64748B' }}>Terminal Handling</div>
                        <div style={{ fontWeight: '700', color: '#0F172A' }}>${calculatedQuote.terminalHandling}</div>
                      </div>
                      <div style={{ backgroundColor: '#FFFFFF', padding: '8px 12px', borderRadius: '6px', border: '1px solid #E2E8F0' }}>
                        <div style={{ color: '#64748B' }}>Est. CO₂e Carbon</div>
                        <div style={{ fontWeight: '700', color: '#059669' }}>{calculatedQuote.co2Kg} kg</div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 7. MODERN INTERACTIVE MODAL: Container CBM & Volumetric Calculator */}
      <AnimatePresence>
        {cbmModalOpen && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.65)',
              backdropFilter: 'blur(8px)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
            onClick={() => setCbmModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              style={{
                width: '100%',
                maxWidth: '680px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid #E2E8F0',
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.25)',
                overflow: 'hidden',
                maxHeight: '90vh',
                display: 'flex',
                flexDirection: 'column',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ padding: '18px 24px', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#F8FAFC' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Box size={20} color="#EA580C" />
                  <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
                    Container Volumetric & CBM Load Planner
                  </h3>
                </div>
                <button onClick={() => setCbmModalOpen(false)} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer' }}>
                  <X size={18} />
                </button>
              </div>

              <div style={{ padding: '24px', overflowY: 'auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '12px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#475569', marginBottom: '4px' }}>Length (cm)</label>
                    <input
                      type="number"
                      value={cbmForm.lengthCm}
                      onChange={(e) => setCbmForm({ ...cbmForm, lengthCm: Number(e.target.value) })}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px', boxSizing: 'border-box' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#475569', marginBottom: '4px' }}>Width (cm)</label>
                    <input
                      type="number"
                      value={cbmForm.widthCm}
                      onChange={(e) => setCbmForm({ ...cbmForm, widthCm: Number(e.target.value) })}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px', boxSizing: 'border-box' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#475569', marginBottom: '4px' }}>Height (cm)</label>
                    <input
                      type="number"
                      value={cbmForm.heightCm}
                      onChange={(e) => setCbmForm({ ...cbmForm, heightCm: Number(e.target.value) })}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px', boxSizing: 'border-box' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#475569', marginBottom: '4px' }}>Pieces / Cartons</label>
                    <input
                      type="number"
                      value={cbmForm.pieces}
                      onChange={(e) => setCbmForm({ ...cbmForm, pieces: Number(e.target.value) })}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px', boxSizing: 'border-box' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: '#475569', marginBottom: '4px' }}>Kg / Piece</label>
                    <input
                      type="number"
                      value={cbmForm.weightKgPerPiece}
                      onChange={(e) => setCbmForm({ ...cbmForm, weightKgPerPiece: Number(e.target.value) })}
                      style={{ width: '100%', padding: '8px 10px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px', boxSizing: 'border-box' }}
                    />
                  </div>
                </div>

                {/* Calculation Dashboard */}
                <div style={{ backgroundColor: '#F8FAFC', borderRadius: '12px', padding: '18px', border: '1px solid #E2E8F0', marginBottom: '16px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px' }}>
                    <div>
                      <div style={{ fontSize: '11px', color: '#64748B' }}>Total Volume</div>
                      <div style={{ fontSize: '20px', fontWeight: '800', color: '#EA580C' }}>{totalCbm} m³ (CBM)</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '11px', color: '#64748B' }}>Total Gross Weight</div>
                      <div style={{ fontSize: '20px', fontWeight: '800', color: '#0F172A' }}>{totalGrossWeightKg.toLocaleString()} kg</div>
                    </div>
                    <div>
                      <div style={{ fontSize: '11px', color: '#64748B' }}>Air Chargeable Weight</div>
                      <div style={{ fontSize: '20px', fontWeight: '800', color: '#2563EB' }}>{chargeableAirWeightKg.toLocaleString()} kg</div>
                    </div>
                  </div>
                </div>

                {/* Container Fit Visualizers */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: '700', marginBottom: '4px' }}>
                      <span>20ft Standard Container Utilization (Capacity: 33.2 CBM)</span>
                      <span>{containerUtilization20ft}% Full</span>
                    </div>
                    <div style={{ height: '10px', borderRadius: '999px', backgroundColor: '#E2E8F0', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${Math.min(100, containerUtilization20ft)}%`, backgroundColor: containerUtilization20ft > 100 ? '#DC2626' : '#EA580C' }} />
                    </div>
                  </div>

                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: '700', marginBottom: '4px' }}>
                      <span>40ft High Cube Container Utilization (Capacity: 76.4 CBM)</span>
                      <span>{containerUtilization40ft}% Full</span>
                    </div>
                    <div style={{ height: '10px', borderRadius: '999px', backgroundColor: '#E2E8F0', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${Math.min(100, containerUtilization40ft)}%`, backgroundColor: '#16A34A' }} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 8. MODERN INTERACTIVE MODAL: Eco-Transit Carbon Emission Calculator */}
      <AnimatePresence>
        {carbonModalOpen && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.65)',
              backdropFilter: 'blur(8px)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
            onClick={() => setCarbonModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              style={{
                width: '100%',
                maxWidth: '620px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid #E2E8F0',
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.25)',
                overflow: 'hidden',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ padding: '18px 24px', borderBottom: '1px solid #E2E8F0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#F0FDF4' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Leaf size={20} color="#16A34A" />
                  <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#065F46', margin: 0 }}>
                    Eco-Transit CO₂e Emission Estimator (ISO 14083 / GLEC 3.2)
                  </h3>
                </div>
                <button onClick={() => setCarbonModalOpen(false)} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer' }}>
                  <X size={18} />
                </button>
              </div>

              <div style={{ padding: '24px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '14px', marginBottom: '18px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '11.5px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>Mode</label>
                    <select
                      value={carbonMode}
                      onChange={(e) => setCarbonMode(e.target.value)}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px' }}
                    >
                      <option value="ocean">Ocean Container Vessel (0.018 kg CO₂/t-km)</option>
                      <option value="rail">Intermodal Electric Rail (0.024 kg CO₂/t-km)</option>
                      <option value="road">Euro-6 Diesel Truck (0.085 kg CO₂/t-km)</option>
                      <option value="air">Air Cargo Freighter (0.602 kg CO₂/t-km)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11.5px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>Total Cargo Weight (Tons)</label>
                    <input
                      type="number"
                      value={carbonWeightTons}
                      onChange={(e) => setCarbonWeightTons(Number(e.target.value))}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px', boxSizing: 'border-box' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '11.5px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>Est. Distance (km)</label>
                    <input
                      type="number"
                      value={carbonDistanceKm}
                      onChange={(e) => setCarbonDistanceKm(Number(e.target.value))}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px', boxSizing: 'border-box' }}
                    />
                  </div>
                </div>

                <div style={{ backgroundColor: '#F0FDF4', borderRadius: '12px', padding: '18px', border: '1px solid #BBF7D0', marginBottom: '18px' }}>
                  <div style={{ fontSize: '11.5px', color: '#047857', fontWeight: '700', textTransform: 'uppercase' }}>
                    Calculated Carbon Footprint
                  </div>
                  <div style={{ fontSize: '28px', fontWeight: '900', color: '#065F46' }}>
                    {calculatedCo2Tons} Tons CO₂e
                  </div>
                  <p style={{ fontSize: '12px', color: '#047857', margin: '4px 0 0 0' }}>
                    KPL offers sustainable marine biofuel (HVO) and sustainable aviation fuel (SAF) book-and-claim certificates to reduce this shipment’s net lifecycle footprint by up to 84%.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setCarbonModalOpen(false);
                    openModal('quote');
                  }}
                  style={{
                    width: '100%',
                    padding: '11px',
                    borderRadius: '8px',
                    backgroundColor: '#16A34A',
                    color: '#FFFFFF',
                    border: 'none',
                    fontSize: '13.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  Request Biofuel Insetting Quote
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 9. Booking Confirmation Success Modal */}
      <AnimatePresence>
        {bookingSuccessModalOpen && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(15, 23, 42, 0.65)',
              backdropFilter: 'blur(8px)',
              zIndex: 9999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
            onClick={() => setBookingSuccessModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              style={{
                width: '100%',
                maxWidth: '480px',
                backgroundColor: '#FFFFFF',
                borderRadius: '16px',
                border: '1px solid #E2E8F0',
                padding: '32px 28px',
                textAlign: 'center',
                boxShadow: '0 25px 60px rgba(0, 0, 0, 0.25)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: '#DCFCE7', color: '#16A34A', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto' }}>
                <CheckCircle2 size={32} />
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#0F172A', margin: '0 0 8px 0' }}>
                Space Reserved Successfully!
              </h3>
              <p style={{ fontSize: '13.5px', color: '#64748B', lineHeight: '1.6', margin: '0 0 20px 0' }}>
                Your spot rate reference <strong>KPL-EXP-{Math.floor(100000 + Math.random() * 900000)}</strong> has been locked with carrier allotment. An operations agent will contact you within 20 minutes for bill of lading documentation.
              </p>
              <button
                onClick={() => setBookingSuccessModalOpen(false)}
                style={{
                  padding: '10px 24px',
                  borderRadius: '8px',
                  backgroundColor: '#0F172A',
                  color: '#FFFFFF',
                  border: 'none',
                  fontSize: '13px',
                  fontWeight: '700',
                  cursor: 'pointer',
                }}
              >
                Return to Freight Portal
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 10. Shared Tracking / Quote Modal */}
      <TrackModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultType={modalType}
      />

      {/* 11. Shared Footer */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
};

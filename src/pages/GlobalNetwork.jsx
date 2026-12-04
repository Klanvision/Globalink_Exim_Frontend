import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { TrackModal } from '../components/common/TrackModal';
import {
  Globe2,
  Anchor,
  Plane,
  TrainFront,
  Truck,
  Compass,
  Search,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ArrowRight,
  ChevronRight,
  Activity,
  Layers,
  Sparkles,
  MapPin,
  X,
  Send,
  Building2,
  Filter,
  BarChart2,
  ShieldCheck,
} from 'lucide-react';

export const GlobalNetwork = ({ onNavigate }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('quote');

  // Interactive Modern Modals State
  const [portInspectorModalOpen, setPortInspectorModalOpen] = useState(false);
  const [selectedPort, setSelectedPort] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState('all'); // all, ocean, air, rail

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openModal = (type = 'quote') => {
    setModalType(type);
    setModalOpen(true);
  };

  // Real-time Global Port & Terminal Telemetry Database
  const globalPorts = [
    {
      id: 'shanghai',
      name: 'Port of Shanghai',
      unlocode: 'CNSHA',
      country: 'China',
      region: 'East Asia',
      type: 'ocean',
      annualVolume: '47.3 Million TEU',
      status: 'Normal Operations',
      statusColor: '#16A34A',
      berthDelay: '0.8 Days',
      draftDepth: '16.5m (Ultra Large Container Vessels)',
      reeferPlugs: '8,400 Outlets',
      alliancesCalling: 'Ocean Alliance, 2M, THE Alliance',
      customsGreenChannel: 'Yes (EDI 24/7)',
      overview: 'World’s highest-throughput container gateway connecting Yangtze River Delta manufacturing corridors to North America and Europe.',
    },
    {
      id: 'singapore',
      name: 'Port of Singapore (PSA)',
      unlocode: 'SGSIN',
      country: 'Singapore',
      region: 'Southeast Asia',
      type: 'ocean',
      annualVolume: '39.0 Million TEU',
      status: 'High Efficiency',
      statusColor: '#16A34A',
      berthDelay: '0.5 Days',
      draftDepth: '18.0m (Deepwater Mega-Berths)',
      reeferPlugs: '12,000 Outlets',
      alliancesCalling: 'All Major Global Alliances',
      customsGreenChannel: 'Yes (Automated TradeNet)',
      overview: 'Premier global transshipment hub connecting intra-Asia feeders directly to primary East-West mainline container loops.',
    },
    {
      id: 'rotterdam',
      name: 'Port of Rotterdam (Maasvlakte)',
      unlocode: 'NLRTM',
      country: 'Netherlands',
      region: 'Northern Europe',
      type: 'ocean',
      annualVolume: '14.5 Million TEU',
      status: 'Moderate Congestion',
      statusColor: '#EAB308',
      berthDelay: '1.2 Days',
      draftDepth: '20.0m (Unrestricted Tide)',
      reeferPlugs: '6,200 Outlets',
      alliancesCalling: 'Ocean Alliance, 2M, Premier',
      customsGreenChannel: 'Yes (AEO-F Fast Track)',
      overview: 'Gateway to Western Europe with electrified direct rail shuttles to Duisburg, Antwerp, and Basel.',
    },
    {
      id: 'losangeles',
      name: 'Port of Los Angeles / Long Beach',
      unlocode: 'USLAX',
      country: 'United States',
      region: 'North America',
      type: 'ocean',
      annualVolume: '19.8 Million TEU',
      status: 'Stable / Fluid',
      statusColor: '#16A34A',
      berthDelay: '1.4 Days',
      draftDepth: '16.2m',
      reeferPlugs: '4,800 Outlets',
      alliancesCalling: 'All Major Pacific Loops',
      customsGreenChannel: 'Yes (C-TPAT Green Lane)',
      overview: 'Primary transpacific gateway handling consumer imports for North American rail and distribution networks.',
    },
    {
      id: 'jebelali',
      name: 'Port of Jebel Ali (DP World)',
      unlocode: 'AEJEA',
      country: 'United Arab Emirates',
      region: 'Middle East',
      type: 'ocean',
      annualVolume: '14.2 Million TEU',
      status: 'Optimal Velocity',
      statusColor: '#16A34A',
      berthDelay: '0.4 Days',
      draftDepth: '17.0m',
      reeferPlugs: '7,500 Outlets',
      alliancesCalling: '2M, Ocean Alliance, Regional Feeders',
      customsGreenChannel: 'Yes (Dubai Customs Smart City)',
      overview: 'Crucial multimodal pivot bridging sea freight into rapid air cargo transshipment via Dubai World Central (DWC).',
    },
    {
      id: 'nhavasheva',
      name: 'Jawaharlal Nehru Port (Nhava Sheva)',
      unlocode: 'INNSA',
      country: 'India',
      region: 'South Asia',
      type: 'ocean',
      annualVolume: '6.5 Million TEU',
      status: 'Normal Operations',
      statusColor: '#16A34A',
      berthDelay: '0.9 Days',
      draftDepth: '15.0m',
      reeferPlugs: '3,800 Outlets',
      alliancesCalling: 'MSC, Maersk, CMA CGM, Hapag-Lloyd',
      customsGreenChannel: 'Yes (Direct Port Delivery - DPD)',
      overview: 'India’s premier container gateway with direct electrified rail connection to Western Dedicated Freight Corridor (DFC).',
    },
    {
      id: 'frankfurt',
      name: 'Frankfurt Airport CargoCity (FRA)',
      unlocode: 'DEFRA',
      country: 'Germany',
      region: 'Central Europe',
      type: 'air',
      annualVolume: '2.1 Million Tons Air Cargo',
      status: 'Active 24/7',
      statusColor: '#16A34A',
      berthDelay: 'Ramp Dwell < 3.5h',
      draftDepth: 'Runway 4,000m Cat IIIb',
      reeferPlugs: 'Certified GDP Pharma Hub',
      alliancesCalling: 'Lufthansa Cargo, Emirates SkyCargo, Cathay',
      customsGreenChannel: 'Yes (ATLAS Germany Clearance)',
      overview: 'Largest air cargo hub in Europe specializing in temperature-controlled pharmaceuticals and high-value industrial machinery.',
    },
    {
      id: 'duisburg',
      name: 'Duisport Intermodal Rail Terminal',
      unlocode: 'DEDUI',
      country: 'Germany',
      region: 'Central Europe',
      type: 'rail',
      annualVolume: '4.2 Million TEU Rail Capacity',
      status: 'Active Trans-Eurasian Hub',
      statusColor: '#16A34A',
      berthDelay: 'Train Turnaround < 6h',
      draftDepth: 'Heavy-rail gauge 1,435mm',
      reeferPlugs: '1,200 Active Rail Plugs',
      alliancesCalling: 'New Silk Road Express Block Trains',
      customsGreenChannel: 'Yes (NCTS Transit Guarantee)',
      overview: 'Western terminus of the Eurasian Belt and Road rail corridor connecting Yiwu, Xi’an, and Chongqing to European inland river barges.',
    },
  ];

  // Filtered port list
  const filteredPorts = globalPorts.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.unlocode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.region.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterMode === 'all' || p.type === filterMode;
    return matchesSearch && matchesFilter;
  });

  const handleOpenPortModal = (port) => {
    setSelectedPort(port);
    setPortInspectorModalOpen(true);
  };

  return (
    <div
      className="global-network-page-root"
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
        currentRoute="network"
        bgTheme="light"
        onNavigate={onNavigate}
      />

      <main>
        {/* =========================================================================
            1. HERO SECTION - GLOBAL LOGISTICS INFRASTRUCTURE & HUBS
            ========================================================================= */}
        <section
          style={{
            position: 'relative',
            background: 'linear-gradient(135deg, #07152B 0%, #0F2A56 55%, #153E7E 100%)',
            color: '#FFFFFF',
            padding: '52px var(--section-horizontal-padding, 132px) 56px var(--section-horizontal-padding, 132px)',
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
                Resources & Compliance
              </button>
              <ChevronRight size={13} color="#94A3B8" />
              <span style={{ color: '#FED7AA', fontWeight: 600 }}>Global Network & Port Hubs</span>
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
                  Global Port Network &{' '}
                  <span
                    style={{
                      background: 'linear-gradient(90deg, #F97316 0%, #FB923C 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Terminal Operations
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
                  Real-time operational intelligence across 500+ commercial sea terminals, 1,400+ air lanes,
                  and transcontinental rail corridors. Monitor berthing congestion, vessel turn times,
                  and high-security customs facilities before routing critical cargo.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                  <button
                    onClick={() => {
                      if (globalPorts.length > 0) handleOpenPortModal(globalPorts[0]);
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
                    <Search size={18} />
                    Inspect Terminal Capabilities (UN/LOCODE)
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
                    <Compass size={18} color="#FED7AA" />
                    Book Corridor Freight
                  </button>
                </div>
              </div>

              {/* Network Status Card */}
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
                  <Activity size={20} color="#16A34A" />
                  <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.08em', color: '#FED7AA', textTransform: 'uppercase' }}>
                    Live Fleet & Port Status
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>500+ Sea Ports</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Active Tier-1 Terminal Concessions</div>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)' }} />
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>1,400+ Lanes</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Direct International Air Cargo Pairs</div>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)' }} />
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>85 Rail Hubs</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Trans-Eurasian & DFC Intermodals</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            2. REAL-TIME PORT DIRECTORY & SEARCH MATRIX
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
              marginBottom: '32px',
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
                Key Strategic Port Terminals
              </h2>
              <p style={{ fontSize: '14px', color: '#64748B', margin: 0 }}>
                Live berthing delays, draft limitations, and carrier alliance schedules.
              </p>
            </div>

            {/* Search Input & Mode Filter */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  background: '#FFFFFF',
                  border: '1px solid #CBD5E1',
                  borderRadius: '8px',
                  padding: '8px 14px',
                  gap: '8px',
                  width: '260px',
                }}
              >
                <Search size={16} color="#94A3B8" />
                <input
                  type="text"
                  placeholder="Search Port or UN/LOCODE..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    border: 'none',
                    outline: 'none',
                    fontSize: '13px',
                    width: '100%',
                    color: '#0A1E3F',
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: '6px' }}>
                {[
                  { id: 'all', label: 'All Modes' },
                  { id: 'ocean', label: 'Ocean Ports' },
                  { id: 'air', label: 'Air Hubs' },
                  { id: 'rail', label: 'Rail Inland' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setFilterMode(tab.id)}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '8px',
                      border: '1px solid',
                      borderColor: filterMode === tab.id ? '#EA580C' : '#CBD5E1',
                      background: filterMode === tab.id ? '#EA580C' : '#FFFFFF',
                      color: filterMode === tab.id ? '#FFFFFF' : '#475569',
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
          </div>

          {/* Terminal Cards Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '24px',
            }}
          >
            {filteredPorts.map((port) => (
              <div
                key={port.id}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '14px',
                  border: '1px solid #E2E8F0',
                  padding: '24px',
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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                  <div>
                    <span
                      style={{
                        padding: '4px 8px',
                        borderRadius: '6px',
                        background: '#0A1E3F',
                        color: '#FED7AA',
                        fontSize: '12px',
                        fontWeight: 700,
                        letterSpacing: '0.04em',
                      }}
                    >
                      {port.unlocode}
                    </span>
                    <span style={{ marginLeft: '8px', fontSize: '12px', color: '#64748B', fontWeight: 600 }}>
                      {port.country}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: port.statusColor }} />
                    <span style={{ fontSize: '11px', fontWeight: 700, color: port.statusColor }}>
                      {port.status}
                    </span>
                  </div>
                </div>

                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                  {port.name}
                </h3>
                <div style={{ fontSize: '12px', color: '#64748B', marginBottom: '16px' }}>
                  Region: <strong>{port.region}</strong> | Capacity: <strong>{port.annualVolume}</strong>
                </div>

                <div
                  style={{
                    background: '#F8FAFC',
                    borderRadius: '8px',
                    border: '1px solid #E2E8F0',
                    padding: '12px 14px',
                    marginBottom: '18px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    fontSize: '12px',
                    color: '#334155',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#64748B' }}>Average Berth Delay:</span>
                    <strong style={{ color: '#EA580C' }}>{port.berthDelay}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#64748B' }}>Draft Depth:</span>
                    <strong>{port.draftDepth}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#64748B' }}>Reefer Plugs:</span>
                    <strong>{port.reeferPlugs}</strong>
                  </div>
                </div>

                <p style={{ fontSize: '12px', color: '#64748B', lineHeight: 1.5, marginBottom: '20px', flexGrow: 1 }}>
                  {port.overview}
                </p>

                <button
                  onClick={() => handleOpenPortModal(port)}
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
                  Inspect Terminal Specs &rarr;
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            3. GLOBAL LOGISTICS CORRIDORS ARCHITECTURE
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
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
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
                  marginBottom: '12px',
                }}
              >
                <Compass size={14} /> Transcontinental Silk Lines
              </div>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(20px, 1.8vw, 26px)',
                  fontWeight: 800,
                  color: '#0A1E3F',
                  letterSpacing: '-0.02em',
                }}
              >
                Key Intermodal Sea-Air-Rail Arteries
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
              {[
                {
                  corridor: 'Maritime Silk Road',
                  route: 'Shanghai &rarr; Singapore &rarr; Rotterdam',
                  mode: 'Ocean FCL/LCL',
                  transitTime: '26 - 32 Days',
                  reliability: '98.4%',
                  desc: 'Mega-vessel container rotations connecting Asia Pacific factories directly to Western Europe via Suez Canal / Cape of Good Hope routing.',
                },
                {
                  corridor: 'Transpacific Fast-Lane',
                  route: 'Shenzhen &rarr; Los Angeles / Long Beach',
                  mode: 'Express Sea Freight',
                  transitTime: '13 - 16 Days',
                  reliability: '99.1%',
                  desc: 'Dedicated berth reservation and expedited offload for high-priority North American distribution networks.',
                },
                {
                  corridor: 'Trans-Eurasian Rail Bridge',
                  route: 'Yiwu & Xi’an &rarr; Alashankou &rarr; Duisburg',
                  mode: 'Electrified Rail',
                  transitTime: '14 - 18 Days',
                  reliability: '97.8%',
                  desc: 'Eco-transit land bridge cutting ocean transit times in half at 65% lower carbon footprint than air charter.',
                },
              ].map((c, i) => (
                <div
                  key={i}
                  style={{
                    padding: '24px',
                    borderRadius: '12px',
                    background: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, background: '#0A1E3F', color: '#FED7AA', padding: '3px 8px', borderRadius: '4px' }}>
                      {c.mode}
                    </span>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: '#16A34A' }}>
                      {c.reliability} On-Time SLA
                    </span>
                  </div>

                  <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                    {c.corridor}
                  </h3>
                  <div
                    dangerouslySetInnerHTML={{ __html: c.route }}
                    style={{ fontSize: '13px', fontWeight: 600, color: '#EA580C', marginBottom: '12px' }}
                  />
                  <p style={{ fontSize: '13px', color: '#64748B', lineHeight: 1.5, marginBottom: '16px' }}>
                    {c.desc}
                  </p>
                  <div style={{ fontSize: '12px', color: '#334155', fontWeight: 600 }}>
                    Average Door-to-Door Transit: <strong>{c.transitTime}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 4. Shared Footer */}
      <Footer onNavigate={onNavigate} />

      {/* =========================================================================
          MODAL 1: TERMINAL SPECIFICATIONS & INSPECTOR MODAL
          ========================================================================= */}
      <AnimatePresence>
        {portInspectorModalOpen && selectedPort && (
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
              onClick={() => setPortInspectorModalOpen(false)}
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
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Anchor size={22} color="#F97316" />
                  <div>
                    <h3 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>
                      {selectedPort.name} ({selectedPort.unlocode})
                    </h3>
                    <div style={{ fontSize: '12px', color: '#FED7AA' }}>
                      Technical Terminal & Customs Capabilities Profile
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setPortInspectorModalOpen(false)}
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
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '12px',
                    marginBottom: '20px',
                  }}
                >
                  <div style={{ background: '#F8FAFC', padding: '12px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: '11px', color: '#64748B' }}>Berth Congestion</div>
                    <div style={{ fontSize: '16px', fontWeight: 700, color: selectedPort.statusColor }}>{selectedPort.status}</div>
                  </div>
                  <div style={{ background: '#F8FAFC', padding: '12px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: '11px', color: '#64748B' }}>Average Turn Delay</div>
                    <div style={{ fontSize: '16px', fontWeight: 700, color: '#EA580C' }}>{selectedPort.berthDelay}</div>
                  </div>
                  <div style={{ background: '#F8FAFC', padding: '12px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: '11px', color: '#64748B' }}>Annual Throughput</div>
                    <div style={{ fontSize: '16px', fontWeight: 700, color: '#0A1E3F' }}>{selectedPort.annualVolume}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', color: '#334155', marginBottom: '24px' }}>
                  <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                    <strong style={{ color: '#0A1E3F' }}>Channel Draft & Berthing:</strong> {selectedPort.draftDepth}
                  </div>
                  <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                    <strong style={{ color: '#0A1E3F' }}>Reefer Cold Chain Sockets:</strong> {selectedPort.reeferPlugs}
                  </div>
                  <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                    <strong style={{ color: '#0A1E3F' }}>Alliances Calling:</strong> {selectedPort.alliancesCalling}
                  </div>
                  <div style={{ padding: '10px 14px', background: '#F8FAFC', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                    <strong style={{ color: '#0A1E3F' }}>Customs Green-Channel EDI:</strong> {selectedPort.customsGreenChannel}
                  </div>
                </div>

                <p style={{ fontSize: '13px', color: '#475569', lineHeight: 1.6, marginBottom: '24px' }}>
                  {selectedPort.overview}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <button
                    onClick={() => {
                      setPortInspectorModalOpen(false);
                      if (onNavigate) onNavigate('freight');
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
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                    }}
                  >
                    Book Space from {selectedPort.unlocode}
                  </button>

                  <button
                    onClick={() => setPortInspectorModalOpen(false)}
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
                    Close Terminal View
                  </button>
                </div>
              </div>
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

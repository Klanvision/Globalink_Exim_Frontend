import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { TrackModal } from '../components/common/TrackModal';
import {
  Package,
  Layers,
  Search,
  CheckCircle2,
  Filter,
  DollarSign,
  Truck,
  Ship,
  Globe2,
  Sparkles,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Send,
  X,
  FileText,
  Sliders,
  Box,
  Factory,
  Award,
} from 'lucide-react';

export const Products = ({ onNavigate }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('quote');

  // Interactive Modern Modals State
  const [pricingModalOpen, setPricingModalOpen] = useState(false);
  const [sampleModalOpen, setSampleModalOpen] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Bulk Container Pricing State
  const [containerOrder, setContainerOrder] = useState({
    containers: 2,
    containerType: '40ft High Cube (40HC)',
    incoterm: 'CIF Rotterdam',
    targetDeliveryMonth: 'December 2026',
  });

  // Sample Request State
  const [sampleForm, setSampleForm] = useState({
    companyName: '',
    contactName: '',
    contactEmail: '',
    shippingAddress: '',
    courierAccount: '',
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openModal = (type = 'quote') => {
    setModalType(type);
    setModalOpen(true);
  };

  // Enterprise Vetted Export Products Catalog
  const verifiedProducts = [
    {
      id: 'solar-inverter',
      name: 'Commercial Solar Inverter 50kW - 125kW',
      category: 'clean-energy',
      categoryName: 'Renewable Energy',
      hsCode: '8504.40.95',
      fobPriceRange: '$1,850 - $2,400 / Unit',
      basePriceUsd: 2100,
      moq: '1 x 20GP Container (48 Units)',
      factoryLocation: 'Shenzhen, China',
      certifications: 'TÜV Rheinland, CE, UL 1741, IEEE 1547',
      leadTime: '18 - 24 Days',
      packaging: 'Reinforced Euro-Pallet with Anti-Static VCI Vapor Barrier',
      description: 'Industrial-grade grid-tied string inverters with 98.8% maximum efficiency, 10 MPPT trackers, and integrated smart cloud telemetry.',
    },
    {
      id: 'cnc-lathe',
      name: 'High-Precision 5-Axis CNC Milling Center',
      category: 'machinery',
      categoryName: 'Industrial Machinery',
      hsCode: '8457.10.00',
      fobPriceRange: '$38,000 - $54,000 / Set',
      basePriceUsd: 45000,
      moq: '1 Unit (Custom 40FR Flat Rack)',
      factoryLocation: 'Jiangsu, China',
      certifications: 'ISO 9001:2015, CE Machinery Directive 2006/42/EC',
      leadTime: '35 - 45 Days',
      packaging: 'Heavy-Duty Anti-Corrosion Vacuum Sealed Wooden Crate (ISPM 15)',
      description: 'Ultra-rigid mineral casting base with 24,000 RPM direct-drive spindle and Siemens 840D CNC control architecture.',
    },
    {
      id: 'lithium-bess',
      name: 'Containerized LiFePO4 Energy Storage 2.5MWh',
      category: 'clean-energy',
      categoryName: 'Renewable Energy',
      hsCode: '8507.60.00',
      fobPriceRange: '$220,000 - $290,000 / System',
      basePriceUsd: 250000,
      moq: '1 System (Pre-Commissioned 20ft ISO Container)',
      factoryLocation: 'Guangdong, China',
      certifications: 'UN 38.3, IEC 62619, UL 9540A, NFPA 855',
      leadTime: '60 Days',
      packaging: 'Class 9 IMO Certified Hazardous Cargo Certified ISO Container',
      description: 'Utility-scale energy storage system with liquid cooling, aerosol fire suppression, and bidirectional BMS.',
    },
    {
      id: 'electric-motor',
      name: 'IE4 Super Premium Efficiency Induction Motors (15kW - 315kW)',
      category: 'machinery',
      categoryName: 'Industrial Machinery',
      hsCode: '8501.52.20',
      fobPriceRange: '$850 - $3,200 / Unit',
      basePriceUsd: 1450,
      moq: '1 x 20GP Container (80 Units)',
      factoryLocation: 'Zhejiang, China',
      certifications: 'IEC 60034-30-1, NEMA Premium, ATEX Zone 22',
      leadTime: '20 Days',
      packaging: 'Heavy-Duty Shock-Absorbing Palletized Crating',
      description: 'Heavy industrial cast iron motors with IP66 ingress protection, Class H insulation, and PTC thermistor protection.',
    },
    {
      id: 'sesame-seeds',
      name: 'Hulled Organic White Sesame Seeds (99.98% Purity)',
      category: 'agricultural',
      categoryName: 'Agro-Commodities',
      hsCode: '1207.40.90',
      fobPriceRange: '$1,650 - $1,900 / Metric Ton',
      basePriceUsd: 1750,
      moq: '1 x 20GP Container (19 Metric Tons)',
      factoryLocation: 'Gujarat, India',
      certifications: 'USDA Organic, EU Organic, BRCGS, Kosher, Halal',
      leadTime: '10 - 14 Days',
      packaging: 'Multi-Wall Paper Bags (25kg) with Inner Poly Liner',
      description: 'Sortex-cleaned machine-hulled seeds with maximum 4% moisture content, zero chemical preservatives, and full phytosanitary clearance.',
    },
    {
      id: 'poly-films',
      name: 'BOPP Multi-Layer Barrier Packaging Films',
      category: 'packaging',
      categoryName: 'Polymer & Packaging',
      hsCode: '3920.20.10',
      fobPriceRange: '$1.85 - $2.40 / Kilogram',
      basePriceUsd: 2.10,
      moq: '1 x 40HC Container (22 Metric Tons)',
      factoryLocation: 'Rayong, Thailand',
      certifications: 'FDA 21 CFR 177.1520, REACH, RoHS',
      leadTime: '15 Days',
      packaging: 'Core-Suspended Pallets with Stretch Hood Protection',
      description: 'High-clarity biaxially oriented polypropylene film with excellent water vapor barrier and corona-treated printing surface.',
    },
  ];

  const filteredProducts = verifiedProducts.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.hsCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.categoryName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleOpenPricing = (product) => {
    setSelectedProduct(product);
    setPricingModalOpen(true);
  };

  const handleOpenSample = (product) => {
    setSelectedProduct(product);
    setSampleModalOpen(true);
  };

  const handleSampleSubmit = (e) => {
    if (e) e.preventDefault();
    setSampleModalOpen(false);
    setSuccessModalOpen(true);
  };

  return (
    <div
      className="products-page-root"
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
        currentRoute="products"
        bgTheme="light"
        onNavigate={onNavigate}
      />

      <main>
        {/* =========================================================================
            1. HERO SECTION - VERIFIED EXPORT PORTFOLIO
            ========================================================================= */}
        <section
          style={{
            position: 'relative',
            background: 'linear-gradient(135deg, #07152B 0%, #0E2750 55%, #143C78 100%)',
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
              <span style={{ color: '#FED7AA', fontWeight: 600 }}>Global Products & Commodities</span>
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
                  Verified Global Export{' '}
                  <span
                    style={{
                      background: 'linear-gradient(90deg, #F97316 0%, #FB923C 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Products & Commodities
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
                  Direct manufacturer sourcing with pre-audited ISO/IEC 17020 quality specifications.
                  Container-load volumes, transparent FOB/CIF pricing schedules, and bilateral escrow protection.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                  <button
                    onClick={() => {
                      if (verifiedProducts.length > 0) handleOpenPricing(verifiedProducts[0]);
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
                    <Sliders size={18} />
                    Calculate Container Load Pricing
                  </button>

                  <button
                    onClick={() => onNavigate && onNavigate('procurement')}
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
                    <Factory size={18} color="#FED7AA" />
                    Custom Sourcing RFQ
                  </button>
                </div>
              </div>

              {/* Verified Product Telemetry Card */}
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
                    Quality Verified
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>100% Pre-Audited</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Every Supplier ISO / BSCI Verified</div>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)' }} />
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>FOB / CIF / DDP</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Transparent Multi-Incoterm Pricing</div>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)' }} />
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>Bilateral Escrow</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Payment Released on Post-Inspection</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            2. PRODUCT CATALOG & LIVE FILTER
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
                Featured Industrial & Commodity Lots
              </h2>
              <p style={{ fontSize: '14px', color: '#64748B', margin: 0 }}>
                Factory-direct export pricing with certified technical specifications.
              </p>
            </div>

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
                  placeholder="Search Products or HS Code..."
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
                  { id: 'all', label: 'All Sectors' },
                  { id: 'clean-energy', label: 'Clean Energy' },
                  { id: 'machinery', label: 'Machinery' },
                  { id: 'agricultural', label: 'Agro' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setSelectedCategory(tab.id)}
                    style={{
                      padding: '8px 14px',
                      borderRadius: '8px',
                      border: '1px solid',
                      borderColor: selectedCategory === tab.id ? '#EA580C' : '#CBD5E1',
                      background: selectedCategory === tab.id ? '#EA580C' : '#FFFFFF',
                      color: selectedCategory === tab.id ? '#FFFFFF' : '#475569',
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

          {/* Product Cards Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
              gap: '24px',
            }}
          >
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '14px',
                  border: '1px solid #E2E8F0',
                  padding: '26px',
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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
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
                    {prod.categoryName}
                  </span>
                  <span style={{ fontSize: '12px', color: '#64748B', fontWeight: 600 }}>
                    HS: {prod.hsCode}
                  </span>
                </div>

                <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#0A1E3F', marginBottom: '8px' }}>
                  {prod.name}
                </h3>
                <p style={{ fontSize: '13px', color: '#64748B', lineHeight: 1.5, marginBottom: '18px' }}>
                  {prod.description}
                </p>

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
                    <span style={{ color: '#64748B' }}>FOB Price Benchmark:</span>
                    <strong style={{ color: '#EA580C', fontSize: '13px' }}>{prod.fobPriceRange}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#64748B' }}>Minimum Order Quantity (MOQ):</span>
                    <strong>{prod.moq}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#64748B' }}>Lead Time:</span>
                    <strong>{prod.leadTime}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#64748B' }}>Certifications:</span>
                    <span style={{ color: '#16A34A', fontWeight: 600 }}>{prod.certifications}</span>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: 'auto' }}>
                  <button
                    onClick={() => handleOpenPricing(prod)}
                    style={{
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
                    Container Pricing
                  </button>

                  <button
                    onClick={() => handleOpenSample(prod)}
                    style={{
                      padding: '11px',
                      borderRadius: '8px',
                      background: '#F1F5F9',
                      color: '#0A1E3F',
                      fontSize: '13px',
                      fontWeight: 600,
                      border: '1px solid #CBD5E1',
                      cursor: 'pointer',
                    }}
                  >
                    Request Sample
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
          MODAL 1: CONTAINER LOAD PRICING CALCULATOR
          ========================================================================= */}
      <AnimatePresence>
        {pricingModalOpen && selectedProduct && (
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
              onClick={() => setPricingModalOpen(false)}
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
                    Container Pricing Estimator
                  </h3>
                  <div style={{ fontSize: '12px', color: '#FED7AA' }}>
                    {selectedProduct.name}
                  </div>
                </div>
                <button
                  onClick={() => setPricingModalOpen(false)}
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
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Number of Containers
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="50"
                      value={containerOrder.containers}
                      onChange={(e) => setContainerOrder({ ...containerOrder, containers: parseInt(e.target.value) || 1 })}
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
                      Container Size
                    </label>
                    <select
                      value={containerOrder.containerType}
                      onChange={(e) => setContainerOrder({ ...containerOrder, containerType: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '14px',
                      }}
                    >
                      <option value="40ft High Cube (40HC)">40ft High Cube (40HC - 76 CBM)</option>
                      <option value="20ft Standard (20GP)">20ft Standard (20GP - 33 CBM)</option>
                    </select>
                  </div>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                    Delivery Incoterm & Destination Port
                  </label>
                  <select
                    value={containerOrder.incoterm}
                    onChange={(e) => setContainerOrder({ ...containerOrder, incoterm: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #CBD5E1',
                      fontSize: '14px',
                    }}
                  >
                    <option value="CIF Rotterdam">CIF Port of Rotterdam (Netherlands)</option>
                    <option value="CIF Los Angeles">CIF Port of Los Angeles (USA)</option>
                    <option value="CIF Dubai">CIF Port of Jebel Ali (UAE)</option>
                    <option value="FOB Shanghai">FOB Port of Shanghai (China)</option>
                  </select>
                </div>

                {/* Live Computed Pricing */}
                <div
                  style={{
                    background: '#F8FAFC',
                    borderRadius: '12px',
                    border: '1px solid #E2E8F0',
                    padding: '18px',
                    marginBottom: '24px',
                  }}
                >
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#64748B', marginBottom: '10px', textTransform: 'uppercase' }}>
                    Volume Container Estimate
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                    <span style={{ color: '#475569' }}>Total Cargo Allocation:</span>
                    <strong>{containerOrder.containers} x {containerOrder.containerType}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
                    <span style={{ color: '#475569' }}>Standard Factory Lead Time:</span>
                    <strong>{selectedProduct.leadTime}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '14px' }}>
                    <span style={{ color: '#475569' }}>Packaging:</span>
                    <strong style={{ maxWidth: '300px', textAlign: 'right' }}>{selectedProduct.packaging}</strong>
                  </div>
                  <div style={{ height: '1px', background: '#E2E8F0', marginBottom: '12px' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px' }}>
                    <span style={{ fontWeight: 800, color: '#0A1E3F' }}>Estimated Base PO Value:</span>
                    <strong style={{ fontWeight: 800, color: '#EA580C' }}>
                      ${(selectedProduct.basePriceUsd * containerOrder.containers * 24).toLocaleString()} USD
                    </strong>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setPricingModalOpen(false);
                    if (onNavigate) onNavigate('procurement');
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
                  Issue Formal Purchase Order / Sourcing Inquiry
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 2: SAMPLE REQUISITION MODAL
          ========================================================================= */}
      <AnimatePresence>
        {sampleModalOpen && selectedProduct && (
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
              onClick={() => setSampleModalOpen(false)}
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
                    Request Pre-Production Sample
                  </h3>
                  <div style={{ fontSize: '12px', color: '#FED7AA' }}>
                    {selectedProduct.name}
                  </div>
                </div>
                <button
                  onClick={() => setSampleModalOpen(false)}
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

              <form onSubmit={handleSampleSubmit} style={{ padding: '24px', overflowY: 'auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Engineering Corp"
                      value={sampleForm.companyName}
                      onChange={(e) => setSampleForm({ ...sampleForm, companyName: e.target.value })}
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
                      placeholder="e.g. Marcus Vance"
                      value={sampleForm.contactName}
                      onChange={(e) => setSampleForm({ ...sampleForm, contactName: e.target.value })}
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
                    Corporate Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. purchasing@apexengineering.com"
                    value={sampleForm.contactEmail}
                    onChange={(e) => setSampleForm({ ...sampleForm, contactEmail: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #CBD5E1',
                      fontSize: '14px',
                    }}
                  />
                </div>

                <div style={{ marginBottom: '22px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                    Delivery Courier Address *
                  </label>
                  <textarea
                    rows={2}
                    required
                    placeholder="Full street address, postal code, and country for express air courier dispatch"
                    value={sampleForm.shippingAddress}
                    onChange={(e) => setSampleForm({ ...sampleForm, shippingAddress: e.target.value })}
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
                  }}
                >
                  Dispatch Golden Sample Requisition
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 3: SAMPLE SUCCESS CONFIRMATION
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
                Sample Requisition Dispatched
              </h3>
              <p style={{ fontSize: '14px', color: '#64748B', lineHeight: 1.5, marginBottom: '20px' }}>
                Your sample order <strong>#KPL-SMP-2026-3841</strong> has been lodged with the audited manufacturing facility.
                Air courier tracking will be transmitted within 48 hours.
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
                Done & Return to Catalog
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

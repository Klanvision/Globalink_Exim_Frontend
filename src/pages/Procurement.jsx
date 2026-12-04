import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { TrackModal } from '../components/common/TrackModal';
import {
  ShoppingBag,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Search,
  Globe2,
  DollarSign,
  FileText,
  BadgePercent,
  Clock,
  ArrowRight,
  Send,
  X,
  Factory,
  Layers,
  Sparkles,
  Award,
  ChevronRight,
  TrendingDown,
  Lock,
} from 'lucide-react';

export const Procurement = ({ onNavigate }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('quote');

  // Interactive Modern RFQ Modal State
  const [rfqModalOpen, setRfqModalOpen] = useState(false);
  const [rfqSuccessModalOpen, setRfqSuccessModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('industrial');

  // RFQ Form State
  const [rfqForm, setRfqForm] = useState({
    commodityName: 'Precision CNC Machined Aluminum Components',
    category: 'Industrial Machinery & Precision Tooling',
    orderQuantity: '5000',
    unit: 'Pieces',
    targetPriceUsd: '24.50',
    incoterm: 'FOB Shanghai',
    destinationPort: 'Rotterdam (NLRTM)',
    requiredCertifications: 'ISO 9001, RoHS, CE',
    companyName: '',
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

  const handleRfqSubmit = (e) => {
    if (e) e.preventDefault();
    setRfqModalOpen(false);
    setRfqSuccessModalOpen(true);
  };

  // Vetted Strategic Commodity Categories
  const commodityCategories = [
    {
      id: 'industrial',
      name: 'Industrial Machinery & Precision Tooling',
      icon: Factory,
      verifiedSuppliers: '1,420+ Audited Factories',
      corridors: 'Germany, China, Japan, Taiwan',
      avgSavings: '18% - 24%',
      leadTime: '30 - 45 Days',
      certifications: ['ISO 9001', 'CE Machinery Directive', 'TÜV Rheinland'],
      description: 'High-tolerance CNC machined castings, hydraulic valves, stamping tooling, industrial robotics, and automation gear.',
    },
    {
      id: 'energy',
      name: 'Renewable Energy & Solar Inverters',
      icon: Sparkles,
      verifiedSuppliers: '680+ Certified Producers',
      corridors: 'China, Vietnam, India, South Korea',
      avgSavings: '22% - 31%',
      leadTime: '21 - 35 Days',
      certifications: ['IEC 61215', 'UL 1741', 'Tier-1 BloombergNEF'],
      description: 'Monocrystalline solar PV modules, hybrid commercial inverters, utility-scale battery energy storage systems (BESS).',
    },
    {
      id: 'electronics',
      name: 'Automotive & Commercial Electronics',
      icon: Layers,
      verifiedSuppliers: '950+ Certified Assembly Plants',
      corridors: 'Taiwan, South Korea, Vietnam, Malaysia',
      avgSavings: '15% - 20%',
      leadTime: '14 - 28 Days',
      certifications: ['IATF 16949', 'AEC-Q100', 'RoHS / REACH'],
      description: 'Automotive wiring harnesses, PCB assemblies, semiconductor sensors, telemetry IoT modules, and power converters.',
    },
    {
      id: 'commodities',
      name: 'Agricultural & Food-Grade Commodities',
      icon: Globe2,
      verifiedSuppliers: '820+ Global Cooperatives',
      corridors: 'Brazil, India, Vietnam, Thailand',
      avgSavings: '12% - 19%',
      leadTime: '18 - 30 Days',
      certifications: ['HACCP', 'ISO 22000', 'USDA Organic', 'BRCGS'],
      description: 'Non-GMO soybeans, specialty Arabica/Robusta green coffee, refined cane sugar, basmati rice, and cashew kernel grades.',
    },
  ];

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
      {/* 1. Header */}
      <Header
        onTrackClick={() => openModal('track')}
        onQuoteClick={() => setRfqModalOpen(true)}
        currentRoute="procurement"
        bgTheme="light"
        onNavigate={onNavigate}
      />

      {/* 2. Hero Banner */}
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
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '960px' }}>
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
              style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer', padding: 0, fontSize: '12.5px', fontWeight: '500' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#FFA800')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#94A3B8')}
            >
              Home
            </button>
            <span>/</span>
            <span>Enterprise Services</span>
            <span>/</span>
            <span style={{ color: '#FFB74D', fontWeight: '700' }}>Global Procurement</span>
          </nav>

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
            <ShoppingBag size={14} strokeWidth={2.4} />
            <span>GLOBAL FACTORY DIRECT SOURCING &bull; BILATERAL ESCROW GUARANTEE</span>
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
            Strategic Global Sourcing. <br />
            <span style={{ color: '#FF8C00' }}>Vetted Manufacturers. Zero Counterfeit Risk.</span>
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
            Connect directly with verified manufacturing plants across Asia-Pacific and Europe. KPL eliminates intermediary markups through rigorous factory audits, bilateral escrow payment protection, and integrated pre-shipment quality inspection.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <button
              onClick={() => setRfqModalOpen(true)}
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
              <Send size={16} strokeWidth={2.4} />
              <span>Submit Enterprise RFQ (48h Response)</span>
            </button>

            <button
              onClick={() => openModal('quote')}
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
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.18)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)')}
            >
              <Factory size={16} strokeWidth={2.2} />
              <span>Request Factory Technical Audit</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Operational Sourcing Metrics */}
      <section
        style={{
          width: '100%',
          backgroundColor: '#F8FAFC',
          borderBottom: '1px solid rgba(255, 111, 0, 0.16)',
          padding: '18px var(--section-horizontal-padding, 132px)',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '8px', backgroundColor: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB' }}>
              <Factory size={20} />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>3,800+ Factories</div>
              <div style={{ fontSize: '11px', color: '#64748B' }}>Physically Audited Facilities</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '8px', backgroundColor: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#059669' }}>
              <TrendingDown size={20} />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>21.4% Avg Savings</div>
              <div style={{ fontSize: '11px', color: '#64748B' }}>Direct-from-Manufacturer Pricing</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '8px', backgroundColor: '#FFF7ED', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#EA580C' }}>
              <Lock size={20} />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>100% Escrow Safe</div>
              <div style={{ fontSize: '11px', color: '#64748B' }}>Payment Released Post-Inspection</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '8px', backgroundColor: '#FAF5FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9333EA' }}>
              <Clock size={20} />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>48h RFQ Turnaround</div>
              <div style={{ fontSize: '11px', color: '#64748B' }}>Bilateral Manufacturer Quotes</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Strategic Commodity Sourcing Directory */}
      <section
        style={{
          width: '100%',
          padding: '48px var(--section-horizontal-padding, 132px) 44px var(--section-horizontal-padding, 132px)',
          boxSizing: 'border-box',
          borderBottom: '1px solid rgba(255, 111, 0, 0.16)',
          background: 'linear-gradient(180deg, #FFFFFF 0%, #FFFDF9 50%, #FFF8F0 100%)',
        }}
      >
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 36px auto' }}>
          <h2 style={{ fontSize: 'clamp(26px, 2.6vw, 36px)', fontWeight: '800', color: '#0F172A', margin: '0 0 10px 0' }}>
            Verified Production Sectors & Commodity Matrix
          </h2>
          <p style={{ fontSize: '14.5px', color: '#64748B', margin: 0, lineHeight: '1.6' }}>
            Each manufacturing partner undergoes our 5-pillar technical audit: production capacity, financial solvency, ESG labor compliance, ISO certs, and material traceability.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          {commodityCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                style={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '16px',
                  border: '1px solid #E2E8F0',
                  padding: '28px',
                  boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)',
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
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(15, 23, 42, 0.04)';
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <div style={{ width: '42px', height: '42px', borderRadius: '10px', backgroundColor: '#FFF7ED', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#EA580C' }}>
                      <Icon size={20} />
                    </div>
                    <span style={{ fontSize: '12px', fontWeight: '800', color: '#059669', backgroundColor: '#ECFDF5', padding: '3px 8px', borderRadius: '6px' }}>
                      {cat.avgSavings} Direct Savings
                    </span>
                  </div>

                  <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A', margin: '0 0 10px 0', lineHeight: '1.35' }}>
                    {cat.name}
                  </h3>

                  <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: '1.6', margin: '0 0 16px 0' }}>
                    {cat.description}
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px', color: '#64748B', marginBottom: '20px' }}>
                    <div><strong>Key Corridors:</strong> {cat.corridors}</div>
                    <div><strong>Lead Times:</strong> {cat.leadTime}</div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '4px' }}>
                      {cat.certifications.map((c, cIdx) => (
                        <span key={cIdx} style={{ backgroundColor: '#F1F5F9', color: '#334155', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600' }}>
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ paddingTop: '16px', borderTop: '1px solid #F1F5F9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', fontWeight: '700', color: '#0F172A' }}>{cat.verifiedSuppliers}</span>
                  <button
                    onClick={() => {
                      setRfqForm((prev) => ({ ...prev, category: cat.name }));
                      setRfqModalOpen(true);
                    }}
                    style={{
                      padding: '7px 16px',
                      borderRadius: '6px',
                      backgroundColor: '#EA580C',
                      color: '#FFFFFF',
                      border: 'none',
                      fontSize: '12px',
                      fontWeight: '700',
                      cursor: 'pointer',
                    }}
                  >
                    Request Sourcing
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. 5-Step Procurement Integrity Process */}
      <section
        style={{
          width: '100%',
          padding: '48px var(--section-horizontal-padding, 132px) 44px var(--section-horizontal-padding, 132px)',
          boxSizing: 'border-box',
          borderBottom: '1px solid rgba(255, 111, 0, 0.16)',
          background: 'linear-gradient(180deg, #FFFFFF 0%, #FFFDF9 50%, #FFF9F2 100%)',
        }}
      >
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 36px auto' }}>
          <h2 style={{ fontSize: '28px', fontWeight: '800', color: '#0F172A', margin: '0 0 10px 0' }}>
            The 5-Step Sourcing & Escrow Security Lifecycle
          </h2>
          <p style={{ fontSize: '14px', color: '#64748B', margin: 0 }}>
            How KPL guarantees zero manufacturing defects, zero contract breach, and on-time international delivery.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          {[
            { step: '01', title: 'Technical RFQ Scoping', desc: 'Detailed engineering specs, tolerances, raw material certs, and target Incoterms established.' },
            { step: '02', title: 'Physical Factory Audit', desc: 'On-site engineering inspection of production lines, ISO standards, and business solvency.' },
            { step: '03', title: 'Golden Sample Signoff', desc: 'Laboratory verified prototype testing with material composition assay certificates.' },
            { step: '04', title: 'Pre-Shipment (PSI) AQL', desc: 'Strict ISO 2859-1 ANSI/ASQ Z1.4 sampling before release from the factory floor.' },
            { step: '05', title: 'Bilateral Escrow Release', desc: 'Funds released to supplier only once container seal verification matches shipping docs.' },
          ].map((item, idx) => (
            <div key={idx} style={{ backgroundColor: '#FFFFFF', borderRadius: '12px', border: '1px solid #E2E8F0', padding: '22px 18px', boxShadow: '0 2px 10px rgba(15, 23, 42, 0.04)' }}>
              <span style={{ fontSize: '24px', fontWeight: '900', color: '#EA580C', display: 'block', marginBottom: '8px' }}>{item.step}</span>
              <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#0F172A', margin: '0 0 6px 0' }}>{item.title}</h4>
              <p style={{ fontSize: '12.5px', color: '#64748B', lineHeight: '1.55', margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. MODERN INTERACTIVE MODAL: Direct Supplier RFQ Engine */}
      <AnimatePresence>
        {rfqModalOpen && (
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
            onClick={() => setRfqModalOpen(false)}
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
                  <Send size={19} color="#EA580C" />
                  <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
                    Direct Enterprise RFQ Sourcing Dispatch
                  </h3>
                </div>
                <button onClick={() => setRfqModalOpen(false)} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer' }}>
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleRfqSubmit} style={{ padding: '24px', overflowY: 'auto' }}>
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>
                    Target Commodity / Product Name
                  </label>
                  <input
                    type="text"
                    required
                    value={rfqForm.commodityName}
                    onChange={(e) => setRfqForm({ ...rfqForm, commodityName: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px', boxSizing: 'border-box' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px', marginBottom: '14px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>Production Category</label>
                    <select
                      value={rfqForm.category}
                      onChange={(e) => setRfqForm({ ...rfqForm, category: e.target.value })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px' }}
                    >
                      <option value="Industrial Machinery & Precision Tooling">Industrial Machinery & Tooling</option>
                      <option value="Renewable Energy & Solar Inverters">Renewable Energy & Solar</option>
                      <option value="Automotive & Commercial Electronics">Automotive Electronics</option>
                      <option value="Agricultural & Food-Grade Commodities">Agricultural Commodities</option>
                      <option value="Pharmaceutical Raw Materials & API">Pharma & API Ingredients</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>Order Volume / Quantity</label>
                    <input
                      type="number"
                      required
                      value={rfqForm.orderQuantity}
                      onChange={(e) => setRfqForm({ ...rfqForm, orderQuantity: e.target.value })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px', boxSizing: 'border-box' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>Target Unit Price (USD)</label>
                    <input
                      type="text"
                      value={rfqForm.targetPriceUsd}
                      onChange={(e) => setRfqForm({ ...rfqForm, targetPriceUsd: e.target.value })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px', boxSizing: 'border-box' }}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px', marginBottom: '14px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>Preferred Incoterm</label>
                    <select
                      value={rfqForm.incoterm}
                      onChange={(e) => setRfqForm({ ...rfqForm, incoterm: e.target.value })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px' }}
                    >
                      <option value="FOB (Port of Loading)">FOB (Free on Board - Port of Origin)</option>
                      <option value="CIF (Destination Port)">CIF (Cost, Insurance & Freight)</option>
                      <option value="DDP (Delivered Duty Paid)">DDP (Delivered Duty Paid to Door)</option>
                      <option value="EXW (Ex-Factory)">EXW (Ex-Works Factory Floor)</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>Corporate Work Email</label>
                    <input
                      type="email"
                      required
                      placeholder="procurement@company.com"
                      value={rfqForm.contactEmail}
                      onChange={(e) => setRfqForm({ ...rfqForm, contactEmail: e.target.value })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px', boxSizing: 'border-box' }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>
                    Technical Specifications / Quality Tolerances
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Specify material grade (e.g. 6061-T6 Aluminum), surface finish, tensile strength, or required test certs..."
                    value={rfqForm.notes}
                    onChange={(e) => setRfqForm({ ...rfqForm, notes: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px', boxSizing: 'border-box' }}
                  />
                </div>

                <button
                  type="submit"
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
                    boxShadow: '0 4px 14px rgba(234, 88, 12, 0.25)',
                  }}
                >
                  Broadcast RFQ to Verified Tier-1 Manufacturers
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 7. RFQ Success Confirmation Modal */}
      <AnimatePresence>
        {rfqSuccessModalOpen && (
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
            onClick={() => setRfqSuccessModalOpen(false)}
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
                RFQ Transmitted to Sourcing Desks!
              </h3>
              <p style={{ fontSize: '13.5px', color: '#64748B', lineHeight: '1.6', margin: '0 0 20px 0' }}>
                Your procurement requisition reference <strong>KPL-RFQ-{Math.floor(100000 + Math.random() * 900000)}</strong> has been registered. Our regional sourcing specialists in Shanghai and Frankfurt are aggregating audited factory bids with certified AQL reports.
              </p>
              <button
                onClick={() => setRfqSuccessModalOpen(false)}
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
                Return to Procurement Hub
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 8. Shared Modal & Footer */}
      <TrackModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultType={modalType}
      />
      <Footer onNavigate={onNavigate} />
    </div>
  );
};

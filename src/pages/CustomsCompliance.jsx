import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { TrackModal } from '../components/common/TrackModal';
import {
  ShieldCheck,
  FileText,
  Calculator,
  Scale,
  Globe2,
  CheckCircle2,
  AlertTriangle,
  Building,
  HelpCircle,
  X,
  ArrowRight,
  Search,
  BookOpen,
  DollarSign,
  Landmark,
  BadgePercent,
  Sparkles,
  Layers,
  ChevronRight,
  ExternalLink,
} from 'lucide-react';

export const CustomsCompliance = ({ onNavigate }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('quote');

  // Interactive Modals State
  const [dutyModalOpen, setDutyModalOpen] = useState(false);
  const [incotermsModalOpen, setIncotermsModalOpen] = useState(false);
  const [selectedIncoterm, setSelectedIncoterm] = useState(null);

  // Duty Calculator State
  const [dutyForm, setDutyForm] = useState({
    origin: 'China (CN)',
    destination: 'United States (US)',
    hsCode: '8507.60 (Lithium-Ion Accumulators)',
    cifValueUsd: 45000,
    freightInsuranceUsd: 3200,
  });
  const [dutyResult, setDutyResult] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openModal = (type = 'quote') => {
    setModalType(type);
    setModalOpen(true);
  };

  // Compute Estimated Customs Duty & Landed Cost
  const handleCalculateDuty = (e) => {
    if (e) e.preventDefault();
    const value = Number(dutyForm.cifValueUsd) || 10000;
    const freight = Number(dutyForm.freightInsuranceUsd) || 0;
    const assessableValue = value + freight;

    // Tariff duty estimation based on destination & HS code
    let dutyRate = 0.034; // 3.4% base
    let vatRate = 0.0; // US sales tax at state level, EU VAT is 21%, India GST is 18%
    let mpfFee = 31.67; // US Merchandise Processing Fee minimum/ad valorem

    if (dutyForm.destination.includes('European Union') || dutyForm.destination.includes('Netherlands')) {
      dutyRate = 0.027;
      vatRate = 0.21;
      mpfFee = 45;
    } else if (dutyForm.destination.includes('India')) {
      dutyRate = 0.075;
      vatRate = 0.18; // IGST
      mpfFee = 15;
    } else if (dutyForm.destination.includes('United Kingdom')) {
      dutyRate = 0.025;
      vatRate = 0.20;
      mpfFee = 40;
    }

    const calculatedDuty = Math.round(assessableValue * dutyRate);
    const calculatedVat = Math.round((assessableValue + calculatedDuty) * vatRate);
    const totalLandedCost = assessableValue + calculatedDuty + calculatedVat + mpfFee;

    setDutyResult({
      assessableValue,
      dutyRatePercent: (dutyRate * 100).toFixed(1),
      calculatedDuty,
      vatRatePercent: (vatRate * 100).toFixed(1),
      calculatedVat,
      mpfFee,
      totalLandedCost,
      brokerageServiceFee: 175,
    });
  };

  // Incoterms 2020 Knowledge Matrix
  const incotermsList = [
    {
      code: 'EXW',
      name: 'Ex Works',
      category: 'Any Mode',
      buyerResponsibility: 'Maximum Buyer (All transport, export customs, freight & import duties)',
      sellerResponsibility: 'Minimum Seller (Make goods available at seller premises/factory)',
      riskTransfer: 'At seller factory or warehouse before loading',
      summary: 'Ideal for experienced international buyers with full freight control.',
    },
    {
      code: 'FOB',
      name: 'Free On Board',
      category: 'Sea & Inland Waterway',
      buyerResponsibility: 'Main ocean carriage, marine insurance, and import customs clearance',
      sellerResponsibility: 'Export customs clearance, inland transport, and loading onto vessel',
      riskTransfer: 'Once goods are safely loaded onboard the ocean vessel',
      summary: 'Standard global maritime commercial term for containerized trade.',
    },
    {
      code: 'CIF',
      name: 'Cost, Insurance & Freight',
      category: 'Sea & Inland Waterway',
      buyerResponsibility: 'Import customs clearance, port terminal handling, and inland delivery',
      sellerResponsibility: 'Export clearance, ocean freight, and minimum Institute Cargo Clause insurance',
      riskTransfer: 'Once goods are onboard the vessel (seller pays freight & insurance to port)',
      summary: 'Widely used in bulk commodities and bilateral container shipping.',
    },
    {
      code: 'DAP',
      name: 'Delivered at Place',
      category: 'Any Mode',
      buyerResponsibility: 'Import customs clearance, import tariffs, duties, and local taxes',
      sellerResponsibility: 'Door-to-door transport, export clearance, and transit risk to destination place',
      riskTransfer: 'When goods are placed at buyer disposal ready for unloading at destination',
      summary: 'Turnkey logistics delivery where buyer retains responsibility for sovereign taxes.',
    },
    {
      code: 'DDP',
      name: 'Delivered Duty Paid',
      category: 'Any Mode',
      buyerResponsibility: 'Unloading goods at destination premises',
      sellerResponsibility: 'Maximum Seller (All freight, insurance, export & import clearance, and sovereign duties)',
      riskTransfer: 'When goods arrive at named destination cleared for import and ready for unloading',
      summary: 'Seamless white-glove corporate delivery with zero friction for the consignee.',
    },
    {
      code: 'FCA',
      name: 'Free Carrier',
      category: 'Any Mode',
      buyerResponsibility: 'Main international freight, transit insurance, and import clearance',
      sellerResponsibility: 'Export customs clearance and delivery to carrier named by buyer',
      riskTransfer: 'Upon delivery to the named carrier terminal or carrier vehicle',
      summary: 'Modern multimodal replacement for FOB, recommended by ICC for container shipping.',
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
        onQuoteClick={() => setDutyModalOpen(true)}
        currentRoute="customs-compliance"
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
            <span>Enterprise Services</span>
            <span>/</span>
            <span style={{ color: '#FFB74D', fontWeight: '700' }}>Customs & Trade Compliance</span>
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
            <ShieldCheck size={14} strokeWidth={2.4} />
            <span>AEO-F & C-TPAT CERTIFIED BROKERAGE &bull; 200+ SOVEREIGN BORDERS</span>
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
            Zero-Friction Customs Brokerage. <br />
            <span style={{ color: '#FF8C00' }}>Flawless Sovereign Regulatory Compliance.</span>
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
            Navigate sovereign border friction with KPL’s authorized customs brokerage network. Featuring automated HS tariff classification, preferential Free Trade Agreement (FTA) origin auditing, bonded warehouse deferment, and expedited green-lane clearance across 200+ countries.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <button
              onClick={() => {
                handleCalculateDuty();
                setDutyModalOpen(true);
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
              <span>HS Code & Duty Estimator</span>
            </button>

            <button
              onClick={() => setIncotermsModalOpen(true)}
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
              <Scale size={16} strokeWidth={2.2} />
              <span>Incoterms 2020 Matrix</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Compliance Telemetry & Authority Certifications */}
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
            <div style={{ width: '38px', height: '38px', borderRadius: '8px', backgroundColor: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#059669' }}>
              <ShieldCheck size={20} />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>AEO-F Accredited</div>
              <div style={{ fontSize: '11px', color: '#64748B' }}>Authorized Economic Operator</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '8px', backgroundColor: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563EB' }}>
              <Landmark size={20} />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>99.8% Clearance</div>
              <div style={{ fontSize: '11px', color: '#64748B' }}>First-Pass Sovereign Clearance</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '8px', backgroundColor: '#FFF7ED', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#EA580C' }}>
              <BadgePercent size={20} />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>$42M Saved</div>
              <div style={{ fontSize: '11px', color: '#64748B' }}>FTA Duty Drawback Recovery</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '38px', height: '38px', borderRadius: '8px', backgroundColor: '#FAF5FF', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9333EA' }}>
              <Globe2 size={20} />
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: '800', color: '#0F172A' }}>200+ Borders</div>
              <div style={{ fontSize: '11px', color: '#64748B' }}>Electronic EDI Customs Integration</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Customs Clearance Capabilities Grid */}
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
            Enterprise Customs & Regulatory Services
          </h2>
          <p style={{ fontSize: '14.5px', color: '#64748B', margin: 0, lineHeight: '1.6' }}>
            Engineered to mitigate supply chain border bottlenecks, eliminate penalty exposure, and maximize bilateral trade treaty duty exemptions.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
          {[
            {
              title: 'Harmonized Tariff Classification & Advance Rulings',
              desc: 'Precise 6 to 10-digit HS code classification vetted by licensed customs attorneys. Binding Tariff Information (BTI) filings guaranteeing rate predictability.',
              icon: FileText,
              metrics: 'Zero Misclassification Audits',
            },
            {
              title: 'Free Trade Agreement (FTA) & Rules of Origin',
              desc: 'Automated origin verification and Certificate of Origin (Form A, EUR.1, USMCA) issuance. Unlock 0% to preferential concessional duty rates.',
              icon: BadgePercent,
              metrics: 'Up to 100% Tariff Exemption',
            },
            {
              title: 'Bonded Warehousing & Duty Deferment Programs',
              desc: 'Store inventory under bond without paying import customs or VAT until final domestic release. Re-export bonded goods with 100% tax mitigation.',
              icon: Building,
              metrics: 'Cash-Flow Optimization',
            },
            {
              title: 'Dual-Use & Export Control Sanctions Vetting',
              desc: 'Automated screening against denied parties, dual-use technology lists (EAR/ITAR), and international trade embargo registries.',
              icon: AlertTriangle,
              metrics: '100% Regulatory Immunity',
            },
            {
              title: 'Fast-Track Green Channel Clearance',
              desc: 'Leverage KPL’s Authorized Economic Operator Tier-3 credentials for pre-arrival clearance and electronic paperless cargo release within 60 minutes.',
              icon: Zap,
              metrics: '< 2 Hour Average Clearance',
            },
            {
              title: 'Customs Duty Drawback & Refund Recovery',
              desc: 'Recover up to 99% of import duties and taxes paid on imported components subsequently exported as manufactured finished products.',
              icon: DollarSign,
              metrics: 'Comprehensive Audit Claim',
            },
          ].map((srv, sIdx) => {
            const Icon = srv.icon;
            return (
              <div
                key={sIdx}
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
                  <div style={{ width: '42px', height: '42px', borderRadius: '10px', backgroundColor: '#FFF7ED', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#EA580C', marginBottom: '18px' }}>
                    <Icon size={20} />
                  </div>
                  <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0F172A', margin: '0 0 10px 0', lineHeight: '1.4' }}>
                    {srv.title}
                  </h3>
                  <p style={{ fontSize: '13.5px', color: '#475569', lineHeight: '1.6', margin: '0 0 20px 0' }}>
                    {srv.desc}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '16px', borderTop: '1px solid #F1F5F9' }}>
                  <span style={{ fontSize: '12px', fontWeight: '700', color: '#059669', backgroundColor: '#ECFDF5', padding: '3px 8px', borderRadius: '6px' }}>
                    {srv.metrics}
                  </span>
                  <button
                    onClick={() => openModal('quote')}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#EA580C',
                      fontSize: '12.5px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                    }}
                  >
                    <span>Inquire</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Incoterms 2020 Interactive Matrix Table */}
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
              International Chamber of Commerce (ICC) Reference
            </div>
            <h2 style={{ fontSize: '28px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
              Incoterms&reg; 2020 Allocation Matrix
            </h2>
          </div>
          <button
            onClick={() => setIncotermsModalOpen(true)}
            style={{
              padding: '9px 18px',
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
            <Scale size={15} />
            <span>Open Interactive Advisor</span>
          </button>
        </div>

        <div style={{ overflowX: 'auto', borderRadius: '12px', border: '1px solid #E2E8F0', backgroundColor: '#FFFFFF', boxShadow: '0 4px 16px rgba(15, 23, 42, 0.04)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
            <thead>
              <tr style={{ backgroundColor: '#F8FAFC', borderBottom: '1px solid #E2E8F0' }}>
                <th style={{ padding: '14px 18px', fontSize: '12px', fontWeight: '800', color: '#475569' }}>Incoterm</th>
                <th style={{ padding: '14px 18px', fontSize: '12px', fontWeight: '800', color: '#475569' }}>Applicable Mode</th>
                <th style={{ padding: '14px 18px', fontSize: '12px', fontWeight: '800', color: '#475569' }}>Risk Transfer Point</th>
                <th style={{ padding: '14px 18px', fontSize: '12px', fontWeight: '800', color: '#475569' }}>Buyer Responsibility</th>
                <th style={{ padding: '14px 18px', fontSize: '12px', fontWeight: '800', color: '#475569' }}>Seller Responsibility</th>
              </tr>
            </thead>
            <tbody>
              {incotermsList.map((item, idx) => (
                <tr
                  key={item.code}
                  style={{
                    borderBottom: idx === incotermsList.length - 1 ? 'none' : '1px solid #F1F5F9',
                    backgroundColor: idx % 2 === 0 ? '#FFFFFF' : '#FCFDFE',
                  }}
                >
                  <td style={{ padding: '14px 18px' }}>
                    <span style={{ fontSize: '14px', fontWeight: '800', color: '#EA580C' }}>{item.code}</span>
                    <div style={{ fontSize: '12px', color: '#64748B' }}>{item.name}</div>
                  </td>
                  <td style={{ padding: '14px 18px', fontSize: '12.5px', color: '#334155' }}>{item.category}</td>
                  <td style={{ padding: '14px 18px', fontSize: '12.5px', color: '#2563EB', fontWeight: '600' }}>{item.riskTransfer}</td>
                  <td style={{ padding: '14px 18px', fontSize: '12px', color: '#475569' }}>{item.buyerResponsibility}</td>
                  <td style={{ padding: '14px 18px', fontSize: '12px', color: '#475569' }}>{item.sellerResponsibility}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. MODERN INTERACTIVE MODAL: HS Code & Customs Duty Calculator */}
      <AnimatePresence>
        {dutyModalOpen && (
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
            onClick={() => setDutyModalOpen(false)}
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
                  <Calculator size={20} color="#EA580C" />
                  <h3 style={{ fontSize: '17px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
                    Interactive HS Code & Import Duty Engine
                  </h3>
                </div>
                <button onClick={() => setDutyModalOpen(false)} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer' }}>
                  <X size={18} />
                </button>
              </div>

              <div style={{ padding: '24px', overflowY: 'auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '14px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>Exporting Country of Origin</label>
                    <select
                      value={dutyForm.origin}
                      onChange={(e) => setDutyForm({ ...dutyForm, origin: e.target.value })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px' }}
                    >
                      <option value="China (CN)">China (CN)</option>
                      <option value="India (IN)">India (IN)</option>
                      <option value="Vietnam (VN)">Vietnam (VN)</option>
                      <option value="Germany (DE)">Germany (DE)</option>
                      <option value="United States (US)">United States (US)</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>Importing Destination Country</label>
                    <select
                      value={dutyForm.destination}
                      onChange={(e) => setDutyForm({ ...dutyForm, destination: e.target.value })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px' }}
                    >
                      <option value="United States (US)">United States (US - CBP)</option>
                      <option value="Netherlands (EU)">Netherlands (EU Union Customs)</option>
                      <option value="United Kingdom (UK)">United Kingdom (HMRC)</option>
                      <option value="India (IN)">India (CBIC)</option>
                      <option value="United Arab Emirates (UAE)">United Arab Emirates (Dubai)</option>
                    </select>
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>
                    Harmonized System (HS) Code / Tariff Subheading
                  </label>
                  <select
                    value={dutyForm.hsCode}
                    onChange={(e) => setDutyForm({ ...dutyForm, hsCode: e.target.value })}
                    style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px' }}
                  >
                    <option value="8507.60 (Lithium-Ion Accumulators)">HS 8507.60 - Lithium-Ion Accumulators & Cells</option>
                    <option value="8471.30 (Portable Digital Computers)">HS 8471.30 - Laptops & Data Processing Machines</option>
                    <option value="6109.10 (Cotton T-Shirts & Apparel)">HS 6109.10 - Cotton Knitted Garments & Apparel</option>
                    <option value="3004.90 (Packaged Medicaments & Pharma)">HS 3004.90 - Formulated Pharmaceuticals</option>
                    <option value="8413.70 (Industrial Centrifugal Pumps)">HS 8413.70 - Heavy Industrial Centrifugal Pumps</option>
                    <option value="0901.21 (Roasted Coffee Beans)">HS 0901.21 - Roasted & Ground Specialty Coffee</option>
                  </select>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px', marginBottom: '20px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>Customs Value FOB (USD)</label>
                    <input
                      type="number"
                      value={dutyForm.cifValueUsd}
                      onChange={(e) => setDutyForm({ ...dutyForm, cifValueUsd: Number(e.target.value) })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px', boxSizing: 'border-box' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', fontWeight: '700', color: '#334155', marginBottom: '4px' }}>International Freight & Insurance (USD)</label>
                    <input
                      type="number"
                      value={dutyForm.freightInsuranceUsd}
                      onChange={(e) => setDutyForm({ ...dutyForm, freightInsuranceUsd: Number(e.target.value) })}
                      style={{ width: '100%', padding: '9px 12px', borderRadius: '6px', border: '1px solid #CBD5E1', fontSize: '13px', boxSizing: 'border-box' }}
                    />
                  </div>
                </div>

                <button
                  onClick={handleCalculateDuty}
                  style={{
                    width: '100%',
                    padding: '11px',
                    borderRadius: '8px',
                    backgroundColor: '#EA580C',
                    color: '#FFFFFF',
                    border: 'none',
                    fontSize: '13.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    marginBottom: '18px',
                  }}
                >
                  Estimate Landed Customs Tariffs
                </button>

                {dutyResult && (
                  <div style={{ backgroundColor: '#F8FAFC', borderRadius: '12px', padding: '18px', border: '1px solid #E2E8F0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                      <span style={{ fontSize: '12px', color: '#64748B' }}>Assessable CIF Base:</span>
                      <span style={{ fontSize: '13px', fontWeight: '700', color: '#0F172A' }}>${dutyResult.assessableValue.toLocaleString()} USD</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span style={{ fontSize: '12px', color: '#64748B' }}>Basic Customs Duty ({dutyResult.dutyRatePercent}%):</span>
                      <span style={{ fontSize: '13px', fontWeight: '700', color: '#EA580C' }}>+${dutyResult.calculatedDuty.toLocaleString()} USD</span>
                    </div>
                    {Number(dutyResult.vatRatePercent) > 0 && (
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ fontSize: '12px', color: '#64748B' }}>Import VAT / GST ({dutyResult.vatRatePercent}%):</span>
                        <span style={{ fontSize: '13px', fontWeight: '700', color: '#2563EB' }}>+${dutyResult.calculatedVat.toLocaleString()} USD</span>
                      </div>
                    )}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                      <span style={{ fontSize: '12px', color: '#64748B' }}>Merchandise Processing Fee:</span>
                      <span style={{ fontSize: '13px', fontWeight: '600', color: '#0F172A' }}>+${dutyResult.mpfFee} USD</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: '1.5px solid #CBD5E1' }}>
                      <span style={{ fontSize: '14px', fontWeight: '800', color: '#0F172A' }}>Estimated Total Landed Cost:</span>
                      <span style={{ fontSize: '20px', fontWeight: '900', color: '#16A34A' }}>${dutyResult.totalLandedCost.toLocaleString()} USD</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 7. MODERN INTERACTIVE MODAL: Incoterms Advisor */}
      <AnimatePresence>
        {incotermsModalOpen && (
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
            onClick={() => setIncotermsModalOpen(false)}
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
                  <Scale size={20} color="#EA580C" />
                  <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A', margin: 0 }}>
                    Incoterms&reg; 2020 Commercial Rule Navigator
                  </h3>
                </div>
                <button onClick={() => setIncotermsModalOpen(false)} style={{ background: 'none', border: 'none', color: '#94A3B8', cursor: 'pointer' }}>
                  <X size={18} />
                </button>
              </div>

              <div style={{ padding: '24px', overflowY: 'auto' }}>
                <p style={{ fontSize: '13px', color: '#64748B', lineHeight: '1.6', margin: '0 0 16px 0' }}>
                  Click an Incoterm below to inspect exact commercial obligations, marine insurance requirements, and liability boundaries.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px', marginBottom: '20px' }}>
                  {incotermsList.map((ic) => (
                    <button
                      key={ic.code}
                      onClick={() => setSelectedIncoterm(ic)}
                      style={{
                        padding: '10px 14px',
                        borderRadius: '8px',
                        backgroundColor: selectedIncoterm?.code === ic.code ? '#FFF7ED' : '#F8FAFC',
                        border: selectedIncoterm?.code === ic.code ? '1.5px solid #EA580C' : '1px solid #E2E8F0',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <div style={{ fontSize: '14px', fontWeight: '800', color: selectedIncoterm?.code === ic.code ? '#EA580C' : '#0F172A' }}>
                        {ic.code}
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748B' }}>{ic.name}</div>
                    </button>
                  ))}
                </div>

                {selectedIncoterm && (
                  <div style={{ backgroundColor: '#F8FAFC', padding: '18px', borderRadius: '12px', border: '1px solid #E2E8F0' }}>
                    <div style={{ fontSize: '16px', fontWeight: '800', color: '#0F172A', marginBottom: '4px' }}>
                      {selectedIncoterm.code} &mdash; {selectedIncoterm.name}
                    </div>
                    <div style={{ fontSize: '12px', color: '#EA580C', fontWeight: '700', marginBottom: '12px' }}>
                      Category: {selectedIncoterm.category}
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12.5px', color: '#334155' }}>
                      <div><strong>Risk Transfer:</strong> {selectedIncoterm.riskTransfer}</div>
                      <div><strong>Seller Responsibility:</strong> {selectedIncoterm.sellerResponsibility}</div>
                      <div><strong>Buyer Responsibility:</strong> {selectedIncoterm.buyerResponsibility}</div>
                      <div><strong>Commercial Summary:</strong> {selectedIncoterm.summary}</div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 8. Shared Track / Quote Modal */}
      <TrackModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultType={modalType}
      />

      {/* 9. Footer */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
};

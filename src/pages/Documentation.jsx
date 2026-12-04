import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { TrackModal } from '../components/common/TrackModal';
import {
  FileText,
  FileCheck2,
  CheckCircle2,
  Download,
  Search,
  BookOpen,
  ShieldCheck,
  Building,
  ArrowRight,
  ChevronRight,
  Sparkles,
  Layers,
  X,
  Send,
  Calculator,
  Sliders,
  AlertCircle,
  FileSpreadsheet,
  Printer,
  Scale,
  Award,
} from 'lucide-react';

export const Documentation = ({ onNavigate }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('quote');

  // Interactive Modern Modals State
  const [generatorModalOpen, setGeneratorModalOpen] = useState(false);
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [generatorSuccessModalOpen, setGeneratorSuccessModalOpen] = useState(false);

  // Document Generator State
  const [invoiceForm, setInvoiceForm] = useState({
    invoiceNumber: 'KPL-EXP-2026-8819',
    shipperName: 'Global Exim Logistics Corp',
    shipperAddress: 'Suite 400, Marina Bay Financial Tower, Singapore',
    consigneeName: 'Apex Industrial Distributing LLC',
    consigneeAddress: '900 Logistics Blvd, Rotterdam, Netherlands',
    incoterm: 'CIF Rotterdam',
    currency: 'USD',
    itemDescription: 'High-Efficiency Monocrystalline Solar Inverter Assemblies',
    hsCode: '8504.40.95',
    quantity: 250,
    unitPriceUsd: 420.00,
    freightChargesUsd: 3500.00,
    insuranceUsd: 450.00,
  });

  // Compliance Audit Checklist State
  const [auditItems, setAuditItems] = useState([
    { id: 'consignee', label: 'Consignee details match Letter of Credit (L/C) exactly', checked: true },
    { id: 'hscode', label: '6-digit WCO Harmonized System (HS) code verified with destination tariff', checked: true },
    { id: 'weights', label: 'Gross weight & tare weight match SOLAS Verified Gross Mass (VGM)', checked: true },
    { id: 'origin', label: 'Certificate of Origin (COO) seals & authorized chamber signature validated', checked: false },
    { id: 'ispm15', label: 'Wooden pallets stamped with IPPC ISPM 15 heat treatment mark', checked: true },
    { id: 'incoterms', label: 'Incoterms 2020 named place matches ocean bill of lading port of discharge', checked: true },
  ]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openModal = (type = 'quote') => {
    setModalType(type);
    setModalOpen(true);
  };

  const toggleAuditItem = (id) => {
    setAuditItems(
      auditItems.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item))
    );
  };

  // Compute Invoice Totals
  const subtotal = invoiceForm.quantity * invoiceForm.unitPriceUsd;
  const grandTotal = subtotal + Number(invoiceForm.freightChargesUsd) + Number(invoiceForm.insuranceUsd);

  const handleGenerateInvoice = (e) => {
    if (e) e.preventDefault();
    setGeneratorModalOpen(false);
    setGeneratorSuccessModalOpen(true);
  };

  const documentCategories = [
    {
      id: 'bl',
      title: 'Ocean Bill of Lading (B/L)',
      code: 'B/L',
      type: 'Transport Title Document',
      description: 'The definitive contract of carriage and document of title enabling port release and cargo ownership transfer.',
      subtypes: ['Original Negotiable B/L', 'Express Sea Waybill', 'Telex / Surrender Release', 'FIATA Multimodal B/L'],
      sla: 'Issued within 24 hours of vessel departure',
    },
    {
      id: 'awb',
      title: 'Air Waybill (AWB)',
      code: 'e-AWB',
      type: 'Air Cargo Contract',
      description: 'Non-negotiable contract between shipper and airline operating under IATA e-freight standard protocol.',
      subtypes: ['Master Air Waybill (MAWB)', 'House Air Waybill (HAWB)', 'IATA e-AWB Electronic Manifest', 'Neutral AWB'],
      sla: 'Real-time electronic booking transmission',
    },
    {
      id: 'invoice',
      title: 'Commercial Invoice & Packing List',
      code: 'CI / PL',
      type: 'Fiscal & Valuation',
      description: 'Itemized invoice required by sovereign customs authorities for duty assessment and physical carton breakdown.',
      subtypes: ['Proforma Invoice', 'Commercial Landed Cost Invoice', 'Detailed CBM Packing List', 'Weight & Measurement Docket'],
      sla: 'Pre-vetted for zero customs tariff delays',
    },
    {
      id: 'coo',
      title: 'Certificate of Origin (COO)',
      code: 'COO',
      type: 'Preferential Tariff Exemption',
      description: 'Chamber of Commerce certified proof of manufacturing origin enabling zero or reduced import duties under FTAs.',
      subtypes: ['Non-Preferential Chamber COO', 'EUR.1 Movement Certificate', 'ASEAN Form D', 'USMCA Certification'],
      sla: 'Chamber attested & digitally authenticated',
    },
    {
      id: 'dgd',
      title: 'Dangerous Goods Declaration (DGD)',
      code: 'IMO / IATA',
      type: 'Hazardous Cargo Compliance',
      description: 'Mandatory technical declaration for IMO Classes 1-9 and lithium-ion batteries adhering to SOLAS and IMDG code.',
      subtypes: ['IMDG Ocean Multimodal DGD', 'IATA Shipper’s Declaration', 'MSDS / SDS 16-Section Dossier', 'UN Packaging Approval'],
      sla: 'Certified DG specialist inspection before acceptance',
    },
    {
      id: 'vgm',
      title: 'SOLAS Verified Gross Mass (VGM)',
      code: 'SOLAS VGM',
      type: 'Maritime Safety Requirement',
      description: 'Mandatory certified container weight declaration required under IMO SOLAS regulation prior to vessel stowage plan.',
      subtypes: ['Method 1: Calibrated Weighbridge', 'Method 2: Cargo + Tare Calculation', 'Electronic EDI Submission', 'Terminal Weight Receipt'],
      sla: 'Auto-submitted to carrier terminal EDI',
    },
  ];

  return (
    <div
      className="documentation-page-root"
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
        currentRoute="documentation"
        bgTheme="light"
        onNavigate={onNavigate}
      />

      <main>
        {/* =========================================================================
            1. HERO SECTION - INTERNATIONAL TRADE DOCUMENTATION
            ========================================================================= */}
        <section
          style={{
            position: 'relative',
            background: 'linear-gradient(135deg, #07152B 0%, #0E244C 55%, #153874 100%)',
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
              <span style={{ color: '#FED7AA', fontWeight: 600 }}>Documentation & Compliance</span>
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
                  International Trade{' '}
                  <span
                    style={{
                      background: 'linear-gradient(90deg, #F97316 0%, #FB923C 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Documentation & Regulatory Archive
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
                  Flawless trade paperwork eliminates 94% of customs port holds.
                  Access certified templates, automated Commercial Invoice & Packing List generators,
                  and bilateral Letter of Credit compliance audit checklists.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                  <button
                    onClick={() => setGeneratorModalOpen(true)}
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
                    <FileSpreadsheet size={18} />
                    Launch Commercial Invoice Generator
                  </button>

                  <button
                    onClick={() => setAuditModalOpen(true)}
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
                    Run Compliance Audit Checklist
                  </button>
                </div>
              </div>

              {/* Verified Regulatory Telemetry Card */}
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
                    Regulatory SLA
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>100% Zero-Error</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Letter of Credit Discrepancy Rate</div>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)' }} />
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>&lt; 24h Turnaround</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Original Ocean B/L Dispatch</div>
                  </div>
                  <div style={{ height: '1px', background: 'rgba(255, 255, 255, 0.08)' }} />
                  <div>
                    <div style={{ fontSize: '26px', fontWeight: 800, color: '#FFFFFF' }}>50+ FTAs</div>
                    <div style={{ fontSize: '13px', color: '#94A3B8' }}>Preferential COO Chambers Linked</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            2. SIX ESSENTIAL SHIPPING DOCUMENTS DIRECTORY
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
              <FileCheck2 size={14} />
              Sovereign Trade Standards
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
              Core International Cargo Documents
            </h2>
            <p style={{ fontSize: '16px', color: '#64748B', maxWidth: '720px', margin: '0 auto' }}>
              Standard operating definitions, international formats, and verification standards.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '24px',
            }}
          >
            {documentCategories.map((doc) => (
              <div
                key={doc.id}
                style={{
                  background: '#FFFFFF',
                  borderRadius: '14px',
                  border: '1px solid #E2E8F0',
                  padding: '28px 24px',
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
                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: '6px',
                      background: '#0A1E3F',
                      color: '#FED7AA',
                      fontSize: '12px',
                      fontWeight: 700,
                      letterSpacing: '0.04em',
                    }}
                  >
                    {doc.code}
                  </span>
                  <span style={{ fontSize: '12px', color: '#16A34A', fontWeight: 700 }}>
                    {doc.sla}
                  </span>
                </div>

                <h3 style={{ fontSize: '19px', fontWeight: 700, color: '#0A1E3F', marginBottom: '4px' }}>
                  {doc.title}
                </h3>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#EA580C', marginBottom: '12px' }}>
                  {doc.type}
                </div>
                <p style={{ fontSize: '13px', color: '#64748B', lineHeight: 1.5, marginBottom: '20px' }}>
                  {doc.description}
                </p>

                <div style={{ height: '1px', background: '#F1F5F9', marginBottom: '16px' }} />

                <div style={{ fontSize: '12px', fontWeight: 700, color: '#0A1E3F', marginBottom: '10px' }}>
                  Recognized Variants & Protocols:
                </div>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 24px 0', display: 'flex', flexDirection: 'column', gap: '8px', flexGrow: 1 }}>
                  {doc.subtypes.map((sub, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#334155' }}>
                      <CheckCircle2 size={14} color="#EA580C" />
                      <span>{sub}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setGeneratorModalOpen(true)}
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
                  Generate / Audit {doc.code} &rarr;
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================================
            3. LETTER OF CREDIT (L/C) ZERO-DISCREPANCY PROTOCOL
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
                  <Scale size={14} /> UCP 600 Banking Compliance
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
                  Zero-Discrepancy Letter of Credit Audit
                </h2>
                <p style={{ fontSize: '15px', color: '#475569', lineHeight: 1.6, marginBottom: '24px' }}>
                  A single typo on a bill of lading or certificate of origin can delay bank payment under a
                  Letter of Credit (L/C) by weeks and trigger costly discrepancy penalties. Our pre-submission
                  dossier review validates exact matches against your issuing bank credit terms.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
                  {[
                    'Full consistency between Commercial Invoice totals and L/C value limits',
                    'Clean On-Board ocean bill of lading endorsements matching UCP 600 Article 20',
                    'Authorized chamber authentication for preferential origin certifications',
                    'End-to-end alignment of packaging marks, gross weight, and container seals',
                  ].map((line, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: '#334155' }}>
                      <CheckCircle2 size={16} color="#16A34A" />
                      <span>{line}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setAuditModalOpen(true)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '14px 24px',
                    borderRadius: '8px',
                    background: '#0A1E3F',
                    color: '#FFFFFF',
                    fontSize: '15px',
                    fontWeight: 700,
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  <ShieldCheck size={18} color="#FED7AA" /> Run Interactive Pre-Shipment Audit
                </button>
              </div>

              {/* Document Audit Visual */}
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
                    Document Dossier Status
                  </span>
                  <span style={{ fontSize: '11px', background: '#16A34A', color: '#FFFFFF', padding: '2px 8px', borderRadius: '4px', fontWeight: 700 }}>
                    COMPLIANT
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                  {[
                    { doc: 'Master Ocean B/L', status: 'Clean On-Board Verified' },
                    { doc: 'Commercial Invoice', status: 'USD 105,000 CIF Matched' },
                    { doc: 'Packing List (24 CBM)', status: 'SOLAS VGM Reconciled' },
                    { doc: 'Chamber COO Form A', status: 'Digital QR Stamp Valid' },
                  ].map((row, i) => (
                    <div
                      key={i}
                      style={{
                        background: 'rgba(255, 255, 255, 0.05)',
                        padding: '12px 14px',
                        borderRadius: '8px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '13px',
                      }}
                    >
                      <span style={{ color: '#E2E8F0', fontWeight: 600 }}>{row.doc}</span>
                      <span style={{ color: '#86EFAC', fontSize: '12px' }}>{row.status}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setGeneratorModalOpen(true)}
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
                  }}
                >
                  Generate Clean Invoice Template &rarr;
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 4. Shared Footer */}
      <Footer onNavigate={onNavigate} />

      {/* =========================================================================
          MODAL 1: INTERACTIVE COMMERCIAL INVOICE GENERATOR
          ========================================================================= */}
      <AnimatePresence>
        {generatorModalOpen && (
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
              onClick={() => setGeneratorModalOpen(false)}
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
                maxWidth: '720px',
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
                    Commercial Invoice Generator
                  </h3>
                  <div style={{ fontSize: '12px', color: '#FED7AA' }}>
                    Customs-compliant valuation and itemized tariff schedule
                  </div>
                </div>
                <button
                  onClick={() => setGeneratorModalOpen(false)}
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

              <form onSubmit={handleGenerateInvoice} style={{ padding: '24px', overflowY: 'auto' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Invoice Number
                    </label>
                    <input
                      type="text"
                      value={invoiceForm.invoiceNumber}
                      onChange={(e) => setInvoiceForm({ ...invoiceForm, invoiceNumber: e.target.value })}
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
                      Incoterms 2020 Basis
                    </label>
                    <select
                      value={invoiceForm.incoterm}
                      onChange={(e) => setInvoiceForm({ ...invoiceForm, incoterm: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        border: '1px solid #CBD5E1',
                        fontSize: '14px',
                      }}
                    >
                      <option value="CIF Rotterdam">CIF (Cost, Insurance & Freight)</option>
                      <option value="FOB Shanghai">FOB (Free On Board)</option>
                      <option value="DDP Los Angeles">DDP (Delivered Duty Paid)</option>
                      <option value="CFR Hamburg">CFR (Cost and Freight)</option>
                    </select>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      Shipper / Exporter
                    </label>
                    <input
                      type="text"
                      value={invoiceForm.shipperName}
                      onChange={(e) => setInvoiceForm({ ...invoiceForm, shipperName: e.target.value })}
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
                      Consignee / Importer
                    </label>
                    <input
                      type="text"
                      value={invoiceForm.consigneeName}
                      onChange={(e) => setInvoiceForm({ ...invoiceForm, consigneeName: e.target.value })}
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
                    Item Description & Specification
                  </label>
                  <input
                    type="text"
                    value={invoiceForm.itemDescription}
                    onChange={(e) => setInvoiceForm({ ...invoiceForm, itemDescription: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: '1px solid #CBD5E1',
                      fontSize: '14px',
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px', marginBottom: '20px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0A1E3F', marginBottom: '6px' }}>
                      HS Tariff Code
                    </label>
                    <input
                      type="text"
                      value={invoiceForm.hsCode}
                      onChange={(e) => setInvoiceForm({ ...invoiceForm, hsCode: e.target.value })}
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
                      Quantity (Units)
                    </label>
                    <input
                      type="number"
                      value={invoiceForm.quantity}
                      onChange={(e) => setInvoiceForm({ ...invoiceForm, quantity: Number(e.target.value) })}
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
                      Unit Price (USD)
                    </label>
                    <input
                      type="number"
                      value={invoiceForm.unitPriceUsd}
                      onChange={(e) => setInvoiceForm({ ...invoiceForm, unitPriceUsd: Number(e.target.value) })}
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

                {/* Live Invoice Totals Banner */}
                <div
                  style={{
                    background: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    borderRadius: '12px',
                    padding: '16px 20px',
                    marginBottom: '22px',
                    fontSize: '13px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: '#64748B' }}>FOB Merchandise Subtotal:</span>
                    <strong style={{ color: '#0A1E3F' }}>${subtotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: '#64748B' }}>International Ocean/Air Freight:</span>
                    <strong style={{ color: '#0A1E3F' }}>${Number(invoiceForm.freightChargesUsd).toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <span style={{ color: '#64748B' }}>Marine Insurance (ICC-A):</span>
                    <strong style={{ color: '#0A1E3F' }}>${Number(invoiceForm.insuranceUsd).toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong>
                  </div>
                  <div style={{ height: '1px', background: '#E2E8F0', marginBottom: '10px' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px' }}>
                    <span style={{ fontWeight: 800, color: '#0A1E3F' }}>Total CIF Invoice Value:</span>
                    <strong style={{ fontWeight: 800, color: '#EA580C' }}>${grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })} USD</strong>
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
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                  }}
                >
                  <Printer size={18} /> Export Print-Ready Commercial Invoice
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 2: INTERACTIVE COMPLIANCE AUDIT CHECKLIST
          ========================================================================= */}
      <AnimatePresence>
        {auditModalOpen && (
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
              onClick={() => setAuditModalOpen(false)}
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
                    Pre-Shipment Compliance Audit
                  </h3>
                  <div style={{ fontSize: '12px', color: '#FED7AA' }}>
                    Zero-discrepancy checklist before cargo is dispatched to port
                  </div>
                </div>
                <button
                  onClick={() => setAuditModalOpen(false)}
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
                <p style={{ fontSize: '14px', color: '#64748B', marginBottom: '20px' }}>
                  Verify the following mandatory conditions to prevent customs demurrage, border holds, or banking Letter of Credit refusals:
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                  {auditItems.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => toggleAuditItem(item.id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '12px 14px',
                        borderRadius: '8px',
                        background: item.checked ? '#F0FDF4' : '#FFF7ED',
                        border: '1px solid',
                        borderColor: item.checked ? '#BBF7D0' : '#FED7AA',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={() => {}}
                        style={{ width: '18px', height: '18px', accentColor: '#16A34A', cursor: 'pointer' }}
                      />
                      <span style={{ fontSize: '13px', fontWeight: 600, color: item.checked ? '#166534' : '#9A3412' }}>
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    padding: '14px',
                    borderRadius: '8px',
                    background: auditItems.every((i) => i.checked) ? '#DCFCE7' : '#FEF3C7',
                    border: '1px solid',
                    borderColor: auditItems.every((i) => i.checked) ? '#86EFAC' : '#FDE68A',
                    color: auditItems.every((i) => i.checked) ? '#166534' : '#92400E',
                    fontSize: '13px',
                    marginBottom: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                  }}
                >
                  <CheckCircle2 size={18} />
                  <span>
                    {auditItems.every((i) => i.checked)
                      ? 'Dossier status: 100% Compliant. Safe for customs pre-declaration and banking presentation.'
                      : 'Attention: 1 or more checkpoints pending. Resolve before transmitting to port terminal.'}
                  </span>
                </div>

                <button
                  onClick={() => setAuditModalOpen(false)}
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
                  Confirm & Save Audit Record
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* =========================================================================
          MODAL 3: INVOICE EXPORT SUCCESS
          ========================================================================= */}
      <AnimatePresence>
        {generatorSuccessModalOpen && (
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
              onClick={() => setGeneratorSuccessModalOpen(false)}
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
                Commercial Invoice Prepared
              </h3>
              <p style={{ fontSize: '14px', color: '#64748B', lineHeight: 1.5, marginBottom: '20px' }}>
                Invoice <strong>#{invoiceForm.invoiceNumber}</strong> has been generated and validated
                under <strong>{invoiceForm.incoterm}</strong> valuation standards.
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
                <div><strong>Shipper:</strong> {invoiceForm.shipperName}</div>
                <div><strong>Consignee:</strong> {invoiceForm.consigneeName}</div>
                <div><strong>Total Landed Value:</strong> ${grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })} USD</div>
              </div>

              <button
                onClick={() => setGeneratorSuccessModalOpen(false)}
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
                Close & Return to Documentation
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

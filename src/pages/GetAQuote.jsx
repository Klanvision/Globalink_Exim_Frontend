import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe,
  ShieldCheck,
  Clock,
  Headphones,
  Package,
  User,
  Phone,
  Building,
  FileText,
  Mail,
  MapPin,
  Scale,
  Send,
  CheckCircle2,
  ChevronDown,
  Loader2,
  ArrowLeft,
  AlertCircle,
  X,
  PackageSearch,
  ClipboardCheck,
  Search,
  Check,
} from 'lucide-react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';

const DEPARTMENT_OPTIONS = [
  { value: 'Air Freight Solutions', label: 'Air Freight Solutions', sub: 'Express & Cargo' },
  { value: 'Ocean & Maritime Cargo', label: 'Ocean & Maritime Cargo', sub: 'FCL & LCL' },
  { value: 'Customs Clearance & Compliance', label: 'Customs Clearance & Compliance', sub: 'Trade Brokerage' },
  { value: 'Warehousing & 3PL Logistics', label: 'Warehousing & 3PL Logistics', sub: 'Storage & Fulfillment' },
  { value: 'Global Sourcing & Procurement', label: 'Global Sourcing & Procurement', sub: 'B2B Trade' },
  { value: 'Project Cargo & Breakbulk', label: 'Project Cargo & Breakbulk', sub: 'Heavy Lift' },
  { value: 'Enterprise Supply Chain', label: 'Enterprise Supply Chain', sub: 'End-to-End' },
];

const SHIPMENT_TYPE_OPTIONS = [
  { value: 'FCL - Full Container Load', label: 'FCL - Full Container Load', sub: '20ft / 40ft / 40HC' },
  { value: 'LCL - Less than Container Load', label: 'LCL - Less than Container Load', sub: 'Consolidated Cargo' },
  { value: 'Air Freight - Priority Express', label: 'Air Freight - Priority Express', sub: '1-3 Business Days' },
  { value: 'Air Freight - Standard Economy', label: 'Air Freight - Standard Economy', sub: '4-7 Days Scheduled' },
  { value: 'Breakbulk & Heavy Machinery', label: 'Breakbulk & Heavy Machinery', sub: 'Project Cargo' },
  { value: 'Reefer (Temperature-Controlled)', label: 'Reefer (Temperature-Controlled)', sub: 'Pharma & Perishables' },
  { value: 'Intermodal Rail & Road Freight', label: 'Intermodal Rail & Road Freight', sub: 'Cross-Border' },
  { value: 'Ro-Ro (Roll-on / Roll-off)', label: 'Ro-Ro (Roll-on / Roll-off)', sub: 'Vehicles & Rolling Stock' },
];

const COUNTRY_OPTIONS = [
  { value: 'United States', label: 'United States', flag: '🇺🇸', sub: 'USA' },
  { value: 'India', label: 'India', flag: '🇮🇳', sub: 'IN' },
  { value: 'China', label: 'China', flag: '🇨🇳', sub: 'CN' },
  { value: 'Singapore', label: 'Singapore', flag: '🇸🇬', sub: 'SG' },
  { value: 'United Arab Emirates', label: 'United Arab Emirates', flag: '🇦🇪', sub: 'UAE' },
  { value: 'Germany', label: 'Germany', flag: '🇩🇪', sub: 'DE' },
  { value: 'Netherlands', label: 'Netherlands', flag: '🇳🇱', sub: 'NL' },
  { value: 'United Kingdom', label: 'United Kingdom', flag: '🇬🇧', sub: 'UK' },
  { value: 'Japan', label: 'Japan', flag: '🇯🇵', sub: 'JP' },
  { value: 'South Korea', label: 'South Korea', flag: '🇰🇷', sub: 'KR' },
  { value: 'Vietnam', label: 'Vietnam', flag: '🇻🇳', sub: 'VN' },
  { value: 'Australia', label: 'Australia', flag: '🇦🇺', sub: 'AU' },
  { value: 'Canada', label: 'Canada', flag: '🇨🇦', sub: 'CA' },
  { value: 'Brazil', label: 'Brazil', flag: '🇧🇷', sub: 'BR' },
  { value: 'Saudi Arabia', label: 'Saudi Arabia', flag: '🇸🇦', sub: 'SA' },
  { value: 'South Africa', label: 'South Africa', flag: '🇿🇦', sub: 'ZA' },
  { value: 'Malaysia', label: 'Malaysia', flag: '🇲🇾', sub: 'MY' },
  { value: 'Thailand', label: 'Thailand', flag: '🇹🇭', sub: 'TH' },
  { value: 'Indonesia', label: 'Indonesia', flag: '🇮🇩', sub: 'ID' },
  { value: 'Turkey', label: 'Turkey', flag: '🇹🇷', sub: 'TR' },
  { value: 'France', label: 'France', flag: '🇫🇷', sub: 'FR' },
  { value: 'Italy', label: 'Italy', flag: '🇮🇹', sub: 'IT' },
  { value: 'Spain', label: 'Spain', flag: '🇪🇸', sub: 'ES' },
  { value: 'Belgium', label: 'Belgium', flag: '🇧🇪', sub: 'BE' },
  { value: 'Mexico', label: 'Mexico', flag: '🇲🇽', sub: 'MX' },
  { value: 'Poland', label: 'Poland', flag: '🇵🇱', sub: 'PL' },
  { value: 'Taiwan', label: 'Taiwan', flag: '🇹🇼', sub: 'TW' },
  { value: 'Egypt', label: 'Egypt', flag: '🇪🇬', sub: 'EG' },
  { value: 'Switzerland', label: 'Switzerland', flag: '🇨🇭', sub: 'CH' },
  { value: 'Sweden', label: 'Sweden', flag: '🇸🇪', sub: 'SE' },
];

/**
 * Interactive Form Field Icon with Spring Hover & Focus State
 */
const FormFieldIcon = ({ icon: Icon, isFocused = false }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.18, rotate: 6 }}
      whileTap={{ scale: 0.94 }}
      animate={
        isFocused
          ? {
              scale: 1.14,
              boxShadow:
                '0 0 0 3.5px rgba(255, 101, 0, 0.28), 0 4px 12px rgba(255, 101, 0, 0.22)',
              backgroundColor: '#FFE5CF',
            }
          : {
              scale: 1,
              boxShadow: '0 2px 6px rgba(255, 101, 0, 0.12)',
              backgroundColor: '#FFF7ED',
            }
      }
      transition={{ type: 'spring', stiffness: 450, damping: 20 }}
      style={{
        width: '32px',
        height: '32px',
        minWidth: '32px',
        borderRadius: '50%',
        border: '1.5px solid #FF8500',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        flexShrink: 0,
      }}
    >
      <motion.div
        animate={isFocused ? { scale: 1.1 } : { scale: 1 }}
        transition={{ duration: 0.2 }}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        <Icon size={15} color="#FF6500" strokeWidth={2.2} />
      </motion.div>
    </motion.div>
  );
};

/**
 * Animated Benefit Item with Unique Micro-Animations per Icon
 */
const BenefitItem = ({ benefit, index }) => {
  const IconComponent = benefit.icon;
  const [isHovered, setIsHovered] = useState(false);

  // Customized micro-animation per benefit icon type
  const getIconAnimation = () => {
    switch (benefit.title) {
      case 'Global Reach':
        return isHovered
          ? { rotate: 360, transition: { duration: 1.2, ease: 'easeInOut' } }
          : { rotate: 0 };
      case 'Secure & Reliable':
        return isHovered
          ? { scale: [1, 1.3, 1.08, 1.2], transition: { duration: 0.55 } }
          : { scale: 1 };
      case 'On-Time Delivery':
        return isHovered
          ? { rotate: 360, transition: { duration: 0.9, ease: 'easeInOut' } }
          : { rotate: 0 };
      case 'Dedicated Support':
        return isHovered
          ? {
              rotate: [-16, 16, -10, 10, -5, 5, 0],
              scale: 1.15,
              transition: { duration: 0.65 },
            }
          : { rotate: 0, scale: 1 };
      default:
        return isHovered ? { scale: 1.15 } : { scale: 1 };
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.1 + index * 0.08 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        cursor: 'pointer',
      }}
    >
      {/* Animated Circular Icon Container with Gentle Ambient Float + Hover Pulse */}
      <motion.div
        animate={{
          y: isHovered ? -3 : [0, -3.5, 0],
        }}
        whileHover={{
          scale: 1.12,
          boxShadow:
            '0 0 0 5.5px rgba(255, 229, 207, 0.85), 0 8px 22px rgba(255, 101, 0, 0.28)',
          backgroundColor: '#FFF7ED',
        }}
        whileTap={{ scale: 0.95 }}
        transition={{
          y: isHovered
            ? { duration: 0.25 }
            : {
                repeat: Infinity,
                duration: 3 + index * 0.4,
                ease: 'easeInOut',
              },
          scale: { type: 'spring', stiffness: 400, damping: 15 },
        }}
        style={{
          width: '46px',
          height: '46px',
          minWidth: '46px',
          borderRadius: '50%',
          background: '#FFFFFF',
          border: '1.5px solid #FF8500',
          boxShadow:
            '0 0 0 3.5px rgba(255, 229, 207, 0.55), 0 4px 14px rgba(255, 101, 0, 0.12)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'border-color 0.2s, background-color 0.2s',
        }}
      >
        <motion.div
          animate={getIconAnimation()}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <IconComponent size={22} color="#FF6500" strokeWidth={2.1} />
        </motion.div>
      </motion.div>

      {/* Text block */}
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <motion.div
          animate={{ color: isHovered ? '#FF6500' : '#171717' }}
          transition={{ duration: 0.2 }}
          style={{
            fontSize: '14.5px',
            fontWeight: '800',
            letterSpacing: '-0.1px',
            lineHeight: '1.2',
          }}
        >
          {benefit.title}
        </motion.div>
        <div
          style={{
            fontSize: '12px',
            fontWeight: '500',
            color: '#626A78',
            marginTop: '2px',
          }}
        >
          {benefit.subtitle}
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Premium Custom Dropdown Component
 * Features:
 * - Matching reference image dimensions & styling
 * - Smooth animated popup
 * - Built-in search for countries (Origin / Destination)
 * - Country flag emojis & category subtitles
 * - Click-outside dismissal
 * - Active checkmark indicator
 */
const CustomDropdown = ({
  label,
  required,
  icon: Icon,
  placeholder,
  value,
  options,
  onChange,
  error,
  isSearchable = false,
  isOpen,
  onToggle,
  onClose,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) setSearchQuery('');
  }, [isOpen]);

  const filteredOptions = options.filter((opt) => {
    const text = `${opt.label} ${opt.value} ${opt.sub || ''}`;
    return text.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div
      ref={dropdownRef}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        position: 'relative',
        zIndex: isOpen ? 50 : 1,
      }}
    >
      {/* Circular Animated Icon Container */}
      <FormFieldIcon icon={Icon} isFocused={isOpen} />

      {/* Field Input Wrapper */}
      <div style={{ flex: 1, minWidth: 0, position: 'relative' }}>
        <label
          style={{
            display: 'block',
            fontSize: '11px',
            fontWeight: '700',
            color: '#172B50',
            marginBottom: '3px',
          }}
        >
          {label} {required && <span style={{ color: '#FF6500' }}>*</span>}
        </label>

        {/* Custom Trigger */}
        <div
          onClick={onToggle}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onToggle();
            }
          }}
          style={{
            width: '100%',
            height: '33px',
            padding: '0 28px 0 10px',
            borderRadius: '8px',
            border: error
              ? '1.5px solid #EF4444'
              : isOpen
              ? '1.5px solid #FF6500'
              : '1px solid #E5EAF0',
            background: '#FFFFFF',
            fontSize: '11.5px',
            color: value ? '#171717' : '#94A3B8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
            boxSizing: 'border-box',
            boxShadow: isOpen ? '0 0 0 3px rgba(255, 101, 0, 0.12)' : 'none',
            transition: 'border-color 0.2s, box-shadow 0.2s',
            userSelect: 'none',
          }}
        >
          <span
            style={{
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontWeight: value ? '600' : '400',
            }}
          >
            {selectedOption?.flag && <span style={{ fontSize: '13px' }}>{selectedOption.flag}</span>}
            {selectedOption?.label || placeholder}
          </span>
          <ChevronDown
            size={13}
            color={isOpen ? '#FF6500' : '#626A78'}
            style={{
              position: 'absolute',
              right: '10px',
              top: '50%',
              transform: `translateY(-50%) ${isOpen ? 'rotate(180deg)' : 'rotate(0deg)'}`,
              transition: 'transform 0.2s ease',
              pointerEvents: 'none',
            }}
          />
        </div>

        {/* Floating Animated Popup Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                top: 'calc(100% + 4px)',
                left: 0,
                right: 0,
                minWidth: isSearchable ? '230px' : '100%',
                background: '#FFFFFF',
                borderRadius: '10px',
                border: '1.5px solid #FFD0A8',
                boxShadow: '0 12px 30px rgba(23, 43, 80, 0.16), 0 4px 12px rgba(255, 101, 0, 0.10)',
                zIndex: 99999,
                overflow: 'hidden',
              }}
            >
              {/* Search Bar for Searchable Dropdowns (Countries) */}
              {isSearchable && (
                <div
                  style={{
                    padding: '8px 10px',
                    borderBottom: '1px solid #F1F5F9',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: '#FAFAFA',
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  <Search size={13} color="#94A3B8" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search country..."
                    autoFocus
                    style={{
                      width: '100%',
                      border: 'none',
                      outline: 'none',
                      background: 'transparent',
                      fontSize: '11.5px',
                      color: '#171717',
                      fontFamily: 'var(--font-body)',
                    }}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      style={{
                        background: 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        padding: 0,
                        color: '#94A3B8',
                        display: 'flex',
                      }}
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>
              )}

              {/* Options List */}
              <div
                style={{
                  maxHeight: '190px',
                  overflowY: 'auto',
                  padding: '4px',
                }}
              >
                {filteredOptions.length === 0 ? (
                  <div
                    style={{
                      padding: '12px 10px',
                      fontSize: '11.5px',
                      color: '#94A3B8',
                      textAlign: 'center',
                    }}
                  >
                    No matches found
                  </div>
                ) : (
                  filteredOptions.map((opt, idx) => {
                    const isSelected = value === opt.value;

                    return (
                      <div
                        key={idx}
                        onClick={() => {
                          onChange(opt.value);
                          onClose();
                        }}
                        style={{
                          padding: '7px 10px',
                          borderRadius: '6px',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '8px',
                          fontSize: '11.5px',
                          color: isSelected ? '#FF6500' : '#171717',
                          fontWeight: isSelected ? '700' : '500',
                          background: isSelected ? '#FFF7ED' : 'transparent',
                          transition: 'background 0.15s, color 0.15s',
                        }}
                        onMouseEnter={(e) => {
                          if (!isSelected) {
                            e.currentTarget.style.background = '#FFF7ED';
                            e.currentTarget.style.color = '#FF6500';
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isSelected) {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = '#171717';
                          }
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', overflow: 'hidden' }}>
                          {opt.flag && <span style={{ fontSize: '13px' }}>{opt.flag}</span>}
                          <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {opt.label}
                          </span>
                          {opt.sub && (
                            <span style={{ fontSize: '10px', color: '#94A3B8', fontWeight: '400' }}>
                              ({opt.sub})
                            </span>
                          )}
                        </div>
                        {isSelected && <Check size={13} color="#FF6500" strokeWidth={2.5} />}
                      </div>
                    );
                  })
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export const GetAQuote = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    department: '',
    shipmentType: '',
    cargoDetails: '',
    workEmail: '',
    blReference: '',
    originCountry: '',
    destinationCountry: '',
    totalWeight: '',
  });

  const [activeDropdown, setActiveDropdown] = useState(null); // 'department' | 'shipmentType' | 'originCountry' | 'destinationCountry' | null
  const [focusedField, setFocusedField] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [quoteReferenceId, setQuoteReferenceId] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full Name is required';
    if (!formData.phone.trim()) errs.phone = 'Contact Phone is required';
    if (!formData.shipmentType) errs.shipmentType = 'Shipment Type is required';
    if (!formData.cargoDetails.trim()) errs.cargoDetails = 'Cargo Details are required';
    if (!formData.workEmail.trim()) {
      errs.workEmail = 'Work Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.workEmail.trim())) {
      errs.workEmail = 'Valid email is required';
    }
    if (!formData.originCountry) errs.originCountry = 'Origin Country is required';
    if (!formData.destinationCountry) errs.destinationCountry = 'Destination Country is required';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate enterprise quote calculation & submission
    setTimeout(() => {
      const randomNum = Math.floor(1000 + Math.random() * 9000);
      const ref = `GL-Q-${randomNum}-EXP`;
      setQuoteReferenceId(ref);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      phone: '',
      department: '',
      shipmentType: '',
      cargoDetails: '',
      workEmail: '',
      blReference: '',
      originCountry: '',
      destinationCountry: '',
      totalWeight: '',
    });
    setErrors({});
    setIsSubmitted(false);
    setActiveDropdown(null);
  };

  const benefits = [
    {
      title: 'Global Reach',
      subtitle: 'Worldwide Network',
      icon: Globe,
    },
    {
      title: 'Secure & Reliable',
      subtitle: 'Your Cargo, Our Priority',
      icon: ShieldCheck,
    },
    {
      title: 'On-Time Delivery',
      subtitle: 'Every Time',
      icon: Clock,
    },
    {
      title: 'Dedicated Support',
      subtitle: 'Always With You',
      icon: Headphones,
    },
  ];

  return (
    <div
      style={{
        width: '100%',
        minHeight: '100vh',
        background: '#FFFFFF',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: 'var(--font-body)',
        color: '#171717',
        overflowX: 'hidden',
      }}
    >
      {/* ── 1. Top Navigation Bar ── */}
      <Header
        onNavigate={onNavigate}
        currentRoute="get-a-quote"
        bgTheme="light"
        onQuoteClick={() => {}}
        onTrackClick={() => onNavigate && onNavigate('track-shipment')}
      />

      {/* ── 2. Background World Map Layer (Fits Section As-Is Without Zoom) ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '72px',
          left: 0,
          right: 0,
          bottom: '80px',
          pointerEvents: 'none',
          zIndex: 0,
          overflow: 'hidden',
        }}
      >
        <img
          src="/KPL_Background_Fitted.png"
          alt=""
          onError={(e) => {
            e.currentTarget.src = '/KPL_Background_4K.png';
          }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'fill',
            display: 'block',
            opacity: 0.95,
          }}
        />
      </div>

      {/* ── 3. Subtle International Shipping Route Curved Lines (SVG Overlay) ── */}
      <svg
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 0,
          opacity: 0.35,
        }}
      >
        <path
          d="M 120 380 Q 420 180 720 340 T 1320 280"
          fill="none"
          stroke="#FF8500"
          strokeWidth="1.5"
          strokeDasharray="5,6"
        />
        <path
          d="M 280 520 Q 560 380 940 460 T 1520 360"
          fill="none"
          stroke="#FF8500"
          strokeWidth="1.2"
          strokeDasharray="4,6"
        />
        <path
          d="M 60 440 Q 320 620 820 480 T 1420 540"
          fill="none"
          stroke="#FFB074"
          strokeWidth="1.2"
          strokeDasharray="3,7"
        />
      </svg>

      {/* ── 4. Main Hero Container ── */}
      <main
        style={{
          position: 'relative',
          zIndex: 1,
          flex: 1,
          width: '100%',
          maxWidth: '1260px',
          margin: '0 auto',
          padding: '36px 28px 72px 28px',
          boxSizing: 'border-box',
        }}
      >
        {/* Breadcrumb / Back Indicator */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '12.5px',
            color: '#626A78',
            marginBottom: '28px',
            fontWeight: '600',
          }}
        >
          <button
            onClick={() => onNavigate && onNavigate('home')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              background: 'transparent',
              border: 'none',
              color: '#FF6500',
              fontWeight: '700',
              cursor: 'pointer',
              padding: 0,
              fontSize: '12.5px',
            }}
          >
            <motion.span
              whileHover={{ x: -3 }}
              transition={{ type: 'spring', stiffness: 500 }}
              style={{ display: 'inline-flex', alignItems: 'center' }}
            >
              <ArrowLeft size={14} />
            </motion.span>
            Home
          </button>
          <span>/</span>
          <span style={{ color: '#172B50' }}>Get a Quote</span>
        </div>

        {/* ── Two-Column Main Stage ── */}
        <div
          className="quote-stage-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(310px, 360px) 1fr',
            gap: '46px',
            alignItems: 'center',
          }}
        >
          {/* ══════════════════════════════════════════════════════════════
              LEFT SECTION: Branding, Headline, Tagline & 4 Benefits
             ══════════════════════════════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            style={{ display: 'flex', flexDirection: 'column' }}
          >
            {/* Main Heading */}
            <h1
              style={{
                fontSize: 'clamp(24px, 2.6vw, 34px)',
                fontWeight: '900',
                letterSpacing: '-0.6px',
                lineHeight: '1.12',
                margin: '0 0 6px 0',
                fontFamily: 'var(--font-heading)',
              }}
            >
              <span style={{ color: '#171717' }}>Get a </span>
              <span style={{ color: '#FF6500' }}>Quote</span>
            </h1>

            {/* Subheading */}
            <h2
              style={{
                fontSize: 'clamp(13.5px, 1.1vw, 15px)',
                fontWeight: '700',
                color: '#171717',
                letterSpacing: '-0.2px',
                margin: '0 0 8px 0',
                fontFamily: 'var(--font-heading)',
              }}
            >
              Your Global Logistics Partner
            </h2>

            {/* Tagline */}
            <p
              style={{
                fontSize: '13.5px',
                color: '#626A78',
                fontWeight: '500',
                margin: '0 0 12px 0',
              }}
            >
              Ship Smarter. Trade Greater. Grow Globally.
            </p>

            {/* Thin Orange Horizontal Underline with subtle gradient */}
            <div
              style={{
                width: '135px',
                height: '3px',
                background: 'linear-gradient(90deg, #FF6500 0%, #FF8500 50%, #FFD0A8 100%)',
                borderRadius: '2px',
                marginBottom: '32px',
              }}
            />

            {/* 4 Logistics Benefits List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
              {benefits.map((b, idx) => (
                <BenefitItem key={idx} benefit={b} index={idx} />
              ))}
            </div>
          </motion.div>

          {/* ══════════════════════════════════════════════════════════════
              RIGHT SECTION: Request a Quote Form Card
             ══════════════════════════════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            style={{ position: 'relative', width: '100%' }}
          >
            {/* The Large Rounded Form Card */}
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: '24px',
                border: '1.5px solid #FFD0A8',
                boxShadow: '0 20px 50px rgba(255, 101, 0, 0.10), 0 4px 20px rgba(23, 43, 80, 0.04)',
                position: 'relative',
                padding: '36px 30px 24px 30px',
                boxSizing: 'border-box',
              }}
            >
              {/* Floating Form Header Pill overlapping the top edge (Fixed & Solidly Fitted, Zero Movement on Hover) */}
              <div
                style={{
                  position: 'absolute',
                  top: '-19px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'linear-gradient(100deg, #FF5A00 0%, #FF9800 100%)',
                  borderRadius: '999px',
                  padding: '8px 24px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  boxShadow: '0 6px 20px rgba(255, 90, 0, 0.35)',
                  whiteSpace: 'nowrap',
                  zIndex: 10,
                  cursor: 'default',
                  userSelect: 'none',
                }}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center' }}>
                  <Package size={17} color="#FFFFFF" strokeWidth={2.4} />
                </div>
                <span
                  style={{
                    fontSize: '14px',
                    fontWeight: '800',
                    color: '#FFFFFF',
                    letterSpacing: '-0.1px',
                  }}
                >
                  Request a Quote
                </span>
              </div>

              {/* Form Introduction */}
              <p
                style={{
                  textAlign: 'center',
                  color: '#172B50',
                  fontWeight: '700',
                  fontSize: '12.5px',
                  margin: '4px 0 20px 0',
                  lineHeight: '1.4',
                }}
              >
                Fill in the details below and our team will get back to you shortly.
              </p>

              {/* Form Element */}
              <form onSubmit={handleSubmit} noValidate>
                {/* 2-Column Fields Grid */}
                <div
                  className="quote-fields-grid"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: '14px 20px',
                  }}
                >
                  {/* ──────────────────────────────────────────────────────────
                      LEFT COLUMN (5 Fields)
                     ────────────────────────────────────────────────────────── */}

                  {/* Field 1: Full Name * */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <FormFieldIcon icon={User} isFocused={focusedField === 'fullName'} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '11px',
                          fontWeight: '700',
                          color: '#172B50',
                          marginBottom: '3px',
                        }}
                      >
                        Full Name <span style={{ color: '#FF6500' }}>*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        placeholder="Enter your full name"
                        style={{
                          width: '100%',
                          height: '33px',
                          padding: '0 10px',
                          borderRadius: '8px',
                          border: errors.fullName ? '1.5px solid #EF4444' : '1px solid #E5EAF0',
                          background: '#FFFFFF',
                          fontSize: '11.5px',
                          color: '#171717',
                          outline: 'none',
                          boxSizing: 'border-box',
                          fontFamily: 'var(--font-body)',
                          transition: 'border-color 0.2s, box-shadow 0.2s',
                        }}
                        onFocus={(e) => {
                          setFocusedField('fullName');
                          e.target.style.borderColor = '#FF6500';
                          e.target.style.boxShadow = '0 0 0 3px rgba(255, 101, 0, 0.12)';
                        }}
                        onBlur={(e) => {
                          setFocusedField(null);
                          e.target.style.borderColor = errors.fullName ? '#EF4444' : '#E5EAF0';
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                  </div>

                  {/* ──────────────────────────────────────────────────────────
                      RIGHT COLUMN - Field 1: Work Email Address *
                     ────────────────────────────────────────────────────────── */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <FormFieldIcon icon={Mail} isFocused={focusedField === 'workEmail'} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '11px',
                          fontWeight: '700',
                          color: '#172B50',
                          marginBottom: '3px',
                        }}
                      >
                        Work Email Address <span style={{ color: '#FF6500' }}>*</span>
                      </label>
                      <input
                        type="email"
                        value={formData.workEmail}
                        onChange={(e) => handleChange('workEmail', e.target.value)}
                        placeholder="name@company.com"
                        style={{
                          width: '100%',
                          height: '33px',
                          padding: '0 10px',
                          borderRadius: '8px',
                          border: errors.workEmail ? '1.5px solid #EF4444' : '1px solid #E5EAF0',
                          background: '#FFFFFF',
                          fontSize: '11.5px',
                          color: '#171717',
                          outline: 'none',
                          boxSizing: 'border-box',
                          fontFamily: 'var(--font-body)',
                          transition: 'border-color 0.2s, box-shadow 0.2s',
                        }}
                        onFocus={(e) => {
                          setFocusedField('workEmail');
                          e.target.style.borderColor = '#FF6500';
                          e.target.style.boxShadow = '0 0 0 3px rgba(255, 101, 0, 0.12)';
                        }}
                        onBlur={(e) => {
                          setFocusedField(null);
                          e.target.style.borderColor = errors.workEmail ? '#EF4444' : '#E5EAF0';
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                  </div>

                  {/* LEFT COLUMN - Field 2: Contact Phone / WhatsApp * */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <FormFieldIcon icon={Phone} isFocused={focusedField === 'phone'} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '11px',
                          fontWeight: '700',
                          color: '#172B50',
                          marginBottom: '3px',
                        }}
                      >
                        Contact Phone / WhatsApp <span style={{ color: '#FF6500' }}>*</span>
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="+91 98765 43210"
                        style={{
                          width: '100%',
                          height: '33px',
                          padding: '0 10px',
                          borderRadius: '8px',
                          border: errors.phone ? '1.5px solid #EF4444' : '1px solid #E5EAF0',
                          background: '#FFFFFF',
                          fontSize: '11.5px',
                          color: '#171717',
                          outline: 'none',
                          boxSizing: 'border-box',
                          fontFamily: 'var(--font-body)',
                          transition: 'border-color 0.2s, box-shadow 0.2s',
                        }}
                        onFocus={(e) => {
                          setFocusedField('phone');
                          e.target.style.borderColor = '#FF6500';
                          e.target.style.boxShadow = '0 0 0 3px rgba(255, 101, 0, 0.12)';
                        }}
                        onBlur={(e) => {
                          setFocusedField(null);
                          e.target.style.borderColor = errors.phone ? '#EF4444' : '#E5EAF0';
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                  </div>

                  {/* RIGHT COLUMN - Field 2: Shipment / B/L Reference (Optional) */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <FormFieldIcon icon={ClipboardCheck} isFocused={focusedField === 'blReference'} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '11px',
                          fontWeight: '700',
                          color: '#172B50',
                          marginBottom: '3px',
                        }}
                      >
                        Shipment / B/L Reference (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.blReference}
                        onChange={(e) => handleChange('blReference', e.target.value)}
                        placeholder="e.g. BL-12345 / CH-67894"
                        style={{
                          width: '100%',
                          height: '33px',
                          padding: '0 10px',
                          borderRadius: '8px',
                          border: '1px solid #E5EAF0',
                          background: '#FFFFFF',
                          fontSize: '11.5px',
                          color: '#171717',
                          outline: 'none',
                          boxSizing: 'border-box',
                          fontFamily: 'var(--font-body)',
                          transition: 'border-color 0.2s, box-shadow 0.2s',
                        }}
                        onFocus={(e) => {
                          setFocusedField('blReference');
                          e.target.style.borderColor = '#FF6500';
                          e.target.style.boxShadow = '0 0 0 3px rgba(255, 101, 0, 0.12)';
                        }}
                        onBlur={(e) => {
                          setFocusedField(null);
                          e.target.style.borderColor = '#E5EAF0';
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                  </div>

                  {/* LEFT COLUMN - Field 3: Department (CUSTOM LUXURY DROPDOWN) */}
                  <CustomDropdown
                    label="Department"
                    required={false}
                    icon={Building}
                    placeholder="Select Department"
                    value={formData.department}
                    options={DEPARTMENT_OPTIONS}
                    onChange={(val) => handleChange('department', val)}
                    error={errors.department}
                    isSearchable={false}
                    isOpen={activeDropdown === 'department'}
                    onToggle={() =>
                      setActiveDropdown(activeDropdown === 'department' ? null : 'department')
                    }
                    onClose={() => setActiveDropdown(null)}
                  />

                  {/* RIGHT COLUMN - Field 3: Origin (From) * (SEARCHABLE WITH FLAGS) */}
                  <CustomDropdown
                    label="Origin (From)"
                    required={true}
                    icon={MapPin}
                    placeholder="Select Origin Country"
                    value={formData.originCountry}
                    options={COUNTRY_OPTIONS}
                    onChange={(val) => handleChange('originCountry', val)}
                    error={errors.originCountry}
                    isSearchable={true}
                    isOpen={activeDropdown === 'originCountry'}
                    onToggle={() =>
                      setActiveDropdown(activeDropdown === 'originCountry' ? null : 'originCountry')
                    }
                    onClose={() => setActiveDropdown(null)}
                  />

                  {/* LEFT COLUMN - Field 4: Shipment Type * (CUSTOM LUXURY DROPDOWN) */}
                  <CustomDropdown
                    label="Shipment Type"
                    required={true}
                    icon={FileText}
                    placeholder="Select Shipment Type"
                    value={formData.shipmentType}
                    options={SHIPMENT_TYPE_OPTIONS}
                    onChange={(val) => handleChange('shipmentType', val)}
                    error={errors.shipmentType}
                    isSearchable={false}
                    isOpen={activeDropdown === 'shipmentType'}
                    onToggle={() =>
                      setActiveDropdown(activeDropdown === 'shipmentType' ? null : 'shipmentType')
                    }
                    onClose={() => setActiveDropdown(null)}
                  />

                  {/* RIGHT COLUMN - Field 4: Destination (To) * (SEARCHABLE WITH FLAGS) */}
                  <CustomDropdown
                    label="Destination (To)"
                    required={true}
                    icon={MapPin}
                    placeholder="Select Destination Country"
                    value={formData.destinationCountry}
                    options={COUNTRY_OPTIONS}
                    onChange={(val) => handleChange('destinationCountry', val)}
                    error={errors.destinationCountry}
                    isSearchable={true}
                    isOpen={activeDropdown === 'destinationCountry'}
                    onToggle={() =>
                      setActiveDropdown(activeDropdown === 'destinationCountry' ? null : 'destinationCountry')
                    }
                    onClose={() => setActiveDropdown(null)}
                  />

                  {/* LEFT COLUMN - Field 5: Cargo Details * */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <FormFieldIcon icon={PackageSearch} isFocused={focusedField === 'cargoDetails'} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '11px',
                          fontWeight: '700',
                          color: '#172B50',
                          marginBottom: '3px',
                        }}
                      >
                        Cargo Details <span style={{ color: '#FF6500' }}>*</span>
                      </label>
                      <input
                        type="text"
                        value={formData.cargoDetails}
                        onChange={(e) => handleChange('cargoDetails', e.target.value)}
                        placeholder="Describe your cargo (e.g., electronics, machinery)"
                        style={{
                          width: '100%',
                          height: '33px',
                          padding: '0 10px',
                          borderRadius: '8px',
                          border: errors.cargoDetails ? '1.5px solid #EF4444' : '1px solid #E5EAF0',
                          background: '#FFFFFF',
                          fontSize: '11.5px',
                          color: '#171717',
                          outline: 'none',
                          boxSizing: 'border-box',
                          fontFamily: 'var(--font-body)',
                          transition: 'border-color 0.2s, box-shadow 0.2s',
                        }}
                        onFocus={(e) => {
                          setFocusedField('cargoDetails');
                          e.target.style.borderColor = '#FF6500';
                          e.target.style.boxShadow = '0 0 0 3px rgba(255, 101, 0, 0.12)';
                        }}
                        onBlur={(e) => {
                          setFocusedField(null);
                          e.target.style.borderColor = errors.cargoDetails ? '#EF4444' : '#E5EAF0';
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                  </div>

                  {/* RIGHT COLUMN - Field 5: Total Weight (Optional) */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <FormFieldIcon icon={Scale} isFocused={focusedField === 'totalWeight'} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <label
                        style={{
                          display: 'block',
                          fontSize: '11px',
                          fontWeight: '700',
                          color: '#172B50',
                          marginBottom: '3px',
                        }}
                      >
                        Total Weight (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.totalWeight}
                        onChange={(e) => handleChange('totalWeight', e.target.value)}
                        placeholder="Enter weight (e.g., 500 kg)"
                        style={{
                          width: '100%',
                          height: '33px',
                          padding: '0 10px',
                          borderRadius: '8px',
                          border: '1px solid #E5EAF0',
                          background: '#FFFFFF',
                          fontSize: '11.5px',
                          color: '#171717',
                          outline: 'none',
                          boxSizing: 'border-box',
                          fontFamily: 'var(--font-body)',
                          transition: 'border-color 0.2s, box-shadow 0.2s',
                        }}
                        onFocus={(e) => {
                          setFocusedField('totalWeight');
                          e.target.style.borderColor = '#FF6500';
                          e.target.style.boxShadow = '0 0 0 3px rgba(255, 101, 0, 0.12)';
                        }}
                        onBlur={(e) => {
                          setFocusedField(null);
                          e.target.style.borderColor = '#E5EAF0';
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Validation Error Banner (if any) */}
                {Object.keys(errors).length > 0 && (
                  <div
                    style={{
                      marginTop: '14px',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      background: '#FEF2F2',
                      border: '1px solid #FECACA',
                      color: '#DC2626',
                      fontSize: '11.5px',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                    }}
                  >
                    <AlertCircle size={14} color="#DC2626" />
                    <span>Please complete all required fields marked with an asterisk (*).</span>
                  </div>
                )}

                {/* Submit Button */}
                <div style={{ textAlign: 'center', marginTop: '22px' }}>
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: isSubmitting ? 1 : 1.02, y: isSubmitting ? 0 : -2 }}
                    whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    style={{
                      width: '84%',
                      maxWidth: '440px',
                      height: '42px',
                      background: isSubmitting
                        ? '#94A3B8'
                        : 'linear-gradient(100deg, #FF5A00 0%, #FF9800 100%)',
                      color: '#FFFFFF',
                      borderRadius: '999px',
                      border: 'none',
                      fontSize: '13.5px',
                      fontWeight: '800',
                      letterSpacing: '-0.1px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      cursor: isSubmitting ? 'not-allowed' : 'pointer',
                      boxShadow: '0 8px 24px rgba(255, 90, 0, 0.32)',
                      fontFamily: 'var(--font-body)',
                      transition: 'background 0.25s, box-shadow 0.25s',
                    }}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Processing Quote Request...</span>
                      </>
                    ) : (
                      <>
                        <motion.span
                          animate={{ x: [0, 3, 0], y: [0, -1.5, 0] }}
                          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                          style={{ display: 'inline-flex', alignItems: 'center' }}
                        >
                          <Send size={15} color="#FFFFFF" strokeWidth={2.4} />
                        </motion.span>
                        <span>Submit Quote Request →</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </main>

      {/* ── 5. Success Confirmation Modal Overlay ── */}
      <AnimatePresence>
        {isSubmitted && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(15, 23, 42, 0.65)',
              backdropFilter: 'blur(6px)',
              zIndex: 999999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              style={{
                background: '#FFFFFF',
                borderRadius: '24px',
                border: '1.5px solid #FFD0A8',
                boxShadow: '0 24px 60px rgba(255, 101, 0, 0.25)',
                width: '100%',
                maxWidth: '520px',
                padding: '36px 32px',
                position: 'relative',
                textAlign: 'center',
              }}
            >
              <button
                onClick={handleReset}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: '#F1F5F9',
                  border: 'none',
                  borderRadius: '50%',
                  width: '32px',
                  height: '32px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#64748B',
                }}
              >
                <X size={16} />
              </button>

              <motion.div
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 350, damping: 18, delay: 0.15 }}
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                  boxShadow: '0 8px 24px rgba(16, 185, 129, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 18px auto',
                  color: '#FFFFFF',
                }}
              >
                <CheckCircle2 size={34} strokeWidth={2.4} />
              </motion.div>

              <h3
                style={{
                  fontSize: '22px',
                  fontWeight: '900',
                  color: '#172B50',
                  margin: '0 0 6px 0',
                  fontFamily: 'var(--font-heading)',
                }}
              >
                Quote Request Submitted!
              </h3>

              <p
                style={{
                  fontSize: '13.5px',
                  color: '#626A78',
                  lineHeight: '1.5',
                  margin: '0 0 18px 0',
                }}
              >
                Thank you, <strong style={{ color: '#171717' }}>{formData.fullName}</strong>. Our global logistics desk is analyzing your freight routing from{' '}
                <strong style={{ color: '#FF6500' }}>{formData.originCountry}</strong> to{' '}
                <strong style={{ color: '#FF6500' }}>{formData.destinationCountry}</strong>.
              </p>

              {/* Reference ID Card */}
              <div
                style={{
                  background: '#FFF7ED',
                  border: '1.5px dashed #FF8500',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  marginBottom: '20px',
                }}
              >
                <div style={{ fontSize: '11px', color: '#626A78', fontWeight: '700', textTransform: 'uppercase' }}>
                  Quote Reference Number
                </div>
                <div style={{ fontSize: '18px', fontWeight: '900', color: '#FF6500', letterSpacing: '0.5px', marginTop: '2px' }}>
                  {quoteReferenceId}
                </div>
                <div style={{ fontSize: '11.5px', color: '#626A78', marginTop: '4px' }}>
                  A confirmation email has been dispatched to <strong>{formData.workEmail}</strong>. Expected response time: <strong>Within 2 business hours</strong>.
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                <button
                  onClick={handleReset}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '999px',
                    background: '#F1F5F9',
                    border: '1px solid #CBD5E1',
                    color: '#334155',
                    fontSize: '12.5px',
                    fontWeight: '700',
                    cursor: 'pointer',
                  }}
                >
                  Submit Another Request
                </button>
                <button
                  onClick={() => onNavigate && onNavigate('home')}
                  style={{
                    padding: '10px 24px',
                    borderRadius: '999px',
                    background: 'linear-gradient(100deg, #FF5A00 0%, #FF9800 100%)',
                    border: 'none',
                    color: '#FFFFFF',
                    fontSize: '12.5px',
                    fontWeight: '800',
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(255, 90, 0, 0.3)',
                  }}
                >
                  Return to Home
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── 6. Global Link Standard Footer ── */}
      <Footer onNavigate={onNavigate} />

      {/* ── Responsive Styling via Style Tag ── */}
      <style>{`
        @media (max-width: 960px) {
          .quote-stage-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
        @media (max-width: 640px) {
          .quote-fields-grid {
            grid-template-columns: 1fr !important;
            gap: 12px !important;
          }
        }
      `}</style>
    </div>
  );
};

import {
  Package,
  Clock,
  Globe,
  DollarSign,
  CheckCircle2,
  ShieldCheck,
  Warehouse,
  RotateCcw,
  Store,
  Truck,
  Plane,
  Ship,
} from 'lucide-react';

export const ecommerceHeroStats = [
  {
    value: '99.4%',
    label: 'On-Time Doorstep SLA',
    sub: 'Tracked across 48M+ parcels',
    icon: CheckCircle2,
  },
  {
    value: '3 - 8 Days',
    label: 'Global Average Transit',
    sub: 'Factory direct to doorstep',
    icon: Clock,
  },
  {
    value: '$800',
    label: 'Section 321 Duty-Free',
    sub: 'Zero import tariff into US',
    icon: DollarSign,
  },
  {
    value: '180+',
    label: 'Countries Delivered',
    sub: 'Complete last-mile courier access',
    icon: Globe,
  },
];

export const ecomOriginCountries = [
  { code: 'CN', name: 'China (Shenzhen / Yiwu / Ningbo / Guangzhou)', flag: '🇨🇳' },
  { code: 'IN', name: 'India (Delhi NCR / Mumbai / Tirupur / Bengaluru)', flag: '🇮🇳' },
  { code: 'VN', name: 'Vietnam (Ho Chi Minh City / Haiphong / Hanoi)', flag: '🇻🇳' },
  { code: 'TH', name: 'Thailand (Bangkok / Laem Chabang)', flag: '🇹🇭' },
  { code: 'TR', name: 'Turkey (Istanbul / Bursa / Izmir)', flag: '🇹🇷' },
  { code: 'MX', name: 'Mexico (Tijuana / Monterrey / Guadalajara)', flag: '🇲🇽' },
];

export const ecomDestinationCountries = [
  { code: 'US', name: 'United States', flag: '🇺🇸', deMinimis: '$800 Section 321', courier: 'USPS / FedEx Ground' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧', deMinimis: '£135 VAT Reg', courier: 'Royal Mail 24/48 / Evri' },
  { code: 'DE', name: 'Germany & EU', flag: '🇩🇪', deMinimis: '€150 IOSS Scheme', courier: 'DHL Paket / Hermes' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦', deMinimis: 'CAD $20 Postal', courier: 'Canada Post / Purolator' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺', deMinimis: 'AUD $1,000 Low Value', courier: 'Australia Post / Aramex' },
  { code: 'AE', name: 'United Arab Emirates', flag: '🇦🇪', deMinimis: 'AED 300 Customs Gate', courier: 'SMSA / Fetchr / DHL' },
  { code: 'SA', name: 'Saudi Arabia', flag: '🇸🇦', deMinimis: 'SAR 1,000 ZATCA Clean', courier: 'SPL / Aramex' },
];

export const ecomServiceTiers = [
  {
    id: 'postal-injection',
    name: 'Direct Postal Injection',
    badge: 'Most Popular',
    badgeBg: 'rgba(234, 88, 12, 0.1)',
    badgeColor: '#EA580C',
    transitDays: '6 - 9 Business Days',
    baseRate500g: '$4.85',
    baseRate1kg: '$7.40',
    baseRate2kg: '$12.20',
    baseRate5kg: '$24.50',
    features: [
      'Last-mile USPS/Royal Mail injection',
      'Pre-cleared customs clearance',
      'End-to-end milestone tracking',
      '99.4% on-time delivery SLA',
    ],
  },
  {
    id: 'express-air',
    name: 'Dedicated Air Express',
    badge: 'Fastest Transit',
    badgeBg: 'rgba(156, 39, 176, 0.1)',
    badgeColor: '#9C27B0',
    transitDays: '3 - 5 Business Days',
    baseRate500g: '$9.20',
    baseRate1kg: '$14.80',
    baseRate2kg: '$23.50',
    baseRate5kg: '$46.00',
    features: [
      'Guaranteed daily flight space',
      'Priority customs fast-track release',
      'Direct signature proof on delivery',
      'Full insurance included up to $500',
    ],
  },
  {
    id: 'sea-fulfillment',
    name: 'Consolidated Sea-to-Door',
    badge: 'Lowest Cost',
    badgeBg: 'rgba(2, 132, 199, 0.1)',
    badgeColor: '#0284C7',
    transitDays: '18 - 25 Business Days',
    baseRate500g: '$2.10',
    baseRate1kg: '$3.50',
    baseRate2kg: '$5.90',
    baseRate5kg: '$11.80',
    features: [
      'Weekly ocean LCL consolidation',
      'Direct pallet de-vanning & sorting',
      'Amazon FBA & 3PL prep compliant',
      'Container milestone tracking via AIS',
    ],
  },
  {
    id: 'returns-management',
    name: 'Global Reverse & Returns',
    badge: 'Return Automation',
    badgeBg: 'rgba(16, 185, 129, 0.1)',
    badgeColor: '#10B981',
    transitDays: '4 - 7 Business Days',
    baseRate500g: '$3.90',
    baseRate1kg: '$5.80',
    baseRate2kg: '$9.40',
    baseRate5kg: '$18.20',
    features: [
      'Local return address in 18 countries',
      'Automated QA & grading inspection',
      'Restock & repackage in 48 hours',
      'Local liquidation or consolidated return',
    ],
  },
];

export const fulfillmentHubs = [
  {
    id: 'hub-lax',
    name: 'Los Angeles Gateway Hub (LAX-1)',
    location: 'Long Beach & Ontario, CA, USA',
    size: '250,000 sq ft',
    type: 'Bonded Air-Ocean Gateway Fulfillment',
    cutoff: 'Order Cutoff: 4:00 PM PST (Same-Day Dispatch)',
    coverage: 'Next-Day Ground to West Coast; 2-3 Days Continental US via FedEx / USPS.',
    certifications: 'C-TPAT Tier 3, TSA Secure Cargo, FDA Registered Food-Grade Facility',
    accent: '#EA580C',
  },
  {
    id: 'hub-rot',
    name: 'Rotterdam Euro-Hub (RTM-2)',
    location: 'Maasvlakte, Netherlands',
    size: '180,000 sq ft',
    type: 'European Central Cross-Dock & IOSS Facility',
    cutoff: 'Order Cutoff: 3:30 PM CET (Same-Day Dispatch)',
    coverage: '24-48 Hour Ground Injection across Germany, France, Benelux, and UK.',
    certifications: 'AEO-F Authorized Economic Operator, IOSS Fiscal Representation, ISO 9001',
    accent: '#9C27B0',
  },
  {
    id: 'hub-dxb',
    name: 'Dubai South Freezone Hub (DWC-1)',
    location: 'Al Maktoum Int Airport, Dubai, UAE',
    size: '120,000 sq ft',
    type: 'MENA Regional Re-Forwarding & Kitting Hub',
    cutoff: 'Order Cutoff: 5:00 PM GST (Same-Day Dispatch)',
    coverage: 'Same-day UAE distribution; 48-hour GCC overland delivery via DHL & Aramex.',
    certifications: 'Dubai Customs Smart Gate, DAFZA Certified, GCAA Approved Forwarder',
    accent: '#0284C7',
  },
  {
    id: 'hub-sin',
    name: 'Singapore Changi Channelling Hub (SIN-3)',
    location: 'Airport Logistics Park (ALPS), Singapore',
    size: '140,000 sq ft',
    type: 'ASEAN Cross-Border Direct Injection Hub',
    cutoff: 'Order Cutoff: 4:30 PM SGT (Same-Day Dispatch)',
    coverage: '2-3 Day Door-to-Door to Malaysia, Indonesia, Thailand, Philippines, Australia.',
    certifications: 'STP-Plus Secure Trade Partnership, Zero-GST Bonded Facility, TAPA-A',
    accent: '#10B981',
  },
];

export const ecommercePillars = [
  {
    id: 'pillar-1',
    title: 'Direct Factory-to-Consumer (F2C)',
    tagline: 'Skip intermediary distributors and ship parcel-level packages straight from production lines to worldwide doorsteps.',
    accent: '#EA580C',
    icon: Package,
    features: [
      'Automated packing slip and shipping label generation',
      'Customized branded unboxing tape and insert cards',
      'High-speed digital weight check scan at origin sorting',
      'Direct carrier barcode injection printing',
    ],
  },
  {
    id: 'pillar-2',
    title: 'Smart Customs & IOSS Pre-Clearance',
    tagline: 'Frictionless international customs clearance under US Section 321 ($800) and EU IOSS with pre-paid taxes.',
    accent: '#9C27B0',
    icon: ShieldCheck,
    features: [
      'Automated HS code classification engine',
      'US Section 321 Type 86 digital automated filing',
      'EU IOSS VAT remittance and documentation support',
      'Zero surprise doorstep customs fees for buyers',
    ],
  },
  {
    id: 'pillar-3',
    title: 'Global Micro-Fulfillment & 3PL Network',
    tagline: 'Position inventory within hours of major urban consumers for ultra-fast 1-2 day regional delivery.',
    accent: '#0284C7',
    icon: Warehouse,
    features: [
      'Distributed multi-hub inventory allocation rules',
      'Bestseller demand forecasting sync across hubs',
      'Barcoded SKU lot & expiration date management',
      'Guaranteed same-day 4:00 PM order cutoff dispatch',
    ],
  },
  {
    id: 'pillar-4',
    title: 'End-to-End Reverse Logistics & Returns',
    tagline: 'Turn cross-border returns from a cost sink into a competitive customer retention advantage.',
    accent: '#10B981',
    icon: RotateCcw,
    features: [
      'Pre-printed domestic local return labels in 18 countries',
      'Automated QA grading and high-resolution inspection photos',
      'Instant customer refund trigger webhooks upon return scan',
      'Local liquidation, refurbishment or consolidated return',
    ],
  },
];

export const marketplaceIntegrations = [
  { name: 'Shopify', category: 'Direct App Store One-Click Sync', badge: 'Certified App' },
  { name: 'Amazon FBA / MCF', category: 'Prep, Label & Inbound Multi-Channel Fulfillment', badge: 'SPN Partner' },
  { name: 'TikTok Shop', category: 'Fast-Dispatch SLA & Live Tracking Webhooks', badge: 'Official Carrier' },
  { name: 'WooCommerce', category: 'REST API Order Fulfillment & Inventory Hook', badge: 'Verified Plugin' },
  { name: 'eBay Global Shipping', category: 'Global Cross-Border Tracking Integration', badge: 'Direct Carrier' },
  { name: 'Walmart Marketplace', category: '2-Day Delivery Badge Compliance Fulfillment', badge: 'Integrated' },
  { name: 'Magento / Adobe Commerce', category: 'Enterprise Headless Multi-Store Sync', badge: 'Enterprise API' },
  { name: 'Etsy International', category: 'Handcrafted & Small Business Global Mail', badge: 'Postal Partner' },
];

export const ecomFaqs = [
  {
    q: 'What is Section 321 customs clearance and how does it save costs for US-bound parcels?',
    a: 'Section 321 is a US statutory provision that allows shipments of up to $800 retail value per individual recipient per day to enter the United States duty-free and tax-free. Our automated customs engine files electronic Type 86 entries before flight landing, allowing rapid release without paying import tariffs.',
  },
  {
    q: 'How does KPL handle European IOSS (Import One-Stop Shop) VAT requirements?',
    a: 'For orders shipped into the European Union under €150, our system collects VAT at checkout via your shopping cart and transmits our EU fiscal representative IOSS number digitally. Parcels are cleared immediately at EU airports with zero VAT or collection surcharges for European buyers.',
  },
  {
    q: 'What platforms and ERPs can integrate directly with the KPL E-Commerce Logistics portal?',
    a: 'We provide pre-built integrations for Shopify, WooCommerce, Amazon, TikTok Shop, eBay, Walmart, and Magento. In addition, our RESTful Open API and webhooks enable seamless connection with custom ERPs like SAP, NetSuite, and Microsoft Dynamics within hours.',
  },
  {
    q: 'Can KPL manage returns, inspections, and re-labeling inside destination countries?',
    a: 'Yes. We maintain local return hubs in Los Angeles, Rotterdam, Dubai, London, and Sydney. When an end consumer returns an item, our facility tests and grades it, photographs the condition, updates your inventory dashboard, and either re-bags it for local resale or holds it for consolidated return.',
  },
  {
    q: 'What is the order cutoff time for same-day parcel dispatch across your regional fulfillment hubs?',
    a: 'For inventory stationed in our Los Angeles (LAX) hub, the cutoff is 4:00 PM PST. For Rotterdam (RTM), it is 3:30 PM CET, and for Dubai (DWC), it is 5:00 PM GST. Orders received prior to these cutoff times are picked, packed, and injected into courier linehauls the very same day.',
  },
];

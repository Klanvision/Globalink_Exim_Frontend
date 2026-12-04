import {
  Ship,
  Plane,
  Truck,
  Cpu,
  Radio,
  Globe,
  FileCheck2,
  Database,
  Layers,
  ShieldCheck,
  Zap,
} from 'lucide-react';

// Hero Bar KPI Metrics
export const portalHeroStats = [
  {
    value: '350+',
    label: 'Certified Ocean & Air Carriers',
    icon: Ship,
  },
  {
    value: '99.98%',
    label: 'Platform Availability & SLA',
    icon: Cpu,
  },
  {
    value: '1.2s',
    label: 'Live Telemetry Frequency',
    icon: Radio,
  },
  {
    value: '45,000+',
    label: 'Active TEU Containers In-Flight',
    icon: Globe,
  },
];

// Origin Ports & Inland Depots
export const availableOrigins = [
  { code: 'INNSA', name: 'Nhava Sheva (JNPT), Mumbai', flag: '🇮🇳' },
  { code: 'INMAA', name: 'Chennai Sea Port, India', flag: '🇮🇳' },
  { code: 'INMUN', name: 'Mundra Commercial Port, Gujarat', flag: '🇮🇳' },
  { code: 'SGSIN', name: 'Port of Singapore Transshipment Hub', flag: '🇸🇬' },
  { code: 'AEJEA', name: 'Jebel Ali Port, Dubai (UAE)', flag: '🇦🇪' },
  { code: 'CNSHA', name: 'Port of Shanghai Deepwater Gateway', flag: '🇨🇳' },
];

// Destination Ports & Continental Gateways
export const availableDestinations = [
  { code: 'NLRTM', name: 'Port of Rotterdam Gateway, Netherlands', flag: '🇳🇱' },
  { code: 'DEHAM', name: 'Port of Hamburg, Germany', flag: '🇩🇪' },
  { code: 'BEANR', name: 'Port of Antwerp-Bruges, Belgium', flag: '🇧🇪' },
  { code: 'GBFXT', name: 'Port of Felixstowe, United Kingdom', flag: '🇬🇧' },
  { code: 'USNYC', name: 'Port of New York & New Jersey, USA', flag: '🇺🇸' },
  { code: 'USLAX', name: 'Port of Los Angeles / Long Beach, USA', flag: '🇺🇸' },
];

// Mock Real-Time Carrier Spot Quotes
export const mockCarrierQuotes = [
  {
    id: 'quote-1',
    carrier: 'Maersk Line',
    logoText: 'MSK',
    badge: 'Direct Ocean Express',
    vesselService: 'ME1 / Europa Loop 4',
    routeType: 'Direct Nautical Transit',
    transitDays: '18 Days',
    reliability: '98.6%',
    departure: 'Wed, 26 Nov 2026',
    carbonCO2: '385 kg CO2 / TEU (-22%)',
    originalRate: '$1,850',
    rate: '$1,540',
  },
  {
    id: 'quote-2',
    carrier: 'CMA CGM',
    logoText: 'CMA',
    badge: 'Fastest Transit Priority',
    vesselService: 'EPIC Service / Falcon Line',
    routeType: 'Express Gateway Call',
    transitDays: '16 Days',
    reliability: '97.9%',
    departure: 'Fri, 28 Nov 2026',
    carbonCO2: '410 kg CO2 / TEU (-18%)',
    originalRate: '$1,920',
    rate: '$1,620',
  },
  {
    id: 'quote-3',
    carrier: 'Hapag-Lloyd',
    logoText: 'HAP',
    badge: 'Guaranteed Capacity Space',
    vesselService: 'IOS / Indian Ocean Express',
    routeType: 'Direct Terminal Berth',
    transitDays: '19 Days',
    reliability: '98.2%',
    departure: 'Mon, 01 Dec 2026',
    carbonCO2: '395 kg CO2 / TEU (-20%)',
    originalRate: '$1,780',
    rate: '$1,490',
  },
  {
    id: 'quote-4',
    carrier: 'MSC Mediterranean',
    logoText: 'MSC',
    badge: 'Best Commercial Value',
    vesselService: 'Himalaya Express Call',
    routeType: 'Single Feeder Relay',
    transitDays: '21 Days',
    reliability: '96.8%',
    departure: 'Thu, 04 Dec 2026',
    carbonCO2: '425 kg CO2 / TEU (-15%)',
    originalRate: '$1,650',
    rate: '$1,380',
  },
];

// Live Satellite Telemetry Shipments Feed
export const liveTelemetryShipments = [
  {
    id: 'GL-882104-FCL',
    status: 'In Transit',
    statusColor: '#16A34A',
    origin: 'Nhava Sheva (INNSA), India',
    destination: 'Rotterdam (NLRTM), Netherlands',
    carrier: 'Maersk Line',
    eta: '26 Nov 2026 (On Schedule)',
    mode: 'Ocean FCL 40ft High-Cube',
    vessel: 'Maersk Mc-Kinney Møller (IMO 9619907)',
    lastPing: 'Live Satellite AIS • 1.2s ago',
    progress: 68,
    coordinates: '14°21\'52"N, 58°19\'44"E',
    speed: '19.8 Knots (36.7 km/h)',
    temperature: '+3.8°C (Set Point: +4.0°C)',
    shock: '0.02G Peak',
    currentMilestone: 'Vessel navigating central Arabian Sea fairway, proceeding towards Bab-el-Mandeb Strait.',
    containerNo: 'MSKU-994821-4',
  },
  {
    id: 'GL-940321-AIR',
    status: 'Airborne Express',
    statusColor: '#0284C7',
    origin: 'Delhi IGI Cargo (DEL), India',
    destination: 'Frankfurt Airport (FRA), Germany',
    carrier: 'Lufthansa Cargo',
    eta: '19 Nov 2026 (Expedited)',
    mode: 'Air Freight Priority ULD',
    vessel: 'Boeing 777F (Flight LH8221)',
    lastPing: 'ADS-B Radar Ping • 800ms ago',
    progress: 84,
    coordinates: '38°45\'12"N, 27°11\'09"E',
    speed: '492 Knots (911 km/h)',
    temperature: '+18.2°C (Ambient Cabin Controlled)',
    shock: '0.01G Baseline',
    currentMilestone: 'Aircraft cruising at FL360 over Southeastern Europe on direct descent vector to Frankfurt.',
    containerNo: 'PMC-88319-LH',
  },
  {
    id: 'GL-774019-LCL',
    status: 'Customs Cleared',
    statusColor: '#EA580C',
    origin: 'Mundra Port (INMUN), India',
    destination: 'Hamburg Port (DEHAM), Germany',
    carrier: 'Hapag-Lloyd',
    eta: '29 Nov 2026 (Berthing Ready)',
    mode: 'Ocean LCL Consolidated CFS',
    vessel: 'Hamburg Express (IMO 9501332)',
    lastPing: 'Inland GPS Geo-Fence • 2s ago',
    progress: 42,
    coordinates: '21°18\'40"N, 64°52\'10"E',
    speed: '18.4 Knots (34.1 km/h)',
    temperature: '+21.5°C (Standard Dry Cargo)',
    shock: '0.04G Peak',
    currentMilestone: 'Container passed customs clearance at gateway terminal; vessel en route on scheduled nautical loop.',
    containerNo: 'HLXU-419082-9',
  },
];

// 4 Architectural Core Pillars
export const corePillars = [
  {
    id: 'multi-carrier',
    title: 'Multi-Carrier Booking Engine',
    tagline: 'Direct API booking across 350+ certified maritime and air carriers.',
    accent: '#EA580C',
    icon: Ship,
    features: [
      'Guaranteed container space allocations',
      'Automated bill of lading generation',
      'Instant spot & contracted rate comparison',
      'Multi-modal air, sea & rail routing',
    ],
  },
  {
    id: 'telemetry-radar',
    title: 'Live Satellite Telemetry Radar',
    tagline: '24/7 condition telemetry with temperature, shock, and GPS pings.',
    accent: '#0284C7',
    icon: Radio,
    features: [
      'Dual-band satellite AIS vessel tracking',
      'Reefer cold-chain internal temp monitoring',
      'Container seal breach and tamper alarms',
      'Dynamic AI-driven ETA recalculation',
    ],
  },
  {
    id: 'customs-clearance',
    title: 'Automated Customs Gateway',
    tagline: 'Paperless HS-code tariff verification and pre-arrival filings.',
    accent: '#059669',
    icon: FileCheck2,
    features: [
      'Automated Bill of Entry & Shipping Bill filing',
      'Real-time ICEGATE and single-window integration',
      'Duty & GST instant payment reconciliation',
      'Bonded warehouse authorization desk',
    ],
  },
  {
    id: 'enterprise-erp',
    title: 'Enterprise ERP Synchronization',
    tagline: 'Bi-directional connectors for SAP, Oracle, CargoWise, and WMS.',
    accent: '#7C3AED',
    icon: Database,
    features: [
      'Native RESTful API & Webhook streaming',
      'Standardized EDIFACT & ANSI X12 pipelines',
      'Purchase order automated line-item reconciliation',
      'Real-time multi-branch inventory visibility',
    ],
  },
];

// Enterprise ERP Integrations
export const platformIntegrations = [
  {
    name: 'SAP S/4HANA Supply Chain',
    type: 'Bi-Directional Order & Inventory Enterprise Synchronization',
    badge: 'Certified ERP',
  },
  {
    name: 'Oracle Transportation Management (OTM)',
    type: 'Automated Carrier Dispatch, Rate Tendering & Milestone Webhooks',
    badge: 'TMS Native',
  },
  {
    name: 'CargoWise One (WiseTech)',
    type: 'Direct Customs Clearing, e-AWB, and Sea Waybill Document Exchange',
    badge: 'Forwarding OS',
  },
  {
    name: 'Microsoft Dynamics 365 Supply Chain',
    type: 'Automated Purchase Order Line-Item Matching & Freight Audit',
    badge: 'Enterprise API',
  },
  {
    name: 'Salesforce Commerce & Service Cloud',
    type: 'Customer-Facing Real-Time Shipment Tracking & SLA Alerts',
    badge: 'CRM Webhooks',
  },
  {
    name: 'Universal RESTful APIs & EDIFACT / ANSI X12',
    type: 'High-Throughput Streaming Webhooks & Legacy Protocol Translators',
    badge: 'EDI 214/304/315',
  },
];

// FAQs for Shippers & Forwarders
export const portalFaqs = [
  {
    q: 'How does the Multi-Carrier Booking Engine secure guaranteed capacity?',
    a: 'Our Unified Digital Portal maintains direct API integrations with over 350 ocean shipping lines, air cargo carriers, and rail freight networks. Through pre-committed block space agreements (BSA) and automated spot-market allocation engines, your booked capacity is instantly registered and confirmed in the carrier’s core booking ledger with an official electronic booking confirmation note (BCN).',
  },
  {
    q: 'What sensor telematics are monitored on active container shipments?',
    a: 'Every equipped container transmits multi-sensor telemetry through dual-band satellite AIS and terrestrial cellular IoT transceivers. Monitored telematics include high-precision GPS coordinates, nautical cruising knots, ambient and internal container temperatures (vital for pharmaceutical and reefer cold chain freight), humidity percentages, G-force shock events (detecting rough sea transit or terminal crane impacts), and container door optical seal breach sensors.',
  },
  {
    q: 'Can the Unified Digital Portal integrate into our existing corporate ERP system?',
    a: 'Yes. The portal provides certified native connectors for leading enterprise ERP and TMS platforms including SAP S/4HANA, Oracle Transportation Management (OTM), CargoWise One, Microsoft Dynamics 365, and Blue Yonder. For bespoke in-house software, our engineering team supplies complete OpenAPI 3.0 documentation, secure OAuth2 credentials, and webhook endpoints supporting both JSON REST APIs and traditional EDI protocols (ANSI X12 204/214/304/315 and UN/EDIFACT).',
  },
  {
    q: 'Are quoted spot freight rates fully inclusive of surcharges and port terminal handling?',
    a: 'Yes. All carrier rates rendered in the real-time engine feature an itemized breakdown including Ocean/Air Base Freight, Bunker Adjustment Factor (BAF / IMO 2020), Low Sulphur Surcharge (LSS), Terminal Handling Charges (THC) at both origin and destination, Currency Adjustment Factors (CAF), and electronic documentation filing fees—ensuring 100% price transparency with zero hidden freight surprises.',
  },
  {
    q: 'How do automated customs filings work through the portal?',
    a: 'The portal is natively integrated with single-window customs systems including India’s ICEGATE, EU Customs Union Import Control System (ICS2), and US CBP Automated Commercial Environment (ACE). Documents uploaded or generated in the portal (Commercial Invoices, Packing Lists, Certificates of Origin) are parsed via optical OCR and verified against global Harmonized System (HS) tariff databases for automatic duty calculations and instant pre-arrival clearance.',
  },
];

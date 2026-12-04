import React, { useState } from 'react';
import {
  Ship,
  Plane,
  Train,
  Radio,
  Globe,
  Compass,
  Navigation,
  ShieldCheck,
  Zap,
  Layers,
  MapPin,
  CheckCircle2,
  Clock,
  ArrowRight,
  TrendingUp,
  X,
  Play,
  Pause,
  Plus,
  Minus,
  RotateCcw,
} from 'lucide-react';

export const RealtimeWorldNetworkMap = ({ onNavigate, onQuoteClick }) => {
  const [corridorMode, setCorridorMode] = useState('all'); // 'all', 'ocean', 'air', 'rail'
  const [mapTheme, setMapTheme] = useState('light'); // 'light', 'dark'
  const [activePort, setActivePort] = useState(null);
  const [activeVessel, setActiveVessel] = useState(null);
  const [isSimulationPaused, setIsSimulationPaused] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  // Exact geographic coordinates corresponding to the 1376 x 768 world network map
  const strategicPorts = [
    {
      id: 'sha',
      name: 'Shanghai (CNSHA)',
      country: 'China',
      region: 'asia',
      flag: '🇨🇳',
      x: 1070,
      y: 298,
      type: 'seaport',
      role: 'World #1 Container Megahub',
      activeVessels: 52,
      avgDwell: '11.4h',
      berths: '54 Deep-Water Berths',
      status: 'Normal Operations • Green Lane',
      topCargo: 'Electronics, Automotive, Solar Modules',
      nextDeparture: 'KPL Pacific Voyager (19:30 UTC)',
      major: true,
    },
    {
      id: 'sin',
      name: 'Singapore (SGSIN)',
      country: 'Singapore',
      region: 'asia',
      flag: '🇸🇬',
      x: 1026,
      y: 418,
      type: 'seaport',
      role: 'Global Transshipment Capital',
      activeVessels: 68,
      avgDwell: '8.2h',
      berths: '67 Automated Berths',
      status: '100% AIS Synchronized',
      topCargo: 'High-Tech Cargo, Pharmaceuticals, Marine Supplies',
      nextDeparture: 'KPL Horizon (21:00 UTC)',
      major: true,
    },
    {
      id: 'bom',
      name: 'Mumbai JNPT (INBOM)',
      country: 'India',
      region: 'asia',
      flag: '🇮🇳',
      x: 914,
      y: 356,
      type: 'seaport',
      role: 'South Asia Western Gateway',
      activeVessels: 32,
      avgDwell: '13.8h',
      berths: '28 Container Berths',
      status: 'Expedited Green Corridor Active',
      topCargo: 'Textiles, Engineering Goods, Chemicals',
      nextDeparture: 'KPL Indus Pride (18:15 UTC)',
      major: true,
    },
    {
      id: 'rtm',
      name: 'Rotterdam (NLRTM)',
      country: 'Netherlands',
      region: 'europe',
      flag: '🇳🇱',
      x: 645,
      y: 212,
      type: 'seaport',
      role: 'European Premier Deepwater Hub',
      activeVessels: 46,
      avgDwell: '12.1h',
      berths: '48 Electric Gantry Cranes',
      status: 'AEO Certified • Zero Dwell Clearance',
      topCargo: 'Perishables, Precision Tech, Industrial Parts',
      nextDeparture: 'KPL European Titan (14:45 UTC)',
      major: true,
    },
    {
      id: 'lax',
      name: 'Los Angeles / LB (USLAX)',
      country: 'United States',
      region: 'americas',
      flag: '🇺🇸',
      x: 226,
      y: 284,
      type: 'seaport',
      role: 'Transpacific Gateway to North America',
      activeVessels: 41,
      avgDwell: '15.9h',
      berths: '34 Deep-Draft Berths',
      status: 'Priority On-Dock Rail Allocated',
      topCargo: 'Consumer Electronics, Apparel, Retail Goods',
      nextDeparture: 'KPL Star Carrier (06:00 UTC)',
      major: true,
    },
    {
      id: 'nyc',
      name: 'New York / NJ (USNYC)',
      country: 'United States',
      region: 'americas',
      flag: '🇺🇸',
      x: 384,
      y: 260,
      type: 'seaport',
      role: 'North Atlantic Commerce Hub',
      activeVessels: 34,
      avgDwell: '12.8h',
      berths: '28 Deepwater Berths',
      status: 'Expedited CFS Lanes Online',
      topCargo: 'General Merchandise, Medical Equipment, Foodstuffs',
      nextDeparture: 'KPL Atlantic Voyager (22:30 UTC)',
      major: true,
    },
    {
      id: 'dxb',
      name: 'Dubai Jebel Ali (AEDXB)',
      country: 'UAE',
      region: 'middleEast',
      flag: '🇦🇪',
      x: 844,
      y: 326,
      type: 'multi',
      role: 'Middle East Sea-Air Megahub',
      activeVessels: 58,
      avgDwell: '7.5h',
      berths: '58 Multi-Modal Terminals',
      status: 'Sea-to-Air Express Under 4 Hours',
      topCargo: 'Express Air Cargo, Luxury Goods, Telecommunications',
      nextDeparture: 'KPL SkyCargo 704 (12:00 UTC)',
      major: true,
    },
    {
      id: 'tyo',
      name: 'Tokyo / Yokohama (JPTYO)',
      country: 'Japan',
      region: 'asia',
      flag: '🇯🇵',
      x: 1152,
      y: 288,
      type: 'multi',
      role: 'East Asia High-Tech Terminal',
      activeVessels: 29,
      avgDwell: '8.9h',
      berths: '24 Automated Berths',
      status: 'Just-In-Time Precision Docking',
      topCargo: 'Automotive Components, Robotics, Semiconductors',
      nextDeparture: 'KPL Nippon Express (04:00 UTC)',
      major: true,
    },
    {
      id: 'syd',
      name: 'Sydney Port Botany (AUSYD)',
      country: 'Australia',
      region: 'asia',
      flag: '🇦🇺',
      x: 1204,
      y: 564,
      type: 'seaport',
      role: 'Oceania Commercial Gateway',
      activeVessels: 21,
      avgDwell: '11.2h',
      berths: '16 Deep-Draft Berths',
      status: 'Biosecurity Clearance Synchronized',
      topCargo: 'Manufactured Goods, Consumer Products, Machinery',
      nextDeparture: 'KPL Pacific Pioneer (09:00 UTC)',
      major: true,
    },
    {
      id: 'ssz',
      name: 'Santos (BRSSZ)',
      country: 'Brazil',
      region: 'americas',
      flag: '🇧🇷',
      x: 478,
      y: 524,
      type: 'seaport',
      role: 'South American Premier Hub',
      activeVessels: 20,
      avgDwell: '17.8h',
      berths: '18 Container Berths',
      status: 'Bonded CFS Terminals Online',
      topCargo: 'Agricultural Produce, Raw Minerals, Coffee',
      nextDeparture: 'KPL Southern Cross (08:00 UTC)',
      major: true,
    },
    {
      id: 'cpt',
      name: 'Cape Town (ZACPT)',
      country: 'South Africa',
      region: 'middleEast',
      flag: '🇿🇦',
      x: 720,
      y: 558,
      type: 'seaport',
      role: 'Southern African Maritime Junction',
      activeVessels: 23,
      avgDwell: '16.5h',
      berths: '15 Container Terminals',
      status: 'Atlantic-Indian Ocean Link Active',
      topCargo: 'Automotive Parts, Wine & Produce, Ores',
      nextDeparture: 'KPL Africa Star (11:15 UTC)',
      major: true,
    },
  ];

  // Authentic Great-Circle trade routes precisely aligned with the golden arcs in world-network-map.jpg
  const tradeRoutes = [
    // 1. Trans-Continental North America
    {
      id: 'route-transamerica',
      type: 'rail',
      name: 'Trans-American Rail Landbridge',
      from: 'Los Angeles (USLAX)',
      to: 'New York (USNYC)',
      d: 'M 226 284 Q 305 240 384 260',
      color: '#10B981',
      width: 2.2,
      dur: '10s',
      vesselName: 'KPL BNSF Class-I Intermodal Express',
      vesselImo: 'INTERMODAL TRAIN #9240',
      vesselType: 'Double-Stack Bonded Container Rail Service',
      speed: '95 km/h',
      heading: 'Eastbound Transcontinental',
      progress: 'Crossed Midwest Hub • Zero Highway Congestion',
      eta: 'In 36 Hours (Door-to-Door)',
      connectedPorts: ['lax', 'nyc'],
    },
    // 2. North Atlantic Maritime Fast Lane
    {
      id: 'route-atlantic-sea',
      type: 'ocean',
      name: 'North Atlantic Commerce Trunk',
      from: 'New York (USNYC)',
      to: 'Rotterdam (NLRTM)',
      d: 'M 384 260 Q 510 180 645 212',
      color: '#EA580C',
      width: 2.6,
      dur: '14s',
      vesselName: 'KPL Atlantic Voyager',
      vesselImo: 'IMO 9851020',
      vesselType: 'Post-Panamax Ice-Classed Carrier (14,200 TEU)',
      speed: '20.1 Knots',
      heading: '068° ENE',
      progress: 'Mid-Atlantic Great Circle Passage',
      eta: 'In 28 Hours',
      connectedPorts: ['nyc', 'rtm'],
    },
    // 3. European Trunk to Middle East Gateway (Rotterdam to Dubai via Suez)
    {
      id: 'route-europe-dubai',
      type: 'ocean',
      name: 'Suez Gateway Maritime Highway',
      from: 'Rotterdam (NLRTM)',
      to: 'Dubai (AEDXB)',
      d: 'M 645 212 Q 740 220 844 326',
      color: '#0284C7',
      width: 2.6,
      dur: '16s',
      vesselName: 'KPL European Titan',
      vesselImo: 'IMO 9912044',
      vesselType: 'Megamax-24 Container Ship (24,000 TEU)',
      speed: '21.2 Knots',
      heading: '125° SE',
      progress: 'Strait of Gibraltar & Suez Verified',
      eta: 'In 42 Hours',
      connectedPorts: ['rtm', 'dxb'],
    },
    // 4. Arabian Gulf to Western India Corridor
    {
      id: 'route-dubai-mumbai',
      type: 'ocean',
      name: 'Arabian Sea High-Speed Shuttle',
      from: 'Dubai (AEDXB)',
      to: 'Mumbai (INBOM)',
      d: 'M 844 326 Q 875 310 914 356',
      color: '#EA580C',
      width: 2.4,
      dur: '9s',
      vesselName: 'KPL Gulf Pioneer',
      vesselImo: 'IMO 9825120',
      vesselType: 'Feedermax Fast Container Vessel (4,800 TEU)',
      speed: '19.4 Knots',
      heading: '110° ESE',
      progress: 'Gulf of Oman Approach Completed',
      eta: 'In 12 Hours',
      connectedPorts: ['dxb', 'bom'],
    },
    // 5. Bay of Bengal to Singapore Gateway
    {
      id: 'route-mumbai-singapore',
      type: 'ocean',
      name: 'Bay of Bengal Express Lane',
      from: 'Mumbai (INBOM)',
      to: 'Singapore (SGSIN)',
      d: 'M 914 356 Q 970 410 1026 418',
      color: '#0284C7',
      width: 2.4,
      dur: '12s',
      vesselName: 'KPL Bengal Trader',
      vesselImo: 'IMO 9892144',
      vesselType: 'Fully Cellular Container Carrier (9,200 TEU)',
      speed: '18.8 Knots',
      heading: '135° SE',
      progress: 'Malacca Strait Inbound Lane',
      eta: 'In 18 Hours',
      connectedPorts: ['bom', 'sin'],
    },
    // 6. Maritime Silk Road: Singapore to Shanghai
    {
      id: 'route-singapore-shanghai',
      type: 'ocean',
      name: 'South China Sea Core Corridor',
      from: 'Singapore (SGSIN)',
      to: 'Shanghai (CNSHA)',
      d: 'M 1026 418 Q 1060 360 1070 298',
      color: '#EA580C',
      width: 2.6,
      dur: '11s',
      vesselName: 'KPL Dragon Express',
      vesselImo: 'IMO 9743810',
      vesselType: 'Ultra Large Container Vessel (16,800 TEU)',
      speed: '20.6 Knots',
      heading: '025° NNE',
      progress: 'East China Sea Deepwater Channel',
      eta: 'In 14 Hours',
      connectedPorts: ['sin', 'sha'],
    },
    // 7. East Asia Express: Shanghai to Tokyo
    {
      id: 'route-shanghai-tokyo',
      type: 'air',
      name: 'Far East Priority Air-Sea Corridor',
      from: 'Shanghai (CNSHA)',
      to: 'Tokyo (JPTYO)',
      d: 'M 1070 298 Q 1110 270 1152 288',
      color: '#F59E0B',
      width: 2.2,
      dur: '7s',
      vesselName: 'KPL SkyCargo Flight 810 (Boeing 777F)',
      vesselImo: 'FLIGHT KPL-810',
      vesselType: 'Twin-Engine Cargo Jet (102 Tons Payload)',
      speed: '485 Knots',
      heading: 'FL340 (34,000 ft Cruise)',
      progress: 'Crossed Korean Strait Aviation Sector',
      eta: 'In 1h 45m',
      connectedPorts: ['sha', 'tyo'],
    },
    // 8. Transpacific South: Singapore to Sydney
    {
      id: 'route-singapore-sydney',
      type: 'ocean',
      name: 'Oceania Trans-Equatorial Corridor',
      from: 'Singapore (SGSIN)',
      to: 'Sydney (AUSYD)',
      d: 'M 1026 418 Q 1110 500 1204 564',
      color: '#0284C7',
      width: 2.2,
      dur: '14s',
      vesselName: 'KPL Southern Ocean',
      vesselImo: 'IMO 9874100',
      vesselType: 'Container Vessel (8,500 TEU)',
      speed: '18.2 Knots',
      heading: '145° SE',
      progress: 'Tasman Sea Crossing Verified',
      eta: 'In 32 Hours',
      connectedPorts: ['sin', 'syd'],
    },
    // 9. Pan-American North-South: New York to Santos
    {
      id: 'route-ny-santos',
      type: 'ocean',
      name: 'Pan-American Atlantic Coastal Lane',
      from: 'New York (USNYC)',
      to: 'Santos (BRSSZ)',
      d: 'M 384 260 Q 420 380 478 524',
      color: '#0284C7',
      width: 2.2,
      dur: '13s',
      vesselName: 'KPL Southern Cross',
      vesselImo: 'IMO 9791400',
      vesselType: 'Container Ro-Ro Carrier',
      speed: '18.4 Knots',
      heading: '165° SSE',
      progress: 'Off Brazilian Atlantic Seaboard',
      eta: 'In 38 Hours',
      connectedPorts: ['nyc', 'ssz'],
    },
    // 10. South Atlantic Route: London to Santos
    {
      id: 'route-london-santos',
      type: 'ocean',
      name: 'South Atlantic Trade Highway',
      from: 'Rotterdam (NLRTM)',
      to: 'Santos (BRSSZ)',
      d: 'M 645 212 Q 520 340 478 524',
      color: '#EA580C',
      width: 2.2,
      dur: '15s',
      vesselName: 'KPL Amazon Express',
      vesselImo: 'IMO 9819230',
      vesselType: 'Container Carrier (11,000 TEU)',
      speed: '19.2 Knots',
      heading: '215° SW',
      progress: 'Equatorial Ocean Transit',
      eta: 'In 44 Hours',
      connectedPorts: ['rtm', 'ssz'],
    },
    // 11. Euro-African Route: London to Cape Town
    {
      id: 'route-london-capetown',
      type: 'ocean',
      name: 'Euro-African Atlantic Trunk',
      from: 'Rotterdam (NLRTM)',
      to: 'Cape Town (ZACPT)',
      d: 'M 645 212 Q 680 380 720 558',
      color: '#0284C7',
      width: 2.2,
      dur: '16s',
      vesselName: 'KPL Cape Pioneer',
      vesselImo: 'IMO 9801452',
      vesselType: 'Geared Multi-Purpose Cargo Vessel',
      speed: '17.9 Knots',
      heading: '175° S',
      progress: 'Gulf of Guinea Southern Passage',
      eta: 'In 48 Hours',
      connectedPorts: ['rtm', 'cpt'],
    },
    // 12. Middle East to Southern Africa
    {
      id: 'route-dubai-capetown',
      type: 'ocean',
      name: 'East African Maritime Corridor',
      from: 'Dubai (AEDXB)',
      to: 'Cape Town (ZACPT)',
      d: 'M 844 326 Q 810 440 720 558',
      color: '#EA580C',
      width: 2.2,
      dur: '14s',
      vesselName: 'KPL African Trader',
      vesselImo: 'IMO 9845112',
      vesselType: 'High-Capacity Cellular Container Ship',
      speed: '18.5 Knots',
      heading: '205° SSW',
      progress: 'Mozambique Channel Transit',
      eta: 'In 36 Hours',
      connectedPorts: ['dxb', 'cpt'],
    },
    // 13. Indian Ocean Bridge: Cape Town to Singapore
    {
      id: 'route-capetown-singapore',
      type: 'ocean',
      name: 'Trans-Indian Ocean Expressway',
      from: 'Cape Town (ZACPT)',
      to: 'Singapore (SGSIN)',
      d: 'M 720 558 Q 880 540 1026 418',
      color: '#0284C7',
      width: 2.2,
      dur: '15s',
      vesselName: 'KPL Monsoon Star',
      vesselImo: 'IMO 9784321',
      vesselType: 'Post-Panamax Container Ship',
      speed: '19.8 Knots',
      heading: '065° ENE',
      progress: 'Southern Indian Ocean Great Circle',
      eta: 'In 50 Hours',
      connectedPorts: ['cpt', 'sin'],
    },
    // 14. Global Air Express: Frankfurt/Rotterdam to Dubai
    {
      id: 'route-air-eurasia',
      type: 'air',
      name: 'Eurasia Air Bridge',
      from: 'Rotterdam (NLRTM)',
      to: 'Dubai (AEDXB)',
      d: 'M 645 212 Q 740 250 844 326',
      color: '#F59E0B',
      width: 1.8,
      dur: '6s',
      vesselName: 'KPL SkyCargo Boeing 747-8F',
      vesselImo: 'FLIGHT KPL-701',
      vesselType: 'Maindeck Heavy Cargo Freighter (134 Tons)',
      speed: '495 Knots (Mach 0.85)',
      heading: 'FL380 (38,000 ft Cruise)',
      progress: 'Approaching Arabian Gulf Air Corridor',
      eta: 'In 2h 15m',
      connectedPorts: ['rtm', 'dxb'],
    },
  ];

  // Filter routes based on mode
  const filteredRoutes = tradeRoutes.filter((route) => {
    if (corridorMode === 'all') return true;
    return route.type === corridorMode;
  });

  // Highlighted connected routes when a port is selected
  const activePortConnectedRoutes = activePort
    ? tradeRoutes.filter((r) => r.connectedPorts.includes(activePort.id))
    : [];

  // Live AIS ticker items streaming at bottom
  const liveAisTickerItems = [
    {
      icon: Ship,
      name: 'KPL Pacific Voyager (IMO 9811402)',
      speed: '19.8 kts',
      corridor: 'Shanghai → Los Angeles',
      eta: 'In 36h',
      status: 'On Schedule',
      color: '#EA580C',
    },
    {
      icon: Plane,
      name: 'KPL SkyCargo 747-8F (Flight KPL-701)',
      speed: '495 kts',
      corridor: 'Rotterdam → Dubai',
      eta: 'In 2h 15m',
      status: 'FL380 Cruising',
      color: '#F59E0B',
    },
    {
      icon: Ship,
      name: 'KPL European Titan (IMO 9912044)',
      speed: '21.2 kts',
      corridor: 'Rotterdam → Dubai',
      eta: 'In 42h',
      status: 'Gibraltar Escort Verified',
      color: '#0284C7',
    },
    {
      icon: Train,
      name: 'KPL BNSF Class-I Intermodal #9240',
      speed: '95 km/h',
      corridor: 'Los Angeles → New York',
      eta: 'In 36h',
      status: 'Midwest Intermodal Cleared',
      color: '#10B981',
    },
    {
      icon: Ship,
      name: 'KPL Dragon Express (IMO 9743810)',
      speed: '20.6 kts',
      corridor: 'Singapore → Shanghai',
      eta: 'In 14h',
      status: 'East China Sea Corridor',
      color: '#EA580C',
    },
    {
      icon: Ship,
      name: 'KPL Bengal Trader (IMO 9892144)',
      speed: '18.8 kts',
      corridor: 'Mumbai → Singapore',
      eta: 'In 18h',
      status: 'Malacca Strait Cleared',
      color: '#0284C7',
    },
  ];

  return (
    <div
      className="realtime-network-wrapper"
      style={{
        width: '100%',
        position: 'relative',
        borderRadius: '24px',
        overflow: 'hidden',
        border: '2px solid #FED7AA',
        boxShadow:
          '0 0 0 3px #FFFFFF, 0 0 0 5px rgba(254, 215, 170, 0.75), 0 24px 60px -15px rgba(234, 88, 12, 0.14)',
        background: '#FFFFFF',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif)',
      }}
    >
      <style>{`
        @keyframes networkDashFlow {
          to {
            stroke-dashoffset: -50;
          }
        }
        @keyframes networkSonarPulse {
          0% {
            r: 6px;
            opacity: 0.95;
            stroke-width: 2.5px;
          }
          50% {
            r: 24px;
            opacity: 0.35;
            stroke-width: 1.5px;
          }
          100% {
            r: 38px;
            opacity: 0;
            stroke-width: 0.5px;
          }
        }
        @keyframes radarBeamSweep {
          0% {
            transform: translateX(-15%);
            opacity: 0;
          }
          15% {
            opacity: 0.75;
          }
          85% {
            opacity: 0.75;
          }
          100% {
            transform: translateX(115%);
            opacity: 0;
          }
        }
        @keyframes aisTickerScroll {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .network-route-dash {
          animation: networkDashFlow 2.6s linear infinite;
        }
        .network-sonar-ring {
          animation: networkSonarPulse 2.4s cubic-bezier(0.1, 0.8, 0.2, 1) infinite;
          transform-origin: center;
        }
        .ais-ticker-track {
          display: flex;
          align-items: center;
          gap: 24px;
          width: max-content;
          animation: aisTickerScroll 36s linear infinite;
        }
        .ais-ticker-track:hover {
          animation-play-state: paused;
        }
        .map-port-node:hover .network-sonar-ring {
          animation-duration: 1.2s;
        }
      `}</style>

      {/* ── 1. COMMAND CENTER TOP HUD CONTROLS ── */}
      <div
        style={{
          padding: '16px 24px',
          backgroundColor: '#FFFFFF',
          borderBottom: '1.5px solid #FED7AA',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '14px',
        }}
      >
        {/* Left: Live AIS System Telemetry Status */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              backgroundColor: '#FFF7ED',
              borderRadius: '30px',
              border: '1.5px solid #FDBA74',
              boxShadow: '0 0 0 2px #FFFFFF',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: '#16A34A',
                boxShadow: '0 0 10px #16A34A',
                display: 'inline-block',
              }}
            />
            <span
              style={{
                fontSize: '11.5px',
                fontWeight: '800',
                letterSpacing: '0.06em',
                color: '#EA580C',
                textTransform: 'uppercase',
              }}
            >
              REALTIME AIS ACTIVE
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '12.5px', color: '#64748B' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <Ship size={14} color="#EA580C" />
              <strong style={{ color: '#0A1E3F' }}>1,428</strong> Vessels Live
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <Plane size={14} color="#0284C7" />
              <strong style={{ color: '#0A1E3F' }}>385</strong> Cargo Flights
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
              <ShieldCheck size={14} color="#16A34A" />
              <strong style={{ color: '#0A1E3F' }}>99.4%</strong> SLA
            </span>
          </div>
        </div>

        {/* Right: Mode Filter Buttons & Theme Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            {[
              { id: 'all', label: 'All Corridors (14)', icon: Globe },
              { id: 'ocean', label: 'Ocean Lanes (11)', icon: Ship },
              { id: 'air', label: 'Air Express (2)', icon: Plane },
              { id: 'rail', label: 'Intermodal Rail (1)', icon: Train },
            ].map((mode) => {
              const isActive = corridorMode === mode.id;
              const IconComponent = mode.icon;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setCorridorMode(mode.id)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 13px',
                    borderRadius: '20px',
                    border: isActive ? '1.5px solid #EA580C' : '1.5px solid #FED7AA',
                    backgroundColor: isActive ? '#EA580C' : '#FFFFFF',
                    color: isActive ? '#FFFFFF' : '#475569',
                    fontSize: '12px',
                    fontWeight: isActive ? '700' : '600',
                    cursor: 'pointer',
                    boxShadow: isActive
                      ? '0 0 0 2px #FFFFFF, 0 3px 10px rgba(234, 88, 12, 0.3)'
                      : '0 0 0 1.5px #FFFFFF',
                    transition: 'all 0.18s ease',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = '#FFF7ED';
                      e.currentTarget.style.borderColor = '#FB923C';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = '#FFFFFF';
                      e.currentTarget.style.borderColor = '#FED7AA';
                    }
                  }}
                >
                  <IconComponent size={13} strokeWidth={2.2} />
                  <span>{mode.label}</span>
                </button>
              );
            })}
          </div>

          {/* Theme Mode Toggle (Cartographic vs Tactical Radar) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: '#FFF7ED',
              borderRadius: '20px',
              padding: '3px',
              border: '1.5px solid #FED7AA',
              boxShadow: '0 0 0 2px #FFFFFF',
            }}
          >
            <button
              type="button"
              onClick={() => setMapTheme('light')}
              style={{
                padding: '4px 10px',
                borderRadius: '16px',
                border: 'none',
                backgroundColor: mapTheme === 'light' ? '#FFFFFF' : 'transparent',
                color: mapTheme === 'light' ? '#EA580C' : '#64748B',
                fontSize: '11px',
                fontWeight: '700',
                cursor: 'pointer',
                boxShadow: mapTheme === 'light' ? '0 2px 6px rgba(234, 88, 12, 0.15)' : 'none',
              }}
            >
              Light
            </button>
            <button
              type="button"
              onClick={() => setMapTheme('dark')}
              style={{
                padding: '4px 10px',
                borderRadius: '16px',
                border: 'none',
                backgroundColor: mapTheme === 'dark' ? '#0A1E3F' : 'transparent',
                color: mapTheme === 'dark' ? '#FFFFFF' : '#64748B',
                fontSize: '11px',
                fontWeight: '700',
                cursor: 'pointer',
                boxShadow: mapTheme === 'dark' ? '0 2px 6px rgba(0,0,0,0.18)' : 'none',
              }}
            >
              Tactical
            </button>
          </div>
        </div>
      </div>

      {/* ── 2. PHOTOREALISTIC GEOGRAPHIC NETWORK CANVAS (1376 x 768) ── */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 'clamp(460px, 44vw, 580px)',
          backgroundColor: mapTheme === 'dark' ? '#061325' : '#EEF5FB',
          borderTop: '1.5px solid #FED7AA',
          borderBottom: '1.5px solid #FED7AA',
          overflow: 'hidden',
          userSelect: 'none',
        }}
      >
        {/* Photorealistic High-Definition World Network Map Backdrop */}
        <img
          src="/world-network-map.jpg"
          alt="Realtime Global Trade Network Map"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            display: 'block',
            filter:
              mapTheme === 'dark'
                ? 'brightness(0.75) contrast(1.2) hue-rotate(15deg)'
                : 'brightness(1.02) contrast(1.05)',
            transform: `scale(${zoomLevel})`,
            transformOrigin: 'center center',
            transition: 'transform 0.3s ease, filter 0.3s ease',
          }}
        />

        {/* Ambient Oceanic Glow Vignette */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              mapTheme === 'dark'
                ? 'radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(6, 19, 37, 0.6) 100%)'
                : 'radial-gradient(ellipse at 50% 50%, transparent 60%, rgba(240, 246, 252, 0.4) 100%)',
            pointerEvents: 'none',
            zIndex: 2,
          }}
        />

        {/* Radar Photon Scanner Beam (Glides across every 8.5 seconds) */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            width: '120px',
            background:
              'linear-gradient(90deg, transparent 0%, rgba(2, 132, 199, 0.06) 30%, rgba(234, 88, 12, 0.16) 70%, rgba(255, 255, 255, 0.5) 95%, transparent 100%)',
            pointerEvents: 'none',
            zIndex: 3,
            animation: isSimulationPaused ? 'none' : 'radarBeamSweep 8.5s cubic-bezier(0.4, 0, 0.2, 1) infinite',
          }}
        />

        {/* Interactive SVG Overlay layer (ViewBox: 0 0 1376 768) */}
        <svg
          viewBox="0 0 1376 768"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            zIndex: 4,
            transform: `scale(${zoomLevel})`,
            transformOrigin: 'center center',
            transition: 'transform 0.3s ease',
          }}
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            {/* High-Visibility Golden Route Glow Filter */}
            <filter id="routeGoldGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Vessel Shadow */}
            <filter id="vesselShadow3D" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="2.5" stdDeviation="3" floodColor="#0A1E3F" floodOpacity="0.45" />
            </filter>
          </defs>

          {/* ── 1. ACTIVE ANIMATED TRADE CORRIDORS ── */}
          {filteredRoutes.map((route) => {
            const isRouteHighlighted =
              activeVessel?.id === route.id ||
              activePortConnectedRoutes.some((r) => r.id === route.id);

            return (
              <g
                key={route.id}
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  setActiveVessel(route);
                  setActivePort(null);
                }}
              >
                {/* Ambient Soft Glow Behind Route */}
                <path
                  d={route.d}
                  fill="none"
                  stroke={route.color}
                  strokeWidth={isRouteHighlighted ? route.width + 6 : route.width + 3}
                  strokeOpacity={isRouteHighlighted ? 0.6 : 0.25}
                  strokeLinecap="round"
                  filter="url(#routeGoldGlow)"
                />

                {/* Animated Flow Dash Chevrons */}
                <path
                  d={route.d}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth={route.width}
                  strokeDasharray="6 8"
                  className={isSimulationPaused ? '' : 'network-route-dash'}
                  strokeLinecap="round"
                  strokeOpacity={isRouteHighlighted ? 1 : 0.85}
                  style={{ animationDuration: route.dur }}
                />

                {/* ── 2. REALISTIC MOVING FLEET (SHIPS & PLANES) VIA SVG <animateMotion> ── */}
                {route.type === 'ocean' && (
                  <g filter="url(#vesselShadow3D)">
                    <g>
                      {!isSimulationPaused && (
                        <animateMotion
                          path={route.d}
                          dur={route.dur}
                          repeatCount="indefinite"
                          rotate="auto"
                        />
                      )}
                      {/* Vessel Bow Foam Wake Churn */}
                      <ellipse cx="-16" cy="0" rx="12" ry="4.5" fill="rgba(255, 255, 255, 0.8)" />
                      {/* Hull Keel (Red Line) */}
                      <polygon points="16,0 10,5 -14,5 -17,2.5 -17,-2.5 -14,-5 10,-5" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="0.6" />
                      {/* Main Navy Steel Deck */}
                      <polygon points="14,0 9,4.5 -12,4.5 -15,2 -15,-2 -12,-4.5 9,-4.5" fill="#0A1E3F" stroke="#1E293B" strokeWidth="0.6" />
                      {/* Multi-tier Colorful Container Stacks on Deck */}
                      <rect x="2" y="-3.5" width="5.5" height="3" fill="#EA580C" rx="0.4" />
                      <rect x="2" y="0.5" width="5.5" height="3" fill="#0284C7" rx="0.4" />
                      <rect x="-6" y="-3.5" width="6" height="3" fill="#F59E0B" rx="0.4" />
                      <rect x="-6" y="0.5" width="6" height="3" fill="#10B981" rx="0.4" />
                      {/* Bridge Cabin & Radar Mast (White) */}
                      <rect x="-13" y="-2.5" width="4.5" height="5" fill="#FFFFFF" rx="0.5" stroke="#CBD5E1" strokeWidth="0.4" />
                      <circle cx="12" cy="0" r="1.5" fill="#FED7AA" />
                    </g>
                  </g>
                )}

                {route.type === 'air' && (
                  <g filter="url(#vesselShadow3D)">
                    <g>
                      {!isSimulationPaused && (
                        <animateMotion
                          path={route.d}
                          dur={route.dur}
                          repeatCount="indefinite"
                          rotate="auto"
                        />
                      )}
                      {/* Jet Engine Vapor Contrails */}
                      <line x1="-8" y1="-4" x2="-28" y2="-5" stroke="rgba(255, 255, 255, 0.85)" strokeWidth="1.6" strokeLinecap="round" />
                      <line x1="-8" y1="4" x2="-28" y2="5" stroke="rgba(255, 255, 255, 0.85)" strokeWidth="1.6" strokeLinecap="round" />
                      {/* Sleek Aircraft Fuselage */}
                      <ellipse cx="0" cy="0" rx="11" ry="3" fill="#FFFFFF" stroke="#0A1E3F" strokeWidth="0.8" />
                      {/* Swept Wings */}
                      <polygon points="4,0 -4,12 -7,12 -2,0 -7,-12 -4,-12" fill="#EA580C" stroke="#C2410C" strokeWidth="0.6" />
                      {/* Tail Fin */}
                      <polygon points="-7,0 -11,6 -12,6 -10,0 -12,-6 -11,-6" fill="#0A1E3F" />
                    </g>
                  </g>
                )}

                {route.type === 'rail' && (
                  <g filter="url(#vesselShadow3D)">
                    <g>
                      {!isSimulationPaused && (
                        <animateMotion
                          path={route.d}
                          dur={route.dur}
                          repeatCount="indefinite"
                          rotate="auto"
                        />
                      )}
                      <rect x="-14" y="-3.5" width="28" height="7" rx="2.5" fill="#10B981" stroke="#065F46" strokeWidth="1" />
                      <circle cx="10" cy="0" r="2" fill="#FFFFFF" />
                      <circle cx="-10" cy="0" r="1.5" fill="#FEF08A" />
                    </g>
                  </g>
                )}
              </g>
            );
          })}

          {/* ── 3. PULSING RADAR SONAR BEACONS PRECISELY ON MAP HUBS ── */}
          {strategicPorts.map((port, idx) => {
            const isPortSelected = activePort?.id === port.id;
            const isPortConnected = activeVessel?.connectedPorts?.includes(port.id);
            const beaconColor = '#EA580C';

            return (
              <g
                key={port.id}
                className="map-port-node"
                style={{ cursor: 'pointer' }}
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePort(port);
                  setActiveVessel(null);
                }}
              >
                {/* Outward Expanding Radar Sonar Waves */}
                <circle
                  cx={port.x}
                  cy={port.y}
                  r={isPortSelected ? 24 : 14}
                  fill="none"
                  stroke={isPortSelected ? '#EA580C' : '#FFA800'}
                  className="network-sonar-ring"
                  style={{ animationDelay: `${(idx * 0.3) % 2.4}s` }}
                />

                {/* Secondary Sonar Echo Ring */}
                <circle
                  cx={port.x}
                  cy={port.y}
                  r={isPortSelected ? 16 : 9}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  opacity="0.8"
                />

                {/* Solid Core Beacon Pin */}
                <circle
                  cx={port.x}
                  cy={port.y}
                  r={isPortSelected ? 8 : 6}
                  fill={isPortSelected ? '#EA580C' : '#FF6F00'}
                  stroke="#FFFFFF"
                  strokeWidth={isPortSelected ? 3 : 2}
                  filter="drop-shadow(0 2px 5px rgba(0, 0, 0, 0.45))"
                />

                {/* High-Impact Port Name Tag (Always on for major gateways) */}
                <g pointerEvents="none">
                  <rect
                    x={port.x - 42}
                    y={port.y - 28}
                    width="84"
                    height="18"
                    rx="9"
                    fill={isPortSelected ? '#EA580C' : 'rgba(10, 30, 63, 0.94)'}
                    stroke={isPortSelected ? '#FED7AA' : 'rgba(255, 170, 0, 0.8)'}
                    strokeWidth="1"
                    filter="drop-shadow(0 2px 6px rgba(0,0,0,0.25))"
                  />
                  <text
                    x={port.x}
                    y={port.y - 16}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="9.5"
                    fontWeight="800"
                    letterSpacing="0.2px"
                  >
                    {port.name.split(' ')[0]}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>

        {/* ── 4. FLOATING INTERACTIVE HUD CARD (PORT TELEMETRY) ── */}
        {activePort && (
          <div
            style={{
              position: 'absolute',
              top: '18px',
              left: '18px',
              maxWidth: '330px',
              backgroundColor: 'rgba(255, 255, 255, 0.98)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              borderRadius: '16px',
              padding: '18px',
              border: '2px solid #FED7AA',
              borderTop: '4px solid #EA580C',
              boxShadow: '0 0 0 3px #FFFFFF, 0 20px 45px -10px rgba(234, 88, 12, 0.2)',
              zIndex: 10,
              animation: 'fadeIn 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '22px' }}>{activePort.flag}</span>
                <div>
                  <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#0A1E3F', margin: 0 }}>
                    {activePort.name}
                  </h4>
                  <span style={{ fontSize: '11px', color: '#EA580C', fontWeight: '700' }}>
                    {activePort.role}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActivePort(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#94A3B8',
                  padding: '2px',
                }}
              >
                <X size={16} />
              </button>
            </div>

            <p style={{ fontSize: '12px', color: '#64748B', margin: '0 0 12px 0', lineHeight: '1.4' }}>
              {activePort.status}
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '12px' }}>
              <div style={{ backgroundColor: '#FFF7ED', padding: '8px', borderRadius: '8px', border: '1px solid #FED7AA' }}>
                <div style={{ fontSize: '10px', color: '#64748B', textTransform: 'uppercase' }}>Active Vessels</div>
                <div style={{ fontSize: '14px', fontWeight: '800', color: '#0A1E3F' }}>{activePort.activeVessels} Berths</div>
              </div>
              <div style={{ backgroundColor: '#FFF7ED', padding: '8px', borderRadius: '8px', border: '1px solid #FED7AA' }}>
                <div style={{ fontSize: '10px', color: '#64748B', textTransform: 'uppercase' }}>Avg Dwell Time</div>
                <div style={{ fontSize: '14px', fontWeight: '800', color: '#16A34A' }}>{activePort.avgDwell}</div>
              </div>
            </div>

            <div style={{ fontSize: '11.5px', color: '#475569', marginBottom: '6px' }}>
              <strong style={{ color: '#0A1E3F' }}>Next Departure:</strong> {activePort.nextDeparture}
            </div>

            <div style={{ fontSize: '11.5px', color: '#475569', marginBottom: '14px' }}>
              <strong style={{ color: '#0A1E3F' }}>Key Commodities:</strong> {activePort.topCargo}
            </div>

            <button
              type="button"
              onClick={() => onQuoteClick && onQuoteClick()}
              style={{
                width: '100%',
                padding: '9px 14px',
                backgroundColor: '#EA580C',
                color: '#FFFFFF',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: '700',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                boxShadow: '0 4px 12px rgba(234, 88, 12, 0.3)',
              }}
            >
              <span>Check Departure Schedules</span>
              <ArrowRight size={13} strokeWidth={2.4} />
            </button>
          </div>
        )}

        {/* ── 5. VESSEL TELEMETRY HUD CARD (ON ROUTE CLICK) ── */}
        {activeVessel && (
          <div
            style={{
              position: 'absolute',
              top: '18px',
              right: '18px',
              maxWidth: '330px',
              backgroundColor: 'rgba(10, 30, 63, 0.96)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              borderRadius: '16px',
              padding: '18px',
              color: '#FFFFFF',
              border: '2px solid #FDBA74',
              boxShadow: '0 0 0 3px rgba(255, 255, 255, 0.95), 0 20px 45px -10px rgba(0, 0, 0, 0.4)',
              zIndex: 10,
              animation: 'fadeIn 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '8px' }}>
              <div>
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: '800',
                    color: '#FED7AA',
                    backgroundColor: 'rgba(234, 88, 12, 0.25)',
                    padding: '3px 8px',
                    borderRadius: '12px',
                    border: '1px solid rgba(234, 88, 12, 0.5)',
                  }}
                >
                  LIVE AIS TELEMETRY
                </span>
                <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#FFFFFF', margin: '6px 0 2px 0' }}>
                  {activeVessel.vesselName}
                </h4>
                <div style={{ fontSize: '11px', color: '#94A3B8' }}>{activeVessel.vesselImo}</div>
              </div>
              <button
                type="button"
                onClick={() => setActiveVessel(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#94A3B8',
                  padding: '2px',
                }}
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ fontSize: '12px', color: '#E2E8F0', margin: '8px 0', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '8px' }}>
              <div><strong style={{ color: '#FED7AA' }}>Route:</strong> {activeVessel.from} → {activeVessel.to}</div>
              <div style={{ marginTop: '4px' }}><strong style={{ color: '#FED7AA' }}>Speed & Heading:</strong> {activeVessel.speed} • {activeVessel.heading}</div>
              <div style={{ marginTop: '4px' }}><strong style={{ color: '#FED7AA' }}>Status:</strong> {activeVessel.progress}</div>
              <div style={{ marginTop: '4px' }}><strong style={{ color: '#FED7AA' }}>Estimated Arrival:</strong> <span style={{ color: '#4ADE80' }}>{activeVessel.eta}</span></div>
            </div>

            <div style={{ fontSize: '11px', color: '#94A3B8', marginBottom: '12px' }}>
              Vessel Type: {activeVessel.vesselType}
            </div>

            <button
              type="button"
              onClick={() => onNavigate && onNavigate('tracking')}
              style={{
                width: '100%',
                padding: '9px 14px',
                backgroundColor: '#EA580C',
                color: '#FFFFFF',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: '700',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
              }}
            >
              <span>Track Shipment Telemetry</span>
              <ArrowRight size={13} strokeWidth={2.4} />
            </button>
          </div>
        )}

        {/* ── 6. ZOOM & SIMULATION CONTROLS (BOTTOM LEFT) ── */}
        <div
          style={{
            position: 'absolute',
            bottom: '16px',
            left: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            zIndex: 6,
          }}
        >
          <button
            type="button"
            onClick={() => setIsSimulationPaused(!isSimulationPaused)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              backgroundColor: 'rgba(255, 255, 255, 0.96)',
              backdropFilter: 'blur(8px)',
              border: '1.5px solid #FED7AA',
              borderRadius: '20px',
              fontSize: '11px',
              fontWeight: '700',
              color: '#0A1E3F',
              cursor: 'pointer',
              boxShadow: '0 0 0 2px #FFFFFF, 0 2px 8px rgba(234, 88, 12, 0.1)',
            }}
          >
            {isSimulationPaused ? <Play size={12} color="#16A34A" /> : <Pause size={12} color="#EA580C" />}
            <span>{isSimulationPaused ? 'Resume Simulation' : 'Pause Live Flow'}</span>
          </button>

          {/* Zoom Buttons */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: 'rgba(255, 255, 255, 0.96)',
              backdropFilter: 'blur(8px)',
              border: '1.5px solid #FED7AA',
              borderRadius: '20px',
              padding: '2px 4px',
              boxShadow: '0 0 0 2px #FFFFFF, 0 2px 8px rgba(234, 88, 12, 0.1)',
            }}
          >
            <button
              type="button"
              onClick={() => setZoomLevel((prev) => Math.min(prev + 0.15, 1.45))}
              style={{
                background: 'none',
                border: 'none',
                padding: '4px 7px',
                cursor: 'pointer',
                color: '#0A1E3F',
                display: 'flex',
                alignItems: 'center',
              }}
              title="Zoom In"
            >
              <Plus size={13} strokeWidth={2.4} />
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel((prev) => Math.max(prev - 0.15, 0.9))}
              style={{
                background: 'none',
                border: 'none',
                padding: '4px 7px',
                cursor: 'pointer',
                color: '#0A1E3F',
                display: 'flex',
                alignItems: 'center',
              }}
              title="Zoom Out"
            >
              <Minus size={13} strokeWidth={2.4} />
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel(1)}
              style={{
                background: 'none',
                border: 'none',
                padding: '4px 7px',
                cursor: 'pointer',
                color: '#64748B',
                display: 'flex',
                alignItems: 'center',
              }}
              title="Reset Zoom"
            >
              <RotateCcw size={12} strokeWidth={2.2} />
            </button>
          </div>

          <span
            style={{
              padding: '5px 12px',
              backgroundColor: 'rgba(255, 255, 255, 0.96)',
              backdropFilter: 'blur(8px)',
              borderRadius: '20px',
              fontSize: '11px',
              color: '#475569',
              border: '1.5px solid #FED7AA',
              boxShadow: '0 0 0 2px #FFFFFF',
              fontWeight: '600',
            }}
          >
            Click any Port or Vessel to inspect live telemetry
          </span>
        </div>
      </div>

      {/* ── 7. LIVE AIS ACTIVITY MARQUEE TICKER ── */}
      <div
        style={{
          backgroundColor: '#0A1E3F',
          color: '#FFFFFF',
          padding: '10px 0',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          position: 'relative',
          borderTop: '2px solid #FED7AA',
        }}
      >
        {/* Fixed Title Label on Left */}
        <div
          style={{
            padding: '0 18px',
            backgroundColor: '#0A1E3F',
            zIndex: 2,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '11px',
            fontWeight: '800',
            letterSpacing: '0.08em',
            color: '#FB923C',
            textTransform: 'uppercase',
            borderRight: '1.5px solid rgba(254, 215, 170, 0.35)',
            flexShrink: 0,
          }}
        >
          <Radio size={13} color="#EA580C" />
          <span>LIVE AIS DISPATCH:</span>
        </div>

        {/* Continuous Smooth Scrolling Marquee */}
        <div style={{ overflow: 'hidden', width: '100%' }}>
          <div className="ais-ticker-track">
            {[...liveAisTickerItems, ...liveAisTickerItems].map((item, idx) => {
              const ItemIcon = item.icon;
              return (
                <div
                  key={idx}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '12px',
                    whiteSpace: 'nowrap',
                    color: '#E2E8F0',
                  }}
                >
                  <ItemIcon size={14} color={item.color} />
                  <strong style={{ color: '#FFFFFF' }}>{item.name}</strong>
                  <span style={{ color: '#94A3B8' }}>•</span>
                  <span>{item.corridor}</span>
                  <span style={{ color: '#94A3B8' }}>•</span>
                  <span style={{ color: '#FED7AA' }}>{item.speed}</span>
                  <span style={{ color: '#94A3B8' }}>•</span>
                  <span style={{ color: '#4ADE80', fontWeight: '600' }}>{item.status} ({item.eta})</span>
                  <span style={{ color: 'rgba(255, 255, 255, 0.25)', marginLeft: '12px' }}>|</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

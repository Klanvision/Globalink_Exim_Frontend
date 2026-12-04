import React, { useState, useEffect, useRef } from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { TrackModal } from '../components/common/TrackModal';
import Magnet, { CARD_MAGNET_PROPS, TILE_MAGNET_PROPS } from '../components/common/Magnet';
import {
  Home,
  Globe,
  Target,
  Eye,
  Diamond,
  ShieldCheck,
  CheckCircle2,
  Truck,
  Ship,
  Plane,
  Building2,
  Users,
  Headphones,
  Monitor,
  FileText,
  Check,
  ArrowRight,
  ChevronRight,
  ChevronLeft,
  Play,
  Pause,
  X,
  Award,
  Clock,
  Sparkles,
  MapPin,
  TrendingUp,
  Anchor,
  Boxes,
  Handshake,
  Layers,
  PhoneCall,
  Compass,
  DollarSign,
  Zap,
  CheckCheck,
} from 'lucide-react';

export const AboutOurCompany = ({ onNavigate }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('quote');
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [corporateModal, setCorporateModal] = useState({ isOpen: false, type: 'vision' });
  const [activeNetworkRegion, setActiveNetworkRegion] = useState('asia');

  // Interactive Auto-Changing Slideshow State for "Who We Are"
  const [activeSlide, setActiveSlide] = useState(0);
  const [isSliderHovered, setIsSliderHovered] = useState(false);

  // Interactive Auto-Changing Slideshow State for "Our Story"
  const [activeStorySlide, setActiveStorySlide] = useState(0);
  const [isStorySliderHovered, setIsStorySliderHovered] = useState(false);

  // Section references for smooth scrolling
  const whoWeAreRef = useRef(null);
  const storyRef = useRef(null);
  const valuesRef = useRef(null);
  const whyChooseRef = useRef(null);
  const networkRef = useRef(null);
  const servicesRef = useRef(null);
  const commitmentRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // ── SEO Meta Tags & Document Title ──
    document.title = 'About KPL | Global Logistics & Supply Chain Solutions';

    const setMetaTag = (name, content, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attr}="${name}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    const setLinkTag = (rel, href) => {
      let element = document.querySelector(`link[rel="${rel}"]`);
      if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        document.head.appendChild(element);
      }
      element.setAttribute('href', href);
    };

    setMetaTag('description', 'Discover KPL, a logistics company focused on dependable transportation, supply chain solutions, customer satisfaction and operational excellence.');
    setMetaTag('keywords', 'Global Logistics Solutions, Logistics company, Supply chain solutions, Transportation services, Freight management, Reliable logistics partner');
    setMetaTag('robots', 'index, follow');
    setLinkTag('canonical', 'https://www.kpl.com/about-us');

    // OpenGraph Tags
    setMetaTag('og:title', 'About KPL | Global Logistics & Supply Chain Solutions', true);
    setMetaTag('og:description', 'Discover KPL, a logistics company focused on dependable transportation, supply chain solutions, customer satisfaction and operational excellence.', true);
    setMetaTag('og:url', 'https://www.kpl.com/about-us', true);
    setMetaTag('og:type', 'website', true);
  }, []);

  // 4 Ultra-Clear, High-Definition Generated Commercial Images for "Who We Are" Auto-Slide
  const whoWeAreSlides = [
    {
      id: 'headquarters',
      image: '/about/akpl-headquarters-hd.jpg',
      backup: '/about/akpl-building.jpg',
      title: 'KPL Global Operations Centre',
      subtitle: 'Centralized Multi-Modal Dispatch',
      metric: '24/7/365',
      metricLabel: 'Active Operations',
      icon: Building2,
      caption: 'Corporate Headquarters & Operations Campus',
    },
    {
      id: 'command-hub',
      image: '/about/kpl-operations-hub-hd.jpg',
      backup: '/hero-logistics.jpg',
      title: 'Global Logistics Command Hub',
      subtitle: 'Real-Time AIS Vessel & Flight Tracking',
      metric: '99.4%',
      metricLabel: 'SLA Adherence',
      icon: Monitor,
      caption: 'Global Command & Freight Intelligence Center',
    },
    {
      id: 'seaport',
      image: '/about/harbor-cranes-hd.jpg',
      backup: '/cargo-ship-hero.png',
      title: 'Deep-Water Seaport Gateways',
      subtitle: 'Guaranteed Tier-1 Carrier Space Allocations',
      metric: '200+ Ports',
      metricLabel: 'Active Corridors',
      icon: Ship,
      caption: 'Direct Port Berthing & Intermodal Loading',
    },
    {
      id: 'fleet',
      image: '/hero-logistics.jpg',
      backup: '/about/angled-fleet.jpg',
      title: 'Integrated Multi-Modal Fleet',
      subtitle: 'Bonded CFS & High-Velocity Ground Haulage',
      metric: '< 15 Min',
      metricLabel: 'Rapid Dispatch',
      icon: Truck,
      caption: 'Temperature-Controlled & Heavy Haul Fleet',
    },
  ];

  // 4 Ultra-Clear Generated Commercial Milestone Images for "Our Story" Auto-Slide
  const ourStorySlides = [
    {
      id: 'seaport-origin',
      image: '/about/harbor-cranes-hd.jpg',
      backup: '/cargo-ship-hero.png',
      caption: 'Seaport Infrastructure',
      badgeEyebrow: 'Founded on Trust',
      badgeTitle: '15+ Years Global Experience',
      stat: '500+ Ports',
      statLabel: 'Worldwide Gateways',
    },
    {
      id: 'aviation-freight',
      image: '/about/story-air-cargo-hd.jpg',
      backup: '/air-freight.jpg',
      caption: 'Priority Air Freight Corridors',
      badgeEyebrow: 'Aviation Velocity',
      badgeTitle: '24-48h Global Charters',
      stat: '180+ Hubs',
      statLabel: 'Scheduled Air Cargo',
    },
    {
      id: 'intermodal-rail',
      image: '/about/story-rail-intermodal-hd.jpg',
      backup: '/rail-freight.jpg',
      caption: 'Intermodal Rail & Ground Transit',
      badgeEyebrow: 'Supply Chain Agility',
      badgeTitle: 'Direct Rail & Bonded Haulage',
      stat: '99.4% On-Time',
      statLabel: 'Inland Dispatch',
    },
    {
      id: 'operations-scale',
      image: '/about/kpl-operations-hub-hd.jpg',
      backup: '/hero-logistics.jpg',
      caption: 'Enterprise Operations Intelligence',
      badgeEyebrow: 'Commercial Scale',
      badgeTitle: '1,200+ Enterprise Clients',
      stat: '24/7/365',
      statLabel: 'Active Support',
    },
  ];

  // Automatic Smooth Image Rotation Timer for "Who We Are" (every 3.8s, pauses on hover)
  useEffect(() => {
    if (isSliderHovered) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % whoWeAreSlides.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [isSliderHovered, whoWeAreSlides.length]);

  // Automatic Smooth Image Rotation Timer for "Our Story" (every 3.8s, pauses on hover)
  useEffect(() => {
    if (isStorySliderHovered) return;
    const timer = setInterval(() => {
      setActiveStorySlide((prev) => (prev + 1) % ourStorySlides.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [isStorySliderHovered, ourStorySlides.length]);

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % whoWeAreSlides.length);
  };

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + whoWeAreSlides.length) % whoWeAreSlides.length);
  };

  const handleNextStorySlide = () => {
    setActiveStorySlide((prev) => (prev + 1) % ourStorySlides.length);
  };

  const handlePrevStorySlide = () => {
    setActiveStorySlide((prev) => (prev - 1 + ourStorySlides.length) % ourStorySlides.length);
  };

  const openModal = (type = 'quote') => {
    setModalType(type);
    setModalOpen(true);
  };

  const scrollToSection = (ref) => {
    if (ref && ref.current) {
      const headerOffset = 80;
      const elementPosition = ref.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Regional Hub Data for Global Network Interactive Map
  const regionalHubs = {
    asia: {
      name: 'Asia-Pacific Gateway',
      countries: '42 Countries',
      ports: '180+ Sea & Air Hubs',
      leadHubs: 'Singapore, Shanghai, Mumbai, Tokyo, Busan, Dubai',
      description:
        'High-velocity commercial corridors linking manufacturing giants in China, India, Southeast Asia, and Japan directly to major worldwide consumption hubs with guaranteed vessel slots.',
      advantage: 'Direct port berthing agreements & expedited customs lanes in Shanghai, Nhava Sheva & Singapore.',
    },
    europe: {
      name: 'European Logistics Corridor',
      countries: '38 Countries',
      ports: '120+ Sea & Inland Hubs',
      leadHubs: 'Rotterdam, Hamburg, Antwerp, London Heathrow, Frankfurt',
      description:
        'Intermodal transport connecting North Sea and Mediterranean deep-water ports with high-speed bonded rail and cross-border road logistics across the EU, UK, and Scandinavia.',
      advantage: 'Licensed AEO-certified customs brokerage ensuring zero-delay import VAT & duty clearance.',
    },
    americas: {
      name: 'Pan-American Supply Chain',
      countries: '34 Countries',
      ports: '140+ Key Gateways',
      leadHubs: 'Los Angeles, Long Beach, New York/NJ, Houston, Santos, Colón',
      description:
        'High-capacity trans-Pacific and trans-Atlantic freight lanes paired with Class-I rail intermodal networks and bonded cross-border freight fleets across North and South America.',
      advantage: 'Direct transload facilities adjacent to LA/Long Beach and NY/NJ to bypass port dwell times.',
    },
    middleEast: {
      name: 'Middle East & Africa Nexus',
      countries: '45 Countries',
      ports: '90+ Strategic Ports',
      leadHubs: 'Jebel Ali (Dubai), Jeddah, Durban, Alexandria, Salalah',
      description:
        'Strategic cross-continental junction facilitating ultra-rapid cargo transshipment between Asian producers, European markets, and high-growth African commercial capitals.',
      advantage: 'Free trade zone consolidation and multi-modal sea-to-air express transshipment hubs.',
    },
  };

  // Live Animated Trade Corridors connecting international commerce hubs
  const networkCorridors = [
    // Asia to Americas Pacific Expressway
    { d: 'M 450 98 C 530 65, 40 60, 118 95', color: '#EA580C', width: 2.2 },
    // Asia to Europe Maritime Silk Route (Shanghai -> Singapore -> Mumbai -> Dubai -> Rotterdam)
    { d: 'M 450 98 Q 430 145 382 125', color: '#0284C7', width: 2 },
    { d: 'M 382 125 Q 360 115 348 112', color: '#EA580C', width: 2 },
    { d: 'M 348 112 Q 318 85 288 72', color: '#0284C7', width: 2 },
    // North Atlantic Corridor (Rotterdam -> New York)
    { d: 'M 288 72 Q 235 60 184 86', color: '#EA580C', width: 2.2 },
    // Pan-American Axis (New York -> Houston -> Santos)
    { d: 'M 184 86 Q 160 100 152 108', color: '#0284C7', width: 1.8 },
    { d: 'M 152 108 Q 185 145 218 180', color: '#EA580C', width: 1.8 },
    // Middle East to Africa Corridor (Dubai -> Durban)
    { d: 'M 348 112 Q 345 155 326 195', color: '#0284C7', width: 1.8 },
  ];

  // Key Strategic Hub Pins mapped across geographic coordinates on the 600x240 map
  const networkHubPins = {
    asia: [
      { name: 'Shanghai (CNSHA)', x: 450, y: 98, primary: true },
      { name: 'Singapore (SGSIN)', x: 430, y: 145, primary: true },
      { name: 'Mumbai (INBOM)', x: 382, y: 125, primary: true },
      { name: 'Tokyo (JPTYO)', x: 480, y: 92, primary: false },
      { name: 'Dubai (AEDXB)', x: 348, y: 112, primary: false },
    ],
    europe: [
      { name: 'Rotterdam (NLRTM)', x: 288, y: 72, primary: true },
      { name: 'Hamburg (DEHAM)', x: 298, y: 66, primary: true },
      { name: 'London (GBLON)', x: 275, y: 70, primary: true },
      { name: 'Antwerp (BEANR)', x: 282, y: 75, primary: false },
      { name: 'Frankfurt (DEFRA)', x: 292, y: 78, primary: false },
    ],
    americas: [
      { name: 'Los Angeles (USLAX)', x: 118, y: 95, primary: true },
      { name: 'New York (USNYC)', x: 184, y: 86, primary: true },
      { name: 'Houston (USHOU)', x: 152, y: 108, primary: true },
      { name: 'Santos (BRSSZ)', x: 218, y: 180, primary: false },
      { name: 'Panama (PAPAC)', x: 168, y: 136, primary: false },
    ],
    middleEast: [
      { name: 'Jebel Ali (AEDXB)', x: 348, y: 112, primary: true },
      { name: 'Jeddah (SAJED)', x: 334, y: 124, primary: true },
      { name: 'Salalah (OMSLL)', x: 356, y: 132, primary: false },
      { name: 'Durban (ZADUR)', x: 326, y: 195, primary: true },
      { name: 'Alexandria (EGALY)', x: 318, y: 102, primary: false },
    ],
  };

  // ── Section 3: What Makes KPL Different? 6 Strategic Pillars ──
  const whatMakesKplDifferent = [
    {
      icon: ShieldCheck,
      title: 'Reliability',
      subtitle: 'Building confidence through dependable service, strict SLA-backed transit schedules, bonded transport fleets, and proactive contingency routing.',
      badge: '99.4% On-Time SLA',
      preview: 'Guaranteed Vessel Allocations',
      color: '#EA580C',
      bgColor: '#FFF7ED',
      borderColor: '#FFEDD5',
    },
    {
      icon: Users,
      title: 'Customer Commitment',
      subtitle: 'Understanding customer requirements and delivering meaningful solutions with direct 24/7 dedicated account management.',
      badge: 'Dedicated Desk',
      preview: '< 15 Min Rapid Response',
      color: '#0284C7',
      bgColor: '#F0F9FF',
      borderColor: '#BAE6FD',
    },
    {
      icon: Target,
      title: 'Operational Excellence',
      subtitle: 'Improving logistics coordination and operational efficiency with disciplined multimodal freight management across 200+ worldwide corridors.',
      badge: 'Zero Delay SLA',
      preview: 'End-to-End Intermodal Dispatch',
      color: '#059669',
      bgColor: '#ECFDF5',
      borderColor: '#A7F3D0',
    },
    {
      icon: Zap,
      title: 'Innovation',
      subtitle: 'Exploring better processes and technology-driven improvements, including real-time vessel AIS telemetry and digital customs clearance.',
      badge: 'Live Telemetry',
      preview: 'Real-Time GPS Tracking',
      color: '#7C3AED',
      bgColor: '#F5F3FF',
      borderColor: '#DDD6FE',
    },
    {
      icon: Globe,
      title: 'Global Connectivity',
      subtitle: 'Direct freight lanes spanning 200+ countries with bilateral tier-1 carrier contracts and guaranteed space allocations.',
      badge: '200+ Countries',
      preview: 'Tier-1 Carrier Allocations',
      color: '#D97706',
      bgColor: '#FFFBEB',
      borderColor: '#FDE68A',
    },
    {
      icon: FileText,
      title: 'Transparency',
      subtitle: 'Upfront, binding commercial tariffs with transparent itemization, zero hidden surcharges, and fully audited billings.',
      badge: 'Zero Hidden Fees',
      preview: 'Itemized Tariff Guarantee',
      color: '#0F766E',
      bgColor: '#F0FDFA',
      borderColor: '#CCFBF1',
    },
  ];

  // ── Section 5: Our Corporate Direction Strategic Pillars ──
  const corporateDirectionPillars = [
    {
      num: '01',
      eyebrow: '01 · OUR VISION',
      title: 'A Better Future for Logistics',
      desc: 'We aspire to become a trusted logistics partner through innovation, operational excellence and meaningful customer relationships.',
      buttonText: 'Explore Our Vision',
      type: 'vision',
      route: 'our-vision',
      icon: Eye,
      accentColor: '#0284C7',
      bgColor: '#F0F9FF',
      borderColor: '#BAE6FD',
      badge: 'Strategic Vision',
      fullDetails: 'Our vision is to shape a future where global commerce flows with complete predictability, environmental consciousness, and uninterrupted agility. Through investments in next-generation cargo orchestration, zero-emission ground transport, and transparent digital customs APIs, KPL aims to set the worldwide benchmark for dependable, ethical supply chains.',
    },
    {
      num: '02',
      eyebrow: '02 · OUR MISSION',
      title: 'Delivering Value Through Every Connection',
      desc: 'Our mission is to provide dependable, customer-focused logistics solutions that support business growth.',
      buttonText: 'Explore Our Mission',
      type: 'mission',
      route: 'our-mission',
      icon: Target,
      accentColor: '#EA580C',
      bgColor: '#FFF7ED',
      borderColor: '#FFEDD5',
      badge: 'Core Purpose',
      fullDetails: 'We are on a relentless mission to simplify international trade for modern enterprises. By securing guaranteed tier-1 carrier space, maintaining licensed in-house customs brokerage across 200+ jurisdictions, and upholding a 99.4% on-time dispatch SLA, we transform volatile shipping corridors into dependable growth engines for our clients.',
    },
    {
      num: '03',
      eyebrow: '03 · OUR PEOPLE',
      title: 'Leadership That Inspires Progress',
      desc: 'Our people and leadership guide our commitment to professional growth and organizational excellence.',
      buttonText: 'Meet Our Leadership',
      type: 'people',
      route: 'careers',
      icon: Users,
      accentColor: '#059669',
      bgColor: '#ECFDF5',
      borderColor: '#A7F3D0',
      badge: 'Leadership & People',
      fullDetails: 'KPL is powered by a diverse international team of maritime captains, aviation dispatchers, licensed customs attorneys, and multi-modal logistics engineers. Guided by executive leaders with over 3 decades of cross-border experience, our human capital is our greatest competitive advantage — always standing by your cargo 24/7/365.',
    },
  ];

  // Helper for direct page redirection
  const handleCorporateNavigation = (route) => {
    if (onNavigate) {
      onNavigate(route);
    } else {
      window.location.href = `/${route}`;
    }
  };

  // Why Choose KPL 6 Core Pillars with customer-attractive proof
  const whyChooseFeatures = [
    {
      icon: Globe,
      title: 'Global Connectivity',
      subtitle: 'Direct freight lanes spanning 200+ countries with bilateral tier-1 carrier contracts and guaranteed space allocations.',
      badge: '200+ Countries',
    },
    {
      icon: ShieldCheck,
      title: 'Reliable Operations',
      subtitle: 'Strict SLA-backed transit schedules, bonded transport fleets, and proactive contingency routing to prevent supply chain roll-overs.',
      badge: '99.4% On-Time',
    },
    {
      icon: Users,
      title: 'Customer-First Approach',
      subtitle: 'A dedicated logistics account director assigned to your enterprise, ensuring customized commercial terms and immediate responsiveness.',
      badge: 'Dedicated Desk',
    },
    {
      icon: FileText,
      title: 'Transparency',
      subtitle: 'Upfront, binding commercial tariffs with transparent itemization, zero hidden surcharges, and fully audited billings.',
      badge: 'Zero Hidden Fees',
    },
    {
      icon: Monitor,
      title: 'Technology-Driven',
      subtitle: 'Real-time vessel AIS tracking, digital bill of lading management, automated milestones, and predictive transit analytics.',
      badge: 'Live GPS Tracking',
    },
    {
      icon: Headphones,
      title: 'Expert Support',
      subtitle: '24/7/365 active operations dispatch desk with direct phone and instant messaging access to licensed freight coordinators.',
      badge: '<15 Min Response',
    },
  ];

  // Core Services using clear, high-resolution sliced reference images
  const coreServices = [
    {
      id: 'ocean',
      title: 'Ocean Freight',
      desc: 'FCL & LCL full container logistics across all major global maritime corridors with scheduled weekly sailings and guaranteed vessel allocations.',
      image: '/services/ocean-freight.png',
      backupImage: '/about/harbor-cranes-hd.jpg',
      badge: 'FCL & LCL Container',
      tag: 'Maritime',
      route: 'freight',
      stat: 'Weekly Sailings',
    },
    {
      id: 'air',
      title: 'Air Freight',
      desc: 'Priority airport-to-airport and door-to-door express air cargo solutions with daily commercial flight space and dedicated cargo charters.',
      image: '/services/air-freight.png',
      backupImage: '/air-freight.jpg',
      badge: 'Express & Charters',
      tag: 'Aviation',
      route: 'freight',
      stat: '24-48h Express',
    },
    {
      id: 'inland',
      title: 'Inland Transportation',
      desc: 'Modern nationwide ground haulage network featuring GPS-tracked chassis, temperature-controlled reefers, and heavy-haul project cargo trucks.',
      image: '/services/inland.png',
      backupImage: '/land-freight.jpg',
      badge: 'Road & Intermodal Rail',
      tag: 'Ground',
      route: 'freight',
      stat: 'Nationwide Fleet',
    },
    {
      id: 'customs',
      title: 'Customs Clearance',
      desc: 'Certified in-house customs brokerage, expert HSN classification, statutory duty calculation, and zero-delay border documentation filing.',
      image: '/services/customs-clearance.png',
      backupImage: '/quality-assurance-hero.jpg',
      badge: 'Licensed Brokerage',
      tag: 'Compliance',
      route: 'customs-compliance',
      stat: '99.8% 1st-Pass Clearance',
    },
  ];

  const currentSlideData = whoWeAreSlides[activeSlide];
  const CurrentIcon = currentSlideData.icon;
  const currentStorySlideData = ourStorySlides[activeStorySlide];

  return (
    <div
      className="about-page-root"
      style={{
        width: '100%',
        minHeight: '100vh',
        backgroundColor: '#FFFFFF',
        position: 'relative',
        overflowX: 'clip',
        color: '#0F172A',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif)',
      }}
    >
      <style>{`
        /* Smooth Responsive Layout Guides matching Track Cargo & Support */
        :root {
          --about-padding: var(--section-horizontal-padding, 132px);
          --primary-navy: #0A1E3F;
          --primary-orange: #EA580C;
          --secondary-orange: #C2410C;
          --accent-blue: #0284C7;
          --slate-bg: #F8FAFC;
          --border-subtle: #E2E8F0;
        }

        .about-section-container {
          width: 100%;
          box-sizing: border-box;
        }

        .about-section-padding {
          padding-left: var(--section-horizontal-padding, 132px) !important;
          padding-right: var(--section-horizontal-padding, 132px) !important;
          box-sizing: border-box !important;
        }

        /* Section Eyebrow Tag */
        .about-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #EA580C;
          margin-bottom: 14px;
        }

        .about-eyebrow::before {
          content: "";
          display: inline-block;
          width: 20px;
          height: 3px;
          border-radius: 2px;
          background-color: #EA580C;
          flex-shrink: 0;
        }

        /* 2-Column Standard Split */
        .about-two-col-grid {
          display: grid;
          grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
          gap: clamp(32px, 5vw, 64px);
          align-items: center;
        }

        .about-two-col-grid-reversed {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
          gap: clamp(32px, 5vw, 64px);
          align-items: center;
        }

        /* 3-Col Cards Grid */
        .about-three-col-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
        }

        /* 4-Col Services Grid */
        .about-four-col-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 22px;
        }

        /* 6-Col / 3x2 Grid for Why Choose Us */
        .about-why-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 18px;
        }

        /* Slanted Visual Mask (Matches Reference Image AKPL Building & Harbor) */
        .about-slanted-card {
          position: relative;
          border-radius: 20px;
          overflow: hidden;
          border: 1px solid #E2E8F0;
          box-shadow: 0 10px 30px -10px rgba(15, 23, 42, 0.08);
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
        }

        .about-slanted-card:hover {
          transform: translateY(-4px);
          border-color: #FED7AA;
          box-shadow: 0 20px 45px -10px rgba(234, 88, 12, 0.12);
        }

        /* Interactive Service Card Hover Effect */
        .about-service-card {
          position: relative;
          background: #FFFFFF;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #E2E8F0;
          transition: all 0.28s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
          box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
        }

        .about-service-card:hover {
          transform: translateY(-6px);
          border-color: #EA580C;
          box-shadow: 0 20px 35px -10px rgba(234, 88, 12, 0.18), 0 4px 12px rgba(15, 23, 42, 0.08);
        }

        .about-service-card:hover .about-service-img {
          transform: scale(1.06);
        }

        .about-service-card:hover .about-service-arrow-btn {
          background-color: #EA580C !important;
          color: #FFFFFF !important;
          transform: translateX(3px);
        }

        /* Slideshow Chevron Hover Buttons */
        .slideshow-nav-btn {
          opacity: 0;
          transition: all 0.2s ease;
        }

        .about-slanted-card:hover .slideshow-nav-btn {
          opacity: 1;
        }

        /* Global Network Animations */
        @keyframes networkDash {
          to {
            stroke-dashoffset: -40;
          }
        }

        @keyframes networkPulse {
          0% {
            transform: scale(0.85);
            opacity: 0.95;
          }
          50% {
            transform: scale(2.4);
            opacity: 0.15;
          }
          100% {
            transform: scale(0.85);
            opacity: 0;
          }
        }

        @keyframes mapFloatGentle {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }

        @keyframes liveBeaconGlow {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.4);
          }
          50% {
            box-shadow: 0 0 0 6px rgba(34, 197, 94, 0);
          }
        }

        .network-trade-line {
          stroke-dasharray: 6 5;
          animation: networkDash 2s linear infinite;
        }

        .network-beacon-ring {
          animation: networkPulse 2.2s cubic-bezier(0.2, 0.8, 0.2, 1) infinite;
          transform-origin: center;
        }

        .network-float {
          animation: mapFloatGentle 4s ease-in-out infinite;
        }

        .network-live-beacon {
          animation: liveBeaconGlow 2s infinite;
        }

        /* Global Network 2-Column Responsive Layout */
        .about-network-showcase {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
          gap: clamp(28px, 4vw, 56px);
          align-items: center;
        }

        /* Responsive Breakpoints */
        @media (max-width: 1080px) {
          .about-two-col-grid,
          .about-two-col-grid-reversed,
          .about-network-showcase {
            grid-template-columns: minmax(0, 1fr) !important;
            gap: 36px !important;
          }
          .about-three-col-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .about-four-col-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
          .about-why-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .about-three-col-grid,
          .about-four-col-grid,
          .about-why-grid {
            grid-template-columns: minmax(0, 1fr);
          }
          .about-hero-actions {
            flex-direction: column;
            width: 100%;
            align-items: stretch !important;
          }
          .about-hero-actions button {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>

      {/* ── 1. Global Navigation Header ── */}
      <Header
        onTrackClick={() => openModal('track')}
        onQuoteClick={() => openModal('quote')}
        currentRoute="about"
        bgTheme="light"
        onNavigate={onNavigate}
      />

      {/* =========================================================================
          HERO BANNER SECTION — LUXURY LIGHT / WHITE SHADE EXECUTIVE PANORAMA
          With daylight vessel backdrop, luminous white sky fade, and high-impact CTAs
          ========================================================================= */}
      <section
        className="about-hero-banner"
        style={{
          width: '100%',
          maxWidth: '100vw',
          position: 'relative',
          overflow: 'hidden',
          minHeight: '520px',
          padding: '24px 0 64px 0',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          backgroundColor: '#F8FAFC',
          borderBottom: '1px solid #E2E8F0',
          boxSizing: 'border-box',
        }}
      >
        {/* Full-Width Daylight Maritime Container Vessel Background */}
        <img
          src="/sunrise-container-ship-at-port.png"
          alt="Connecting Global Trade - KPL Logistics Port"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'right 40%',
            display: 'block',
            zIndex: 0,
            filter: 'contrast(1.04) brightness(1.02) saturate(1.05)',
          }}
          onError={(e) => {
            e.currentTarget.src = '/about-hero-container-ship.jpg';
          }}
        />

        {/* Luminous White Shade Gradient Overlay (Crisp white left fade into maritime harbor right) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(90deg,
              rgba(255, 255, 255, 0.99) 0%,
              rgba(255, 255, 255, 0.96) 36%,
              rgba(255, 255, 255, 0.88) 52%,
              rgba(255, 255, 255, 0.52) 72%,
              rgba(255, 255, 255, 0.12) 88%,
              rgba(255, 255, 255, 0.0) 100%)`,
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        {/* Subtle Ambient Warm Sunlight Accent Glow */}
        <div
          style={{
            position: 'absolute',
            top: '10%',
            left: '5%',
            width: '460px',
            height: '340px',
            background: 'radial-gradient(circle, rgba(234, 88, 12, 0.06) 0%, rgba(255, 255, 255, 0) 70%)',
            pointerEvents: 'none',
            zIndex: 1,
          }}
        />

        {/* Hero Content Container — Strictly locked to Navbar Home margin */}
        <div
          className="about-section-container about-section-padding"
          style={{
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            width: '100%',
            paddingLeft: 'var(--section-horizontal-padding, 132px)',
            paddingRight: 'var(--section-horizontal-padding, 132px)',
            boxSizing: 'border-box',
          }}
        >
          {/* Breadcrumb Navigation Bar — Aligned directly to Home in Navbar */}
          <nav
            aria-label="Breadcrumb"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '12.5px',
              color: '#64748B',
              margin: '0 0 24px 0',
              padding: 0,
              fontWeight: '600',
            }}
          >
            <button
              onClick={() => onNavigate && onNavigate('home')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                color: '#EA580C',
                fontWeight: '700',
                background: 'none',
                border: 'none',
                padding: 0,
                margin: 0,
                cursor: 'pointer',
                fontSize: '12.5px',
                transition: 'color 0.15s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#0A1E3F')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#EA580C')}
            >
              <Home size={13.5} strokeWidth={2.4} />
              <span>Home</span>
            </button>

            <span style={{ color: '#CBD5E1', userSelect: 'none' }}>/</span>

            <span style={{ color: '#64748B', fontWeight: '500' }}>
              Our Company
            </span>

            <span style={{ color: '#CBD5E1', userSelect: 'none' }}>/</span>

            <span style={{ color: '#0A1E3F', fontWeight: '700' }}>
              About KPL
            </span>
          </nav>

          {/* Section 1 Eyebrow Label — Aligned flush with Navbar Home guide */}
          <div
            className="about-eyebrow"
            style={{
              fontSize: '11.5px',
              marginBottom: '14px',
              marginTop: '70px',
              marginLeft: 0,
              paddingLeft: 0,
            }}
          >
            ABOUT KPL · WHO WE ARE
          </div>

          {/* Main Hero Heading — Deep Executive Navy with Sunset Orange Accent */}
          <h1
            style={{
              fontSize: 'clamp(22px, 2.2vw, 28px)',
              fontWeight: '900',
              color: '#0A1E3F',
              lineHeight: '1.24',
              letterSpacing: '-0.4px',
              margin: '0 0 16px 0',
              padding: 0,
              maxWidth: '720px',
            }}
          >
            Connecting Businesses.{' '}
            <span style={{ color: '#EA580C' }}>
              Moving the World Forward.
            </span>
          </h1>

          {/* Subtitle - 2 Structured Paragraphs with High Contrast & Legibility */}
          <div
            style={{
              maxWidth: '660px',
              margin: '0 0 22px 0',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <p
              style={{
                fontSize: '13.5px',
                color: '#334155',
                lineHeight: '1.68',
                margin: 0,
                fontWeight: '450',
              }}
            >
              KPL is committed to helping businesses move forward through dependable logistics solutions, efficient operations and customer-focused services.
            </p>
            <p
              style={{
                fontSize: '13px',
                color: '#64748B',
                lineHeight: '1.68',
                margin: 0,
                fontWeight: '400',
              }}
            >
              We believe logistics is more than moving goods from one destination to another. It is about creating meaningful connections, building trust and supporting businesses with solutions that make supply chains work better.
            </p>
          </div>

          {/* Value Highlights Strip — Premium Light Badges */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              flexWrap: 'wrap',
              marginBottom: '26px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                padding: '6px 14px',
                fontSize: '12px',
                fontWeight: '600',
                color: '#1E293B',
                boxShadow: '0 2px 6px rgba(15, 23, 42, 0.04)',
              }}
            >
              <CheckCheck size={15} color="#EA580C" strokeWidth={2.6} />
              <span>Dependable Logistics Solutions</span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                padding: '6px 14px',
                fontSize: '12px',
                fontWeight: '600',
                color: '#1E293B',
                boxShadow: '0 2px 6px rgba(15, 23, 42, 0.04)',
              }}
            >
              <CheckCheck size={15} color="#EA580C" strokeWidth={2.6} />
              <span>Efficient Operations</span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                padding: '6px 14px',
                fontSize: '12px',
                fontWeight: '600',
                color: '#1E293B',
                boxShadow: '0 2px 6px rgba(15, 23, 42, 0.04)',
              }}
            >
              <CheckCheck size={15} color="#EA580C" strokeWidth={2.6} />
              <span>Customer-Focused Services</span>
            </div>
          </div>

          {/* Hero Action Buttons */}
          <div
            className="about-hero-actions"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              flexWrap: 'wrap',
            }}
          >
            <Magnet {...TILE_MAGNET_PROPS}>
              <button
                type="button"
                onClick={() => scrollToSection(whoWeAreRef)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#EA580C',
                  color: '#FFFFFF',
                  padding: '12px 24px',
                  borderRadius: '10px',
                  fontSize: '13.5px',
                  fontWeight: '700',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(234, 88, 12, 0.35)',
                  transition: 'all 0.18s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#C2410C';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#EA580C';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <span>Explore Our Company</span>
                <ArrowRight size={15} strokeWidth={2.4} />
              </button>
            </Magnet>

            <Magnet {...TILE_MAGNET_PROPS}>
              <button
                type="button"
                onClick={() => (onNavigate ? onNavigate('support') : openModal('quote'))}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#0A1E3F',
                  color: '#FFFFFF',
                  padding: '12px 22px',
                  borderRadius: '10px',
                  fontSize: '13.5px',
                  fontWeight: '700',
                  border: '1px solid #0A1E3F',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(10, 30, 63, 0.12)',
                  transition: 'all 0.18s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#1E293B';
                  e.currentTarget.style.borderColor = '#EA580C';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#0A1E3F';
                  e.currentTarget.style.borderColor = '#0A1E3F';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <span>Contact Us</span>
                <ChevronRight size={15} strokeWidth={2.4} />
              </button>
            </Magnet>

            <button
              type="button"
              onClick={() => setVideoModalOpen(true)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                color: '#0A1E3F',
                padding: '10px 18px',
                borderRadius: '10px',
                fontSize: '13.5px',
                fontWeight: '700',
                border: '1px solid #E2E8F0',
                boxShadow: '0 2px 6px rgba(15, 23, 42, 0.04)',
                cursor: 'pointer',
                transition: 'all 0.18s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#EA580C';
                e.currentTarget.style.color = '#EA580C';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#E2E8F0';
                e.currentTarget.style.color = '#0A1E3F';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div
                style={{
                  width: '26px',
                  height: '26px',
                  borderRadius: '50%',
                  backgroundColor: '#FFF7ED',
                  border: '1px solid #FDBA74',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Play size={11} fill="#EA580C" color="#EA580C" style={{ marginLeft: '1px' }} />
              </div>
              <span>Watch Video</span>
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: COMPANY INTRODUCTION
          More Than Logistics. We Build Connections.
          ========================================================================= */}
      <section
        ref={whoWeAreRef}
        style={{
          padding: 'clamp(56px, 6vw, 84px) 0',
          backgroundColor: '#FFFFFF',
          position: 'relative',
        }}
      >
        <div className="about-section-container about-section-padding">
          {/* Part A: Who We Are */}
          <div className="about-two-col-grid" style={{ marginBottom: 'clamp(56px, 6vw, 84px)' }}>
            <div>
              <div className="about-eyebrow">Company Introduction</div>
              <h2
                style={{
                  fontSize: 'clamp(21px, 2.1vw, 28px)',
                  fontWeight: '900',
                  color: '#0A1E3F',
                  lineHeight: '1.2',
                  letterSpacing: '-0.5px',
                  margin: '0 0 16px 0',
                }}
              >
                More Than Logistics.{' '}
                <span style={{ color: '#EA580C' }}>We Build Connections.</span>
              </h2>

              <p
                style={{
                  fontSize: '15.5px',
                  color: '#475569',
                  lineHeight: '1.68',
                  margin: '0 0 14px 0',
                  fontWeight: '400',
                }}
              >
                At KPL, we understand that every shipment represents a business commitment, every delivery creates an opportunity and every customer relationship deserves trust.
              </p>

              <p
                style={{
                  fontSize: '15.5px',
                  color: '#475569',
                  lineHeight: '1.68',
                  margin: '0 0 14px 0',
                  fontWeight: '400',
                }}
              >
                Our approach focuses on understanding business requirements, coordinating logistics activities and continuously improving service delivery.
              </p>

              <p
                style={{
                  fontSize: '15.5px',
                  color: '#475569',
                  lineHeight: '1.68',
                  margin: '0 0 24px 0',
                  fontWeight: '400',
                }}
              >
                Through professional operations, customer collaboration and a commitment to quality, we aim to become a dependable logistics partner for businesses.
              </p>

              {/* 3 Core Identity Badges */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  flexWrap: 'wrap',
                  marginBottom: '28px',
                }}
              >
                {['Business Commitment', 'Customer Collaboration', 'Commitment to Quality'].map((pillar) => (
                  <div
                    key={pillar}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 16px',
                      backgroundColor: '#FFF7ED',
                      border: '1px solid #FFEDD5',
                      borderRadius: '30px',
                      color: '#C2410C',
                      fontSize: '13px',
                      fontWeight: '700',
                    }}
                  >
                    <CheckCircle2 size={16} color="#EA580C" strokeWidth={2.5} />
                    <span>{pillar}</span>
                  </div>
                ))}
              </div>

              <Magnet {...TILE_MAGNET_PROPS}>
                <button
                  type="button"
                  onClick={() => scrollToSection(whyChooseRef)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: '#ffffff',
                    color: '#0A1E3F',
                    padding: '11px 22px',
                    borderRadius: '10px',
                    border: '2px solid #EA580C',
                    fontSize: '14px',
                    fontWeight: '700',
                    cursor: 'pointer',
                    transition: 'all 0.18s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#EA580C';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#ffffff';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <span>Learn More About Us</span>
                  <ArrowRight size={15} strokeWidth={2.4} />
                </button>
              </Magnet>
            </div>

            {/* Right: Modern Automatic Changing HD Image Carousel with Live Operations */}
            <div
              style={{ position: 'relative' }}
              onMouseEnter={() => setIsSliderHovered(true)}
              onMouseLeave={() => setIsSliderHovered(false)}
            >
              {/* Slanted Accent Backdrop */}
              <div
                style={{
                  position: 'absolute',
                  inset: '-12px',
                  background: 'linear-gradient(135deg, rgba(234, 88, 12, 0.15) 0%, rgba(10, 30, 63, 0.08) 100%)',
                  borderRadius: '24px',
                  transform: 'rotate(-1.5deg)',
                  zIndex: 0,
                }}
              />

              {/* Main Image Slider Container */}
              <div
                className="about-slanted-card"
                style={{
                  position: 'relative',
                  zIndex: 1,
                  height: '360px',
                  backgroundColor: '#0A1E3F',
                  userSelect: 'none',
                }}
              >
                {/* Images Stack with Smooth Cross-Fade Transition */}
                {whoWeAreSlides.map((slide, index) => {
                  const isCurrent = index === activeSlide;
                  return (
                    <div
                      key={slide.id}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        opacity: isCurrent ? 1 : 0,
                        transform: isCurrent ? 'scale(1)' : 'scale(1.04)',
                        transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
                        pointerEvents: isCurrent ? 'auto' : 'none',
                        zIndex: isCurrent ? 1 : 0,
                      }}
                    >
                      <img
                        src={slide.image}
                        alt={slide.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block',
                        }}
                        onError={(e) => {
                          e.currentTarget.src = slide.backup;
                        }}
                      />
                    </div>
                  );
                })}

                {/* Top Subtle Overlay for Slide Badge & Progress Dots */}
                <div
                  style={{
                    position: 'absolute',
                    top: '14px',
                    left: '16px',
                    right: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    zIndex: 10,
                  }}
                >
                  {/* Category Pill - Transparent Glass Capsule */}
                  <div
                    style={{
                      backgroundColor: 'rgba(10, 30, 63, 0.45)',
                      backdropFilter: 'blur(10px)',
                      WebkitBackdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      borderRadius: '8px',
                      padding: '6px 14px',
                      fontSize: '11.5px',
                      fontWeight: '800',
                      color: '#FED7AA',
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                      boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)',
                    }}
                  >
                    {currentSlideData.caption}
                  </div>

                  {/* Slide Indicators / Dots - Transparent Capsule */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      backgroundColor: 'rgba(10, 30, 63, 0.45)',
                      backdropFilter: 'blur(10px)',
                      WebkitBackdropFilter: 'blur(10px)',
                      padding: '6px 12px',
                      borderRadius: '20px',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)',
                    }}
                  >
                    {whoWeAreSlides.map((_, dotIdx) => {
                      const isActiveDot = dotIdx === activeSlide;
                      return (
                        <button
                          key={dotIdx}
                          type="button"
                          onClick={() => setActiveSlide(dotIdx)}
                          aria-label={`Go to slide ${dotIdx + 1}`}
                          style={{
                            width: isActiveDot ? '22px' : '6px',
                            height: '6px',
                            borderRadius: '3px',
                            backgroundColor: isActiveDot ? '#EA580C' : 'rgba(255, 255, 255, 0.5)',
                            border: 'none',
                            padding: 0,
                            cursor: 'pointer',
                            transition: 'all 0.25s ease',
                          }}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Left & Right Interactive Chevron Buttons */}
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  className="slideshow-nav-btn"
                  aria-label="Previous image"
                  style={{
                    position: 'absolute',
                    left: '12px',
                    top: '46%',
                    transform: 'translateY(-50%)',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(10, 30, 63, 0.5)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                    color: '#FFFFFF',
                    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    zIndex: 10,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#EA580C';
                    e.currentTarget.style.borderColor = '#EA580C';
                    e.currentTarget.style.color = '#FFFFFF';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(10, 30, 63, 0.5)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                    e.currentTarget.style.color = '#FFFFFF';
                  }}
                >
                  <ChevronLeft size={16} strokeWidth={2.4} />
                </button>

                <button
                  type="button"
                  onClick={handleNextSlide}
                  className="slideshow-nav-btn"
                  aria-label="Next image"
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '46%',
                    transform: 'translateY(-50%)',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(10, 30, 63, 0.5)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                    color: '#FFFFFF',
                    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    zIndex: 10,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#EA580C';
                    e.currentTarget.style.borderColor = '#EA580C';
                    e.currentTarget.style.color = '#FFFFFF';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(10, 30, 63, 0.5)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                    e.currentTarget.style.color = '#FFFFFF';
                  }}
                >
                  <ChevronRight size={16} strokeWidth={2.4} />
                </button>

                {/* Floating Operations Badge - Transparent Glass Styling */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '16px',
                    left: '16px',
                    right: '16px',
                    backgroundColor: 'rgba(10, 30, 63, 0.72)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1.5px solid #FED7AA',
                    boxShadow: '0 0 0 2px rgba(255, 255, 255, 0.45), 0 12px 32px rgba(0, 0, 0, 0.35)',
                    borderRadius: '14px',
                    padding: '12px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    color: '#FFFFFF',
                    zIndex: 10,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        backgroundColor: '#EA580C',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: '0 4px 12px rgba(234, 88, 12, 0.4)',
                      }}
                    >
                      <CurrentIcon size={19} color="#FFFFFF" strokeWidth={2.3} />
                    </div>
                    <div>
                      <div style={{ fontSize: '13.5px', fontWeight: '800', color: '#FFFFFF', letterSpacing: '-0.2px' }}>
                        {currentSlideData.title}
                      </div>
                      <div style={{ fontSize: '11.5px', color: '#E2E8F0' }}>
                        {currentSlideData.subtitle}
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: '17px', fontWeight: '900', color: '#FED7AA' }}>
                      {currentSlideData.metric}
                    </div>
                    <div style={{ fontSize: '10.5px', color: '#CBD5E1', fontWeight: '700', textTransform: 'uppercase' }}>
                      {currentSlideData.metricLabel}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Part B: Our Story */}
          <div ref={storyRef} className="about-two-col-grid-reversed" style={{ alignItems: 'center' }}>
            {/* Left: Auto-Changing HD Image Carousel for Our Story */}
            <div
              style={{ position: 'relative' }}
              onMouseEnter={() => setIsStorySliderHovered(true)}
              onMouseLeave={() => setIsStorySliderHovered(false)}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: '-12px',
                  background: 'linear-gradient(135deg, rgba(2, 132, 199, 0.12) 0%, rgba(234, 88, 12, 0.1) 100%)',
                  borderRadius: '24px',
                  transform: 'rotate(1.5deg)',
                  zIndex: 0,
                }}
              />
              <div
                className="about-slanted-card"
                style={{
                  position: 'relative',
                  zIndex: 1,
                  height: '360px',
                  backgroundColor: '#0A1E3F',
                  userSelect: 'none',
                }}
              >
                {/* Images Stack with Smooth Cross-Fade Transition */}
                {ourStorySlides.map((slide, index) => {
                  const isCurrent = index === activeStorySlide;
                  return (
                    <div
                      key={slide.id}
                      style={{
                        position: 'absolute',
                        inset: 0,
                        opacity: isCurrent ? 1 : 0,
                        transform: isCurrent ? 'scale(1)' : 'scale(1.04)',
                        transition: 'opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)',
                        pointerEvents: isCurrent ? 'auto' : 'none',
                        zIndex: isCurrent ? 1 : 0,
                      }}
                    >
                      <img
                        src={slide.image}
                        alt={slide.caption}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          display: 'block',
                        }}
                        onError={(e) => {
                          e.currentTarget.src = slide.backup;
                        }}
                      />
                    </div>
                  );
                })}

                {/* Top Subtle Overlay for Slide Badge & Progress Dots */}
                <div
                  style={{
                    position: 'absolute',
                    top: '14px',
                    left: '16px',
                    right: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    zIndex: 10,
                  }}
                >
                  {/* Category Pill - Transparent Glass Capsule */}
                  < div
                    style={{
                      backgroundColor: 'rgba(10, 30, 63, 0.45)',
                      backdropFilter: 'blur(10px)',
                      WebkitBackdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      borderRadius: '8px',
                      padding: '6px 14px',
                      fontSize: '11.5px',
                      fontWeight: '800',
                      color: '#FED7AA',
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                      boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)',
                    }}
                  >
                    {currentStorySlideData.caption}
                  </div>

                  {/* Slide Indicators / Dots */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      backgroundColor: 'rgba(10, 30, 63, 0.45)',
                      backdropFilter: 'blur(10px)',
                      WebkitBackdropFilter: 'blur(10px)',
                      padding: '6px 12px',
                      borderRadius: '20px',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      boxShadow: '0 4px 14px rgba(0, 0, 0, 0.25)',
                    }}
                  >
                    {ourStorySlides.map((_, dotIdx) => {
                      const isActiveDot = dotIdx === activeStorySlide;
                      return (
                        <button
                          key={dotIdx}
                          type="button"
                          onClick={() => setActiveStorySlide(dotIdx)}
                          aria-label={`Go to story slide ${dotIdx + 1}`}
                          style={{
                            width: isActiveDot ? '22px' : '6px',
                            height: '6px',
                            borderRadius: '3px',
                            backgroundColor: isActiveDot ? '#EA580C' : 'rgba(255, 255, 255, 0.5)',
                            border: 'none',
                            padding: 0,
                            cursor: 'pointer',
                            transition: 'all 0.25s ease',
                          }}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Left & Right Interactive Chevron Buttons */}
                <button
                  type="button"
                  onClick={handlePrevStorySlide}
                  className="slideshow-nav-btn"
                  aria-label="Previous story image"
                  style={{
                    position: 'absolute',
                    left: '12px',
                    top: '46%',
                    transform: 'translateY(-50%)',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(10, 30, 63, 0.5)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                    color: '#FFFFFF',
                    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    zIndex: 10,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#EA580C';
                    e.currentTarget.style.borderColor = '#EA580C';
                    e.currentTarget.style.color = '#FFFFFF';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(10, 30, 63, 0.5)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                    e.currentTarget.style.color = '#FFFFFF';
                  }}
                >
                  <ChevronLeft size={16} strokeWidth={2.4} />
                </button>

                <button
                  type="button"
                  onClick={handleNextStorySlide}
                  className="slideshow-nav-btn"
                  aria-label="Next story image"
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '46%',
                    transform: 'translateY(-50%)',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(10, 30, 63, 0.5)',
                    backdropFilter: 'blur(8px)',
                    WebkitBackdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                    color: '#FFFFFF',
                    boxShadow: '0 6px 16px rgba(0, 0, 0, 0.25)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    zIndex: 10,
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#EA580C';
                    e.currentTarget.style.borderColor = '#EA580C';
                    e.currentTarget.style.color = '#FFFFFF';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(10, 30, 63, 0.5)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                    e.currentTarget.style.color = '#FFFFFF';
                  }}
                >
                  <ChevronRight size={16} strokeWidth={2.4} />
                </button>

                {/* Floating Metric Badge - Dynamic Synchronized with Active Story Slide (Transparent Glass Styling) */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '16px',
                    left: '16px',
                    right: '16px',
                    backgroundColor: 'rgba(10, 30, 63, 0.72)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1.5px solid #FED7AA',
                    boxShadow: '0 0 0 2px rgba(255, 255, 255, 0.45), 0 12px 32px rgba(0, 0, 0, 0.35)',
                    borderRadius: '14px',
                    padding: '12px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    color: '#FFFFFF',
                    zIndex: 10,
                  }}
                >
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: '800', color: '#FB923C', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '2px' }}>
                      {currentStorySlideData.badgeEyebrow}
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: '900', color: '#FFFFFF' }}>
                      {currentStorySlideData.badgeTitle}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: '16px', fontWeight: '900', color: '#FED7AA' }}>
                      {currentStorySlideData.stat}
                    </div>
                    <div style={{ fontSize: '10.5px', color: '#CBD5E1', fontWeight: '700', textTransform: 'uppercase' }}>
                      {currentStorySlideData.statLabel}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Story Narrative */}
            <div>
              <div className="about-eyebrow">Our Story</div>
              <h2
                style={{
                  fontSize: 'clamp(21px, 2.1vw, 28px)',
                  fontWeight: '900',
                  color: '#0A1E3F',
                  lineHeight: '1.2',
                  letterSpacing: '-0.5px',
                  margin: '0 0 16px 0',
                }}
              >
                A Journey Driven by{' '}
                <span style={{ color: '#EA580C' }}>Trust and Excellence</span>
              </h2>

              <p
                style={{
                  fontSize: '15.5px',
                  color: '#475569',
                  lineHeight: '1.68',
                  margin: '0 0 16px 0',
                }}
              >
                Every container dispatched across oceans, every air pallet cleared through international customs represents
                a vital commercial milestone for our clients. Founded with a mission to dismantle trade friction, KPL has
                grown from an ambitious regional forwarding team into an integrated global logistics leader trusted by
                over 1,200+ enterprise corporations, manufacturers, and trading houses worldwide.
              </p>

              <p
                style={{
                  fontSize: '15px',
                  color: '#64748B',
                  lineHeight: '1.65',
                  margin: '0 0 24px 0',
                }}
              >
                Through continuous investments in licensed customs intelligence, direct container vessel berthing rights,
                and digital cargo milestone tracking, our journey remains guided by one core principle: making global
                logistics unconditionally transparent, cost-efficient, and dependable.
              </p>

              <Magnet {...TILE_MAGNET_PROPS}>
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(true)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    backgroundColor: '#EA580C',
                    color: '#FFFFFF',
                    padding: '11px 24px',
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: '700',
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(234, 88, 12, 0.35)',
                    transition: 'all 0.18s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#C2410C')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#EA580C')}
                >
                  <Play size={14} fill="#FFFFFF" color="#FFFFFF" />
                  <span>Explore Our Journey</span>
                </button>
              </Magnet>
            </div>
          </div>
        </div>
      </section>



      {/* =========================================================================
          SECTION 3: WHAT MAKES KPL DIFFERENT?
          Reliability · Customer Commitment · Operational Excellence · Innovation · Global Connectivity · Transparency
          Side-by-side: Narrative CTA + 6 High-Impact Strategic Strength Tiles
          ========================================================================= */}
      <section
        ref={whyChooseRef}
        style={{
          padding: 'clamp(56px, 6vw, 84px) 0',
          backgroundColor: '#FFFFFF',
          position: 'relative',
        }}
      >
        <div className="about-section-container about-section-padding">
          <div className="about-two-col-grid" style={{ alignItems: 'flex-start' }}>
            {/* Left Narrative Column */}
            <div style={{ position: 'sticky', top: '100px' }}>
              <div className="about-eyebrow">What Makes KPL Different?</div>
              <h2
                style={{
                  fontSize: 'clamp(21px, 2.1vw, 28px)',
                  fontWeight: '900',
                  color: '#0A1E3F',
                  lineHeight: '1.18',
                  letterSpacing: '-0.5px',
                  margin: '0 0 16px 0',
                }}
              >
                What Makes{' '}
                <span style={{ color: '#EA580C' }}>KPL Different?</span>
              </h2>

              <p
                style={{
                  fontSize: '15.5px',
                  color: '#475569',
                  lineHeight: '1.68',
                  margin: '0 0 24px 0',
                }}
              >
                We combine extensive global carrier contracts with granular local operational mastery to provide
                end-to-end supply chain solutions that help your enterprise operate with confidence, agility, and predictability.
              </p>

              {/* Stats Highlight Bar - Clean Corporate Solid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '16px',
                  padding: '20px',
                  backgroundColor: '#F8FAFC',
                  borderRadius: '16px',
                  border: '1px solid #E2E8F0',
                  marginBottom: '28px',
                }}
              >
                <div>
                  <div style={{ fontSize: '26px', fontWeight: '900', color: '#EA580C' }}>99.4%</div>
                  <div style={{ fontSize: '12px', fontWeight: '700', color: '#475569', textTransform: 'uppercase' }}>
                    On-Time Vessel Dispatch
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '26px', fontWeight: '900', color: '#0A1E3F' }}>&lt; 2 Hrs</div>
                  <div style={{ fontSize: '12px', fontWeight: '700', color: '#475569', textTransform: 'uppercase' }}>
                    Rapid Tariff Quote
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', marginBottom: '20px' }}>
                <Magnet {...TILE_MAGNET_PROPS}>
                  <button
                    type="button"
                    onClick={() => openModal('quote')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      backgroundColor: '#EA580C',
                      color: '#FFFFFF',
                      padding: '12px 24px',
                      borderRadius: '10px',
                      fontSize: '14px',
                      fontWeight: '700',
                      border: 'none',
                      cursor: 'pointer',
                      boxShadow: '0 4px 14px rgba(234, 88, 12, 0.35)',
                      transition: 'all 0.18s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#C2410C')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#EA580C')}
                  >
                    <span>Request Instant Quote</span>
                    <ArrowRight size={15} strokeWidth={2.4} />
                  </button>
                </Magnet>

                <button
                  type="button"
                  onClick={() => openModal('track')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    backgroundColor: 'transparent',
                    color: '#0A1E3F',
                    padding: '12px 18px',
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: '700',
                    border: '1px solid #CBD5E1',
                    cursor: 'pointer',
                    transition: 'all 0.18s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#EA580C';
                    e.currentTarget.style.color = '#EA580C';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#CBD5E1';
                    e.currentTarget.style.color = '#0A1E3F';
                  }}
                >
                  <Compass size={15} strokeWidth={2.2} />
                  <span>Track Consignment</span>
                </button>
              </div>

              {/* Live Operational Capability Indicator */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 14px',
                  backgroundColor: '#F8FAFC',
                  borderRadius: '100px',
                  border: '1px solid #E2E8F0',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: '#475569',
                }}
              >
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#10B981',
                    boxShadow: '0 0 0 3px rgba(16, 185, 129, 0.2)',
                  }}
                />
                <span>Active 24/7 Operations · 200+ Global Corridors</span>
              </div>
            </div>

            {/* Right: 6 Feature Cards (Grid 2x3) with Operational Previews */}
            <div className="about-why-grid">
              {whatMakesKplDifferent.map((feat) => {
                const IconComponent = feat.icon;
                return (
                  <Magnet key={feat.title} {...TILE_MAGNET_PROPS}>
                    <div
                      style={{
                        backgroundColor: '#FFFFFF',
                        border: '1px solid #E2E8F0',
                        borderRadius: '16px',
                        padding: '24px 20px',
                        display: 'flex',
                        flexDirection: 'column',
                        height: '100%',
                        boxShadow: '0 4px 14px rgba(15, 23, 42, 0.03)',
                        transition: 'all 0.2s ease',
                        boxSizing: 'border-box',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = feat.color;
                        e.currentTarget.style.transform = 'translateY(-3px)';
                        e.currentTarget.style.boxShadow = `0 12px 28px -6px ${feat.color}25`;
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = '#E2E8F0';
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = '0 4px 14px rgba(15, 23, 42, 0.03)';
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: '14px',
                        }}
                      >
                        <div
                          style={{
                            width: '42px',
                            height: '42px',
                            borderRadius: '12px',
                            backgroundColor: feat.bgColor,
                            border: `1px solid ${feat.borderColor}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <IconComponent size={20} color={feat.color} strokeWidth={2.4} />
                        </div>
                        <span
                          style={{
                            fontSize: '11px',
                            fontWeight: '700',
                            color: feat.color,
                            backgroundColor: feat.bgColor,
                            padding: '3px 8px',
                            borderRadius: '6px',
                            border: `1px solid ${feat.borderColor}`,
                          }}
                        >
                          {feat.badge}
                        </span>
                      </div>

                      <h4
                        style={{
                          fontSize: '16px',
                          fontWeight: '800',
                          color: '#0A1E3F',
                          margin: '0 0 8px 0',
                        }}
                      >
                        {feat.title}
                      </h4>

                      <p
                        style={{
                          fontSize: '13px',
                          color: '#64748B',
                          lineHeight: '1.55',
                          margin: '0 0 14px 0',
                          flexGrow: 1,
                        }}
                      >
                        {feat.subtitle}
                      </p>

                      {/* Operational Capability Preview Tag */}
                      <div
                        style={{
                          paddingTop: '10px',
                          borderTop: '1px solid #F1F5F9',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '11.5px',
                          fontWeight: '600',
                          color: feat.color,
                        }}
                      >
                        <CheckCircle2 size={13} strokeWidth={2.4} color={feat.color} />
                        <span>{feat.preview}</span>
                      </div>
                    </div>
                  </Magnet>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: OUR GLOBAL NETWORK (Pillar 4)
          Regional Strategic Gateways & Global Carrier Alliances
          ========================================================================= */}
      <section
        ref={networkRef}
        style={{
          padding: 'clamp(56px, 6vw, 84px) 0',
          backgroundColor: '#FFFFFF',
          color: '#0F172A',
          position: 'relative',
          overflow: 'hidden',
          borderTop: '1px solid #E2E8F0',
          borderBottom: '1px solid #E2E8F0',
        }}
      >
        <div className="about-section-container about-section-padding" style={{ position: 'relative', zIndex: 1 }}>
          {/* Top 2-Column Showcase: Sized & Arranged Professionally */}
          <div className="about-network-showcase">
            {/* Left: Global Network Map Image (Simple, Small & Cleanly Arranged) */}
            <div style={{ position: 'relative', width: '100%', maxWidth: '520px', margin: '0 auto' }}>
              <div
                style={{
                  position: 'relative',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1px solid #E2E8F0',
                  backgroundColor: '#F8FAFC',
                  boxShadow: '0 8px 26px -6px rgba(10, 30, 63, 0.08)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                }}
              >
                <img
                  src="/about/global-network-light-hd.jpg"
                  alt="Connecting Markets Worldwide - KPL Global Network"
                  style={{
                    width: '100%',
                    height: 'auto',
                    maxHeight: '330px',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                  onError={(e) => {
                    e.currentTarget.src = '/about/ref1-map-only.jpg';
                  }}
                />

                {/* Floating Live Corridors Status Pill */}
                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    backgroundColor: 'rgba(255, 255, 255, 0.94)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid #E2E8F0',
                    borderRadius: '20px',
                    padding: '4px 12px',
                    fontSize: '11px',
                    fontWeight: '700',
                    color: '#0A1E3F',
                    boxShadow: '0 2px 6px rgba(0, 0, 0, 0.06)',
                  }}
                >
                  <span
                    style={{
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      backgroundColor: '#16A34A',
                      boxShadow: '0 0 0 2px rgba(22, 163, 74, 0.25)',
                    }}
                  />
                  <span>Live Active Corridors</span>
                </div>

                {/* Sovereign Ports Badge */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    backgroundColor: 'rgba(10, 30, 63, 0.92)',
                    backdropFilter: 'blur(8px)',
                    borderRadius: '20px',
                    padding: '4px 12px',
                    fontSize: '11px',
                    fontWeight: '700',
                    color: '#FFFFFF',
                    boxShadow: '0 2px 8px rgba(10, 30, 63, 0.2)',
                  }}
                >
                  <Globe size={13} color="#FED7AA" />
                  <span>200+ Sovereign Ports</span>
                </div>
              </div>
            </div>

            {/* Right: Section Header, Headline, Description, Compact Metrics & CTAs */}
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '12px',
                  fontWeight: '800',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#EA580C',
                  marginBottom: '10px',
                }}
              >
                <span style={{ width: '20px', height: '3px', backgroundColor: '#EA580C', borderRadius: '2px' }} />
                Our Global Network
              </div>

              <h2
                style={{
                  fontSize: 'clamp(21px, 2.1vw, 28px)',
                  fontWeight: '900',
                  color: '#0A1E3F',
                  lineHeight: '1.25',
                  letterSpacing: '-0.5px',
                  margin: '0 0 12px 0',
                }}
              >
                Connecting Markets.{' '}
                <span style={{ color: '#EA580C' }}>Worldwide.</span>
              </h2>

              <p
                style={{
                  fontSize: '15px',
                  color: '#475569',
                  lineHeight: '1.65',
                  margin: '0 0 20px 0',
                }}
              >
                International commerce should never be constrained by border friction or logistics uncertainty.
                We link businesses to global markets through verified bilateral carrier partnerships, dedicated port
                terminal space, and high-velocity multimodal corridors spanning 200+ sovereign trading jurisdictions.
              </p>

              {/* Compact Professional 4-Metric Grid (Balanced & Simple) */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '10px',
                  marginBottom: '20px',
                }}
              >
                <div
                  style={{
                    backgroundColor: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    borderRadius: '10px',
                    padding: '10px 14px',
                  }}
                >
                  <div style={{ fontSize: '18px', fontWeight: '900', color: '#EA580C', lineHeight: '1.1' }}>99.4%</div>
                  <div style={{ fontSize: '11px', color: '#64748B', fontWeight: '700', textTransform: 'uppercase', marginTop: '3px' }}>
                    On-Time Vessel Dispatch
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    borderRadius: '10px',
                    padding: '10px 14px',
                  }}
                >
                  <div style={{ fontSize: '18px', fontWeight: '900', color: '#0284C7', lineHeight: '1.1' }}>200+</div>
                  <div style={{ fontSize: '11px', color: '#64748B', fontWeight: '700', textTransform: 'uppercase', marginTop: '3px' }}>
                    Ports & Inland Gateways
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    borderRadius: '10px',
                    padding: '10px 14px',
                  }}
                >
                  <div style={{ fontSize: '18px', fontWeight: '900', color: '#16A34A', lineHeight: '1.1' }}>1,200+</div>
                  <div style={{ fontSize: '11px', color: '#64748B', fontWeight: '700', textTransform: 'uppercase', marginTop: '3px' }}>
                    Enterprise Cargo Shippers
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: '#F8FAFC',
                    border: '1px solid #E2E8F0',
                    borderRadius: '10px',
                    padding: '10px 14px',
                  }}
                >
                  <div style={{ fontSize: '18px', fontWeight: '900', color: '#0A1E3F', lineHeight: '1.1' }}>&lt; 2 Hrs</div>
                  <div style={{ fontSize: '11px', color: '#64748B', fontWeight: '700', textTransform: 'uppercase', marginTop: '3px' }}>
                    Guaranteed Tariff Quote
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <Magnet {...TILE_MAGNET_PROPS}>
                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate('network')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      backgroundColor: '#EA580C',
                      color: '#FFFFFF',
                      padding: '11px 22px',
                      borderRadius: '9px',
                      fontSize: '13.5px',
                      fontWeight: '700',
                      border: 'none',
                      cursor: 'pointer',
                      boxShadow: '0 4px 14px rgba(234, 88, 12, 0.28)',
                      transition: 'all 0.18s ease',
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#C2410C')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#EA580C')}
                  >
                    <span>Explore Full Network Directory</span>
                    <ArrowRight size={14} strokeWidth={2.4} />
                  </button>
                </Magnet>

                <button
                  type="button"
                  onClick={() => openModal('quote')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    backgroundColor: '#FFFFFF',
                    color: '#0A1E3F',
                    padding: '11px 18px',
                    borderRadius: '9px',
                    fontSize: '13.5px',
                    fontWeight: '600',
                    border: '1px solid #CBD5E1',
                    cursor: 'pointer',
                    boxShadow: '0 2px 4px rgba(10, 30, 63, 0.04)',
                    transition: 'all 0.18s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#F8FAFC';
                    e.currentTarget.style.borderColor = '#EA580C';
                    e.currentTarget.style.color = '#EA580C';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#FFFFFF';
                    e.currentTarget.style.borderColor = '#CBD5E1';
                    e.currentTarget.style.color = '#0A1E3F';
                  }}
                >
                  <DollarSign size={14} strokeWidth={2.2} />
                  <span>Check Corridor Tariffs</span>
                </button>
              </div>
            </div>
          </div>

          {/* Regional Strategic Gateways & Multi-Modal Hubs */}
          <div style={{ marginTop: '36px', paddingTop: '32px', borderTop: '1px solid #E2E8F0' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
              <h4 style={{ fontSize: '15px', fontWeight: '800', color: '#0A1E3F', margin: 0 }}>
                Regional Strategic Gateways & Multi-Modal Hubs
              </h4>
              <span style={{ fontSize: '12px', color: '#64748B', fontWeight: '600' }}>
                Click a region to inspect verified hub logistics
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                gap: '16px',
              }}
              className="about-four-col-grid"
            >
              {Object.entries(regionalHubs).map(([key, hub]) => {
                const isSelected = activeNetworkRegion === key;
                return (
                  <div
                    key={key}
                    onClick={() => setActiveNetworkRegion(key)}
                    style={{
                      backgroundColor: isSelected ? '#FFF7ED' : '#FFFFFF',
                      border: isSelected ? '1.5px solid #EA580C' : '1px solid #E2E8F0',
                      borderRadius: '14px',
                      padding: '16px',
                      cursor: 'pointer',
                      boxShadow: isSelected
                        ? '0 4px 16px -2px rgba(234, 88, 12, 0.18)'
                        : '0 2px 6px rgba(15, 23, 42, 0.03)',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '8px' }}>
                      <MapPin size={15} color="#EA580C" strokeWidth={2.4} />
                      <h5 style={{ fontSize: '13.5px', fontWeight: '800', color: '#0A1E3F', margin: 0 }}>
                        {hub.name}
                      </h5>
                    </div>

                    <span
                      style={{
                        display: 'inline-block',
                        fontSize: '11px',
                        fontWeight: '700',
                        color: '#EA580C',
                        backgroundColor: '#FFEDD5',
                        padding: '2px 8px',
                        borderRadius: '10px',
                        marginBottom: '8px',
                      }}
                    >
                      {hub.countries} • {hub.ports}
                    </span>

                    <p style={{ fontSize: '12px', color: '#475569', lineHeight: '1.5', margin: '0 0 10px 0' }}>
                      {hub.description}
                    </p>

                    <div
                      style={{
                        fontSize: '11px',
                        color: '#334155',
                        backgroundColor: isSelected ? '#FFFFFF' : '#F8FAFC',
                        padding: '6px 8px',
                        borderRadius: '6px',
                        border: '1px solid #E2E8F0',
                        borderLeftWidth: '3px',
                        borderLeftColor: '#EA580C',
                      }}
                    >
                      <strong style={{ color: '#EA580C' }}>Edge:</strong> {hub.advantage}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: LOGISTICS SERVICES (Pillar 5)
          4 Image Core Services with Arrow Navigation & Badges
          ========================================================================= */}
      <section
        ref={servicesRef}
        style={{
          padding: 'clamp(56px, 6vw, 84px) 0',
          backgroundColor: '#FFFFFF',
          position: 'relative',
        }}
      >
        <div className="about-section-container about-section-padding">
          <div
            style={{
              marginBottom: '36px',
            }}
          >
            <div className="about-eyebrow">Our Global Services</div>
            <h2
              style={{
                fontSize: 'clamp(21px, 2.1vw, 28px)',
                fontWeight: '900',
                color: '#0A1E3F',
                lineHeight: '1.2',
                letterSpacing: '-0.5px',
                margin: '0 0 8px 0',
              }}
            >
              Comprehensive Solutions for{' '}
              <span style={{ color: '#EA580C' }}>Your Business</span>
            </h2>
            <p style={{ fontSize: '15px', color: '#64748B', margin: 0, maxWidth: '680px' }}>
              From oceanic container lines to priority air corridors and last-mile inland drayage, we offer a
              complete spectrum of integrated transport solutions.
            </p>
          </div>

          {/* 4 Core Services Grid */}
          <div className="about-four-col-grid">
            {coreServices.map((service) => (
              <div
                key={service.id}
                className="about-service-card"
                onClick={() => onNavigate && onNavigate(service.route)}
                style={{ cursor: 'pointer' }}
              >
                {/* Image Cover */}
                <div style={{ position: 'relative', width: '100%', height: '175px', overflow: 'hidden' }}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="about-service-img"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                      transition: 'transform 0.35s ease',
                    }}
                    onError={(e) => {
                      e.currentTarget.src = service.backupImage;
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      backgroundColor: '#0A1E3F',
                      color: '#FED7AA',
                      padding: '4px 10px',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontWeight: '800',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                    }}
                  >
                    {service.tag}
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '10px',
                      right: '12px',
                      backgroundColor: 'rgba(10, 30, 63, 0.85)',
                      color: '#FFFFFF',
                      padding: '3px 8px',
                      borderRadius: '4px',
                      fontSize: '11px',
                      fontWeight: '700',
                    }}
                  >
                    {service.stat}
                  </div>
                </div>

                {/* Body Content */}
                <div
                  style={{
                    padding: '20px 18px',
                    display: 'flex',
                    flexDirection: 'column',
                    flexGrow: 1,
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontSize: '17px',
                        fontWeight: '800',
                        color: '#0A1E3F',
                        margin: '0 0 8px 0',
                      }}
                    >
                      {service.title}
                    </h3>
                    <p
                      style={{
                        fontSize: '13px',
                        color: '#64748B',
                        lineHeight: '1.55',
                        margin: '0 0 16px 0',
                      }}
                    >
                      {service.desc}
                    </p>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      borderTop: '1px solid #F1F5F9',
                      paddingTop: '12px',
                    }}
                  >
                    <span style={{ fontSize: '11.5px', color: '#94A3B8', fontWeight: '600' }}>
                      {service.badge}
                    </span>
                    <div
                      className="about-service-arrow-btn"
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        backgroundColor: '#FFF7ED',
                        color: '#EA580C',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <ArrowRight size={14} strokeWidth={2.4} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Explore All Services CTA Button (Moved Down Below Services Grid) */}
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '36px', marginBottom: '8px' }}>
            <Magnet {...TILE_MAGNET_PROPS}>
              <button
                type="button"
                onClick={() => onNavigate && onNavigate('services')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#EA580C',
                  color: '#FFFFFF',
                  padding: '12px 28px',
                  borderRadius: '10px',
                  fontSize: '14px',
                  fontWeight: '700',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.18s ease',
                  boxShadow: '0 4px 14px rgba(234, 88, 12, 0.3)',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#C2410C')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#EA580C')}
              >
                <span>Explore All Services</span>
                <ArrowRight size={15} strokeWidth={2.4} />
              </button>
            </Magnet>
          </div>

          {/* Secondary Solutions Strip */}
          <div
            style={{
              marginTop: '32px',
              padding: '20px 24px',
              backgroundColor: '#F8FAFC',
              borderRadius: '16px',
              border: '1px solid #E2E8F0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  backgroundColor: '#EA580C',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Boxes size={20} color="#FFFFFF" strokeWidth={2.2} />
              </div>
              <div>
                <div style={{ fontSize: '14.5px', fontWeight: '800', color: '#0A1E3F' }}>
                  Need End-to-End Warehousing & Supply Chain Optimization?
                </div>
                <div style={{ fontSize: '12.5px', color: '#64748B' }}>
                  Bonded CFS facilities, vendor inventory management, and tariff consultation.
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openModal('quote')}
              style={{
                backgroundColor: '#FFFFFF',
                color: '#EA580C',
                border: '1px solid #EA580C',
                borderRadius: '8px',
                padding: '9px 18px',
                fontSize: '13px',
                fontWeight: '700',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#EA580C';
                e.currentTarget.style.color = '#FFFFFF';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#FFFFFF';
                e.currentTarget.style.color = '#EA580C';
              }}
            >
              Consult a Specialist
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: OUR COMMITMENT
          Building Stronger Supply Chains Through Trust and Excellence.
          ========================================================================= */}
      <section
        ref={commitmentRef}
        style={{
          padding: 'clamp(56px, 6vw, 84px) 0',
          background: 'linear-gradient(180deg, #FFFFFF 0%, #FFFDF9 50%, #FFF7ED 100%)',
          position: 'relative',
        }}
      >
        <div className="about-section-container about-section-padding">
          <div
            style={{
              borderRadius: '24px',
              overflow: 'hidden',
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(255, 253, 249, 0.96) 55%, rgba(255, 247, 237, 0.92) 100%)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid #FED7AA',
              boxShadow: '0 16px 48px -12px rgba(234, 88, 12, 0.10)',
            }}
          >
            <div className="about-two-col-grid" style={{ gap: 0, alignItems: 'stretch' }}>
              {/* Left Pristine White & Glassy Card */}
              <div
                style={{
                  padding: 'clamp(36px, 5vw, 60px)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  background: 'transparent',
                }}
              >
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '12px',
                    fontWeight: '800',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#EA580C',
                    marginBottom: '12px',
                  }}
                >
                  <span style={{ width: '20px', height: '3px', backgroundColor: '#EA580C', borderRadius: '2px' }} />
                  Our Commitment
                </div>

                <h2
                  style={{
                    fontSize: 'clamp(21px, 2.1vw, 28px)',
                    fontWeight: '900',
                    color: '#0A1E3F',
                    lineHeight: '1.2',
                    letterSpacing: '-0.5px',
                    margin: '0 0 16px 0',
                  }}
                >
                  Building Stronger Supply Chains{' '}
                  <span style={{ color: '#EA580C' }}>Through Trust and Excellence.</span>
                </h2>

                <p
                  style={{
                    fontSize: '15.5px',
                    color: '#475569',
                    lineHeight: '1.68',
                    margin: '0 0 14px 0',
                    fontWeight: '400',
                  }}
                >
                  We believe successful logistics operations are built on strong partnerships, clear communication and continuous improvement.
                </p>

                <p
                  style={{
                    fontSize: '15.5px',
                    color: '#475569',
                    lineHeight: '1.68',
                    margin: '0 0 28px 0',
                    fontWeight: '400',
                  }}
                >
                  Our commitment is to understand the changing needs of businesses and work towards delivering dependable solutions that create long-term value.
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                  <Magnet {...TILE_MAGNET_PROPS}>
                    <button
                      type="button"
                      onClick={() => openModal('quote')}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        backgroundColor: '#EA580C',
                        color: '#FFFFFF',
                        padding: '12px 24px',
                        borderRadius: '10px',
                        fontSize: '14px',
                        fontWeight: '700',
                        border: 'none',
                        cursor: 'pointer',
                        boxShadow: '0 4px 16px rgba(234, 88, 12, 0.35)',
                        transition: 'all 0.18s ease',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#C2410C')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#EA580C')}
                    >
                      <span>Connect with KPL</span>
                      <ArrowRight size={15} strokeWidth={2.4} />
                    </button>
                  </Magnet>

                  <button
                    type="button"
                    onClick={() => onNavigate && onNavigate('support')}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      backgroundColor: '#FFFFFF',
                      color: '#0A1E3F',
                      padding: '12px 18px',
                      borderRadius: '10px',
                      fontSize: '13.5px',
                      fontWeight: '700',
                      border: '1.5px solid #FED7AA',
                      boxShadow: '0 0 0 2px #FFFFFF, 0 2px 8px rgba(234, 88, 12, 0.06)',
                      cursor: 'pointer',
                      transition: 'all 0.18s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#FFF7ED';
                      e.currentTarget.style.borderColor = '#EA580C';
                      e.currentTarget.style.color = '#EA580C';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#FFFFFF';
                      e.currentTarget.style.borderColor = '#FED7AA';
                      e.currentTarget.style.color = '#0A1E3F';
                    }}
                  >
                    <Headphones size={15} strokeWidth={2.2} />
                    <span>Contact Support 24/7</span>
                  </button>
                </div>
              </div>

              {/* Right Handshake Imagery - Ultra HD Sliced Generated Image with Soft White Edge Blend */}
              <div
                style={{
                  position: 'relative',
                  minHeight: '320px',
                  backgroundColor: '#FFFFFF',
                }}
              >
                <img
                  src="/about/handshake-commitment-hd.jpg"
                  alt="KPL Enterprise Partnership Handshake"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                  onError={(e) => {
                    e.currentTarget.src = '/handshake-globe-hero.jpg';
                  }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to right, rgba(255, 255, 255, 0.75) 0%, rgba(255, 255, 255, 0.15) 25%, transparent 60%)',
                    pointerEvents: 'none',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5: OUR CORPORATE DIRECTION
          01 · OUR VISION | 02 · OUR MISSION | 03 · OUR PEOPLE
          ========================================================================= */}
      <section
        ref={valuesRef}
        style={{
          padding: 'clamp(64px, 7vw, 96px) 0',
          backgroundColor: '#F8FAFC',
          borderTop: '1px solid #E2E8F0',
          borderBottom: '1px solid #E2E8F0',
          position: 'relative',
        }}
      >
        <div className="about-section-container about-section-padding">
          <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 48px auto' }}>
            <div className="about-eyebrow" style={{ justifyContent: 'center' }}>
              OUR CORPORATE DIRECTION
            </div>
            <h2
              style={{
                fontSize: 'clamp(21px, 2.1vw, 28px)',
                fontWeight: '900',
                color: '#0A1E3F',
                lineHeight: '1.2',
                letterSpacing: '-0.5px',
                margin: '0 0 12px 0',
              }}
            >
              Strategic Foundations Guiding{' '}
              <span style={{ color: '#EA580C' }}>Global Logistics</span>
            </h2>
            <p style={{ fontSize: '15px', color: '#64748B', lineHeight: '1.6', margin: 0 }}>
              Guiding our operations, client partnerships, and global leadership across worldwide trade corridors.
            </p>
          </div>

          <div className="about-three-col-grid" style={{ gap: '24px' }}>
            {corporateDirectionPillars.map((pillar) => {
              const IconComp = pillar.icon;
              return (
                <Magnet key={pillar.num} {...CARD_MAGNET_PROPS}>
                  <div
                    onClick={() => handleCorporateNavigation(pillar.route)}
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: '20px',
                      padding: '36px 30px',
                      border: '1px solid #E2E8F0',
                      boxShadow: '0 8px 24px -6px rgba(15, 23, 42, 0.05)',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'all 0.22s ease',
                      boxSizing: 'border-box',
                      position: 'relative',
                      cursor: 'pointer',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = '#EA580C';
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 20px 36px -10px rgba(234, 88, 12, 0.16)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = '#E2E8F0';
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 8px 24px -6px rgba(15, 23, 42, 0.05)';
                    }}
                  >
                    {/* Top Row: Eyebrow + Icon */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '22px',
                      }}
                    >
                      <span
                        style={{
                          fontSize: '11.5px',
                          fontWeight: '800',
                          color: '#EA580C',
                          letterSpacing: '0.12em',
                          textTransform: 'uppercase',
                          backgroundColor: '#FFF7ED',
                          padding: '4px 10px',
                          borderRadius: '6px',
                          border: '1px solid #FFEDD5',
                        }}
                      >
                        {pillar.eyebrow}
                      </span>

                      <div
                        style={{
                          width: '46px',
                          height: '46px',
                          borderRadius: '12px',
                          backgroundColor: pillar.bgColor,
                          border: `1px solid ${pillar.accentColor}30`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <IconComp size={22} color={pillar.accentColor} strokeWidth={2.4} />
                      </div>
                    </div>

                    {/* Headline */}
                    <h3
                      style={{
                        fontSize: '19px',
                        fontWeight: '800',
                        color: '#0A1E3F',
                        lineHeight: '1.3',
                        margin: '0 0 14px 0',
                      }}
                    >
                      {pillar.title}
                    </h3>

                    {/* Body Paragraph */}
                    <p
                      style={{
                        fontSize: '14.5px',
                        color: '#475569',
                        lineHeight: '1.68',
                        margin: '0 0 24px 0',
                        flexGrow: 1,
                      }}
                    >
                      {pillar.desc}
                    </p>

                    {/* Action Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCorporateNavigation(pillar.route);
                      }}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        width: '100%',
                        padding: '12px 18px',
                        borderRadius: '10px',
                        backgroundColor: '#F8FAFC',
                        border: '1px solid #CBD5E1',
                        color: '#0A1E3F',
                        fontSize: '13.5px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        transition: 'all 0.18s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = '#EA580C';
                        e.currentTarget.style.borderColor = '#EA580C';
                        e.currentTarget.style.color = '#FFFFFF';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = '#F8FAFC';
                        e.currentTarget.style.borderColor = '#CBD5E1';
                        e.currentTarget.style.color = '#0A1E3F';
                      }}
                    >
                      <span>{pillar.buttonText}</span>
                      <ChevronRight size={15} strokeWidth={2.4} />
                    </button>
                  </div>
                </Magnet>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6: FINAL CALL TO ACTION (CTA)
          Let's Move Your Business Forward.
          ========================================================================= */}
      <section
        ref={ctaRef}
        style={{
          padding: 'clamp(64px, 7vw, 96px) 0',
          backgroundColor: '#FFFFFF',
          color: '#0F172A',
          position: 'relative',
          overflow: 'hidden',
          borderTop: '1px solid #E2E8F0',
        }}
      >
        <div
          className="about-section-container about-section-padding"
          style={{
            position: 'relative',
            zIndex: 1,
            textAlign: 'center',
            maxWidth: '780px',
            margin: '0 auto',
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '11.5px',
              fontWeight: '800',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#EA580C',
              backgroundColor: '#FFF7ED',
              border: '1px solid #FED7AA',
              padding: '6px 14px',
              borderRadius: '20px',
              marginBottom: '20px',
            }}
          >
            READY TO GET STARTED?
          </div>

          <h2
            style={{
              fontSize: 'clamp(26px, 3.2vw, 42px)',
              fontWeight: '900',
              lineHeight: '1.18',
              letterSpacing: '-0.8px',
              margin: '0 0 18px 0',
              color: '#0A1E3F',
            }}
          >
            Let's Move Your{' '}
            <span style={{ color: '#EA580C' }}>Business Forward.</span>
          </h2>

          <p
            style={{
              fontSize: 'clamp(14.5px, 1.4vw, 17px)',
              color: '#475569',
              lineHeight: '1.68',
              maxWidth: '640px',
              margin: '0 auto 36px auto',
              fontWeight: '400',
            }}
          >
            Looking for a dependable logistics partner? Connect with KPL and explore how we can support your business requirements.
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '16px',
              flexWrap: 'wrap',
            }}
          >
            <Magnet {...TILE_MAGNET_PROPS}>
              <button
                type="button"
                onClick={() => openModal('quote')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#EA580C',
                  color: '#FFFFFF',
                  padding: '14px 28px',
                  borderRadius: '10px',
                  fontSize: '14.5px',
                  fontWeight: '700',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 16px rgba(234, 88, 12, 0.35)',
                  transition: 'all 0.18s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#C2410C';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#EA580C';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <span>Connect with KPL</span>
                <ArrowRight size={16} strokeWidth={2.4} />
              </button>
            </Magnet>

            <button
              type="button"
              onClick={() => onNavigate && onNavigate('support')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#FFFFFF',
                color: '#0A1E3F',
                padding: '14px 26px',
                borderRadius: '10px',
                fontSize: '14.5px',
                fontWeight: '700',
                border: '1px solid #CBD5E1',
                cursor: 'pointer',
                boxShadow: '0 2px 6px rgba(10, 30, 63, 0.04)',
                transition: 'all 0.18s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#F8FAFC';
                e.currentTarget.style.borderColor = '#EA580C';
                e.currentTarget.style.color = '#EA580C';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#FFFFFF';
                e.currentTarget.style.borderColor = '#CBD5E1';
                e.currentTarget.style.color = '#0A1E3F';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <span>Contact Us</span>
              <ChevronRight size={15} strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          VIDEO MODAL ("Watch Our Story" / "Explore Our Journey")
          ========================================================================= */}
      {videoModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '900px',
              backgroundColor: '#0F172A',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.5)',
              border: '1px solid #1E293B',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px 22px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                backgroundColor: 'rgba(10, 30, 63, 0.95)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Play size={16} fill="#EA580C" color="#EA580C" />
                <span style={{ fontSize: '15px', fontWeight: '800', color: '#FFFFFF' }}>
                  KPL Corporate Journey & Global Logistics Network
                </span>
              </div>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#94A3B8',
                  cursor: 'pointer',
                  padding: '4px',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'color 0.15s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#FFFFFF')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#94A3B8')}
              >
                <X size={20} strokeWidth={2.4} />
              </button>
            </div>

            {/* Video Player */}
            <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%', backgroundColor: '#000000' }}>
              <video
                src="/kpl-hero-video.mp4"
                controls
                autoPlay
                playsInline
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          CORPORATE DIRECTION INTERACTIVE MODAL (Vision, Mission, Leadership)
          ========================================================================= */}
      {corporateModal.isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(10, 30, 63, 0.75)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            zIndex: 99998,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
          onClick={() => setCorporateModal({ isOpen: false, type: 'vision' })}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '680px',
              backgroundColor: '#FFFFFF',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 25px 60px -15px rgba(10, 30, 63, 0.35)',
              border: '1px solid #FED7AA',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '20px 26px',
                borderBottom: '1px solid #F1F5F9',
                backgroundColor: '#FFF7ED',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    backgroundColor: '#EA580C',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFFFFF',
                  }}
                >
                  {corporateModal.type === 'vision' && <Eye size={20} strokeWidth={2.4} />}
                  {corporateModal.type === 'mission' && <Target size={20} strokeWidth={2.4} />}
                  {corporateModal.type === 'people' && <Users size={20} strokeWidth={2.4} />}
                </div>
                <div>
                  <div style={{ fontSize: '11px', fontWeight: '800', color: '#EA580C', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    {corporateModal.type === 'vision' ? '01 · OUR VISION' : corporateModal.type === 'mission' ? '02 · OUR MISSION' : '03 · OUR PEOPLE'}
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: '900', color: '#0A1E3F', margin: 0 }}>
                    {corporateModal.type === 'vision'
                      ? 'A Better Future for Logistics'
                      : corporateModal.type === 'mission'
                        ? 'Delivering Value Through Every Connection'
                        : 'Leadership That Inspires Progress'}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCorporateModal({ isOpen: false, type: 'vision' })}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#64748B',
                  cursor: 'pointer',
                  padding: '6px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.15s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#0A1E3F';
                  e.currentTarget.style.backgroundColor = '#FED7AA';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#64748B';
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <X size={20} strokeWidth={2.4} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: '26px', maxHeight: '70vh', overflowY: 'auto' }}>
              {/* Pillar Selector Tabs */}
              <div
                style={{
                  display: 'flex',
                  gap: '8px',
                  marginBottom: '20px',
                  backgroundColor: '#F8FAFC',
                  padding: '4px',
                  borderRadius: '12px',
                  border: '1px solid #E2E8F0',
                }}
              >
                {[
                  { id: 'vision', label: 'Our Vision', icon: Eye },
                  { id: 'mission', label: 'Our Mission', icon: Target },
                  { id: 'people', label: 'Our People', icon: Users },
                ].map((tab) => {
                  const Icon = tab.icon;
                  const isActive = corporateModal.type === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setCorporateModal({ isOpen: true, type: tab.id })}
                      style={{
                        flex: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        padding: '9px 12px',
                        borderRadius: '8px',
                        fontSize: '13px',
                        fontWeight: '700',
                        border: 'none',
                        cursor: 'pointer',
                        backgroundColor: isActive ? '#EA580C' : 'transparent',
                        color: isActive ? '#FFFFFF' : '#475569',
                        boxShadow: isActive ? '0 2px 8px rgba(234, 88, 12, 0.25)' : 'none',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      <Icon size={14} strokeWidth={2.2} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {corporateModal.type === 'vision' && (
                <div>
                  <p style={{ fontSize: '15px', color: '#334155', lineHeight: '1.7', margin: '0 0 16px 0', fontWeight: '500' }}>
                    We aspire to become a trusted logistics partner through innovation, operational excellence and meaningful customer relationships.
                  </p>
                  <p style={{ fontSize: '14px', color: '#64748B', lineHeight: '1.65', margin: '0 0 20px 0' }}>
                    Our vision is grounded in transforming complex multi-modal supply chains into frictionless, reliable commercial corridors. By pairing intelligent logistics technology with boots-on-the-ground operational mastery, KPL sets the standard for modern global trade connectivity.
                  </p>
                  <div style={{ backgroundColor: '#F0F9FF', border: '1px solid #BAE6FD', borderRadius: '12px', padding: '16px 18px', marginBottom: '20px' }}>
                    <div style={{ fontSize: '13px', fontWeight: '800', color: '#0369A1', marginBottom: '8px' }}>
                      Key Strategic Pillars:
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: '#0F172A', lineHeight: '1.6' }}>
                      <li>Autonomous shipment visibility and milestone forecasting</li>
                      <li>Sustainable, eco-conscious maritime and ground transit corridors</li>
                      <li>Long-term enterprise collaboration founded on unconditional integrity</li>
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCorporateModal({ isOpen: false, type: 'vision' });
                      if (onNavigate) onNavigate('our-vision');
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      backgroundColor: '#F0F9FF',
                      color: '#0284C7',
                      border: '1px solid #BAE6FD',
                      borderRadius: '8px',
                      padding: '8px 16px',
                      fontSize: '13px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      marginBottom: '16px',
                    }}
                  >
                    <span>Go to Dedicated Our Vision Page</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}

              {corporateModal.type === 'mission' && (
                <div>
                  <p style={{ fontSize: '15px', color: '#334155', lineHeight: '1.7', margin: '0 0 16px 0', fontWeight: '500' }}>
                    Our mission is to provide dependable, customer-focused logistics solutions that support business growth.
                  </p>
                  <p style={{ fontSize: '14px', color: '#64748B', lineHeight: '1.65', margin: '0 0 20px 0' }}>
                    Every business commitment matters. We engineer end-to-end freight, warehousing, and customs execution so that enterprises of all scales can expand across international markets with absolute confidence and predictability.
                  </p>
                  <div style={{ backgroundColor: '#FFF7ED', border: '1px solid #FED7AA', borderRadius: '12px', padding: '16px 18px', marginBottom: '20px' }}>
                    <div style={{ fontSize: '13px', fontWeight: '800', color: '#C2410C', marginBottom: '8px' }}>
                      Operational Commitments:
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: '#0F172A', lineHeight: '1.6' }}>
                      <li>99.4% on-time dispatch SLA across all major ocean and air lanes</li>
                      <li>Licensed in-house customs clearance with zero hidden tariffs</li>
                      <li>Proactive 24/7 dedicated account management and rapid exception handling</li>
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCorporateModal({ isOpen: false, type: 'mission' });
                      if (onNavigate) onNavigate('our-mission');
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      backgroundColor: '#FFF7ED',
                      color: '#EA580C',
                      border: '1px solid #FED7AA',
                      borderRadius: '8px',
                      padding: '8px 16px',
                      fontSize: '13px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      marginBottom: '16px',
                    }}
                  >
                    <span>Go to Dedicated Our Mission Page</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}

              {corporateModal.type === 'people' && (
                <div>
                  <p style={{ fontSize: '15px', color: '#334155', lineHeight: '1.7', margin: '0 0 16px 0', fontWeight: '500' }}>
                    Our people and leadership guide our commitment to professional growth and organizational excellence.
                  </p>
                  <p style={{ fontSize: '14px', color: '#64748B', lineHeight: '1.65', margin: '0 0 20px 0' }}>
                    Behind every successful shipment is an experienced team of freight coordinators, licensed customs specialists, port liaisons, and technology experts dedicated to client success. We foster a culture of ownership, continuous learning, and human connection.
                  </p>
                  <div style={{ backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px 18px', marginBottom: '20px' }}>
                    <div style={{ fontSize: '13px', fontWeight: '800', color: '#0A1E3F', marginBottom: '8px' }}>
                      Leadership Principles:
                    </div>
                    <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: '#0F172A', lineHeight: '1.6' }}>
                      <li>Empowering front-line teams with decisive operational authority</li>
                      <li>Promoting relentless safety, compliance, and ethical trade standards</li>
                      <li>Cultivating diverse talent across 200+ global commercial gateways</li>
                    </ul>
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '10px', paddingTop: '12px', borderTop: '1px solid #F1F5F9' }}>
                <button
                  type="button"
                  onClick={() => setCorporateModal({ isOpen: false, type: 'vision' })}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '8px',
                    backgroundColor: '#F1F5F9',
                    color: '#475569',
                    fontSize: '13px',
                    fontWeight: '700',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCorporateModal({ isOpen: false, type: 'vision' });
                    openModal('quote');
                  }}
                  style={{
                    padding: '10px 20px',
                    borderRadius: '8px',
                    backgroundColor: '#EA580C',
                    color: '#FFFFFF',
                    fontSize: '13px',
                    fontWeight: '700',
                    border: 'none',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(234, 88, 12, 0.3)',
                  }}
                >
                  Partner with KPL
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TRACK & QUOTE SHARED MODAL
          ========================================================================= */}
      <TrackModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialTab={modalType}
      />

      {/* ── 7. Global Footer ── */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
};

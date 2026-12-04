import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HeroFeature } from './HeroFeature';
import { CTAButtons } from './CTAButtons';
import { InteractiveLogisticsHub } from './InteractiveLogisticsHub';

export const HeroBanner = ({
  onExploreServices,
  onExploreProducts,
  onSearch,
  onNavigate,
  onQuote,
  onTrack,
}) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Handled autoplay fallback
        });
      }
    }
  }, []);

  return (
    <section
      style={{
        width: '100%',
        maxWidth: '100vw',
        margin: '-50px 0 0 0',
        padding: '0',
        overflow: 'hidden',
        display: 'block',
        position: 'relative',
        background: '#020816',
      }}
    >
      {/* ── Video area with gradient + text overlay ── */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 'calc(100vh - 80px)',
          minHeight: '560px',
          maxHeight: '960px',
          lineHeight: '0',
          fontSize: '0',
          overflow: 'hidden',
        }}
      >
        {/* Full-width and Full-height Background Video */}
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/hero-section-banner-v2.png"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center center',
            display: 'block',
          }}
        >
          <source
            src="/KPL_Global_Logistics_hero_fitted.mp4"
            type="video/mp4"
          />
          <source
            src="/KPL_Global_Logistics_promotional_3de16a62_1080p.mp4"
            type="video/mp4"
          />
          <source
            src="/KPL_Global_Logistics_promotional…_3de16a62_1080p.mp4"
            type="video/mp4"
          />
          {/* Fallback Image */}
          <img
            src="/hero-section-banner-v2.png"
            alt="GlobalLink Exim – Bridging Global Trade"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center center',
            }}
          />
        </video>

        {/* Text Content Overlay — left-aligned over the video */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 2,
            display: 'flex',
            alignItems: 'center',
            padding: '24px var(--section-horizontal-padding, 132px) 76px var(--section-horizontal-padding, 132px)',
            boxSizing: 'border-box',
            fontSize: 'initial',
            lineHeight: 'initial',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            style={{
              maxWidth: '840px',
              width: '100%',
              filter: 'drop-shadow(0 2px 10px rgba(0, 0, 0, 0.7))',
            }}
          >
            {/* Main Brand Name — orange-to-yellow gradient, bold */}
            <h1
              className="hero-heading"
              style={{
                fontSize: 'clamp(24px, 2.6vw, 34px)',
                fontWeight: '900',
                lineHeight: '1.14',
                letterSpacing: '-0.5px',
                fontFamily: 'var(--font-heading)',
                background: 'linear-gradient(90deg, #FF6B00 0%, #FF8C00 28%, #FFA800 52%, #FFD000 78%, #FFE566 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginBottom: '0px',
                display: 'block',
              }}
            >
              <span style={{ display: 'block', fontSize: 'clamp(22px, 2.4vw, 32px)', fontWeight: '900', letterSpacing: '-0.4px', whiteSpace: 'nowrap' }}>
                Connecting Markets
              </span>
              <span style={{ display: 'block', fontSize: 'clamp(13.5px, 1.1vw, 16px)', fontWeight: '700', letterSpacing: '-0.1px', opacity: 0.88 }}>
                Delivering Global Trade with Trust.
              </span>
            </h1>

            {/* Decorative separator bars */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginTop: '16px', marginBottom: '18px' }}>
              <motion.div
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                style={{ width: '54px', height: '3.5px', background: 'linear-gradient(90deg, #FF8C00, #FFD000)', borderRadius: '2px' }}
              />
              <motion.div
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 0.28 }}
                style={{ width: '18px', height: '3.5px', background: 'linear-gradient(90deg, #FFD000, rgba(255,208,0,0.2))', borderRadius: '2px' }}
              />
            </div>

            {/* Description */}
            <p
              className="hero-description"
              style={{
                fontSize: '14.5px',
                lineHeight: '1.68',
                color: 'rgba(210, 220, 240, 0.90)',
                maxWidth: '430px',
                fontFamily: 'var(--font-body)',
                fontWeight: '400',
                marginBottom: '0',
              }}
            >
              Bringing the world closer through reliable,<br />
              efficient and secure import &amp; export solutions.
            </p>

            {/* Feature Highlights */}
            <HeroFeature />

            {/* CTA Buttons */}
            <CTAButtons
              onExploreServices={onExploreServices}
              onExploreProducts={onExploreProducts}
            />
          </motion.div>
        </div>
      </div>

      {/* ── Interactive 3-Column Logistics Hub (Self-Service Enterprise Suite) ── */}
      <div
        className="hero-logistics-hub-wrapper"
        style={{
          width: '100%',
          boxSizing: 'border-box',
          padding: '0 var(--section-horizontal-padding, 132px) 28px var(--section-horizontal-padding, 132px)',
          position: 'relative',
          zIndex: 10,
          marginTop: '-58px',
          fontSize: 'initial',
          lineHeight: 'initial',
        }}
      >
        <InteractiveLogisticsHub
          onNavigate={onNavigate}
          onTrack={onTrack || onSearch}
          onQuote={onQuote || onExploreServices}
        />
      </div>
    </section>
  );
};

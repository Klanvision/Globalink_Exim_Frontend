import React, { useState, useEffect, useRef, useId } from 'react';

/**
 * KplCardTopBanner - Unified Vector Card Top Banner Component
 *
 * Forensically matched to the reference screenshot (media_1794833797142_56718f3e.png):
 * - Canvas baseline: Y = 18.5px
 * - Left rounded corner (R = 26px):
 *   * Sweeps from Y = 44.5px up to Y = 18.5px
 *   * Uses directional gradient fade: 0% opacity at vertical side edge -> 100% vibrant orange at horizontal top line
 * - Continuous horizontal orange border line (#FF7900, 2.5px stroke) with seamless 2px junction overlap at ribbon
 * - Exact 3D folded ribbon badge (total width = 135px, from cx - 67.5 to cx + 67.5):
 *   * Dark 3D directional under-fold shadows (#A83500 -> #C83E00 -> #E04A01)
 *   * Top flat edges at Y = 10px (8.5px above baseline)
 *   * Center arch crest rising to Y = 5px (13.5px above baseline)
 *   * Downward-hanging semicircular bowl tab dipping to Y = 48px (29.5px below baseline onto the card face)
 *   * Vibrant vertical gradient (#FFA238 -> #FF8200 -> #FF6800 -> #EE5000)
 *   * Specular rim highlight on top curve (rgba(255, 255, 255, 0.45))
 *   * Solid white padlock (inverted U shackle at Y = 11.5px, 20x17.5px rounded body at Y = 22.5px, rx = 3.5px)
 *   * Tapered orange keyhole (#FF6800)
 *   * Dual drop shadow filter (warm orange glow + soft ambient depth)
 * - Right horizontal orange border line (#FF7900, 2.5px stroke)
 * - Right rounded corner (R = 26px):
 *   * Sweeps from horizontal line (Y = 18.5px) down to vertical card edge (Y = 44.5px)
 *   * Uses directional gradient fade: 100% vibrant orange at horizontal top line -> 0% opacity at vertical side edge
 *
 * Dynamically measures container width (ResizeObserver) for seamless responsive rendering across all viewports.
 */
export const KplCardTopBanner = ({
  cornerRadius = 26,
  strokeWidth = 2.5,
  iconType = 'lock',
  className = '',
  style = {},
}) => {
  const containerRef = useRef(null);
  const [width, setWidth] = useState(440);

  // Responsive container width measurement
  useEffect(() => {
    if (!containerRef.current) return;

    const measure = () => {
      if (containerRef.current) {
        const measuredWidth = containerRef.current.offsetWidth;
        if (measuredWidth > 0) {
          setWidth(measuredWidth);
        }
      }
    };

    measure();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => measure());
      ro.observe(containerRef.current);
      return () => ro.disconnect();
    } else {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
  }, []);

  const rawId = useId();
  const id = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  const gradOrangeId = `kplBannerOrange_${id}`;
  const gradFoldLeftId = `kplBannerFoldLeft_${id}`;
  const gradFoldRightId = `kplBannerFoldRight_${id}`;
  const gradLeftStrokeId = `kplBannerLeftStroke_${id}`;
  const gradRightStrokeId = `kplBannerRightStroke_${id}`;
  const filterGlowId = `kplBannerGlow_${id}`;

  const w = Math.max(width, 240);
  const cx = w / 2;
  const R = cornerRadius;
  const sw = strokeWidth;

  // Exact coordinates matching forensic image analysis:
  const lineY = 18.5;
  const xLeft = sw / 2;
  const xRight = w - sw / 2;

  // Ribbon spans 135px total (from cx - 67.5 to cx + 67.5)
  const ribbonHalfW = 67.5;
  const ribbonLeft = cx - ribbonHalfW;
  const ribbonRight = cx + ribbonHalfW;

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        position: 'absolute',
        top: '-18.5px',
        left: '-1px',
        right: '-1px',
        height: '62px',
        pointerEvents: 'none',
        zIndex: 10,
        overflow: 'visible',
        ...style,
      }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="62"
        viewBox={`0 0 ${w} 62`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          display: 'block',
          width: '100%',
          height: '62px',
          overflow: 'visible',
        }}
      >
        <defs>
          {/* Main Ribbon Vibrant Orange Vertical Gradient */}
          <linearGradient id={gradOrangeId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFA238" />
            <stop offset="20%" stopColor="#FF8200" />
            <stop offset="65%" stopColor="#FF6800" />
            <stop offset="100%" stopColor="#EE5000" />
          </linearGradient>

          {/* 3D Ribbon Under-Fold Dark Orange Directional Shadows */}
          <linearGradient id={gradFoldLeftId} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#A83500" />
            <stop offset="50%" stopColor="#C83E00" />
            <stop offset="100%" stopColor="#E04A01" />
          </linearGradient>

          <linearGradient id={gradFoldRightId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A83500" />
            <stop offset="50%" stopColor="#C83E00" />
            <stop offset="100%" stopColor="#E04A01" />
          </linearGradient>

          {/* Left Corner Edge Fade: fades from vertical edge (0% opacity) to horizontal line (100% opacity) */}
          <linearGradient id={gradLeftStrokeId} x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF7900" stopOpacity="0" />
            <stop offset="25%" stopColor="#FF7900" stopOpacity="0.4" />
            <stop offset="55%" stopColor="#FF7900" stopOpacity="1" />
            <stop offset="100%" stopColor="#FF7900" stopOpacity="1" />
          </linearGradient>

          {/* Right Corner Edge Fade: 100% opacity along horizontal line to 0% opacity down the vertical side edge */}
          <linearGradient id={gradRightStrokeId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF7900" stopOpacity="1" />
            <stop offset="45%" stopColor="#FF7900" stopOpacity="1" />
            <stop offset="75%" stopColor="#FF7900" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FF7900" stopOpacity="0" />
          </linearGradient>

          {/* Ambient Warm Orange Glow + Soft Depth Filter */}
          <filter
            id={filterGlowId}
            x="-20%"
            y="-30%"
            width="140%"
            height="180%"
            filterUnits="userSpaceOnUse"
          >
            <feDropShadow
              dx="0"
              dy="3.5"
              stdDeviation="3.8"
              floodColor="#FF6500"
              floodOpacity="0.35"
            />
            <feDropShadow
              dx="0"
              dy="1.5"
              stdDeviation="1.5"
              floodColor="#000000"
              floodOpacity="0.08"
            />
          </filter>

          {/* Subtle Ambient Radial Highlight behind Agent Globe Icon */}
          <radialGradient id={`${gradOrangeId}-agentHalo`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
            <stop offset="55%" stopColor="#FFE082" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#FF6800" stopOpacity="0" />
          </radialGradient>

          {/* Crisp Emboss Shadow for High-Premium Icon Relief */}
          <filter id={`${filterGlowId}-iconEmboss`} x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="1.4" stdDeviation="0.9" floodColor="#8B2500" floodOpacity="0.45" />
          </filter>
        </defs>

        {/* ── 1. Left Rounded Corner & Horizontal Line (Fades smoothly down the side edge) ── */}
        <path
          d={`M ${xLeft} ${lineY + R} A ${R} ${R} 0 0 1 ${xLeft + R} ${lineY} L ${ribbonLeft + 2} ${lineY}`}
          stroke={`url(#${gradLeftStrokeId})`}
          strokeWidth={sw}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* ── 2. Right Horizontal Line & Rounded Corner (Fades smoothly down the side edge) ── */}
        <path
          d={`M ${ribbonRight - 2} ${lineY} L ${xRight - R} ${lineY} A ${R} ${R} 0 0 1 ${xRight} ${lineY + R}`}
          stroke={`url(#${gradRightStrokeId})`}
          strokeWidth={sw}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* ── 3. Exact Center 3D Folded Ribbon & Padlock Badge ── */}
        <g filter={`url(#${filterGlowId})`}>
          {/* Left 3D Folded Under-Flap (Dark shadowed back turn) */}
          <path
            d={`M ${ribbonLeft} ${lineY} L ${ribbonLeft + 17} 10 L ${ribbonLeft + 17} 20 L ${ribbonLeft + 4} 19.5 Z`}
            fill={`url(#${gradFoldLeftId})`}
          />

          {/* Right 3D Folded Under-Flap (Dark shadowed back turn) */}
          <path
            d={`M ${ribbonRight} ${lineY} L ${ribbonRight - 17} 10 L ${ribbonRight - 17} 20 L ${ribbonRight - 4} 19.5 Z`}
            fill={`url(#${gradFoldRightId})`}
          />

          {/* Main Front Ribbon Body (Flat Top Edge + Downward Hanging Bowl Tab) */}
          <path
            d={`
              M ${ribbonLeft} ${lineY}
              C ${ribbonLeft + 3} 14, ${ribbonLeft + 7} 10, ${ribbonLeft + 17} 10
              L ${ribbonRight - 17} 10
              C ${ribbonRight - 7} 10, ${ribbonRight - 3} 14, ${ribbonRight} ${lineY}
              C ${ribbonRight - 4} 19.5, ${ribbonRight - 14} 20, ${ribbonRight - 20} 22
              C ${cx + 42} 32, ${cx + 32} 48, ${cx + 12.5} 48
              L ${cx - 12.5} 48
              C ${cx - 32} 48, ${cx - 42} 32, ${ribbonLeft + 20} 22
              C ${ribbonLeft + 14} 20, ${ribbonLeft + 4} 19.5, ${ribbonLeft} ${lineY}
              Z
            `}
            fill={`url(#${gradOrangeId})`}
          />

          {/* Specular Highlight along Upper Flat Edge */}
          <path
            d={`M ${ribbonLeft + 16} 10.6 L ${ribbonRight - 16} 10.6`}
            stroke="rgba(255, 255, 255, 0.45)"
            strokeWidth="0.8"
            fill="none"
            strokeLinecap="round"
          />

          {/* Icon inside ribbon: Agent (Rotating Cycle Arrows Globe), Handshake (Partner), or Padlock (Customer / Secure) */}
          {iconType === 'agent' ? (
            <g transform={`translate(${cx - 14.4}, 14.5) scale(1.2)`}>
              {/* Central Globe */}
              <circle
                cx="12"
                cy="12"
                r="5"
                stroke="#FFFFFF"
                strokeWidth="1.65"
                fill="none"
              />
              {/* Equator */}
              <line
                x1="7"
                y1="12"
                x2="17"
                y2="12"
                stroke="#FFFFFF"
                strokeWidth="1.45"
                strokeLinecap="round"
              />
              {/* Vertical Meridian */}
              <ellipse
                cx="12"
                cy="12"
                rx="2.15"
                ry="5"
                stroke="#FFFFFF"
                strokeWidth="1.45"
                fill="none"
              />
              {/* Top Clockwise Orbit Arc */}
              <path
                d="M 2.87 9.38 A 9.5 9.5 0 0 1 20.81 8.44"
                stroke="#FFFFFF"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
              {/* Top Precision Chevron Arrowhead */}
              <path
                d="M 21.75 5.86 L 20.81 8.44 L 18.34 7.23"
                stroke="#FFFFFF"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              {/* Bottom Clockwise Orbit Arc */}
              <path
                d="M 21.13 14.62 A 9.5 9.5 0 0 1 3.19 15.56"
                stroke="#FFFFFF"
                strokeWidth="1.8"
                strokeLinecap="round"
                fill="none"
              />
              {/* Bottom Precision Chevron Arrowhead */}
              <path
                d="M 2.25 18.14 L 3.19 15.56 L 5.66 16.77"
                stroke="#FFFFFF"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>
          ) : iconType === 'vendor' ? (
            <g transform={`translate(${cx - 16.8}, 12) scale(1.4)`}>
              {/* Soft Ambient Inner Radial Light */}
              <circle
                cx="12"
                cy="12"
                r="10.5"
                fill={`url(#${gradOrangeId}-agentHalo)`}
              />

              {/* High-Premium Embossed Warehouse / Vendor Storefront Icon */}
              <g filter={`url(#${filterGlowId}-iconEmboss)`}>
                {/* Translucent Building Body Fill */}
                <rect
                  x="4.2"
                  y="10.5"
                  width="15.6"
                  height="10.5"
                  rx="1.2"
                  fill="rgba(255, 255, 255, 0.12)"
                />

                {/* Gable Roof Overhang */}
                <path
                  d="M 2.5 10.5 L 12 3.8 L 21.5 10.5"
                  stroke="#FFFFFF"
                  strokeWidth="1.95"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />

                {/* Warehouse Structure Walls */}
                <path
                  d="M 4.2 9.8 V 20 C 4.2 20.6 4.6 21 5.2 21 H 18.8 C 19.4 21 19.8 20.6 19.8 20 V 9.8"
                  stroke="#FFFFFF"
                  strokeWidth="1.85"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />

                {/* Roll-Up Shutter Bay Door Outline */}
                <rect
                  x="8"
                  y="11.5"
                  width="8"
                  height="9.5"
                  rx="0.8"
                  stroke="#FFFFFF"
                  strokeWidth="1.7"
                  fill="rgba(255, 255, 255, 0.22)"
                />

                {/* Roll-Up Slats */}
                <line
                  x1="8"
                  y1="14.8"
                  x2="16"
                  y2="14.8"
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <line
                  x1="8"
                  y1="17.8"
                  x2="16"
                  y2="17.8"
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </g>
            </g>
          ) : iconType === 'employee' ? (
            <g transform={`translate(${cx - 16.8}, 12) scale(1.4)`}>
              {/* Soft Ambient Inner Radial Light */}
              <circle
                cx="12"
                cy="12"
                r="10.5"
                fill={`url(#${gradOrangeId}-agentHalo)`}
              />

              {/* High-Premium Embossed Employee ID Badge Icon */}
              <g filter={`url(#${filterGlowId}-iconEmboss)`}>
                {/* Translucent ID Card Body Fill */}
                <rect
                  x="5.5"
                  y="3.5"
                  width="13"
                  height="17.5"
                  rx="2.5"
                  fill="rgba(255, 255, 255, 0.12)"
                />

                {/* ID Card Shell */}
                <rect
                  x="5.5"
                  y="3.5"
                  width="13"
                  height="17.5"
                  rx="2.5"
                  stroke="#FFFFFF"
                  strokeWidth="1.85"
                  fill="none"
                />

                {/* Top Lanyard Clip Slot */}
                <rect
                  x="9.5"
                  y="5.6"
                  width="5"
                  height="1.8"
                  rx="0.9"
                  fill="#FFFFFF"
                />

                {/* Employee Avatar Head */}
                <circle
                  cx="12"
                  cy="11.2"
                  r="2.2"
                  fill="#FFFFFF"
                />

                {/* Employee Avatar Shoulders */}
                <path
                  d="M 8.5 16.2 C 8.5 13.9 10.1 13.8 12 13.8 C 13.9 13.8 15.5 13.9 15.5 16.2"
                  stroke="#FFFFFF"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Employee ID Detail Line */}
                <line
                  x1="8.5"
                  y1="18.2"
                  x2="15.5"
                  y2="18.2"
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </g>
            </g>
          ) : iconType === 'handshake' ? (
            <g transform={`translate(${cx - 12}, ${lineY + 3.5})`}>
              <path
                d="m11 17 2 2a1 1 0 1 0 3-3"
                stroke="#FFFFFF"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <path
                d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"
                stroke="#FFFFFF"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <path
                d="m21 3 1 11h-2"
                stroke="#FFFFFF"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <path
                d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"
                stroke="#FFFFFF"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <path
                d="M3 4h8"
                stroke="#FFFFFF"
                strokeWidth="2.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </g>
          ) : (
            <>
              {/* Pure White Padlock Icon */}
              {/* Padlock Shackle */}
              <path
                d={`
                  M ${cx - 5.5} 22.5
                  V 16.5
                  C ${cx - 5.5} 12.5, ${cx - 3} 11.5, ${cx} 11.5
                  C ${cx + 3} 11.5, ${cx + 5.5} 12.5, ${cx + 5.5} 16.5
                  V 22.5
                `}
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />

              {/* Padlock Body */}
              <rect
                x={cx - 10}
                y={22.5}
                width={20}
                height={17.5}
                rx={3.5}
                fill="#FFFFFF"
              />

              {/* Padlock Keyhole */}
              <circle cx={cx} cy={28.5} r={1.8} fill="#FF6800" />
              <path
                d={`
                  M ${cx - 1} 28.5
                  L ${cx + 1} 28.5
                  L ${cx + 0.6} 35.5
                  L ${cx - 0.6} 35.5
                  Z
                `}
                fill="#FF6800"
              />
            </>
          )}
        </g>
      </svg>
    </div>
  );
};

export default KplCardTopBanner;

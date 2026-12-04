import React, { useId } from 'react';

/**
 * KplLockRibbon - Pure Vector SVG Component
 * Replaces the raster 'kpl-exact-ribbon-badge-hd' image with 100% resolution-independent,
 * pixel-accurate vector code replicating the 3D folded orange ribbon with padlock badge.
 *
 * Features:
 * - Exact 3D ribbon under-folds with rich directional shading gradients
 * - Symmetrical top arch bump and downward hanging bowl tab
 * - Crisp white padlock with inverted U shackle and tapered orange keyhole
 * - Ambient warm orange glow and subtle drop shadow filter
 * - Optional connecting horizontal baseline lines to integrate with card top border
 * - Zero external asset dependencies & instant rendering
 */
export const KplLockRibbon = ({
  width = 210,
  showLines = true,
  className = '',
  style = {},
}) => {
  const rawId = useId();
  // Sanitize id for valid SVG identifier attribute
  const id = rawId.replace(/[^a-zA-Z0-9_-]/g, '');

  const gradOrangeId = `kplRibbonOrange_${id}`;
  const gradFoldLeftId = `kplFoldLeft_${id}`;
  const gradFoldRightId = `kplFoldRight_${id}`;
  const filterGlowId = `kplRibbonGlow_${id}`;

  // Aspect ratio is 230 x 65
  const height = typeof width === 'number' ? (width * 65) / 230 : 'auto';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 230 65"
      width={width}
      height={height}
      fill="none"
      className={className}
      style={{
        display: 'block',
        maxWidth: '100%',
        ...style,
      }}
      aria-hidden="true"
    >
      <defs>
        {/* Main Ribbon Vibrant Orange Gradient */}
        <linearGradient id={gradOrangeId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFA238" />
          <stop offset="20%" stopColor="#FF8200" />
          <stop offset="65%" stopColor="#FF6800" />
          <stop offset="100%" stopColor="#EE5000" />
        </linearGradient>

        {/* 3D Ribbon Under-Fold Dark Orange Shadows */}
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

        {/* Soft Ambient Ribbon Drop Shadow + Glow */}
        <filter
          id={filterGlowId}
          x="-20%"
          y="-20%"
          width="140%"
          height="160%"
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
      </defs>

      {/* Optional Left Horizontal Connecting Line */}
      {showLines && (
        <line
          x1="0"
          y1="27"
          x2="64"
          y2="27"
          stroke="#FF7900"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      )}

      {/* Optional Right Horizontal Connecting Line */}
      {showLines && (
        <line
          x1="166"
          y1="27"
          x2="230"
          y2="27"
          stroke="#FF7900"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      )}

      {/* 3D Ribbon & Padlock Group with Glow Filter */}
      <g filter={`url(#${filterGlowId})`}>
        {/* Left 3D Folded Under-Flap (Shadowed back turn) */}
        <path
          d="M 58 27 L 76 21 L 76 30 L 61 29.5 Z"
          fill={`url(#${gradFoldLeftId})`}
        />

        {/* Right 3D Folded Under-Flap (Shadowed back turn) */}
        <path
          d="M 172 27 L 154 21 L 154 30 L 169 29.5 Z"
          fill={`url(#${gradFoldRightId})`}
        />

        {/* Main Front Ribbon Body (Flat Top Edge + Downward Hanging Bowl Tab) */}
        <path
          d="
            M 58 27
            C 60 23, 63 21, 75 21
            L 155 21
            C 167 21, 170 23, 172 27
            C 169 29.5, 160 30, 155 31
            C 151 40, 142 53.5, 125 53.5
            L 105 53.5
            C 88 53.5, 79 40, 75 31
            C 70 30, 61 29.5, 58 27
            Z
          "
          fill={`url(#${gradOrangeId})`}
        />

        {/* Specular Highlight Line on Upper Edge of Ribbon */}
        <path
          d="M 72 21.6 L 158 21.6"
          stroke="rgba(255, 255, 255, 0.45)"
          strokeWidth="0.8"
          fill="none"
          strokeLinecap="round"
        />

        {/* White Padlock Icon */}
        {/* Padlock Shackle */}
        <path
          d="
            M 110.5 32
            V 27
            C 110.5 24, 112.5 22.2, 115 22.2
            C 117.5 22.2, 119.5 24, 119.5 27
            V 32
          "
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Padlock Body */}
        <rect
          x="107"
          y="31.5"
          width="16"
          height="14"
          rx="3"
          fill="#FFFFFF"
        />

        {/* Padlock Keyhole */}
        <circle cx="115" cy="37" r="1.5" fill="#FF6800" />
        <path
          d="M 114.2 37 L 115.8 37 L 115.4 41.5 L 114.6 41.5 Z"
          fill="#FF6800"
        />
      </g>
    </svg>
  );
};

export default KplLockRibbon;

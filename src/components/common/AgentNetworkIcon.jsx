import React from 'react';

/**
 * High-Premium Agent Network Globe Icon with Rotating Cycle Arrows
 * - Crisp spherical central globe with clean equator and elliptical meridian
 * - Precision circular clockwise orbit arcs with clean chevron arrowheads
 * - Balanced visual spacing, uniform stroke weights, and Lucide-grade polish
 */
export const AgentNetworkIcon = ({
  size = 22,
  color = 'currentColor',
  strokeWidth = 1.75,
  style = {},
  className = '',
  withGlow = false,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{
      display: 'inline-block',
      verticalAlign: 'middle',
      flexShrink: 0,
      filter: withGlow ? 'drop-shadow(0 1px 3px rgba(0, 0, 0, 0.22))' : undefined,
      ...style,
    }}
  >
    {/* ── Central Globe ── */}
    <circle
      cx="12"
      cy="12"
      r="5"
      stroke={color}
      strokeWidth={strokeWidth * 0.92}
      fill="none"
    />
    {/* Equator */}
    <line
      x1="7"
      y1="12"
      x2="17"
      y2="12"
      stroke={color}
      strokeWidth={strokeWidth * 0.8}
      strokeLinecap="round"
    />
    {/* Vertical Elliptical Meridian */}
    <ellipse
      cx="12"
      cy="12"
      rx="2.15"
      ry="5"
      stroke={color}
      strokeWidth={strokeWidth * 0.8}
      fill="none"
    />

    {/* ── Top Clockwise Rotating Orbit Arc ── */}
    <path
      d="M 2.87 9.38 A 9.5 9.5 0 0 1 20.81 8.44"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      fill="none"
    />
    {/* Top Precision Chevron Arrowhead */}
    <path
      d="M 21.75 5.86 L 20.81 8.44 L 18.34 7.23"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />

    {/* ── Bottom Clockwise Rotating Orbit Arc ── */}
    <path
      d="M 21.13 14.62 A 9.5 9.5 0 0 1 3.19 15.56"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      fill="none"
    />
    {/* Bottom Precision Chevron Arrowhead */}
    <path
      d="M 2.25 18.14 L 3.19 15.56 L 5.66 16.77"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

export default AgentNetworkIcon;

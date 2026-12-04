import React from 'react';

/**
 * VendorStoreIcon - High-Premium Warehouse / Supplier Storefront Icon
 * Replicating media_1794926534595_58ba9324.jpg:
 * - Peaked gable warehouse roof with eaves
 * - Rectangular outer warehouse walls
 * - Center roll-up cargo shutter bay door with horizontal slats
 */
export const VendorStoreIcon = ({
  size = 20,
  color = 'currentColor',
  strokeWidth = 1.8,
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
    {/* Gable Roof Overhang */}
    <path
      d="M 2.5 10.5 L 12 3.8 L 21.5 10.5"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    {/* Warehouse Main Structure Walls */}
    <path
      d="M 4.2 9.8 V 20 C 4.2 20.6 4.6 21 5.2 21 H 18.8 C 19.4 21 19.8 20.6 19.8 20 V 9.8"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
    {/* Roll-up Shutter Bay Door */}
    <rect
      x="8"
      y="11.5"
      width="8"
      height="9.5"
      rx="0.8"
      stroke={color}
      strokeWidth={strokeWidth * 0.9}
      fill="none"
    />
    {/* Roll-up Slats */}
    <line
      x1="8"
      y1="14.8"
      x2="16"
      y2="14.8"
      stroke={color}
      strokeWidth={strokeWidth * 0.85}
      strokeLinecap="round"
    />
    <line
      x1="8"
      y1="17.8"
      x2="16"
      y2="17.8"
      stroke={color}
      strokeWidth={strokeWidth * 0.85}
      strokeLinecap="round"
    />
  </svg>
);

export default VendorStoreIcon;

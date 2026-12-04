import React from 'react';

/**
 * EmployeeBadgeIcon - High-Premium Employee ID Badge / Lanyard Card Icon
 * Replicating media_1794926556499_fb5f653f.jpg:
 * - Vertical corporate ID card with rounded corners
 * - Top lanyard clip slot cutout
 * - Person photo avatar (head + shoulders)
 * - Corporate identification line at bottom
 */
export const EmployeeBadgeIcon = ({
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
    {/* ID Card Shell */}
    <rect
      x="5.5"
      y="3.5"
      width="13"
      height="17.5"
      rx="2.5"
      stroke={color}
      strokeWidth={strokeWidth}
      fill="none"
    />
    {/* Top Lanyard Clip Slot */}
    <rect
      x="9.5"
      y="5.6"
      width="5"
      height="1.8"
      rx="0.9"
      fill={color}
    />
    {/* Employee Avatar Head */}
    <circle
      cx="12"
      cy="11.2"
      r="2.2"
      fill={color}
    />
    {/* Employee Avatar Shoulders */}
    <path
      d="M 8.5 16.2 C 8.5 13.9 10.1 13.8 12 13.8 C 13.9 13.8 15.5 13.9 15.5 16.2"
      stroke={color}
      strokeWidth={strokeWidth * 0.9}
      strokeLinecap="round"
      fill="none"
    />
    {/* Employee ID Detail Line */}
    <line
      x1="8.5"
      y1="18.2"
      x2="15.5"
      y2="18.2"
      stroke={color}
      strokeWidth={strokeWidth * 0.85}
      strokeLinecap="round"
    />
  </svg>
);

export default EmployeeBadgeIcon;

import React, { useState, useRef } from 'react';

export const CARD_MAGNET_PROPS = {
  maxOffset: 5,
  tilt: 1.0,
};

export const TILE_MAGNET_PROPS = {
  maxOffset: 3,
  tilt: 0.6,
};

/**
 * Magnet Component - Subtle interactive magnetic card wrapper
 * Provides high-performance, smooth physics tilt & pull on hover
 */
export const Magnet = ({
  children,
  maxOffset = 5,
  tilt = 1.0,
  style = {},
  className = '',
  disabled = false,
  ...rest
}) => {
  const [transform, setTransform] = useState('translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)');
  const [isHovered, setIsHovered] = useState(false);
  const elementRef = useRef(null);

  const handleMouseMove = (e) => {
    if (disabled || !elementRef.current) return;
    const rect = elementRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const offsetX = (x / (rect.width / 2)) * maxOffset;
    const offsetY = (y / (rect.height / 2)) * maxOffset;
    const rotY = (x / (rect.width / 2)) * tilt;
    const rotX = -(y / (rect.height / 2)) * tilt;

    setTransform(`translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransform('translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg)');
  };

  return (
    <div
      ref={elementRef}
      className={`magnet-wrapper ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        display: 'inline-block',
        width: '100%',
        perspective: '1000px',
        transform: transform,
        transition: isHovered
          ? 'transform 0.08s ease-out'
          : 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        willChange: 'transform',
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
};

export default Magnet;

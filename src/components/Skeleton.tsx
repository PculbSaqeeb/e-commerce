import React from 'react';

interface SkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
  borderRadius?: string;
}

/**
 * A standard pulsing skeleton block.
 * Uses a very light gray that isn't too dark, as requested.
 */
export default function Skeleton({ className = '', width, height, borderRadius = '0.75rem' }: SkeletonProps) {
  const style: React.CSSProperties = {
    width: width || '100%',
    height: height || '1rem',
    borderRadius,
  };

  return (
    <div 
      className={`animate-pulse bg-gray-200/60 dark:bg-gray-400/60 ${className}`} 
      style={style}
    />
  );
}

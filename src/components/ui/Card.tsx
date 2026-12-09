/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: 'none' | 'cyan' | 'purple' | 'white';
  hoverable?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  glow = 'none',
  hoverable = false,
  ...props
}) => {
  const glowStyles = {
    none: '',
    cyan: 'hover:shadow-[0_0_25px_rgba(34,211,238,0.2)] hover:border-cyan-500/50',
    purple: 'hover:shadow-[0_0_25px_rgba(167,139,250,0.2)] hover:border-purple-500/50',
    white: 'hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:border-white/30',
  };

  const hoverStyle = hoverable ? 'transition-all duration-300 hover:-translate-y-1' : '';

  return (
    <div
      className={`framer-glass-card rounded-2xl p-6 transition-all duration-300 ${glowStyles[glow]} ${hoverStyle} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

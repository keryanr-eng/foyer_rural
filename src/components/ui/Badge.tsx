import React from 'react';
import './Badge.css';

interface BadgeProps {
  label: string;
  color: string;
  size?: 'sm' | 'md';
}

const Badge: React.FC<BadgeProps> = ({ label, color, size = 'md' }) => {
  const style: React.CSSProperties = {
    backgroundColor: `${color}26`,
    color: color,
  };

  return (
    <span className={`badge badge--${size}`} style={style}>
      {label}
    </span>
  );
};

export default Badge;

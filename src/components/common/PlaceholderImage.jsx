import React from 'react';

const PlaceholderImage = ({ alt = 'Placeholder', className = '' }) => {
  return (
    <div className={`aspect-square bg-gradient-to-br from-pastelPink-100 to-lavender-100 rounded-2xl flex items-center justify-center ${className}`}>
      <span className="text-5xl" role="img" aria-label={alt}>🖼️</span>
    </div>
  );
};

export default PlaceholderImage;



import React from 'react';

interface ResponsivePictureProps {
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
}

export const ResponsivePicture: React.FC<ResponsivePictureProps> = ({
  desktopSrc,
  mobileSrc,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = 'center center',
  loading = 'lazy',
}) => {
  return (
    <picture className={`block w-full h-full ${className}`}>
      <source media="(min-width: 1024px)" srcSet={desktopSrc} />
      <img
        src={mobileSrc}
        alt={alt}
        loading={loading}
        decoding="async"
        style={{ objectPosition }}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </picture>
  );
};

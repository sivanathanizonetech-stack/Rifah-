import React from 'react';

interface SectionBackgroundProps {
  desktopSrc: string;
  mobileSrc: string;
  opacityClassName?: string;
}

/** Renders a non-intrusive responsive background image layer preserving the section's exact layout size. */
export const SectionBackground: React.FC<SectionBackgroundProps> = ({
  desktopSrc,
  mobileSrc,
  opacityClassName = 'opacity-90',
}) => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <picture className="block h-full w-full">
        <source media="(min-width: 768px)" srcSet={desktopSrc} />
        <img
          src={mobileSrc}
          alt=""
          loading="lazy"
          decoding="async"
          className={`h-full w-full object-fill ${opacityClassName}`}
        />
      </picture>
    </div>
  );
};

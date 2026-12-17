import React from 'react';

interface SectionBackgroundProps {
  desktopSrc: string;
  mobileSrc: string;
  opacityClassName?: string;
  fitClassName?: string;
}

/** Renders a non-stretched responsive background image layer using object-contain by default, or a custom fit class. */
export const SectionBackground: React.FC<SectionBackgroundProps> = ({
  desktopSrc,
  mobileSrc,
  opacityClassName = 'opacity-85',
  fitClassName = 'object-contain object-top',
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
          className={`h-full w-full ${fitClassName} ${opacityClassName}`}
        />
      </picture>
    </div>
  );
};

import React from 'react';

interface ResponsivePictureProps {
  basePath: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export function ResponsivePicture({
  basePath,
  alt,
  width,
  height,
  className = '',
  priority = false,
}: ResponsivePictureProps) {
  return (
    <picture className="block w-full h-full">
      <source srcSet={`${basePath}.avif`} type="image/avif" />
      <source srcSet={`${basePath}.webp`} type="image/webp" />
      <img
        src={`${basePath}.webp`}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        className={className}
      />
    </picture>
  );
}

import React from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  decoding?: 'async' | 'auto' | 'sync';
}

/**
 * Optimized Image Component for Rupkotha Handmade
 * সব real product image public/image folder-এর ভিতরে replace করতে হবে।
 */
const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width,
  height,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  decoding = 'async',
}) => {
  const style = width && height ? { aspectRatio: `${width} / ${height}` } : {};

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      loading={loading}
      style={style}
      // @ts-ignore
      fetchPriority={fetchPriority}
      decoding={decoding}
    />
  );
};

export default OptimizedImage;

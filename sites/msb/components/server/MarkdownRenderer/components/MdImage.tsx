'use client';

import { ImgHTMLAttributes, useEffect, useRef } from 'react';
import { scaledImageWidth } from './imageSize';

interface MdImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  /** Size as a percentage of how wide the image is when it fits its column. */
  imgSize?: number;
  /** An exact CSS width, like 400 (pixels) or "50%". Wins over `imgSize`. */
  fixedWidth?: number | string;
}

export function MdImage({ imgSize = 100, fixedWidth, ...props }: MdImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const hasFixedWidth = fixedWidth !== undefined;

  function applySize() {
    const img = imgRef.current;
    if (!img || hasFixedWidth) return;

    const width = scaledImageWidth(
      img.naturalWidth,
      img.parentElement?.clientWidth ?? 0,
      imgSize,
    );
    img.style.width = `${width}px`;
    img.style.display = 'block';
  }

  useEffect(() => {
    if (imgRef.current?.complete) {
      applySize();
    }
  });

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...props}
      ref={imgRef}
      className="mx-auto mt-0 mb-0"
      style={{
        height: 'auto',
        maxWidth: '100%',
        // A percentage size needs the loaded image, so hide it until then.
        ...(hasFixedWidth
          ? { width: fixedWidth, display: 'block' }
          : { display: 'none' }),
      }}
      alt={props.alt || 'Image'}
      onLoad={applySize}
    />
  );
}

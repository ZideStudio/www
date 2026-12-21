'use client';
import { tailwindColors } from '@constants/tailwindColors';
import { type HTMLProps, useEffect, useRef } from 'react';
import defaultTailwindColors from 'tailwindcss/colors';

const { activeprimary, activesecondary, gridfade } = tailwindColors;

interface BackgroundGridProps {
  interactible?: boolean;
  defaultColor?: string;
  cellSize?: string | number;
  strokeWidth?: number | string;
  className?: string;
  fade?: boolean;
}

const BackgroundGrid = ({
  interactible,
  defaultColor = activeprimary,
  cellSize = '5px',
  strokeWidth = '5px',
  fade = true,
}: Partial<BackgroundGridProps> & HTMLProps<HTMLDivElement>) => {
  const gridRef = useRef<HTMLDivElement>(null);

  const svgStatic = `
    <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' stroke='${defaultTailwindColors.white}' stroke-width='${strokeWidth}' fill-opacity='0.4'>
      <path d='M 0 0 L 200 200'/>
      <path d='M 200 0 L 0 200'/>
    </svg>
  `;

  const svgSweep = `
    <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200' stroke='${activesecondary}' stroke-width='${strokeWidth}' fill-opacity='0.4'>
      <path d='M 0 0 L 200 200'/>
      <path d='M 200 0 L 0 200'/>
    </svg>
  `;

  const svgDataUrlSweep = `data:image/svg+xml;utf8,${encodeURIComponent(svgSweep)}`;
  const svgDataUrlStatic = `data:image/svg+xml;utf8,${encodeURIComponent(svgStatic)}`;

  // The cursor drives CSS variables directly, so that moving the mouse does not re-render the grid
  useEffect(() => {
    let frame = 0;

    const handleMouseMove = ({ clientX, clientY }: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const xRatio = clientX / window.innerWidth;
        const yRatio = clientY / window.innerHeight;

        gridRef.current?.style.setProperty('--mask-x', `${xRatio * 100}%`);
        gridRef.current?.style.setProperty('--mask-y', `${yRatio * 100}%`);
        gridRef.current?.style.setProperty('--grid-color', `rgb(${Math.round(255 * xRatio)}, ${Math.round(255 * yRatio)}, 180)`);
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const fadeMask = fade ? `radial-gradient(circle at var(--mask-x, 50px) var(--mask-y, 50px), ${defaultTailwindColors.white}, transparent 70%)` : undefined;

  return (
    <div style={{ zIndex: 0 }}>
      {interactible ? (
        <>
          <div
            ref={gridRef}
            className="pointer-events-none absolute inset-0 h-full"
            style={{ '--grid-color': defaultColor, maskImage: fadeMask, WebkitMaskImage: fadeMask } as React.CSSProperties}
          >
            <div
              className="h-full bg-(color:--grid-color)"
              style={{ maskImage: `url("${svgDataUrlStatic}")`, WebkitMaskImage: `url("${svgDataUrlStatic}")`, maskSize: cellSize, WebkitMaskSize: cellSize }}
            />
          </div>
          <div
            className="grid-sweep pointer-events-none absolute inset-0 h-full"
            style={{
              backgroundImage: `url("${svgDataUrlSweep}")`,
              backgroundRepeat: 'repeat',
              backgroundSize: cellSize,
            }}
          />
        </>
      ) : (
        <div
          className="absolute h-full w-full"
          style={{
            backgroundImage: `url("${svgDataUrlStatic}")`,
            backgroundRepeat: 'repeat',
            backgroundSize: cellSize,
            maskImage: `linear-gradient(to bottom, ${defaultTailwindColors.white} 1%, ${gridfade} 100%)`,
            WebkitMaskImage: `linear-gradient(to bottom, ${defaultTailwindColors.white} 1%, ${gridfade} 100%)`,
            opacity: 1,
            filter: 'opacity(0.1)',
          }}
        />
      )}
    </div>
  );
};

export default BackgroundGrid;

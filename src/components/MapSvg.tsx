'use client';

import { useRef } from 'react';
import { gsap, useGSAP, getReducedMotion } from '@/lib/gsapUtils';
import { Location } from '@/lib/types';

interface MapSvgProps {
  locations: Location[];
}

const MapSvg = ({ locations }: MapSvgProps) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useGSAP(() => {
    const reducedMotion = getReducedMotion();

    if (!reducedMotion) {
      const pins = svgRef.current?.querySelectorAll('.map-pin');
      if (pins) {
        gsap.from(pins, {
          scrollTrigger: {
            trigger: svgRef.current,
            start: 'top 75%',
          },
          scale: 0,
          opacity: 0,
          stagger: 0.3,
          duration: 0.6,
          ease: 'back.out(2)',
        });

        // Pulse animation
        gsap.to(pins, {
          scale: 1.2,
          duration: 1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          stagger: 0.3,
        });
      }
    } else {
      gsap.set('.map-pin', { opacity: 1, scale: 1 });
    }
  }, { scope: svgRef });

  return (
    <div className="max-w-4xl mx-auto">
      <svg
        ref={svgRef}
        viewBox="0 0 100 100"
        className="w-full h-auto rounded-2xl shadow-lg"
        style={{ backgroundColor: '#f0f9ff' }}
      >
        {/* Stylized map background */}
        <rect width="100" height="100" fill="#e0f2fe" />
        
        {/* Roads */}
        <line x1="10" y1="50" x2="90" y2="50" stroke="#cbd5e1" strokeWidth="0.5" />
        <line x1="50" y1="10" x2="50" y2="90" stroke="#cbd5e1" strokeWidth="0.5" />
        <line x1="30" y1="20" x2="70" y2="80" stroke="#cbd5e1" strokeWidth="0.3" />
        
        {/* City blocks */}
        {[
          { x: 15, y: 25, w: 15, h: 15 },
          { x: 60, y: 15, w: 20, h: 10 },
          { x: 20, y: 60, w: 12, h: 18 },
          { x: 65, y: 55, w: 18, h: 20 },
        ].map((block, i) => (
          <rect
            key={i}
            x={block.x}
            y={block.y}
            width={block.w}
            height={block.h}
            fill="#f1f5f9"
            stroke="#cbd5e1"
            strokeWidth="0.2"
            rx="1"
          />
        ))}

        {/* Location pins */}
        {locations.map((location, index) => (
          <g
            key={location.id}
            className="map-pin cursor-pointer"
            transform={`translate(${location.coordinates.x}, ${location.coordinates.y})`}
          >
            {/* Pin shadow */}
            <ellipse
              cx="0"
              cy="8"
              rx="2"
              ry="1"
              fill="#000"
              opacity="0.2"
            />
            {/* Pin */}
            <path
              d="M0,-6 C-2,-6 -3,-4 -3,-2 C-3,0 0,6 0,6 C0,6 3,0 3,-2 C3,-4 2,-6 0,-6 Z"
              fill="#FF6B35"
              stroke="#fff"
              strokeWidth="0.5"
            />
            {/* Pin center */}
            <circle
              cx="0"
              cy="-2"
              r="1.5"
              fill="#fff"
            />
            {/* Label */}
            <text
              x="0"
              y="11"
              fontSize="3"
              textAnchor="middle"
              fill="#1e293b"
              fontWeight="600"
            >
              {index + 1}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

export default MapSvg;
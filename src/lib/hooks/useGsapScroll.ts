'use client';

import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

export const useGsapScroll = () => {
  const containerRef = useRef<HTMLElement>(null);
  
  return { containerRef, useGSAP };
};
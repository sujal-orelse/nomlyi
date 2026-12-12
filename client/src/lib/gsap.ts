import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins once across the client runtime.
gsap.registerPlugin(ScrollTrigger, useGSAP);

export const EASE_OUT_EXPO = 'expo.out';
export const EASE_OUT_POWER3 = 'power3.out';
export const EASE_OUT_CSS = 'cubic-bezier(0.23, 1, 0.32, 1)';
export const EASE_JOURNAL_BEZIER: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function refreshScrollTriggers(): void {
  if (typeof window === 'undefined') return;
  requestAnimationFrame(() => {
    ScrollTrigger.refresh();
  });
}

export { gsap, ScrollTrigger, useGSAP };

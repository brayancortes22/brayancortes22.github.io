import { useEffect, useRef } from 'react';
import { createHeroStageScene, type HeroStageController } from './HeroStageScene';

interface HeroStageCanvasProps {
  primaryColor: string;
  secondaryColor: string;
  onWebGLError: () => void;
}

export function HeroStageCanvas({
  primaryColor,
  secondaryColor,
  onWebGLError,
}: HeroStageCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<HeroStageController | null>(null);
  const errorCallbackRef = useRef(onWebGLError);
  errorCallbackRef.current = onWebGLError;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const controller = createHeroStageScene({
      container,
      primaryColor,
      secondaryColor,
      onWebGLError: () => errorCallbackRef.current(),
    });
    controllerRef.current = controller;

    return () => {
      controller?.dispose();
      controllerRef.current = null;
    };
  }, []);

  useEffect(() => {
    controllerRef.current?.setPalette(primaryColor, secondaryColor);
  }, [primaryColor, secondaryColor]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full z-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}

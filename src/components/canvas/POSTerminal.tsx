'use client';

import React, { useState } from 'react';
import Image from 'next/image';

export type HardwareFinish = 'olive' | 'sand' | 'obsidian';
export type TerminalViewpoint = 'front' | 'perspective' | 'internals';

interface POSTerminalProps {
  finish?: HardwareFinish;
  viewpoint?: TerminalViewpoint;
}

const IMAGE_SOURCES: Record<HardwareFinish, string> = {
  olive: '/images/raku-pos-olive.png',
  sand: '/images/raku-pos-sand.png',
  obsidian: '/images/raku-pos-black.png',
};

export function POSTerminal({
  finish = 'olive',
  viewpoint = 'perspective',
}: POSTerminalProps) {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  // Mouse tilt tracking for interactive 3D depth
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setRotate({
      x: -(y / rect.height) * 15,
      y: (x / rect.width) * 15,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  // Safe fallback guarantees `src` is never undefined
  const imgSrc = IMAGE_SOURCES[finish] || IMAGE_SOURCES.olive;
  const scale = viewpoint === 'front' ? 1.05 : viewpoint === 'internals' ? 0.95 : 1;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing [perspective:1000px]"
    >
      <div
        className="relative w-[340px] sm:w-[420px] h-[500px] sm:h-[580px] transition-transform duration-200 ease-out flex items-center justify-center"
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale(${scale})`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Terminal Hardware Image */}
        <div className="relative w-full h-full drop-shadow-[0_35px_35px_rgba(27,38,28,0.25)]">
          <Image
            src={imgSrc}
            alt={`RAKU POS Hardware Terminal - ${finish}`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-contain transition-opacity duration-300"
          />
        </div>

        {/* Soft Environmental Contact Shadow */}
        <div className="absolute -bottom-6 w-3/4 h-12 bg-[#1B261C]/20 blur-xl rounded-full pointer-events-none" />
      </div>
    </div>
  );
}
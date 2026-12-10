'use client';

import React from 'react';
import Image from 'next/image';

export function POSTerminal() {
  return (
    <div className="relative w-full h-full flex items-center justify-center select-none">
      <div className="relative w-[400px] sm:w-[480px] h-[620px] sm:h-[720px] flex items-center justify-center">
        <div className="relative w-full h-full drop-shadow-[0_32px_45px_rgba(27,38,28,0.38)]">
          <Image
            src="/images/raku-pos-real-v2.png"
            alt="RAKU POS Hardware Terminal"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 45vw"
            className="object-contain"
          />
        </div>

        {/* Grounded Shadow Beneath Terminal */}
        <div className="absolute -bottom-3 w-2/3 h-8 bg-[#1B261C]/25 blur-xl rounded-full pointer-events-none" />
      </div>
    </div>
  );
}
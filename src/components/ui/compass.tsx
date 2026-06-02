'use client';

import { useEffect, useRef, useState } from 'react';

export function Compass() {
  const needleRef = useRef<SVGGElement>(null);
  const angleRef = useRef(0);
  const frameRef = useRef<number>(0);
  const [coords, setCoords] = useState({ lat: '', lng: '', alt: '' });
  const [time, setTime] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      const angle = angleRef.current;
      // Coordinates shift proportionally with needle angle
      const latMin = (6 + angle * 0.0003).toFixed(4);
      const lngMin = (21 + angle * 0.0002).toFixed(4);
      const alt = (72 + angle * 0.08).toFixed(0);
      setCoords({
        lat: `05°${latMin}′N`,
        lng: `007°${lngMin}′E`,
        alt: `${alt}m`,
      });
      setTime(new Date().toUTCString().slice(17, 25) + ' UTC');
    }, 80);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let t = 0;
    const animate = () => {
      t += 0.012;
      // Oscillate: drifts out to ~25° then returns, with a small wobble on top
      const angle = Math.sin(t) * 25 + Math.sin(t * 3.7) * 4;
      angleRef.current = angle;
      if (needleRef.current) {
        needleRef.current.setAttribute('transform', `rotate(${angle}, 60, 60)`);
      }
      frameRef.current = requestAnimationFrame(animate);
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  return (
    <div className="flex flex-col items-end gap-3 font-mono select-none">

      {/* Coordinate readout */}
      <div className="text-right space-y-0.5">
        <div className="text-[10px] text-white/30 uppercase tracking-widest">Position Fix</div>
        <div className="text-sm text-white/70 tracking-wider">{mounted ? coords.lat : '05°0.0000′N'}</div>
        <div className="text-sm text-white/70 tracking-wider">{mounted ? coords.lng : '007°0.0000′E'}</div>
        <div className="flex items-center justify-end gap-3 pt-0.5">
          <span className="text-[10px] text-white/30">ALT {mounted ? coords.alt : '72'}m</span>
          <span className="text-[10px] text-white/30">{mounted ? time : '--:--:-- UTC'}</span>
        </div>
      </div>

      {/* Compass rose */}
      <svg width="120" height="120" viewBox="0 0 120 120">
        {/* Outer rings */}
        <circle cx="60" cy="60" r="56" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="0.5" />
        <circle cx="60" cy="60" r="44" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" strokeDasharray="2 4" />

        {/* Degree ticks — only rendered client-side to avoid float precision mismatch */}
        {mounted && Array.from({ length: 72 }).map((_, i) => {
          const deg = i * 5;
          const rad = (deg * Math.PI) / 180;
          const isMajor = deg % 90 === 0;
          const isMid = deg % 45 === 0 && !isMajor;
          const inner = isMajor ? 42 : isMid ? 46 : 49;
          const x1 = +(60 + inner * Math.sin(rad)).toFixed(2);
          const y1 = +(60 - inner * Math.cos(rad)).toFixed(2);
          const x2 = +(60 + 56 * Math.sin(rad)).toFixed(2);
          const y2 = +(60 - 56 * Math.cos(rad)).toFixed(2);
          return (
            <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={isMajor ? 'rgba(255,255,255,0.5)' : isMid ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.1)'}
              strokeWidth={isMajor ? 1.5 : 0.75}
            />
          );
        })}

        {/* Cardinal labels */}
        <text x="60" y="10" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold" opacity="0.9">N</text>
        <text x="110" y="64" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="9">E</text>
        <text x="60" y="116" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="9">S</text>
        <text x="10" y="64" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="9">W</text>

        {/* Intercardinal */}
        <text x="96" y="22" textAnchor="middle" fill="rgba(255,255,255,0.25)" fontSize="7">NE</text>
        <text x="96" y="104" textAnchor="middle" fill="rgba(255,255,255,0.25)" fontSize="7">SE</text>
        <text x="22" y="104" textAnchor="middle" fill="rgba(255,255,255,0.25)" fontSize="7">SW</text>
        <text x="22" y="22" textAnchor="middle" fill="rgba(255,255,255,0.25)" fontSize="7">NW</text>

        {/* Rotating needle */}
        <g ref={needleRef}>
          {/* North — bright white */}
          <polygon points="60,20 56,60 60,52 64,60" fill="white" opacity="0.95" />
          {/* South — red */}
          <polygon points="60,100 56,60 60,68 64,60" fill="#f87171" opacity="0.85" />
        </g>

        {/* Center */}
        <circle cx="60" cy="60" r="4" fill="white" opacity="0.7" />
        <circle cx="60" cy="60" r="2" fill="#05071a" />
      </svg>

      {/* Bearing readout */}
      <div className="text-[10px] text-white/30 tracking-widest text-right">
        HDG {Math.round(angleRef.current % 360).toString().padStart(3, '0')}° · TRUE NORTH
      </div>
    </div>
  );
}

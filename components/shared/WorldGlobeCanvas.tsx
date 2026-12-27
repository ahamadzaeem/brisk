'use client';

import React, { useEffect, useRef } from 'react';
import { WORLD_BORDER_LINES, WORLD_COUNTRY_DOTS } from '@/data/worldGlobeData';
import { startVisibleCanvasLoop } from '@/components/shared/canvasPerf';

interface WorldGlobeCanvasProps {
  className?: string;
  alpha?: number;
}

export function WorldGlobeCanvas({
  className = 'pointer-events-none absolute inset-0 h-full w-full opacity-70',
  alpha = 0.25,
}: WorldGlobeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.clientWidth;
      canvas.height = parent.clientHeight;
    };

    const DEG = Math.PI / 180;
    const landDots = WORLD_COUNTRY_DOTS.map(([lat, lon, isIndia]) => ({
      lat: lat * DEG,
      lon: lon * DEG,
      cosLat: Math.cos(lat * DEG),
      sinLat: Math.sin(lat * DEG),
      isIndia,
    }));

    const borderPolys = WORLD_BORDER_LINES.map((flat) => {
      const arr: { cosLat: number; sinLat: number; lon: number }[] = [];
      for (let i = 0; i < flat.length; i += 2) {
        const lat = flat[i] * DEG;
        const lon = flat[i + 1] * DEG;
        arr.push({ cosLat: Math.cos(lat), sinLat: Math.sin(lat), lon });
      }
      return arr;
    });

    const tilt = 20 * DEG;
    const cosTilt = Math.cos(tilt);
    const sinTilt = Math.sin(tilt);

    const draw = (time: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.52;
      const r = Math.min(w, h) * 0.43;

      const centerLon = (78 + time * 0.008) * DEG;

      ctx.save();
      ctx.globalAlpha = alpha;

      // Outer globe silhouette rim
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();

      // Subtle latitude graticule lines for globe depth
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 0.75;
      for (const latDeg of [-30, 0, 30, 60]) {
        const latR = latDeg * DEG;
        const cL = Math.cos(latR);
        const sL = Math.sin(latR);
        ctx.beginPath();
        let started = false;
        for (let lonDeg = -180; lonDeg <= 180; lonDeg += 8) {
          const dLon = lonDeg * DEG - centerLon;
          const x = cL * Math.sin(dLon);
          const y = -sL;
          const z = cL * Math.cos(dLon);
          const y2 = y * cosTilt + z * sinTilt;
          const z2 = -y * sinTilt + z * cosTilt;
          if (z2 > 0) {
            const px = cx + x * r;
            const py = cy + y2 * r;
            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Real Natural Earth Country Borders & Coastlines (Front Hemisphere)
      ctx.strokeStyle = 'rgba(204, 255, 0, 0.62)';
      ctx.lineWidth = 1;
      for (let i = 0; i < borderPolys.length; i++) {
        const poly = borderPolys[i];
        ctx.beginPath();
        let started = false;
        for (let j = 0; j < poly.length; j++) {
          const p = poly[j];
          const dLon = p.lon - centerLon;
          const x = p.cosLat * Math.sin(dLon);
          const y = -p.sinLat;
          const z = p.cosLat * Math.cos(dLon);
          const y2 = y * cosTilt + z * sinTilt;
          const z2 = -y * sinTilt + z * cosTilt;
          if (z2 > 0) {
            const px = cx + x * r;
            const py = cy + y2 * r;
            if (!started) {
              ctx.moveTo(px, py);
              started = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Real Natural Earth Dotted Landmasses (India highlighted in bright orange #ff5500)
      for (let i = 0; i < landDots.length; i++) {
        const d = landDots[i];
        const dLon = d.lon - centerLon;
        const x = d.cosLat * Math.sin(dLon);
        const y = -d.sinLat;
        const z = d.cosLat * Math.cos(dLon);
        const y2 = y * cosTilt + z * sinTilt;
        const z2 = -y * sinTilt + z * cosTilt;

        if (z2 < -0.15) continue;

        const px = cx + x * r;
        const py = cy + y2 * r;
        const front = z2 > 0;

        if (d.isIndia) {
          ctx.fillStyle = front ? '#ff5500' : 'rgba(255, 85, 0, 0.35)';
          ctx.beginPath();
          ctx.arc(px, py, front ? 2.8 : 1.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = front
            ? `rgba(255, 255, 255, ${0.5 + z2 * 0.5})`
            : 'rgba(255, 255, 255, 0.16)';
          ctx.beginPath();
          ctx.arc(px, py, front ? 1.55 + z2 * 0.85 : 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    };

    return startVisibleCanvasLoop(canvas, draw, resize);
  }, [alpha]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}

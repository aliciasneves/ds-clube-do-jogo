import { useEffect, useState } from 'react';

const cache = new Map<string, Promise<number | null>>();

/**
 * Matiz dominante da capa (0–360), no mesmo cálculo do app: lê a imagem em 40 × 40,
 * ignora pixels escuros ou acinzentados e escolhe a faixa de 10° com mais peso.
 * Devolve `null` enquanto carrega, se a capa não tiver cor forte ou se o navegador
 * bloquear a leitura (imagem de outro domínio sem CORS).
 */
export function readCoverHue(src: string): Promise<number | null> {
  const hit = cache.get(src);
  if (hit) return hit;
  const job = new Promise<number | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onerror = () => resolve(null);
    img.onload = () => {
      try {
        const size = 40;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return resolve(null);
        ctx.drawImage(img, 0, 0, size, size);
        const px = ctx.getImageData(0, 0, size, size).data;
        const weight = new Array(36).fill(0);
        const sum = new Array(36).fill(0);
        let total = 0;
        for (let i = 0; i < px.length; i += 4) {
          const r = px[i] / 255, g = px[i + 1] / 255, b = px[i + 2] / 255;
          const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
          const sat = max ? d / max : 0;
          if (sat < 0.3 || max < 0.22) continue;
          let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
          h = (h * 60 + 360) % 360;
          const w = sat * sat * max;
          const bin = Math.floor(h / 10) % 36;
          weight[bin] += w;
          sum[bin] += w * h;
          total += w;
        }
        if (total < 2) return resolve(null);
        let best = 0, bestScore = -1;
        for (let i = 0; i < 36; i++) {
          const score = weight[i] + 0.5 * weight[(i + 35) % 36] + 0.5 * weight[(i + 1) % 36];
          if (score > bestScore) { bestScore = score; best = i; }
        }
        resolve(weight[best] ? Math.round(sum[best] / weight[best]) : best * 10 + 5);
      } catch {
        resolve(null);
      }
    };
    img.src = src;
  });
  cache.set(src, job);
  return job;
}

/** Hook de `readCoverHue`. Sem capa, devolve `null`. */
export function useCoverHue(src?: string): number | null {
  const [hue, setHue] = useState<number | null>(null);
  useEffect(() => {
    if (!src) { setHue(null); return; }
    let alive = true;
    readCoverHue(src).then((h) => { if (alive) setHue(h); });
    return () => { alive = false; };
  }, [src]);
  return hue;
}

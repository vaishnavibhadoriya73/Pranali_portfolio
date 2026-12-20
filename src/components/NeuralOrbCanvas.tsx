import { useEffect, useRef } from 'react';

interface SphereNode {
  x: number;
  y: number;
  z: number;
  size: number;
  phase: number;
  bright: boolean;
}

interface AmbientParticle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
}

interface OrbitalToken {
  angle: number;
  speed: number;
  ring: number;
  size: number;
}

export function NeuralOrbCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 520;
    let height = 520;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(280, Math.min(rect.width, 620));
      height = Math.max(280, Math.min(rect.height || width, 620));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // Generate Fibonacci sphere nodes for balanced 3D neural constellation
    const nodeCount = 68;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const nodes: SphereNode[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;
      const shellScale = 0.66 + (i % 5 === 0 ? 0.28 : 0.14 * Math.sin(i * 1.7) + 0.16);
      nodes.push({
        x: x * shellScale,
        y: y * shellScale,
        z: z * shellScale,
        size: i % 7 === 0 ? 3.2 : 1.7 + (i % 3) * 0.55,
        phase: i * 0.61,
        bright: i % 6 === 0,
      });
    }

    // Floating ambient particles surrounding the orb
    const dust: AmbientParticle[] = Array.from({ length: 34 }, (_, idx) => ({
      x: (idx * 73) % 100 / 100,
      y: (idx * 41 + 17) % 100 / 100,
      r: 0.9 + (idx % 4) * 0.45,
      vx: ((idx % 2 === 0 ? 1 : -1) * (0.00018 + (idx % 5) * 0.00004)),
      vy: (-0.00016 - (idx % 4) * 0.00005),
      alpha: 0.2 + (idx % 5) * 0.1,
      phase: idx * 0.9,
    }));

    // Gliding data particles on tilted orbital rings
    const orbitals: OrbitalToken[] = [
      { angle: 0.2, speed: 0.007, ring: 0, size: 3.4 },
      { angle: 2.3, speed: 0.007, ring: 0, size: 2.2 },
      { angle: 4.5, speed: 0.007, ring: 0, size: 2.8 },
      { angle: 1.1, speed: -0.0055, ring: 1, size: 3.1 },
      { angle: 4.1, speed: -0.0055, ring: 1, size: 2.1 },
      { angle: 0.7, speed: 0.0045, ring: 2, size: 2.5 },
    ];

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width * 0.75);
      const ny = (e.clientY - (rect.top + rect.height / 2)) / (rect.height * 0.75);
      pointer.targetX = Math.max(-1, Math.min(1, nx));
      pointer.targetY = Math.max(-1, Math.min(1, ny));
    };
    const handlePointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    canvas.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('resize', resize);

    let rafId = 0;
    let time = 0;

    const render = () => {
      time += prefersReduced ? 0 : 0.0065;
      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const orbR = Math.min(width, height) * 0.34;

      // 1. Deep outer violet ambient aura
      const aura = ctx.createRadialGradient(cx, cy, orbR * 0.15, cx, cy, orbR * 1.52);
      aura.addColorStop(0, 'rgba(139, 92, 246, 0.28)');
      aura.addColorStop(0.42, 'rgba(167, 139, 250, 0.12)');
      aura.addColorStop(0.75, 'rgba(139, 92, 246, 0.04)');
      aura.addColorStop(1, 'rgba(16, 13, 25, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, orbR * 1.52, 0, Math.PI * 2);
      ctx.fill();

      // 2. Floating ambient dust particles
      dust.forEach((p) => {
        if (!prefersReduced) {
          p.x = (p.x + p.vx + 1) % 1;
          p.y = (p.y + p.vy + 1) % 1;
        }
        const twinkle = 0.6 + 0.4 * Math.sin(time * 3.5 + p.phase);
        const px = p.x * width;
        const py = p.y * height;
        ctx.fillStyle = `rgba(216, 180, 254, ${p.alpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      const drawOrbitalRing = (
        rx: number,
        ry: number,
        tilt: number,
        alpha: number,
        ringIndex: number,
        frontHalf: boolean
      ) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tilt);

        ctx.beginPath();
        if (frontHalf) {
          ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI);
        } else {
          ctx.ellipse(0, 0, rx, ry, 0, Math.PI, Math.PI * 2);
        }
        ctx.strokeStyle = `rgba(216, 180, 254, ${alpha})`;
        ctx.lineWidth = frontHalf ? 1.15 : 0.85;
        ctx.stroke();

        orbitals.forEach((tok) => {
          if (tok.ring !== ringIndex) return;
          const a = tok.angle;
          const isFront = Math.sin(a) >= 0;
          if (isFront !== frontHalf) return;
          const tx = Math.cos(a) * rx;
          const ty = Math.sin(a) * ry;

          const glow = ctx.createRadialGradient(tx, ty, 0, tx, ty, tok.size * 4);
          glow.addColorStop(0, 'rgba(245, 243, 255, 0.95)');
          glow.addColorStop(0.35, 'rgba(216, 180, 254, 0.65)');
          glow.addColorStop(1, 'rgba(139, 92, 246, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(tx, ty, tok.size * 4, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#F5F3FF';
          ctx.beginPath();
          ctx.arc(tx, ty, tok.size * 0.72, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.restore();
      };

      const ringConfigs = [
        { rx: orbR * 1.38, ry: orbR * 0.34, tilt: -0.34 + pointer.x * 0.08, alpha: 0.28 },
        { rx: orbR * 1.24, ry: orbR * 0.42, tilt: 0.56 + pointer.y * 0.06, alpha: 0.2 },
        { rx: orbR * 1.52, ry: orbR * 0.24, tilt: -0.08 - pointer.y * 0.05, alpha: 0.12 },
      ];

      if (!prefersReduced) {
        orbitals.forEach((tok) => {
          tok.angle += tok.speed;
        });
      }

      // Back halves of orbital rings
      ringConfigs.forEach((rc, i) => drawOrbitalRing(rc.rx, rc.ry, rc.tilt, rc.alpha * 0.65, i, false));

      // 3. Glass orb core body
      const bodyGrad = ctx.createRadialGradient(
        cx - orbR * 0.32,
        cy - orbR * 0.34,
        orbR * 0.08,
        cx,
        cy,
        orbR
      );
      bodyGrad.addColorStop(0, 'rgba(216, 180, 254, 0.26)');
      bodyGrad.addColorStop(0.28, 'rgba(139, 92, 246, 0.19)');
      bodyGrad.addColorStop(0.68, 'rgba(33, 27, 48, 0.68)');
      bodyGrad.addColorStop(1, 'rgba(16, 13, 25, 0.85)');

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, orbR, 0, Math.PI * 2);
      ctx.fillStyle = bodyGrad;
      ctx.fill();
      ctx.clip();

      // Internal caustic glow band
      const caustic = ctx.createRadialGradient(
        cx + orbR * 0.36 + pointer.x * 16,
        cy + orbR * 0.4 + pointer.y * 16,
        orbR * 0.04,
        cx + orbR * 0.2,
        cy + orbR * 0.3,
        orbR * 0.9
      );
      caustic.addColorStop(0, 'rgba(216, 180, 254, 0.32)');
      caustic.addColorStop(0.45, 'rgba(139, 92, 246, 0.16)');
      caustic.addColorStop(1, 'rgba(16, 13, 25, 0)');
      ctx.fillStyle = caustic;
      ctx.fillRect(cx - orbR, cy - orbR, orbR * 2, orbR * 2);

      // 4. Projected 3D neural constellation inside the glass orb
      const rotY = time * 0.72 + pointer.x * 0.45;
      const rotX = 0.28 + pointer.y * 0.32 + Math.sin(time * 0.5) * 0.12;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = nodes.map((n) => {
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.x * sinY + n.z * cosY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = n.y * sinX + z1 * cosX;

        const perspective = 2.6 / (2.6 - z2);
        return {
          sx: cx + x1 * orbR * 0.86 * perspective,
          sy: cy + y2 * orbR * 0.86 * perspective,
          z: z2,
          scale: perspective,
          size: n.size,
          phase: n.phase,
          bright: n.bright,
        };
      });

      // Dynamic synaptic connections
      const maxDist = orbR * 0.54;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const depthFade = ((a.z + b.z) * 0.5 + 1.1) / 2.2;
            const alpha = (1 - dist / maxDist) * 0.38 * depthFade;
            if (alpha > 0.03) {
              ctx.strokeStyle = `rgba(196, 181, 253, ${alpha})`;
              ctx.lineWidth = depthFade > 0.6 ? 1 : 0.6;
              ctx.beginPath();
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(b.sx, b.sy);
              ctx.stroke();
            }
          }
        }
      }

      // Draw neural nodes sorted by z-depth
      projected
        .slice()
        .sort((a, b) => a.z - b.z)
        .forEach((p) => {
          const depth = (p.z + 1) / 2;
          const pulse = 0.8 + 0.2 * Math.sin(time * 4 + p.phase);
          const alpha = 0.22 + depth * 0.72;
          const r = p.size * p.scale * 0.85 * pulse;

          if (p.bright && depth > 0.4) {
            const halo = ctx.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, r * 4.2);
            halo.addColorStop(0, `rgba(216, 180, 254, ${alpha * 0.6})`);
            halo.addColorStop(1, 'rgba(139, 92, 246, 0)');
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, r * 4.2, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = p.bright
            ? `rgba(245, 243, 255, ${alpha})`
            : `rgba(167, 139, 250, ${alpha * 0.9})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, Math.max(0.8, r), 0, Math.PI * 2);
          ctx.fill();
        });

      // Soft central luminous core inside sphere
      const coreGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, orbR * 0.42);
      coreGlow.addColorStop(0, 'rgba(245, 243, 255, 0.22)');
      coreGlow.addColorStop(0.4, 'rgba(167, 139, 250, 0.14)');
      coreGlow.addColorStop(1, 'rgba(16, 13, 25, 0)');
      ctx.fillStyle = coreGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, orbR * 0.42, 0, Math.PI * 2);
      ctx.fill();

      // Top-left frosted glass crescent specular highlight
      const spec = ctx.createLinearGradient(
        cx - orbR * 0.72,
        cy - orbR * 0.78,
        cx + orbR * 0.1,
        cy + orbR * 0.1
      );
      spec.addColorStop(0, 'rgba(245, 243, 255, 0.26)');
      spec.addColorStop(0.32, 'rgba(216, 180, 254, 0.08)');
      spec.addColorStop(1, 'rgba(216, 180, 254, 0)');
      ctx.fillStyle = spec;
      ctx.beginPath();
      ctx.ellipse(cx - orbR * 0.26, cy - orbR * 0.36, orbR * 0.56, orbR * 0.34, -0.58, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Crisp outer glass rim border
      const rimGrad = ctx.createLinearGradient(
        cx - orbR,
        cy - orbR,
        cx + orbR,
        cy + orbR
      );
      rimGrad.addColorStop(0, 'rgba(245, 243, 255, 0.42)');
      rimGrad.addColorStop(0.3, 'rgba(216, 180, 254, 0.22)');
      rimGrad.addColorStop(0.68, 'rgba(139, 92, 246, 0.14)');
      rimGrad.addColorStop(1, 'rgba(216, 180, 254, 0.32)');
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, orbR, 0, Math.PI * 2);
      ctx.stroke();

      // Front halves of orbital rings
      ringConfigs.forEach((rc, i) => drawOrbitalRing(rc.rx, rc.ry, rc.tilt, rc.alpha, i, true));

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('resize', resize);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive lavender glass neural network sphere"
      className="w-full h-full max-w-[540px] max-h-[540px] block mx-auto select-none"
    />
  );
}

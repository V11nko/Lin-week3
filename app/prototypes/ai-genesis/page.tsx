"use client";

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import styles from './styles.module.css';

type RenderingContext = CanvasRenderingContext2D;

type Vector2 = {
  x: number;
  y: number;
};

type Particle = {
  position: Vector2;
  velocity: Vector2;
  baseRadius: number;
  radius: number;
  phase: number;
  hue: number;
  alpha: number;
};

type StrandPoint = {
  position: Vector2;
  offset: number;
};

type Strand = {
  points: StrandPoint[];
  rotation: number;
  angularVelocity: number;
  hue: number;
  time: number;
};

type NodeLink = {
  a: number;
  b: number;
};

type Node = {
  position: Vector2;
  hue: number;
  radius: number;
  alpha: number;
};

type Fusion = {
  position: Vector2;
  progress: number; // 0..1
  hue: number;
};

const TWO_PI = Math.PI * 2;

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export default function AIGenesis() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [frameStats, setFrameStats] = useState({ fps: 0, particles: 0, strands: 0, nodes: 0 });
  const animationRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    function resize() {
      if (!canvas || !ctx) return;
      const { innerWidth, innerHeight } = window;
      canvas.width = Math.floor(innerWidth * dpr);
      canvas.height = Math.floor(innerHeight * dpr);
      canvas.style.width = `${innerWidth}px`;
      canvas.style.height = `${innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    const center: Vector2 = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const particles: Particle[] = [];
    const maxParticles = 220; // gentle density
    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        position: {
          x: randomBetween(0, window.innerWidth),
          y: randomBetween(0, window.innerHeight),
        },
        velocity: {
          x: randomBetween(-0.12, 0.12),
          y: randomBetween(-0.12, 0.12),
        },
        baseRadius: randomBetween(0.6, 2.2),
        radius: 0,
        phase: randomBetween(0, TWO_PI),
        hue: randomBetween(190, 280),
        alpha: randomBetween(0.08, 0.35),
      });
    }

    const strands: Strand[] = [];
    const strandCount = 6;
    for (let s = 0; s < strandCount; s++) {
      const points: StrandPoint[] = [];
      const pointCount = 24;
      const radius = randomBetween(90, 220);
      for (let p = 0; p < pointCount; p++) {
        const t = p / pointCount;
        const angle = t * TWO_PI;
        points.push({
          position: {
            x: center.x + Math.cos(angle) * radius,
            y: center.y + Math.sin(angle) * radius,
          },
          offset: randomBetween(-0.8, 0.8),
        });
      }
      strands.push({
        points,
        rotation: randomBetween(0, TWO_PI),
        angularVelocity: randomBetween(-0.0008, 0.0008),
        hue: randomBetween(190, 280),
        time: randomBetween(0, 1000),
      });
    }

    const nodes: Node[] = [];
    const links: NodeLink[] = [];
    const nodeCount = 28;
    for (let n = 0; n < nodeCount; n++) {
      nodes.push({
        position: {
          x: center.x + randomBetween(-220, 220),
          y: center.y + randomBetween(-140, 140),
        },
        hue: randomBetween(190, 280),
        radius: randomBetween(1.2, 3.5),
        alpha: randomBetween(0.08, 0.22),
      });
    }
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (Math.random() < 0.08) links.push({ a: i, b: j });
      }
    }

    const fusions: Fusion[] = [];
    let fusionTimer = 0;
    let fpsSamples: number[] = [];

    function drawBackgroundGradient(context: RenderingContext, width: number, height: number) {
      const gradient = context.createRadialGradient(
        center.x,
        center.y,
        Math.min(width, height) * 0.05,
        center.x,
        center.y,
        Math.max(width, height) * 0.9
      );
      gradient.addColorStop(0, 'rgba(10, 16, 28, 1)');
      gradient.addColorStop(1, 'rgba(4, 6, 12, 1)');
      context.fillStyle = gradient;
      context.fillRect(0, 0, width, height);
    }

    function drawParticles(context: RenderingContext, time: number) {
      for (const particle of particles) {
        particle.phase += 0.02;
        particle.radius = particle.baseRadius * (1 + 0.3 * Math.sin(particle.phase));
        particle.position.x += particle.velocity.x;
        particle.position.y += particle.velocity.y;

        if (particle.position.x < -20) particle.position.x = window.innerWidth + 20;
        if (particle.position.x > window.innerWidth + 20) particle.position.x = -20;
        if (particle.position.y < -20) particle.position.y = window.innerHeight + 20;
        if (particle.position.y > window.innerHeight + 20) particle.position.y = -20;

        const glow = context.createRadialGradient(
          particle.position.x,
          particle.position.y,
          0,
          particle.position.x,
          particle.position.y,
          particle.radius * 6
        );
        glow.addColorStop(0, `hsla(${particle.hue}, 80%, 70%, ${particle.alpha})`);
        glow.addColorStop(1, 'hsla(0, 0%, 0%, 0)');
        context.fillStyle = glow;
        context.beginPath();
        context.arc(
          particle.position.x,
          particle.position.y,
          Math.max(0.8, particle.radius),
          0,
          TWO_PI
        );
        context.fill();
      }
    }

    function drawStrands(context: RenderingContext, dt: number) {
      for (const strand of strands) {
        strand.time += dt * 0.0005;
        strand.rotation += strand.angularVelocity * dt;

        context.save();
        context.translate(center.x, center.y);
        context.rotate(strand.rotation);
        context.translate(-center.x, -center.y);

        context.lineWidth = 1.0;
        context.strokeStyle = `hsla(${strand.hue}, 70%, 65%, 0.15)`;
        context.beginPath();
        for (let i = 0; i < strand.points.length; i++) {
          const sp = strand.points[i];
          const wave = Math.sin(strand.time * 2.0 + i * 0.35 + sp.offset) * 8;
          const px = lerp(sp.position.x, center.x, 0.02) + wave;
          const py = lerp(sp.position.y, center.y, 0.02) + Math.cos(i * 0.2 + strand.time) * 3;
          if (i === 0) context.moveTo(px, py);
          else context.lineTo(px, py);
        }
        context.stroke();

        // ladder-like connections for DNA vibe
        context.strokeStyle = `hsla(${strand.hue}, 70%, 75%, 0.08)`;
        for (let i = 0; i < strand.points.length - 8; i += 4) {
          const a = strand.points[i];
          const b = strand.points[i + 8];
          const ax = lerp(a.position.x, center.x, 0.02) + Math.sin(strand.time + i) * 4;
          const ay = lerp(a.position.y, center.y, 0.02) + Math.cos(strand.time + i) * 2;
          const bx = lerp(b.position.x, center.x, 0.02) + Math.sin(strand.time + i + 2) * 4;
          const by = lerp(b.position.y, center.y, 0.02) + Math.cos(strand.time + i + 2) * 2;
          context.beginPath();
          context.moveTo(ax, ay);
          context.lineTo(bx, by);
          context.stroke();
        }

        context.restore();
      }
    }

    function drawNodes(context: RenderingContext) {
      // links
      context.lineWidth = 0.8;
      for (const link of links) {
        const a = nodes[link.a];
        const b = nodes[link.b];
        const dx = b.position.x - a.position.x;
        const dy = b.position.y - a.position.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 300) continue;
        const alpha = clamp(0.15 - dist / 2000, 0, 0.15);
        context.strokeStyle = `hsla(${(a.hue + b.hue) / 2}, 60%, 60%, ${alpha})`;
        context.beginPath();
        context.moveTo(a.position.x, a.position.y);
        context.lineTo(b.position.x, b.position.y);
        context.stroke();
      }

      // nodes with soft glow
      for (const node of nodes) {
        const glow = context.createRadialGradient(
          node.position.x,
          node.position.y,
          0,
          node.position.x,
          node.position.y,
          node.radius * 10
        );
        glow.addColorStop(0, `hsla(${node.hue}, 80%, 70%, ${node.alpha})`);
        glow.addColorStop(1, 'hsla(0, 0%, 0%, 0)');
        context.fillStyle = glow;
        context.beginPath();
        context.arc(node.position.x, node.position.y, node.radius, 0, TWO_PI);
        context.fill();
      }
    }

    function spawnFusion() {
      // choose two random nodes and spawn fusion midpoint
      if (nodes.length < 2) return;
      const a = nodes[Math.floor(Math.random() * nodes.length)];
      const b = nodes[Math.floor(Math.random() * nodes.length)];
      const pos: Vector2 = { x: (a.position.x + b.position.x) / 2, y: (a.position.y + b.position.y) / 2 };
      const hue = (a.hue + b.hue) / 2;
      fusions.push({ position: pos, progress: 0, hue });
    }

    function updateFusion(context: RenderingContext, dt: number) {
      fusionTimer -= dt;
      if (fusionTimer <= 0) {
        spawnFusion();
        fusionTimer = randomBetween(2200, 6000);
      }
      for (let i = fusions.length - 1; i >= 0; i--) {
        const f = fusions[i];
        f.progress += dt / 3200; // ~3.2s life
        if (f.progress >= 1) {
          fusions.splice(i, 1);
          continue;
        }
        const size = lerp(4, 60, Math.sin(f.progress * Math.PI));
        const alpha = 0.25 * (1 - f.progress);
        const glow = context.createRadialGradient(
          f.position.x,
          f.position.y,
          0,
          f.position.x,
          f.position.y,
          size * 3
        );
        glow.addColorStop(0, `hsla(${f.hue}, 85%, 75%, ${alpha})`);
        glow.addColorStop(1, 'hsla(0, 0%, 0%, 0)');
        context.fillStyle = glow;
        context.beginPath();
        context.arc(f.position.x, f.position.y, size, 0, TWO_PI);
        context.fill();

        // embryonic silhouette: soft inner nucleus
        context.fillStyle = `hsla(${f.hue}, 90%, 88%, ${alpha * 0.5})`;
        context.beginPath();
        context.ellipse(
          f.position.x + Math.sin(f.progress * 6) * 4,
          f.position.y + Math.cos(f.progress * 4) * 3,
          size * 0.4,
          size * 0.55,
          f.progress * 1.6,
          0,
          TWO_PI
        );
        context.fill();
      }
    }

    function step(timestamp: number) {
      if (!ctx) return;
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const dt = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;

      // fps sampling
      fpsSamples.push(1000 / Math.max(16, dt));
      if (fpsSamples.length > 20) fpsSamples.shift();
      const fps = Math.round(fpsSamples.reduce((a, b) => a + b, 0) / fpsSamples.length);

      drawBackgroundGradient(ctx, window.innerWidth, window.innerHeight);

      // subtle murky pass for depth
      ctx.globalCompositeOperation = 'lighter';
      drawStrands(ctx, dt);
      drawNodes(ctx);
      drawParticles(ctx, timestamp);
      updateFusion(ctx, dt);
      ctx.globalCompositeOperation = 'source-over';

      setFrameStats({ fps, particles: particles.length, strands: strands.length, nodes: nodes.length });
      animationRef.current = requestAnimationFrame(step);
    }

    animationRef.current = requestAnimationFrame(step);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className={styles.root}>
      <canvas ref={canvasRef} className={styles.canvas} aria-label="Cyber-organic embryonic chamber" />
      <div className={styles.overlay}>
        <Link href="/" className={styles.back} aria-label="Back">←</Link>
        <div className={styles.hud}>
          <div className={styles.hudRow}>
            <span className={styles.hudLabel}>state:</span>
            <span className={styles.hudValue}>incipience</span>
          </div>
          <div className={styles.hudRow}>
            <span className={styles.hudLabel}>fps:</span>
            <span className={styles.hudValue}>{frameStats.fps}</span>
          </div>
          <div className={styles.hudRow}>
            <span className={styles.hudLabel}>vectors:</span>
            <span className={styles.hudValue}>{frameStats.particles}</span>
          </div>
          <div className={styles.hudRow}>
            <span className={styles.hudLabel}>strands:</span>
            <span className={styles.hudValue}>{frameStats.strands}</span>
          </div>
          <div className={styles.hudRow}>
            <span className={styles.hudLabel}>nodes:</span>
            <span className={styles.hudValue}>{frameStats.nodes}</span>
          </div>
        </div>
        <div className={styles.caption}>
          <div className={styles.captionTitle}>genesis: synthetic respiration</div>
          <div className={styles.captionCode}>
            <code>let breath = lerp(0.0, 1.0, sin(t))</code>
          </div>
        </div>
      </div>
    </div>
  );
}



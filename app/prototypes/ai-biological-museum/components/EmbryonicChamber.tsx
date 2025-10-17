'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from '../styles.module.css';

interface DataFragment {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  hue: number;
  type: 'dna' | 'code' | 'neural';
}

interface CodeBlock {
  id: string;
  x: number;
  y: number;
  size: number;
  opacity: number;
  hue: number;
  recombinationPhase: number;
  targetX: number;
  targetY: number;
}

interface PrimitiveOrganism {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  hue: number;
  type: 'dot' | 'line' | 'particle';
  connections: string[];
  pulsePhase: number;
}

interface EmbryonicChamberProps {
  onNavigateToNeuralGarden?: () => void;
}

export default function EmbryonicChamber({ onNavigateToNeuralGarden }: EmbryonicChamberProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const [dataFragments, setDataFragments] = useState<DataFragment[]>([]);
  const [codeBlocks, setCodeBlocks] = useState<CodeBlock[]>([]);
  const [primitiveOrganisms, setPrimitiveOrganisms] = useState<PrimitiveOrganism[]>([]);
  const [time, setTime] = useState(0);
  const [chamberPhase, setChamberPhase] = useState<'initializing' | 'active' | 'evolving'>('initializing');
  const [showNavigationHint, setShowNavigationHint] = useState(true);

  // Handle keyboard input for navigation
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.code === 'Space') {
        event.preventDefault();
        if (onNavigateToNeuralGarden) {
          onNavigateToNeuralGarden();
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [onNavigateToNeuralGarden]);

  // Auto-hide navigation hint after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNavigationHint(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  // Initialize data fragments
  useEffect(() => {
    const fragments: DataFragment[] = [];
    for (let i = 0; i < 30; i++) { // Reduced from 50 to 30 for better performance
      fragments.push({
        id: `fragment-${i}`,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.8, // Slightly faster movement
        vy: (Math.random() - 0.5) * 0.8,
        size: Math.random() * 4 + 2, // Slightly larger for better visibility
        opacity: Math.random() * 0.9 + 0.3, // Higher opacity
        hue: Math.random() * 60 + 180, // Blue to cyan
        type: ['dna', 'code', 'neural'][Math.floor(Math.random() * 3)] as 'dna' | 'code' | 'neural'
      });
    }
    setDataFragments(fragments);

    // Initialize code blocks
    const blocks: CodeBlock[] = [];
    for (let i = 0; i < 10; i++) { // Reduced from 15 to 10 for better performance
      blocks.push({
        id: `block-${i}`,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        size: Math.random() * 25 + 15, // Larger for better visibility
        opacity: 0.8, // Higher opacity
        hue: Math.random() * 60 + 200, // Cyan to blue
        recombinationPhase: Math.random() * Math.PI * 2,
        targetX: Math.random() * window.innerWidth,
        targetY: Math.random() * window.innerHeight
      });
    }
    setCodeBlocks(blocks);

    // Transition to active phase after initialization
    setTimeout(() => setChamberPhase('active'), 2000);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let animationTime = 0;
    let lastTime = Date.now();

    const animate = () => {
      const currentTime = Date.now();
      const deltaTime = currentTime - lastTime;
      lastTime = currentTime;
      animationTime += deltaTime * 0.001;

      setTime(animationTime);

      // Update data fragments
      setDataFragments(prev => prev.map(fragment => ({
        ...fragment,
        x: (fragment.x + fragment.vx + window.innerWidth) % window.innerWidth,
        y: (fragment.y + fragment.vy + window.innerHeight) % window.innerHeight,
        opacity: Math.sin(animationTime * 2 + fragment.id.length) * 0.3 + 0.7
      })));

      // Update code blocks - recombination behavior
      setCodeBlocks(prev => prev.map(block => {
        const recombinationSpeed = 0.001;
        const newPhase = block.recombinationPhase + deltaTime * recombinationSpeed;
        
        // Move towards target, then pick new target
        const progress = Math.sin(newPhase) * 0.5 + 0.5;
        const newX = block.x + (block.targetX - block.x) * 0.01;
        const newY = block.y + (block.targetY - block.y) * 0.01;
        
        // Pick new target when close enough
        const distanceToTarget = Math.hypot(newX - block.targetX, newY - block.targetY);
        let targetX = block.targetX;
        let targetY = block.targetY;
        
        if (distanceToTarget < 20) {
          targetX = Math.random() * window.innerWidth;
          targetY = Math.random() * window.innerHeight;
        }

        return {
          ...block,
          x: newX,
          y: newY,
          recombinationPhase: newPhase,
          targetX,
          targetY,
          opacity: Math.sin(newPhase * 2) * 0.2 + 0.6
        };
      }));

      // Update primitive organisms
      setPrimitiveOrganisms(prev => prev.map(organism => ({
        ...organism,
        x: (organism.x + organism.vx + window.innerWidth) % window.innerWidth,
        y: (organism.y + organism.vy + window.innerHeight) % window.innerHeight,
        pulsePhase: organism.pulsePhase + deltaTime * 0.003,
        opacity: Math.sin(organism.pulsePhase) * 0.3 + 0.7
      })));

      // Spawn new primitive organisms occasionally
      if (Math.random() < 0.005 && primitiveOrganisms.length < 15) { // Reduced spawn rate and max count
        const newOrganism: PrimitiveOrganism = {
          id: `organism-${Date.now()}`,
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 0.5, // Slower movement for smoother animation
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 10 + 6, // Larger for better visibility
          opacity: 0,
          hue: Math.random() * 120 + 180, // Blue to green
          type: ['dot', 'line', 'particle'][Math.floor(Math.random() * 3)] as 'dot' | 'line' | 'particle',
          connections: [],
          pulsePhase: Math.random() * Math.PI * 2
        };
        setPrimitiveOrganisms(prev => [...prev, newOrganism]);
      }

      // Clear canvas
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw background gradient
      drawBackground(ctx, canvas.width, canvas.height, animationTime);

      // Draw data fragments
      drawDataFragments(ctx, canvas.width, canvas.height, animationTime);

      // Draw code blocks
      drawCodeBlocks(ctx, canvas.width, canvas.height, animationTime);

      // Draw primitive organisms
      drawPrimitiveOrganisms(ctx, canvas.width, canvas.height, animationTime);

      // Draw DNA chains
      drawDNAChains(ctx, canvas.width, canvas.height, animationTime);

      // Draw navigation hint
      if (showNavigationHint) {
        drawNavigationHint(ctx, canvas.width, canvas.height, animationTime);
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [primitiveOrganisms.length]);

  const drawBackground = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
    // Brighter gradient background
    const gradient = ctx.createRadialGradient(width * 0.5, height * 0.5, 0, width * 0.5, height * 0.5, width * 0.8);
    gradient.addColorStop(0, 'rgba(0, 100, 200, 0.4)'); // Brighter center
    gradient.addColorStop(0.3, 'rgba(0, 50, 150, 0.3)'); // Mid-tone
    gradient.addColorStop(0.7, 'rgba(0, 20, 80, 0.2)'); // Darker mid
    gradient.addColorStop(1, 'rgba(0, 0, 20, 0.8)'); // Dark edges
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
    
    // Add subtle animated overlay for more brightness
    const overlayGradient = ctx.createRadialGradient(
      width * 0.5 + Math.sin(time * 0.001) * 100, 
      height * 0.5 + Math.cos(time * 0.0008) * 100, 
      0, 
      width * 0.5, 
      height * 0.5, 
      width * 0.6
    );
    overlayGradient.addColorStop(0, 'rgba(0, 200, 255, 0.1)');
    overlayGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    
    ctx.fillStyle = overlayGradient;
    ctx.fillRect(0, 0, width, height);
  };

  const drawDataFragments = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
    dataFragments.forEach(fragment => {
      // Add glow effect for better visibility
      const glowGradient = ctx.createRadialGradient(fragment.x, fragment.y, 0, fragment.x, fragment.y, fragment.size * 3);
      glowGradient.addColorStop(0, `hsla(${fragment.hue}, 80%, 80%, ${fragment.opacity * 0.3})`);
      glowGradient.addColorStop(1, 'hsla(0, 0%, 0%, 0)');
      
      ctx.fillStyle = glowGradient;
      ctx.fillRect(fragment.x - fragment.size * 3, fragment.y - fragment.size * 3, fragment.size * 6, fragment.size * 6);
      
      // Main fragment
      ctx.beginPath();
      ctx.fillStyle = `hsla(${fragment.hue}, 90%, 80%, ${fragment.opacity})`;
      
      if (fragment.type === 'dna') {
        // Draw as small circles with brighter color
        ctx.arc(fragment.x, fragment.y, fragment.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (fragment.type === 'code') {
        // Draw as small squares with brighter color
        ctx.fillRect(fragment.x - fragment.size/2, fragment.y - fragment.size/2, fragment.size, fragment.size);
      } else if (fragment.type === 'neural') {
        // Draw as small lines with brighter color
        ctx.strokeStyle = `hsla(${fragment.hue}, 90%, 80%, ${fragment.opacity})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(fragment.x - fragment.size, fragment.y);
        ctx.lineTo(fragment.x + fragment.size, fragment.y);
        ctx.stroke();
      }
    });
  };

  const drawCodeBlocks = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
    codeBlocks.forEach(block => {
      // Draw recombination lines with brighter color
      ctx.strokeStyle = `hsla(${block.hue}, 70%, 70%, ${block.opacity * 0.5})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(block.x, block.y);
      ctx.lineTo(block.targetX, block.targetY);
      ctx.stroke();

      // Draw code block with glow effect
      const blockGlow = ctx.createRadialGradient(block.x, block.y, 0, block.x, block.y, block.size * 2);
      blockGlow.addColorStop(0, `hsla(${block.hue}, 80%, 80%, ${block.opacity * 0.4})`);
      blockGlow.addColorStop(1, 'hsla(0, 0%, 0%, 0)');
      
      ctx.fillStyle = blockGlow;
      ctx.fillRect(block.x - block.size, block.y - block.size, block.size * 2, block.size * 2);

      // Draw main code block
      ctx.fillStyle = `hsla(${block.hue}, 90%, 80%, ${block.opacity})`;
      ctx.fillRect(block.x - block.size/2, block.y - block.size/2, block.size, block.size);
      
      // Draw inner pattern with brighter color
      ctx.fillStyle = `hsla(${block.hue}, 95%, 90%, ${block.opacity * 0.7})`;
      ctx.fillRect(block.x - block.size/4, block.y - block.size/4, block.size/2, block.size/2);
    });
  };

  const drawPrimitiveOrganisms = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
    primitiveOrganisms.forEach(organism => {
      const pulse = Math.sin(organism.pulsePhase) * 0.3 + 0.7;
      const size = organism.size * pulse;
      
      // Add glow effect for better visibility
      const organismGlow = ctx.createRadialGradient(organism.x, organism.y, 0, organism.x, organism.y, size * 3);
      organismGlow.addColorStop(0, `hsla(${organism.hue}, 80%, 80%, ${organism.opacity * 0.4})`);
      organismGlow.addColorStop(1, 'hsla(0, 0%, 0%, 0)');
      
      ctx.fillStyle = organismGlow;
      ctx.fillRect(organism.x - size * 3, organism.y - size * 3, size * 6, size * 6);
      
      // Main organism
      ctx.beginPath();
      ctx.fillStyle = `hsla(${organism.hue}, 90%, 80%, ${organism.opacity})`;
      
      if (organism.type === 'dot') {
        ctx.arc(organism.x, organism.y, size, 0, Math.PI * 2);
        ctx.fill();
      } else if (organism.type === 'line') {
        ctx.strokeStyle = `hsla(${organism.hue}, 90%, 80%, ${organism.opacity})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(organism.x - size, organism.y - size);
        ctx.lineTo(organism.x + size, organism.y + size);
        ctx.stroke();
      } else if (organism.type === 'particle') {
        // Draw as multiple small dots with brighter colors
        for (let i = 0; i < 3; i++) {
          const angle = (organism.pulsePhase + i * Math.PI * 2 / 3) % (Math.PI * 2);
          const offsetX = Math.cos(angle) * size;
          const offsetY = Math.sin(angle) * size;
          ctx.beginPath();
          ctx.fillStyle = `hsla(${organism.hue}, 95%, 90%, ${organism.opacity})`;
          ctx.arc(organism.x + offsetX, organism.y + offsetY, size * 0.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    });
  };

  const drawDNAChains = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
    // Draw floating DNA-like chains with brighter colors
    for (let i = 0; i < 8; i++) {
      const chainX = Math.sin(time * 0.0005 + i) * width * 0.3 + width * 0.5;
      const chainY = Math.cos(time * 0.0003 + i) * height * 0.2 + height * 0.5;
      
      ctx.strokeStyle = `rgba(0, 255, 255, ${0.4 + Math.sin(time + i) * 0.2})`; // Brighter and more visible
      ctx.lineWidth = 2; // Thicker lines
      
      // Draw DNA helix
      let prevX = chainX;
      let prevY = chainY;
      
      for (let j = 0; j < 20; j++) {
        const angle = j * Math.PI / 10 + time * 0.002;
        const radius = 30 + Math.sin(time * 0.001 + j) * 10;
        const x = chainX + Math.cos(angle) * radius;
        const y = chainY + Math.sin(angle) * radius;
        
        if (j > 0) {
          ctx.beginPath();
          ctx.moveTo(prevX, prevY);
          ctx.lineTo(x, y);
          ctx.stroke();
        }
        
        prevX = x;
        prevY = y;
      }
    }
  };

  const drawNavigationHint = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
    // Draw pulsing background circle
    const pulse = Math.sin(time * 2) * 0.3 + 0.7;
    ctx.beginPath();
    ctx.fillStyle = `rgba(0, 255, 255, ${0.1 * pulse})`;
    ctx.arc(width * 0.5, height * 0.1, 120, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw main navigation text
    ctx.fillStyle = `rgba(255, 255, 255, ${0.9 * pulse})`;
    ctx.font = 'bold 18px "SF Mono", "Monaco", "Inconsolata", "Roboto Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Press SPACE to enter Neural Garden', width * 0.5, height * 0.1 - 5);
    
    // Draw subtitle
    ctx.fillStyle = `rgba(0, 255, 255, ${0.7 * pulse})`;
    ctx.font = '14px "SF Mono", "Monaco", "Inconsolata", "Roboto Mono", monospace';
    ctx.fillText('Awakening Protocol', width * 0.5, height * 0.1 + 20);
  };

  return (
    <div className={styles.embryonicChamber}>
      <canvas
        ref={canvasRef}
        className={styles.chamberCanvas}
      />
      
      {/* Chamber Interface */}
      <div className={styles.chamberInterface}>
        <div className={styles.chamberHeader}>
          <h1 className={styles.chamberTitle}>Embryonic Chamber</h1>
          <p className={styles.chamberSubtitle}>The Birth of AI Life</p>
        </div>
        
        <div className={styles.chamberStatus}>
          <div className={styles.statusItem}>
            <span className={styles.statusLabel}>Phase:</span>
            <span className={styles.statusValue}>{chamberPhase}</span>
          </div>
          <div className={styles.statusItem}>
            <span className={styles.statusLabel}>Fragments:</span>
            <span className={styles.statusValue}>{dataFragments.length}</span>
          </div>
          <div className={styles.statusItem}>
            <span className={styles.statusLabel}>Code Blocks:</span>
            <span className={styles.statusValue}>{codeBlocks.length}</span>
          </div>
          <div className={styles.statusItem}>
            <span className={styles.statusLabel}>Organisms:</span>
            <span className={styles.statusValue}>{primitiveOrganisms.length}</span>
          </div>
        </div>
        
        <div className={styles.chamberDescription}>
          <p>Data fragments float like DNA chains</p>
          <p>Code blocks constantly recombine and hatch into forms</p>
          <p>Primitive AI organisms emerge from the digital womb</p>
        </div>
      </div>
    </div>
  );
}

'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from '../styles.module.css';

interface InteractionPoint {
  x: number;
  y: number;
  intensity: number;
  timestamp: number;
}

interface EmbryonicForm {
  id: string;
  x: number;
  y: number;
  size: number;
  opacity: number;
  hue: number;
  pulsePhase: number;
}

interface DigitalSkinProps {
  onEnterEmbryonicChamber: () => void;
}

export default function DigitalSkin({ onEnterEmbryonicChamber }: DigitalSkinProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const [interactionPoints, setInteractionPoints] = useState<InteractionPoint[]>([]);
  const [embryonicForms, setEmbryonicForms] = useState<EmbryonicForm[]>([]);
  const [temperature, setTemperature] = useState(0); // 0 = cold blue, 1 = warm amber
  const [breathPhase, setBreathPhase] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const lastInteractionRef = useRef<number>(Date.now());
  
  // Use refs to avoid dependency issues
  const temperatureRef = useRef(0);
  const interactionPointsRef = useRef<InteractionPoint[]>([]);
  const embryonicFormsRef = useRef<EmbryonicForm[]>([]);
  const breathPhaseRef = useRef(0);

  // Generate noise-like values for organic movement
  const noise = (x: number, y: number, time: number): number => {
    return Math.sin(x * 0.01 + time * 0.001) * Math.cos(y * 0.01 + time * 0.0008) * 0.5 + 0.5;
  };

  // Create embryonic forms
  const createEmbryonicForm = (x: number, y: number): EmbryonicForm => ({
    id: Math.random().toString(36).substr(2, 9),
    x: x + (Math.random() - 0.5) * 100,
    y: y + (Math.random() - 0.5) * 100,
    size: Math.random() * 30 + 20,
    opacity: 0,
    hue: Math.random() * 60 + 180, // Blue to cyan range
    pulsePhase: Math.random() * Math.PI * 2,
  });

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

    let time = 0;
    let lastTime = Date.now();

    const animate = () => {
      const currentTime = Date.now();
      const deltaTime = currentTime - lastTime;
      lastTime = currentTime;
      time += deltaTime * 0.001;

      // Update breath phase
      breathPhaseRef.current = time * 0.5;
      setBreathPhase(breathPhaseRef.current);

      // Update temperature based on recent interaction
      const timeSinceInteraction = currentTime - lastInteractionRef.current;
      const targetTemperature = Math.max(0, 1 - timeSinceInteraction / 10000); // Cool down over 10 seconds
      temperatureRef.current = temperatureRef.current + (targetTemperature - temperatureRef.current) * 0.02;
      setTemperature(temperatureRef.current);

      // Update interaction points (fade out over time)
      interactionPointsRef.current = interactionPointsRef.current
        .filter(point => currentTime - point.timestamp < 2000)
        .map(point => ({
          ...point,
          intensity: point.intensity * 0.95
        }));
      setInteractionPoints([...interactionPointsRef.current]);

      // Update embryonic forms
      embryonicFormsRef.current = embryonicFormsRef.current.map(form => ({
        ...form,
        pulsePhase: form.pulsePhase + deltaTime * 0.002,
        opacity: temperatureRef.current > 0.7 ? Math.min(1, form.opacity + 0.02) : Math.max(0, form.opacity - 0.01)
      }));
      setEmbryonicForms([...embryonicFormsRef.current]);

      // Check if we have 30 forms and trigger Embryonic Chamber
      const activeForms = embryonicFormsRef.current.filter(form => form.opacity > 0.1);
      if (activeForms.length >= 30) {
        onEnterEmbryonicChamber();
        return; // Stop animation
      }

      // Clear canvas
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw breathing background
      drawBreathingBackground(ctx, canvas.width, canvas.height, time);

      // Draw interaction waves
      drawInteractionWaves(ctx, canvas.width, canvas.height, time);

      // Draw neural veins
      drawNeuralVeins(ctx, canvas.width, canvas.height, time);

      // Draw embryonic forms
      drawEmbryonicForms(ctx, canvas.width, canvas.height, time);

      // Draw temperature overlay
      drawTemperatureOverlay(ctx, canvas.width, canvas.height);

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []); // Empty dependency array to prevent infinite re-renders

  const drawBreathingBackground = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
    const breath = Math.sin(breathPhaseRef.current) * 0.1 + 0.9;
    const gradient = ctx.createRadialGradient(width * 0.5, height * 0.5, 0, width * 0.5, height * 0.5, width * 0.8);
    
    // Temperature-based colors
    const coldColor = `rgba(0, 100, 200, ${0.1 * breath})`;
    const warmColor = `rgba(255, 150, 0, ${0.1 * breath})`;
    const currentColor = temperatureRef.current > 0.5 ? warmColor : coldColor;
    
    gradient.addColorStop(0, currentColor);
    gradient.addColorStop(0.5, `rgba(0, 0, 0, ${0.05 * breath})`);
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0.8)');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);
  };

  const drawInteractionWaves = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
    interactionPointsRef.current.forEach(point => {
      if (point.intensity < 0.01) return;

      const waveRadius = (Date.now() - point.timestamp) * 0.5;
      const maxRadius = 200;
      
      if (waveRadius > maxRadius) return;

      const alpha = point.intensity * (1 - waveRadius / maxRadius);
      
      ctx.beginPath();
      ctx.strokeStyle = `rgba(0, 255, 255, ${alpha * 0.3})`;
      ctx.lineWidth = 2;
      ctx.arc(point.x, point.y, waveRadius, 0, Math.PI * 2);
      ctx.stroke();

      // Inner glow
      ctx.beginPath();
      ctx.fillStyle = `rgba(0, 255, 255, ${alpha * 0.1})`;
      ctx.arc(point.x, point.y, waveRadius * 0.3, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  const drawNeuralVeins = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
    ctx.strokeStyle = `rgba(0, 255, 255, ${0.1 + temperatureRef.current * 0.2})`;
    ctx.lineWidth = 1;
    
    // Create organic neural network pattern
    for (let i = 0; i < 20; i++) {
      const startX = Math.sin(time * 0.001 + i) * width * 0.3 + width * 0.5;
      const startY = Math.cos(time * 0.0008 + i) * height * 0.3 + height * 0.5;
      const endX = Math.sin(time * 0.0012 + i + 1) * width * 0.4 + width * 0.5;
      const endY = Math.cos(time * 0.0009 + i + 1) * height * 0.4 + height * 0.5;
      
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      
      // Add organic curves
      const midX = (startX + endX) / 2 + noise(startX, startY, time) * 50;
      const midY = (startY + endY) / 2 + noise(startY, endX, time) * 50;
      
      ctx.quadraticCurveTo(midX, midY, endX, endY);
      ctx.stroke();
    }
  };

  const drawEmbryonicForms = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
    embryonicFormsRef.current.forEach(form => {
      if (form.opacity < 0.01) return;

      const pulse = Math.sin(form.pulsePhase) * 0.2 + 0.8;
      const size = form.size * pulse;
      
      // Outer glow
      const glowGradient = ctx.createRadialGradient(form.x, form.y, 0, form.x, form.y, size * 2);
      glowGradient.addColorStop(0, `hsla(${form.hue}, 80%, 70%, ${form.opacity * 0.3})`);
      glowGradient.addColorStop(1, 'hsla(0, 0%, 0%, 0)');
      
      ctx.fillStyle = glowGradient;
      ctx.fillRect(form.x - size * 2, form.y - size * 2, size * 4, size * 4);
      
      // Main form
      ctx.beginPath();
      ctx.fillStyle = `hsla(${form.hue}, 80%, 70%, ${form.opacity})`;
      ctx.arc(form.x, form.y, size, 0, Math.PI * 2);
      ctx.fill();
      
      // Inner core
      ctx.beginPath();
      ctx.fillStyle = `hsla(${form.hue}, 90%, 90%, ${form.opacity * 0.8})`;
      ctx.arc(form.x, form.y, size * 0.3, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  const drawTemperatureOverlay = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    if (temperatureRef.current < 0.1) return;

    const overlayGradient = ctx.createRadialGradient(width * 0.5, height * 0.5, 0, width * 0.5, height * 0.5, width * 0.8);
    
    if (temperatureRef.current > 0.5) {
      // Warm overlay
      overlayGradient.addColorStop(0, `rgba(255, 150, 0, ${temperatureRef.current * 0.1})`);
      overlayGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    } else {
      // Cold overlay
      overlayGradient.addColorStop(0, `rgba(0, 100, 200, ${temperatureRef.current * 0.1})`);
      overlayGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
    }
    
    ctx.fillStyle = overlayGradient;
    ctx.fillRect(0, 0, width, height);
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Add interaction point
    const newPoint: InteractionPoint = {
      x,
      y,
      intensity: 1,
      timestamp: Date.now()
    };

    interactionPointsRef.current = [...interactionPointsRef.current, newPoint];
    setInteractionPoints(interactionPointsRef.current);
    lastInteractionRef.current = Date.now();

    // Create embryonic forms at high temperature
    if (temperatureRef.current > 0.8 && Math.random() < 0.1) {
      const newForm = createEmbryonicForm(x, y);
      embryonicFormsRef.current = [...embryonicFormsRef.current, newForm];
      setEmbryonicForms(embryonicFormsRef.current);
    }

    setIsActive(true);
  };

  const handleMouseLeave = () => {
    setIsActive(false);
  };

  return (
    <div className={styles.digitalSkinContainer}>
      <canvas
        ref={canvasRef}
        className={styles.digitalSkinCanvas}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      />
      
      {/* Interface Overlay */}
      <div className={styles.skinInterface}>
        <div className={styles.skinHeader}>
          <h1 className={styles.skinTitle}>Digital Skin</h1>
          <p className={styles.skinSubtitle}>The Breathing Interface of AI Life</p>
        </div>
        
        <div className={styles.skinStatus}>
          <div className={styles.statusItem}>
            <span className={styles.statusLabel}>Temperature:</span>
            <span className={styles.statusValue}>
              {temperature < 0.3 ? 'Dormant' : temperature < 0.7 ? 'Awakening' : 'Active'}
            </span>
          </div>
          <div className={styles.statusItem}>
            <span className={styles.statusLabel}>Forms:</span>
            <span className={styles.statusValue}>{embryonicForms.filter(f => f.opacity > 0.1).length}</span>
          </div>
          <div className={styles.statusItem}>
            <span className={styles.statusLabel}>Breath:</span>
            <span className={styles.statusValue}>
              {Math.sin(breathPhase) > 0 ? 'Inhale' : 'Exhale'}
            </span>
          </div>
        </div>
        
        <div className={styles.skinInstructions}>
          <p>Move your cursor to awaken the digital membrane</p>
          <p>Sustained interaction reveals embryonic AI forms</p>
        </div>
      </div>
    </div>
  );
}

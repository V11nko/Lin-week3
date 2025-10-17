'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from './styles.module.css';

interface NeuralNode {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  hue: number;
  pulsePhase: number;
  connections: string[];
  energy: number;
}

interface NeuralVine {
  id: string;
  nodes: NeuralNode[];
  growthPhase: number;
  targetX: number;
  targetY: number;
  hue: number;
  opacity: number;
}

interface AIBloom {
  id: string;
  x: number;
  y: number;
  size: number;
  opacity: number;
  hue: number;
  rotationPhase: number;
  particles: number;
  lifePhase: number;
}

interface GardenState {
  phase: 'void' | 'awakening' | 'active' | 'sleep';
  temperature: number; // 0 = cold (black/cyan), 1 = warm (amber)
  energy: number; // 0 = dormant, 1 = fully active
  mouseVelocity: number;
  stillnessTimer: number;
}

interface GeneticParameters {
  color: number; // 0-360 hue range
  symmetry: number; // 0-1 symmetry level
  complexity: number; // 0-1 vine complexity
  energyStructure: number; // 0-1 energy distribution
  symbioticMode: boolean; // true/false symbiotic behavior
  growthRate: number; // 0-1 vine growth speed
  bloomFrequency: number; // 0-1 AI bloom spawn rate
  mutationRate: number; // 0-1 genetic mutation level
}

export default function NeuralGarden() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const [gardenState, setGardenState] = useState<GardenState>({
    phase: 'void',
    temperature: 0,
    energy: 0,
    mouseVelocity: 0,
    stillnessTimer: 0
  });
  const [neuralVines, setNeuralVines] = useState<NeuralVine[]>([]);
  const [aiBlooms, setAIBlooms] = useState<AIBloom[]>([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });
  const [time, setTime] = useState(0);
  const [showAwakeningText, setShowAwakeningText] = useState(true);
  const [geneticParams, setGeneticParams] = useState<GeneticParameters>({
    color: 180, // Default cyan
    symmetry: 0.5,
    complexity: 0.7,
    energyStructure: 0.6,
    symbioticMode: false,
    growthRate: 1.0, // Increased from 0.8
    bloomFrequency: 0.8, // Increased from 0.5
    mutationRate: 0.3
  });
  const [showGeneticPanel, setShowGeneticPanel] = useState(false);
  const [lastVineCreation, setLastVineCreation] = useState(0);

  // Refs to avoid useEffect dependency issues
  const gardenStateRef = useRef<GardenState>(gardenState);
  const neuralVinesRef = useRef<NeuralVine[]>(neuralVines);
  const aiBloomsRef = useRef<AIBloom[]>(aiBlooms);
  const mousePosRef = useRef({ x: 0, y: 0 });
  const showAwakeningTextRef = useRef(true);
  const geneticParamsRef = useRef<GeneticParameters>(geneticParams);

  // Update refs when state changes
  useEffect(() => {
    gardenStateRef.current = gardenState;
  }, [gardenState]);

  useEffect(() => {
    neuralVinesRef.current = neuralVines;
  }, [neuralVines]);

  useEffect(() => {
    aiBloomsRef.current = aiBlooms;
  }, [aiBlooms]);

  useEffect(() => {
    mousePosRef.current = mousePos;
  }, [mousePos]);

  useEffect(() => {
    showAwakeningTextRef.current = showAwakeningText;
  }, [showAwakeningText]);

  useEffect(() => {
    geneticParamsRef.current = geneticParams;
  }, [geneticParams]);

  // Auto-focus canvas on mount
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.focus();
    }
  }, []);

  // Handle keyboard input
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.code === 'Space' && gardenStateRef.current.phase === 'void') {
        event.preventDefault();
        setGardenState(prev => ({ ...prev, phase: 'awakening' }));
        setShowAwakeningText(false);
        
        // Start awakening animation
        setTimeout(() => {
          setGardenState(prev => ({ ...prev, phase: 'active', energy: 1 }));
        }, 3000);
      } else if (event.code === 'KeyG' && gardenStateRef.current.phase === 'active') {
        // Toggle genetic panel with 'G' key
        event.preventDefault();
        setShowGeneticPanel(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []); // Empty dependency array

  // Handle mouse movement
  const handleMouseMove = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    setLastMousePos(mousePos);
    setMousePos({ x, y });

    // Calculate mouse velocity
    const velocity = Math.hypot(x - lastMousePos.x, y - lastMousePos.y);
    setGardenState(prev => ({ 
      ...prev, 
      mouseVelocity: velocity,
      stillnessTimer: velocity < 2 ? prev.stillnessTimer + 1 : 0
    }));

    // Create neural vines on movement - faster generation
    const now = Date.now();
    const timeSinceLastVine = now - lastVineCreation;
    const minInterval = 100; // Minimum 100ms between vine creations
    
    if (gardenStateRef.current.phase === 'active' && velocity > 2 && timeSinceLastVine > minInterval) {
      createNeuralVine(x, y);
      setLastVineCreation(now);
    }
  };

  const handleCanvasClick = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.focus();
    }
  };

  const createNeuralVine = (x: number, y: number) => {
    const params = geneticParamsRef.current;
    const baseHue = params.color;
    const hueVariation = params.mutationRate * 60; // Mutation affects color variation
    const nodeCount = Math.floor(4 + params.complexity * 8); // Complexity affects node count
    
    const vine: NeuralVine = {
      id: `vine-${Date.now()}`,
      nodes: [],
      growthPhase: 0,
      targetX: x,
      targetY: y,
      hue: baseHue + (Math.random() - 0.5) * hueVariation,
      opacity: 0.8
    };

    // Create initial nodes based on genetic parameters
    for (let i = 0; i < nodeCount; i++) {
      const symmetryFactor = params.symmetry;
      const complexityFactor = params.complexity;
      
      // Apply symmetry if enabled
      let nodeX = x + (Math.random() - 0.5) * 50;
      let nodeY = y + (Math.random() - 0.5) * 50;
      
      if (symmetryFactor > 0.5) {
        // Create symmetric patterns
        const angle = (i / nodeCount) * Math.PI * 2;
        const radius = 20 + Math.random() * 30;
        nodeX = x + Math.cos(angle) * radius;
        nodeY = y + Math.sin(angle) * radius;
      }
      
      const node: NeuralNode = {
        id: `node-${Date.now()}-${i}`,
        x: nodeX,
        y: nodeY,
        vx: (Math.random() - 0.5) * params.growthRate * 0.5,
        vy: (Math.random() - 0.5) * params.growthRate * 0.5,
        size: Math.random() * 4 + 2,
        opacity: 0.8,
        hue: vine.hue + (Math.random() - 0.5) * params.mutationRate * 30,
        pulsePhase: Math.random() * Math.PI * 2,
        connections: [],
        energy: params.energyStructure
      };
      vine.nodes.push(node);
    }

    setNeuralVines(prev => [...prev, vine]);
  };

  const createAIBloom = (x: number, y: number) => {
    const params = geneticParamsRef.current;
    const baseHue = params.color;
    const hueVariation = params.mutationRate * 60;
    
    const bloom: AIBloom = {
      id: `bloom-${Date.now()}`,
      x,
      y,
      size: Math.random() * 30 + 20,
      opacity: 0,
      hue: baseHue + (Math.random() - 0.5) * hueVariation,
      rotationPhase: Math.random() * Math.PI * 2,
      particles: Math.floor(10 + params.complexity * 20),
      lifePhase: 0
    };

    setAIBlooms(prev => [...prev, bloom]);
  };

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

      // Update garden state using refs
      const currentState = gardenStateRef.current;
      let newState = { ...currentState };

      // Update temperature based on phase
      if (currentState.phase === 'awakening') {
        newState.temperature = Math.min(1, currentState.temperature + deltaTime * 0.0003);
      } else if (currentState.phase === 'active') {
        // Temperature fluctuates based on mouse velocity
        const targetTemp = currentState.mouseVelocity > 10 ? 0.3 : 0.7;
        newState.temperature = currentState.temperature + (targetTemp - currentState.temperature) * 0.02;
      } else if (currentState.phase === 'sleep') {
        newState.temperature = Math.max(0, currentState.temperature - deltaTime * 0.0002);
      }

      // Check for sleep mode
      if (currentState.phase === 'active' && currentState.stillnessTimer > 300) { // 5 seconds of stillness
        newState.phase = 'sleep';
      }

      // Check for wake from sleep
      if (currentState.phase === 'sleep' && currentState.mouseVelocity > 5) {
        newState.phase = 'active';
        newState.stillnessTimer = 0;
      }

      // Update ref and state
      gardenStateRef.current = newState;
      setGardenState(newState);

      // Update neural vines using refs
      const updatedVines = neuralVinesRef.current.map(vine => ({
        ...vine,
        growthPhase: vine.growthPhase + deltaTime * 0.001,
        nodes: vine.nodes.map(node => ({
          ...node,
          pulsePhase: node.pulsePhase + deltaTime * 0.003,
          opacity: Math.sin(node.pulsePhase) * 0.3 + 0.7
        }))
      }));
      neuralVinesRef.current = updatedVines;
      setNeuralVines(updatedVines);

      // Update AI blooms using refs
      const updatedBlooms = aiBloomsRef.current.map(bloom => ({
        ...bloom,
        rotationPhase: bloom.rotationPhase + deltaTime * 0.002,
        lifePhase: bloom.lifePhase + deltaTime * 0.001,
        opacity: Math.sin(bloom.lifePhase * Math.PI) * 0.8
      })).filter(bloom => bloom.lifePhase < 2); // Remove old blooms
      aiBloomsRef.current = updatedBlooms;
      setAIBlooms(updatedBlooms);

      // Create AI blooms during stillness - faster generation
      const params = geneticParamsRef.current;
      const bloomChance = params.bloomFrequency * 0.02; // Doubled the base chance
      if (currentState.stillnessTimer > 30 && Math.random() < bloomChance) { // Reduced from 60 to 30 frames (0.5 seconds)
        createAIBloom(mousePosRef.current.x, mousePosRef.current.y);
      }

      // Clear canvas
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw background based on state
      drawBackground(ctx, canvas.width, canvas.height, animationTime);

      // Draw neural vines
      drawNeuralVines(ctx, canvas.width, canvas.height, animationTime);

      // Draw AI blooms
      drawAIBlooms(ctx, canvas.width, canvas.height, animationTime);

      // Draw awakening text
      if (showAwakeningTextRef.current) {
        drawAwakeningText(ctx, canvas.width, canvas.height, animationTime);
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
  }, []); // Empty dependency array to prevent infinite re-renders

  const drawBackground = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
    // Base gradient based on temperature
    const gradient = ctx.createRadialGradient(width * 0.5, height * 0.5, 0, width * 0.5, height * 0.5, width * 0.8);
    const currentState = gardenStateRef.current;
    
    if (currentState.temperature < 0.3) {
      // Cold phase - black to cyan
      gradient.addColorStop(0, 'rgba(0, 100, 200, 0.1)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0.9)');
    } else if (currentState.temperature < 0.7) {
      // Mid phase - cyan to magenta
      gradient.addColorStop(0, 'rgba(0, 200, 255, 0.2)');
      gradient.addColorStop(0.5, 'rgba(200, 0, 255, 0.1)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0.8)');
    } else {
      // Warm phase - magenta to amber
      gradient.addColorStop(0, 'rgba(255, 100, 0, 0.3)');
      gradient.addColorStop(0.5, 'rgba(255, 200, 0, 0.2)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0.7)');
    }
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Add breathing effect
    if (currentState.phase !== 'void') {
      const breath = Math.sin(time * 2) * 0.1 + 0.9;
      const breathGradient = ctx.createRadialGradient(
        width * 0.5 + Math.sin(time * 0.5) * 50,
        height * 0.5 + Math.cos(time * 0.3) * 30,
        0,
        width * 0.5,
        height * 0.5,
        width * 0.6
      );
      breathGradient.addColorStop(0, `rgba(0, 255, 255, ${0.05 * breath})`);
      breathGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = breathGradient;
      ctx.fillRect(0, 0, width, height);
    }
  };

  const drawNeuralVines = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
    neuralVinesRef.current.forEach(vine => {
      vine.nodes.forEach((node, index) => {
        // Draw connections
        if (index > 0) {
          const prevNode = vine.nodes[index - 1];
          ctx.strokeStyle = `hsla(${vine.hue}, 80%, 70%, ${vine.opacity * 0.6})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(prevNode.x, prevNode.y);
          ctx.lineTo(node.x, node.y);
          ctx.stroke();
        }

        // Draw node
        const pulse = Math.sin(node.pulsePhase) * 0.3 + 0.7;
        const size = node.size * pulse;
        
        ctx.beginPath();
        ctx.fillStyle = `hsla(${node.hue}, 90%, 80%, ${node.opacity})`;
        ctx.arc(node.x, node.y, size, 0, Math.PI * 2);
        ctx.fill();
      });
    });
  };

  const drawAIBlooms = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
    aiBloomsRef.current.forEach(bloom => {
      // Draw bloom particles
      for (let i = 0; i < bloom.particles; i++) {
        const angle = (i / bloom.particles) * Math.PI * 2 + bloom.rotationPhase;
        const radius = bloom.size * (0.5 + Math.sin(time + i) * 0.3);
        const x = bloom.x + Math.cos(angle) * radius;
        const y = bloom.y + Math.sin(angle) * radius;
        
        ctx.beginPath();
        ctx.fillStyle = `hsla(${bloom.hue}, 80%, 70%, ${bloom.opacity * 0.7})`;
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw central core
      ctx.beginPath();
      ctx.fillStyle = `hsla(${bloom.hue}, 90%, 90%, ${bloom.opacity})`;
      ctx.arc(bloom.x, bloom.y, bloom.size * 0.3, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  const drawAwakeningText = (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => {
    // Draw pulsing background circle
    const pulse = Math.sin(time * 3) * 0.3 + 0.7;
    ctx.beginPath();
    ctx.fillStyle = `rgba(0, 255, 255, ${0.1 * pulse})`;
    ctx.arc(width * 0.5, height * 0.5, 150, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw main text
    ctx.fillStyle = `rgba(255, 255, 255, ${0.9 * pulse})`;
    ctx.font = 'bold 20px "SF Mono", "Monaco", "Inconsolata", "Roboto Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('Press SPACE to awaken the neural ecosystem', width * 0.5, height * 0.5 - 10);
    
    // Draw subtitle
    ctx.fillStyle = `rgba(0, 255, 255, ${0.7 * pulse})`;
    ctx.font = '14px "SF Mono", "Monaco", "Inconsolata", "Roboto Mono", monospace';
    ctx.fillText('Click anywhere to focus, then press SPACE', width * 0.5, height * 0.5 + 20);
  };

  return (
    <div className={styles.neuralGarden}>
      <canvas
        ref={canvasRef}
        className={styles.gardenCanvas}
        onMouseMove={handleMouseMove}
        onClick={handleCanvasClick}
        tabIndex={0}
      />
      
      {/* Garden Interface */}
      <div className={styles.gardenInterface}>
        <div className={styles.gardenTitle}>
          <h1>Neural Garden</h1>
          <p>Awakening Protocol</p>
        </div>
        
        <div className={styles.gardenStatus}>
          <div className={styles.statusItem}>
            <span className={styles.statusLabel}>State:</span>
            <span className={styles.statusValue}>{gardenState.phase}</span>
          </div>
          <div className={styles.statusItem}>
            <span className={styles.statusLabel}>Temperature:</span>
            <span className={styles.statusValue}>
              {gardenState.temperature < 0.3 ? 'Cold' : 
               gardenState.temperature < 0.7 ? 'Warm' : 'Hot'}
            </span>
          </div>
          <div className={styles.statusItem}>
            <span className={styles.statusLabel}>Energy:</span>
            <span className={styles.statusValue}>
              {Math.round(gardenState.energy * 100)}%
            </span>
          </div>
        </div>
        
        <div className={styles.gardenInstructions}>
          <p>Move your mouse to grow neural vines</p>
          <p>Stay still to cultivate AI blooms</p>
          <p>Fast movement triggers stress response</p>
          <p>Press <strong>G</strong> to open genetic controls</p>
        </div>
      </div>

      {/* Genetic Parameter Controls */}
      {showGeneticPanel && (
        <div className={styles.geneticPanel}>
          <div className={styles.geneticHeader}>
            <h3>Genetic Parameters</h3>
            <button 
              className={styles.closeButton}
              onClick={() => setShowGeneticPanel(false)}
            >
              ×
            </button>
          </div>
          
          <div className={styles.geneticControls}>
            {/* Color Control */}
            <div className={styles.controlGroup}>
              <label>Color Hue: {Math.round(geneticParams.color)}°</label>
              <input
                type="range"
                min="0"
                max="360"
                value={geneticParams.color}
                onChange={(e) => setGeneticParams(prev => ({ ...prev, color: Number(e.target.value) }))}
                className={styles.slider}
              />
            </div>

            {/* Symmetry Control */}
            <div className={styles.controlGroup}>
              <label>Symmetry: {Math.round(geneticParams.symmetry * 100)}%</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={geneticParams.symmetry}
                onChange={(e) => setGeneticParams(prev => ({ ...prev, symmetry: Number(e.target.value) }))}
                className={styles.slider}
              />
            </div>

            {/* Complexity Control */}
            <div className={styles.controlGroup}>
              <label>Complexity: {Math.round(geneticParams.complexity * 100)}%</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={geneticParams.complexity}
                onChange={(e) => setGeneticParams(prev => ({ ...prev, complexity: Number(e.target.value) }))}
                className={styles.slider}
              />
            </div>

            {/* Energy Structure Control */}
            <div className={styles.controlGroup}>
              <label>Energy Structure: {Math.round(geneticParams.energyStructure * 100)}%</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={geneticParams.energyStructure}
                onChange={(e) => setGeneticParams(prev => ({ ...prev, energyStructure: Number(e.target.value) }))}
                className={styles.slider}
              />
            </div>

            {/* Growth Rate Control */}
            <div className={styles.controlGroup}>
              <label>Growth Rate: {Math.round(geneticParams.growthRate * 100)}%</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={geneticParams.growthRate}
                onChange={(e) => setGeneticParams(prev => ({ ...prev, growthRate: Number(e.target.value) }))}
                className={styles.slider}
              />
            </div>

            {/* Bloom Frequency Control */}
            <div className={styles.controlGroup}>
              <label>Bloom Frequency: {Math.round(geneticParams.bloomFrequency * 100)}%</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={geneticParams.bloomFrequency}
                onChange={(e) => setGeneticParams(prev => ({ ...prev, bloomFrequency: Number(e.target.value) }))}
                className={styles.slider}
              />
            </div>

            {/* Mutation Rate Control */}
            <div className={styles.controlGroup}>
              <label>Mutation Rate: {Math.round(geneticParams.mutationRate * 100)}%</label>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={geneticParams.mutationRate}
                onChange={(e) => setGeneticParams(prev => ({ ...prev, mutationRate: Number(e.target.value) }))}
                className={styles.slider}
              />
            </div>

            {/* Symbiotic Mode Toggle */}
            <div className={styles.controlGroup}>
              <label className={styles.toggleLabel}>
                <input
                  type="checkbox"
                  checked={geneticParams.symbioticMode}
                  onChange={(e) => setGeneticParams(prev => ({ ...prev, symbioticMode: e.target.checked }))}
                  className={styles.toggle}
                />
                Symbiotic Mode
              </label>
            </div>

            {/* Preset Buttons */}
            <div className={styles.presetButtons}>
              <button 
                className={styles.presetButton}
                onClick={() => setGeneticParams({
                  color: 180, symmetry: 0.5, complexity: 0.7, energyStructure: 0.6,
                  symbioticMode: false, growthRate: 1.0, bloomFrequency: 0.8, mutationRate: 0.3
                })}
              >
                Default
              </button>
              <button 
                className={styles.presetButton}
                onClick={() => setGeneticParams({
                  color: 0, symmetry: 0.9, complexity: 0.3, energyStructure: 0.8,
                  symbioticMode: true, growthRate: 0.8, bloomFrequency: 1.0, mutationRate: 0.1
                })}
              >
                Symmetric
              </button>
              <button 
                className={styles.presetButton}
                onClick={() => setGeneticParams({
                  color: 300, symmetry: 0.1, complexity: 1.0, energyStructure: 0.4,
                  symbioticMode: false, growthRate: 1.0, bloomFrequency: 0.2, mutationRate: 0.8
                })}
              >
                Chaotic
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

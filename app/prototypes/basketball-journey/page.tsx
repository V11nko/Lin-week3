'use client';

import React, { useState, useRef, useEffect } from 'react';
import styles from './styles.module.css';

export default function BasketballJourney() {
  const [currentSpace, setCurrentSpace] = useState(0); // 0=entrance, 1=court, 2=green wall, 3=bedroom/film
  const [isDragging, setIsDragging] = useState(false);
  const [dragPosition, setDragPosition] = useState({ x: 0, y: 0 });
  const [basketballPosition, setBasketballPosition] = useState({ x: 50, y: 80 });
  const [isWatering, setIsWatering] = useState(false);
  const [plantWatered, setPlantWatered] = useState(false);
  const [hoveredPhoto, setHoveredPhoto] = useState(null);
  const [isRecordSpinning, setIsRecordSpinning] = useState(false);
  const [isAnimatingShot, setIsAnimatingShot] = useState(false);
  const audioCtxRef = useRef(null as AudioContext | null);
  const musicGainRef = useRef(null as GainNode | null); // general ambient
  const jungleGainRef = useRef(null as GainNode | null);
  const drumsGainRef = useRef(null as GainNode | null);
  const jungleTimerRef = useRef<number | null>(null);
  const drumsTimerRef = useRef<number | null>(null);
  const isMusicStartedRef = useRef(false);

  // Lazy init audio context on first user interaction
  const ensureAudio = () => {
    if (typeof window === 'undefined') return null;
    if (!audioCtxRef.current) {
      // @ts-ignore - Safari prefix fallback
      const Ctx = window.AudioContext || (window as any).webkitAudioContext;
      audioCtxRef.current = new Ctx();
    }
    return audioCtxRef.current;
  };

  const playSwish = () => {
    const ctx = ensureAudio();
    if (!ctx) return;
    // Swish component
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1000, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.3);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.7, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.42);

    // Crowd cheer (noise burst with filter)
    const bufferSize = 1.2 * ctx.sampleRate;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.35;
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 800;
    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, ctx.currentTime);
    g2.gain.exponentialRampToValueAtTime(0.4, ctx.currentTime + 0.05);
    g2.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.8);
    noise.connect(filter).connect(g2).connect(ctx.destination);
    noise.start();
    noise.stop(ctx.currentTime + 0.85);
  };

  const playWater = () => {
    const ctx = ensureAudio();
    if (!ctx) return;
    // Simple noise burst
    const bufferSize = 2 * ctx.sampleRate;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.3;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1200;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.25, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start();
    noise.stop(ctx.currentTime + 0.6);
  };

  const playScratch = () => {
    const ctx = ensureAudio();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    osc.frequency.setValueAtTime(330, ctx.currentTime + 0.03);
    osc.frequency.setValueAtTime(180, ctx.currentTime + 0.06);
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.16);
  };

  const startBackgroundMusic = () => {
    if (isMusicStartedRef.current) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    musicGainRef.current = ctx.createGain();
    musicGainRef.current.gain.value = 0.06; // subtle
    osc1.type = 'sine';
    osc2.type = 'sine';
    osc1.frequency.value = 196; // G3
    osc2.frequency.value = 246.94; // B3
    osc1.connect(musicGainRef.current).connect(ctx.destination);
    osc2.connect(musicGainRef.current).connect(ctx.destination);
    osc1.start();
    osc2.start();
    isMusicStartedRef.current = true;
  };

  const stopSceneAudio = () => {
    const ctx = audioCtxRef.current;
    if (!ctx) return;
    const fade = (g?: GainNode | null) => {
      if (g) {
        g.gain.cancelScheduledValues(ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.3);
      }
    };
    fade(musicGainRef.current);
    fade(jungleGainRef.current);
    fade(drumsGainRef.current);
    if (jungleTimerRef.current) window.clearInterval(jungleTimerRef.current);
    if (drumsTimerRef.current) window.clearInterval(drumsTimerRef.current);
    jungleTimerRef.current = null;
    drumsTimerRef.current = null;
  };

  const startJungleAmbience = () => {
    const ctx = ensureAudio();
    if (!ctx) return;
    jungleGainRef.current = ctx.createGain();
    jungleGainRef.current.gain.value = 0.08;
    // rustling (pink-ish noise through lowpass)
    const bufSize = 2 * ctx.sampleRate;
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < bufSize; i++) {
      const white = Math.random() * 2 - 1;
      ch[i] = (last + 0.02 * white) / 1.02; // filter to pinkish
      last = ch[i];
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 800;
    noise.connect(lp).connect(jungleGainRef.current).connect(ctx.destination);
    noise.start();
    // birds (short sine chirps every few seconds)
    jungleTimerRef.current = window.setInterval(() => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1800, ctx.currentTime + 0.15);
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.2);
      osc.connect(g).connect(jungleGainRef.current as GainNode);
      osc.start();
      osc.stop(ctx.currentTime + 0.21);
    }, 2500);
  };

  const startDrumLoop = () => {
    const ctx = ensureAudio();
    if (!ctx) return;
    drumsGainRef.current = ctx.createGain();
    drumsGainRef.current.gain.value = 0.1;
    const playKick = () => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.12);
      g.gain.setValueAtTime(0.0001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.6, ctx.currentTime + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
      osc.connect(g).connect(drumsGainRef.current as GainNode);
      osc.start(); osc.stop(ctx.currentTime + 0.26);
    };
    const playSnare = () => {
      const bufferSize = 0.2 * ctx.sampleRate; const b = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const d = b.getChannelData(0); for (let i = 0; i < bufferSize; i++) d[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource(); src.buffer = b; const bp = ctx.createBiquadFilter(); bp.type='bandpass'; bp.frequency.value=1800;
      const g = ctx.createGain(); g.gain.value = 0.25; src.connect(bp).connect(g).connect(drumsGainRef.current as GainNode); src.start(); src.stop(ctx.currentTime + 0.12);
    };
    const playHat = () => {
      const bufferSize = 0.05 * ctx.sampleRate; const b = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const d = b.getChannelData(0); for (let i = 0; i < bufferSize; i++) d[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource(); src.buffer = b; const hp = ctx.createBiquadFilter(); hp.type='highpass'; hp.frequency.value=7000;
      const g = ctx.createGain(); g.gain.value = 0.12; src.connect(hp).connect(g).connect(drumsGainRef.current as GainNode); src.start(); src.stop(ctx.currentTime + 0.05);
    };
    let step = 0;
    drumsTimerRef.current = window.setInterval(() => {
      // 4/4 pattern at ~120 BPM (500ms/beat, 125ms steps)
      if (step % 4 === 0) playKick();
      if (step % 4 === 2) playSnare();
      playHat();
      step = (step + 1) % 8;
    }, 125);
    (drumsGainRef.current as GainNode).connect((audioCtxRef.current as AudioContext).destination);
  };

  useEffect(() => {
    // fade between scene audios
    stopSceneAudio();
    if (currentSpace === 2) {
      startJungleAmbience();
    } else if (currentSpace === 3) {
      startDrumLoop();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSpace]);
  
  const dragRef = useRef(null);

  // Basketball drag interaction
  const handleMouseDown = (e: React.MouseEvent) => {
    if (currentSpace === 1) {
      if (isAnimatingShot) return;
      setIsDragging(true);
      const rect = e.currentTarget.getBoundingClientRect();
      setDragPosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && currentSpace === 1) {
      const rect = e.currentTarget.getBoundingClientRect();
      const newX = ((e.clientX - rect.left) / rect.width) * 100;
      const newY = ((e.clientY - rect.top) / rect.height) * 100;
      
      setBasketballPosition({ x: newX, y: newY });
    }
  };

  const handleMouseUp = () => {
    if (isDragging && currentSpace === 1) {
      setIsDragging(false);
      // Animate quadratic Bezier arc toward hoop center
      const start = { x: basketballPosition.x, y: basketballPosition.y };
      const end = { x: 50, y: 42 }; // hoop center target
      const control = { x: (start.x + end.x) / 2, y: Math.min(start.y, end.y) - 25 };
      const durationMs = 700;
      const startTs = performance.now();
      setIsAnimatingShot(true);

      const animate = (ts: number) => {
        const t = Math.min(1, (ts - startTs) / durationMs);
        const bx = (1 - t) * (1 - t) * start.x + 2 * (1 - t) * t * control.x + t * t * end.x;
        const by = (1 - t) * (1 - t) * start.y + 2 * (1 - t) * t * control.y + t * t * end.y;
        setBasketballPosition({ x: bx, y: by });
        if (t < 1) {
          requestAnimationFrame(animate);
        } else {
          setIsAnimatingShot(false);
          const dx = bx - end.x;
          const dy = by - end.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 3) {
            playSwish();
            setTimeout(() => {
              setCurrentSpace(2);
              setBasketballPosition({ x: 50, y: 80 });
            }, 500);
          } else {
            setBasketballPosition({ x: 50, y: 80 });
          }
        }
      };
      requestAnimationFrame(animate);
    }
  };

  // Watering can interaction
  const handleWateringCanDrag = (e: React.MouseEvent) => {
    if (currentSpace === 2) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      
      // Check if watering can is over the plant
      if (x > 30 && x < 70 && y > 40 && y < 80) {
        setIsWatering(true);
        playWater();
        setTimeout(() => {
          setPlantWatered(true);
          setIsWatering(false);
          // Unlock next space after watering
          setTimeout(() => {
            setCurrentSpace(3);
          }, 2000);
        }, 1500);
      }
    }
  };

  // Sample portfolio data
  const portfolioItems = [
    {
      id: 1,
      title: "UI/UX Design",
      description: "Modern interface design for mobile applications",
      image: "🎨",
      details: "Specialized in creating intuitive user experiences with clean, modern aesthetics."
    },
    {
      id: 2,
      title: "Brand Identity",
      description: "Complete brand development and visual identity",
      image: "🎯",
      details: "Developing memorable brand identities that resonate with target audiences."
    },
    {
      id: 3,
      title: "Web Development",
      description: "Interactive websites and web applications",
      image: "💻",
      details: "Full-stack development with focus on user interaction and performance."
    },
    {
      id: 4,
      title: "Photography",
      description: "Creative photography and visual storytelling",
      image: "📸",
      details: "Capturing moments and creating visual narratives through photography."
    }
  ];

  return (
    <div className={styles.container}>
      {/* Entrance: Vinko's Bedroom */}
      {currentSpace === 0 && (
        <div className={`${styles.entrance} ${styles.fadeIn}`}>
          <div className={styles.entranceBackdrop}></div>
          <h1 className={styles.entranceTitle}>Vinko&apos;s Bedroom</h1>
          <p className={styles.entranceSubtitle}>Step into a playful, personal world. Click to begin.</p>
          <button className={styles.startButton} onClick={() => setCurrentSpace(1)}>Enter</button>
        </div>
      )}
      {/* Space 1: Basketball Court */}
      {currentSpace === 1 && (
        <div className={`${styles.basketballCourt} ${styles.slideIn}`} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp} onMouseLeave={handleMouseUp}>
          <div className={styles.courtBackground}></div>
          <div className={styles.courtLines}></div>
          {/* Court Wall Posters */}
          <div className={styles.courtWalls}>
            <div className={styles.posterLeft}>
              <div className={styles.posterGlow}></div>
              <div className={styles.posterLabel}>Kyrie Irving</div>
            </div>
            <div className={styles.posterRight}>
              <div className={styles.posterGlow}></div>
              <div className={styles.posterLabel}>Kobe Bryant</div>
            </div>
          </div>
          {/* Showroom Decor */}
          <div className={styles.jerseyRack}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={styles.jersey}></div>
            ))}
          </div>
          <div className={styles.shoeShelves}>
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className={styles.shoe}></div>
            ))}
          </div>
          <div className={styles.trophyCabinets}>
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className={styles.cabinet}>
                {Array.from({ length: 3 }).map((_, j) => (
                  <div key={j} className={styles.trophySmall}></div>
                ))}
              </div>
            ))}
          </div>
          {/* Trophy Row */}
          <div className={styles.trophyRow}>
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className={styles.trophy}></div>
            ))}
          </div>
          
          {/* Basketball Hoop */}
          <div className={styles.basketballHoop}>
            <div className={styles.backboard}></div>
            <div className={styles.rim}></div>
            <div className={styles.net}></div>
          </div>
          
          {/* Basketball */}
          <div 
            className={`${styles.basketball} ${isDragging ? styles.dragging : ''}`}
            style={{
              left: `${basketballPosition.x}%`,
              top: `${basketballPosition.y}%`,
              transform: `translate(-50%, -50%)`
            }}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            <div className={styles.basketballLines}></div>
          </div>
          
          <div className={styles.instructions}>
            <p>Drag the basketball into the hoop to continue!</p>
          </div>
        </div>
      )}

      {/* Space 2: Green Wall */}
      {currentSpace === 2 && (
        <div className={`${styles.greenWall} ${styles.fadeIn}`} onMouseEnter={() => startBackgroundMusic()}>
          {/* Layered greenhouse backdrop */}
          <div className={styles.greenLayers}>
            <div className={styles.layerBack}></div>
            <div className={styles.layerMiddle}></div>
            <div className={styles.layerFront}></div>
          </div>
          {/* Vertical garden vines */}
          <div className={styles.vines}></div>
          
          {/* Monstera focal plant */}
          <div className={styles.pottedPlant}>
            <div className={styles.plantPot}></div>
            <div className={`${styles.plantLeaves} ${plantWatered ? styles.watered : ''}`}>
              <div className={`${styles.leaf} ${styles.monstera}`}></div>
              <div className={`${styles.leaf} ${styles.monstera}`}></div>
              <div className={`${styles.leaf} ${styles.philodendron}`}></div>
              <div className={`${styles.leaf} ${styles.fern}`}></div>
            </div>
            {isWatering && <div className={styles.waterDrops}></div>}
          </div>

          {/* Additional plant clusters for variety */}
          <div className={`${styles.plantCluster} ${styles.clusterLeft}`}>
            <div className={styles.potSmall}></div>
            <div className={`${styles.clusterLeaves} ${plantWatered ? styles.watered : ''}`}>
              <div className={`${styles.leaf} ${styles.fern}`}></div>
              <div className={`${styles.leaf} ${styles.fern}`}></div>
              <div className={`${styles.leaf} ${styles.philodendron}`}></div>
            </div>
          </div>
          <div className={`${styles.plantCluster} ${styles.clusterRight}`}>
            <div className={styles.potTall}></div>
            <div className={`${styles.clusterLeaves} ${plantWatered ? styles.watered : ''}`}>
              <div className={`${styles.leaf} ${styles.palm}`}></div>
              <div className={`${styles.leaf} ${styles.birdParadise}`}></div>
            </div>
          </div>

          {/* Plant shelf with multiple pots */}
          <div className={styles.plantShelf}>
            <div className={styles.shelfBoard}></div>
            <div className={styles.shelfBoard}></div>
            <div className={styles.shelfPlants}>
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className={styles.shelfPot}>
                  <div className={styles.shelfPlantLeaves}></div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Watering Can */}
          <div 
            className={styles.wateringCan}
            onMouseDown={handleWateringCanDrag}
            onMouseMove={handleWateringCanDrag}
          >
            <div className={styles.canSpout}></div>
            {isWatering && <div className={styles.waterStream}></div>}
          </div>
          
          {plantWatered && (
            <div className={styles.doorway}>
              <div className={styles.doorwayGlow}></div>
            </div>
          )}
          
          <div className={styles.instructions}>
            <p>Drag the watering can to water the plant!</p>
          </div>
        </div>
      )}

      {/* Space 3: Film Wall */}
      {currentSpace === 3 && (
        <div className={`${styles.bedroom} ${styles.fadeIn}`}>
          <div className={styles.bedroomBackground}></div>
          {/* Room layout like the reference image */}
          <div className={styles.galleryWall}>
            {/* Left 4x4 grid of vinyl frames */}
            <div className={styles.leftGrid}>
              {Array.from({ length: 16 }).map((_, i) => (
                <div key={i} className={styles.gridCell} onMouseEnter={() => startBackgroundMusic()} />
              ))}
            </div>

            {/* Right rows with sleeve + exposed disc */}
            <div className={styles.rightRows}>
              {Array.from({ length: 4 }).map((_, rowIdx) => (
                <div key={rowIdx} className={styles.rowItem}>
                  {Array.from({ length: 4 }).map((_, colIdx) => (
                    <button
                      key={`${rowIdx}-${colIdx}`}
                      className={styles.rowSleeve}
                      onClick={() => playScratch()}
                      onMouseEnter={() => startBackgroundMusic()}
                    >
                      <span className={styles.rowDisc} />
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Console with bins + record player */}
          <div className={styles.consoleArea}>
            <div className={styles.consoleTop}>
              <div
                className={styles.recordPlayer}
                onClick={() => {
                  setIsRecordSpinning((v) => !v);
                  playScratch();
                }}
                onMouseEnter={() => startBackgroundMusic()}
              >
                <div className={`${styles.turntable} ${isRecordSpinning ? styles.spinning : ''}`}>
                  <div className={styles.vinylCenter}></div>
                </div>
                <div className={styles.tonearm}></div>
                <div className={styles.recordHint}>Click the vinyl to play</div>
              </div>
            </div>
            <div className={styles.consoleBins}>
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className={styles.bin}>
                  <div className={styles.binRecords}></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

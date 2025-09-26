'use client';

import { useState } from 'react';
import styles from './styles.module.css';

export default function TypographyExperiments() {
  const [inputText, setInputText] = useState('Type your text here');
  const [selectedEffect, setSelectedEffect] = useState('circular');
  const [isPuddle, setIsPuddle] = useState(false);

  const effects = [
    { id: 'circular', name: 'Circular Text' },
    { id: 'skew3d', name: '3D Skewed Text' },
    { id: 'wavy', name: 'Wavy Text' },
    { id: 'variable', name: 'Variable Font' },
    { id: 'perspective', name: 'Perspective Text' },
    { id: 'gradient', name: 'Gradient Text' },
    { id: 'psychedelic', name: 'Psychedelic Fluid' },
    { id: 'weaving', name: 'Weaving Pattern' },
    { id: 'halftone', name: 'Halftone Distortion' }
  ];

  return (
    <div className={`${styles.container} ${selectedEffect === 'psychedelic' ? styles.psychedelicMode : ''}`}>
      <div className={styles.controls}>
        <div className={styles.inputSection}>
          <label htmlFor="textInput" className={styles.label}>
            Enter your text:
          </label>
          <input
            id="textInput"
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className={styles.textInput}
            placeholder="Type your text here"
          />
        </div>

        <div className={styles.effectSelector}>
          <label htmlFor="effectSelect" className={styles.label}>
            Choose typography effect:
          </label>
          <select
            id="effectSelect"
            value={selectedEffect}
            onChange={(e) => {
              setSelectedEffect(e.target.value);
              if (e.target.value !== 'psychedelic') {
                setIsPuddle(false);
              }
            }}
            className={styles.effectSelect}
          >
            {effects.map((effect) => (
              <option key={effect.id} value={effect.id}>
                {effect.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.displayArea}>
        <div 
          className={`${styles.typographyDisplay} ${styles[selectedEffect]} ${isPuddle ? styles.puddle : ''}`}
          data-text={inputText}
          onClick={() => {
            if (selectedEffect === 'psychedelic') {
              setIsPuddle(!isPuddle);
            }
          }}
          style={{ cursor: selectedEffect === 'psychedelic' ? 'pointer' : 'default' }}
        >
          {selectedEffect === 'psychedelic' && isPuddle ? (
            <div className={styles.dissolvingText}>
              {inputText.split('').map((char, index) => (
                <span 
                  key={index} 
                  className={styles.dissolvingLetter}
                  data-char={char}
                  style={{ 
                    animationDelay: `${index * 0.3}s`,
                    '--char-index': index
                  } as React.CSSProperties}
                >
                  {char}
                </span>
              ))}
            </div>
          ) : (
            inputText
          )}
        </div>
      </div>

      <div className={styles.info}>
        <h2>Typography Experiments</h2>
        <p>
          This prototype explores unique typography treatments using pure CSS.
          Try different effects and see how text transforms with various visual treatments.
          <br />
          <strong>Interactive Feature:</strong> Click on the "Psychedelic Fluid" text to transform it into a water puddle!
        </p>
        <div className={styles.features}>
          <h3>Features:</h3>
          <ul>
            <li>Circular text wrapping</li>
            <li>3D skewed and perspective effects</li>
            <li>Wavy text animations</li>
            <li>Variable font weight control</li>
            <li>Gradient text effects</li>
            <li>Psychedelic fluid glowing text</li>
            <li>Weaving pattern generation</li>
            <li>Halftone distortion patterns</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

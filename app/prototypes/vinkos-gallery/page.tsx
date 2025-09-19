'use client';

import React from 'react';
import styles from './styles.module.css';

export default function VinkosGallery() {
  return (
    <div className={styles.container}>
      {/* Psychedelic Background */}
      <div className={styles.background}>
        <div className={styles.gradientWave1}></div>
        <div className={styles.gradientWave2}></div>
        <div className={styles.gradientWave3}></div>
        <div className={styles.psychedelicPattern}></div>
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        {/* Title */}
        <h1 className={styles.title}>Vinko&apos;s Gallery</h1>
        
        {/* Visual Elements Grid */}
        <div className={styles.elementsGrid}>
          {/* Basketball */}
          <div className={styles.element}>
            <div className={styles.basketball}>
              <div className={styles.basketballLines}></div>
            </div>
            <p className={styles.elementLabel}>Basketball</p>
          </div>

          {/* Skateboard */}
          <div className={styles.element}>
            <div className={styles.skateboard}>
              <div className={styles.skateboardWheels}>
                <div className={styles.wheel}></div>
                <div className={styles.wheel}></div>
              </div>
            </div>
            <p className={styles.elementLabel}>Skateboard</p>
          </div>

          {/* Bicycle */}
          <div className={styles.element}>
            <div className={styles.bicycle}>
              <div className={styles.bicycleFrame}></div>
              <div className={styles.bicycleWheels}>
                <div className={styles.bikeWheel}>
                  <div className={styles.spoke}></div>
                  <div className={styles.spoke}></div>
                  <div className={styles.spoke}></div>
                  <div className={styles.spoke}></div>
                </div>
                <div className={styles.bikeWheel}>
                  <div className={styles.spoke}></div>
                  <div className={styles.spoke}></div>
                  <div className={styles.spoke}></div>
                  <div className={styles.spoke}></div>
                </div>
              </div>
            </div>
            <p className={styles.elementLabel}>Bicycle</p>
          </div>

          {/* Plant */}
          <div className={styles.element}>
            <div className={styles.plant}>
              <div className={styles.plantStem}></div>
              <div className={styles.plantLeaves}>
                <div className={styles.leaf}></div>
                <div className={styles.leaf}></div>
                <div className={styles.leaf}></div>
                <div className={styles.leaf}></div>
              </div>
            </div>
            <p className={styles.elementLabel}>Plant</p>
          </div>
        </div>
      </div>
    </div>
  );
}

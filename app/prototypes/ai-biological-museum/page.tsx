'use client';

import React, { useEffect, useRef, useState } from 'react';
import styles from './styles.module.css';
import DigitalSkin from './components/DigitalSkin';
import EmbryonicChamber from './components/EmbryonicChamber';
import NeuralGarden from '../neural-garden/page';


interface TuringTest {
  question: string;
  answer: number;
  startTime: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

export default function AIBiologicalMuseum() {
  const [hasPassedTuringTest, setHasPassedTuringTest] = useState<boolean>(false);
  const [turingTest, setTuringTest] = useState<TuringTest | null>(null);
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [testResult, setTestResult] = useState<'pending' | 'passed' | 'failed' | null>(null);
  const [currentPhase, setCurrentPhase] = useState<'turing' | 'digital-skin' | 'embryonic-chamber' | 'neural-garden'>('turing');

  // Generate arithmetic questions
  const generateQuestion = (difficulty: 'easy' | 'medium' | 'hard'): TuringTest => {
    let question: string;
    let answer: number;
    
    switch (difficulty) {
      case 'easy':
        const a1 = Math.floor(Math.random() * 20) + 1;
        const b1 = Math.floor(Math.random() * 20) + 1;
        const op1 = Math.random() > 0.5 ? '+' : '-';
        if (op1 === '+') {
          question = `${a1} + ${b1} = ?`;
          answer = a1 + b1;
        } else {
          question = `${Math.max(a1, b1)} - ${Math.min(a1, b1)} = ?`;
          answer = Math.max(a1, b1) - Math.min(a1, b1);
        }
        break;
      case 'medium':
        const a2 = Math.floor(Math.random() * 15) + 1;
        const b2 = Math.floor(Math.random() * 12) + 1;
        const op2 = Math.random() > 0.5 ? '*' : '+';
        if (op2 === '*') {
          question = `${a2} × ${b2} = ?`;
          answer = a2 * b2;
        } else {
          question = `${a2} + ${b2} = ?`;
          answer = a2 + b2;
        }
        break;
      case 'hard':
        const a3 = Math.floor(Math.random() * 20) + 1;
        const b3 = Math.floor(Math.random() * 10) + 1;
        const c3 = Math.floor(Math.random() * 15) + 1;
        question = `${a3} + ${b3} × ${c3} = ?`;
        answer = a3 + (b3 * c3);
        break;
    }
    
    return {
      question,
      answer,
      startTime: Date.now(),
      difficulty
    };
  };

  // Start Turing test
  const startTuringTest = () => {
    const difficulties: ('easy' | 'medium' | 'hard')[] = ['easy', 'medium', 'hard'];
    const randomDifficulty = difficulties[Math.floor(Math.random() * difficulties.length)];
    const test = generateQuestion(randomDifficulty);
    setTuringTest(test);
    setUserAnswer('');
    setTestResult('pending');
  };

  // Submit answer and validate
  const submitAnswer = () => {
    if (!turingTest) return;
    
    const responseTime = Date.now() - turingTest.startTime;
    const userAnswerNum = parseInt(userAnswer);
    
    // Human-like response time: 2-15 seconds for arithmetic
    // Bot detection: too fast (<2s) or too slow (>30s) or wrong answer
    const isHumanLike = responseTime >= 2000 && responseTime <= 30000 && userAnswerNum === turingTest.answer;
    
    if (isHumanLike) {
      setTestResult('passed');
      setTimeout(() => {
        setHasPassedTuringTest(true);
        setCurrentPhase('digital-skin');
        setTuringTest(null);
        setTestResult(null);
      }, 2000);
    } else {
      setTestResult('failed');
      setTimeout(() => {
        setTuringTest(null);
        setTestResult(null);
        setUserAnswer('');
      }, 3000);
    }
  };

  // Handle Enter key submission
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && turingTest && testResult === 'pending') {
      submitAnswer();
    }
  };

  // Handle entering Embryonic Chamber
  const handleEnterEmbryonicChamber = () => {
    setCurrentPhase('embryonic-chamber');
  };

  const handleNavigateToNeuralGarden = () => {
    setCurrentPhase('neural-garden');
  };

  return (
    <div className={styles.container}>
      {/* Turing Test Entry Gate */}
      {!hasPassedTuringTest && (
        <div className={styles.turingGate}>
          <div className={styles.gateContent}>
            <div className={styles.gateHeader}>
              <h1 className={styles.gateTitle}>AI BIOLOGICAL MUSEUM</h1>
              <p className={styles.gateSubtitle}>Post-Human Era • Synthetic Organisms</p>
            </div>
            
            <div className={styles.gateBody}>
              <div className={styles.securityNotice}>
                <h2>SECURITY PROTOCOL</h2>
                <p>This facility contains classified synthetic organisms.</p>
                <p>All visitors must complete a Turing Test to verify human consciousness.</p>
              </div>
              
              {!turingTest && !testResult && (
                <button className={styles.startTestButton} onClick={startTuringTest}>
                  INITIATE TURING TEST
                </button>
              )}
              
              {turingTest && testResult === 'pending' && (
                <div className={styles.testInterface}>
                  <div className={styles.questionDisplay}>
                    <h3>ARITHMETIC VERIFICATION</h3>
                    <div className={styles.question}>
                      {turingTest.question}
                    </div>
                    <div className={styles.difficulty}>
                      Difficulty: {turingTest.difficulty.toUpperCase()}
                    </div>
                  </div>
                  
                  <div className={styles.answerInput}>
                    <input
                      type="number"
                      value={userAnswer}
                      onChange={(e) => setUserAnswer(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Enter answer..."
                      className={styles.inputField}
                      autoFocus
                    />
                    <button 
                      onClick={submitAnswer}
                      className={styles.submitButton}
                      disabled={!userAnswer}
                    >
                      SUBMIT
                    </button>
                  </div>
                  
                  <div className={styles.timer}>
                    Response time: {Math.floor((Date.now() - turingTest.startTime) / 1000)}s
                  </div>
                </div>
              )}
              
              {testResult === 'passed' && (
                <div className={styles.testResult}>
                  <div className={styles.successMessage}>
                    <h2>✓ VERIFICATION SUCCESSFUL</h2>
                    <p>Human consciousness confirmed.</p>
                    <p>Access granted to AI Biological Museum.</p>
                  </div>
                </div>
              )}
              
              {testResult === 'failed' && (
                <div className={styles.testResult}>
                  <div className={styles.failureMessage}>
                    <h2>✗ VERIFICATION FAILED</h2>
                    <p>Response pattern indicates non-human entity.</p>
                    <p>Access denied. Please try again.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Digital Skin Interface - Only shown after passing Turing test */}
      {currentPhase === 'digital-skin' && (
        <DigitalSkin onEnterEmbryonicChamber={handleEnterEmbryonicChamber} />
      )}

      {/* Embryonic Chamber - Only shown after collecting 30 forms */}
      {currentPhase === 'embryonic-chamber' && (
        <EmbryonicChamber onNavigateToNeuralGarden={handleNavigateToNeuralGarden} />
      )}

      {/* Neural Garden - Only shown after pressing SPACE in Embryonic Chamber */}
      {currentPhase === 'neural-garden' && (
        <NeuralGarden />
      )}
    </div>
  );
}

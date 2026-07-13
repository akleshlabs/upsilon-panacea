"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*";

interface ShuffleTextProps {
  words: string[];
  className?: string;
  /** How long to hold the fully resolved word (ms) */
  holdDuration?: number;
  /** How long the shuffle/decrypt animation takes (ms) */
  shuffleDuration?: number;
}

export function ShuffleText({ 
  words, 
  className, 
  holdDuration = 2500, 
  shuffleDuration = 1200 
}: ShuffleTextProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState(words[0]);
  const isShuffling = useRef(false);

  useEffect(() => {
    let frameId: number;
    let holdTimeout: NodeJS.Timeout;

    const shuffleToNextWord = () => {
      const nextIndex = (wordIndex + 1) % words.length;
      const targetWord = words[nextIndex];
      
      let startTime: number | null = null;
      isShuffling.current = true;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / shuffleDuration, 1);
        
        // easeOutExpo for a snappy, premium reveal feel
        const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

        let currentText = "";
        for (let i = 0; i < targetWord.length; i++) {
          // Calculate if this specific character index should be resolved yet
          const charProgress = (ease * targetWord.length) - i;
          if (charProgress > 0) {
            currentText += targetWord[i];
          } else {
            currentText += CHARS[Math.floor(Math.random() * CHARS.length)];
          }
        }

        setText(currentText);

        if (progress < 1) {
          frameId = requestAnimationFrame(animate);
        } else {
          setText(targetWord);
          isShuffling.current = false;
          setWordIndex(nextIndex);
          holdTimeout = setTimeout(shuffleToNextWord, holdDuration);
        }
      };

      frameId = requestAnimationFrame(animate);
    };

    // Initial hold before the first shuffle begins
    holdTimeout = setTimeout(shuffleToNextWord, holdDuration);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(holdTimeout);
    };
  }, [wordIndex, words, holdDuration, shuffleDuration]);

  return (
    <motion.span 
      className={className}
      aria-label={words[wordIndex]}
    >
      {text}
    </motion.span>
  );
}
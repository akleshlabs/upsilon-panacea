import { useEffect, useRef } from "react";

interface ScrambleTextProps {
  text: string;
  className?: string;
}

function ScrambleText({ text, className }: ScrambleTextProps) {
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!textRef.current) return;
    
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";
    let iteration = 0;
    
    const interval = setInterval(() => {
      if (!textRef.current) return;
      
      // Direct DOM manipulation to avoid React re-renders (React 19 compliant)
      textRef.current.innerText = text
        .split("")
        .map((char, index) => {
          if (index < iteration) return text[index];
          // Preserve spaces during scramble
          if (text[index] === " ") return " "; 
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join("");

      if (iteration >= text.length) {
        clearInterval(interval);
      }
      
      iteration += 1 / 3; // Controls the speed of the decrypt
    }, 30);

    return () => clearInterval(interval);
  }, [text]);

  return <span ref={textRef} className={className}>{text}</span>;
}

export default ScrambleText;
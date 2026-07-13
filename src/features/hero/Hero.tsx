"use client";

import { motion } from "motion/react";
import { siteConfig } from "@/data/content";
import { ShuffleText } from "@/components/motion/ShuffleText";
import { MagneticText } from "@/components/motion/MagneticText";
import { GlassArchitectureBackground } from "@/components/motion/GlassArchitectureBackground";

export function Hero() {
  // The words to cycle through in the shuffle effect
  const shuffleWords = ["Innovate", "Inspire", "Impact"];

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex flex-col p-6 md:p-12 lg:p-16">
      {/* The Spatial Glass Background */}
      <GlassArchitectureBackground />

      
      {/* Center: Asymmetrical Editorial Grid */}
      <div className="relative mt-12 z-10 flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-end">
          
          {/* LEFT SIDE: The Loud, Kinetic Typography */}
          <div className="md:col-span-8">
            {/* The Shuffle Effect */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 md:mb-6"
            >
              <div className="text-xs md:text-sm font-mono tracking-[0.3em] text-primary uppercase mb-2">
                We exist to
              </div>
              <div className="text-[15vw] md:text-[12vw] leading-[0.85] font-black tracking-[-0.04em] text-gradient uppercase">
                <ShuffleText words={shuffleWords} />
              </div>
            </motion.div>

            {/* The Magnetic Heading */}
            <MagneticText 
              intensity={0.25} 
              className="cursor-default"
            >
              <motion.h1
                initial={{ opacity: 0, y: 60, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1.2, delay: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="text-[10vw] md:text-[7vw] leading-[0.9] font-light tracking-tight text-foreground uppercase"
              >
                {siteConfig.heroHeading}
              </motion.h1>
            </MagneticText>
          </div>

          {/* RIGHT SIDE: The Quiet Description Anchor */}
          <div className="md:col-span-4 md:pb-4">
            <motion.div
              initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="md:border-l md:border-white/10 md:pl-8"
            >
              <p className="text-base md:text-lg text-foreground/60 leading-relaxed font-light">
                {siteConfig.heroDescription}
              </p>
              
              {/* Subtle scroll indicator */}
              <div className="mt-8 flex items-center gap-3 text-foreground/40">
                <motion.div 
                  className="w-px h-8 bg-foreground/40 origin-top"
                  animate={{ scaleY: [0, 1, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
                <span className="text-[10px] font-mono tracking-widest uppercase">Scroll</span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
      
      {/* Bottom fade to seamlessly blend into the next section */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-b from-transparent to-background z-20 pointer-events-none" />
    </section>
  );
}
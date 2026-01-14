"use client";

import { motion } from 'framer-motion';

const LogoContainer = ({ children }: { children: React.ReactNode }) => (
  <div className="flex-shrink-0 w-48 h-12 flex items-center justify-center text-black font-bold text-xl font-headline">
    {children}
  </div>
);

const logos = [
  { name: 'Paradigm' },
  { name: 'a16z' },
  { name: 'Sequoia' },
  { name: 'Pantera' },
  { name: 'Dragonfly' },
  { name: 'Coinbase Ventures' },
  { name: 'Binance Labs' },
  { name: 'Polychain' },
  { name: 'Electric Capital' },
  { name: 'Fabric Ventures' },
];

const marqueeVariants = {
  animate: {
    x: [0, -1 * logos.length * 208], // 208 is w-48 (192) + gap-4 (16)
    transition: {
      x: {
        repeat: Infinity,
        repeatType: "loop",
        duration: logos.length * 3, // Adjust duration based on number of logos
        ease: "linear",
      },
    },
  },
};

export function BackedByMarquee() {
  const allLogos = [...logos, ...logos];

  return (
    <section className="my-16">
      <div className="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="font-body text-sm inline-block bg-black text-white px-3 py-1 mb-2">
          [ BACKED BY THE GIANTS ]
        </div>
      </div>
      <div className="w-full overflow-hidden border-y-4 border-black bg-muted py-8">
        <motion.div
          className="flex gap-16 whitespace-nowrap"
          variants={marqueeVariants}
          animate="animate"
          whileHover={{
              animationPlayState: 'paused'
          }}
        >
          {allLogos.map((logo, index) => (
            <LogoContainer key={index}>
              {logo.name}
            </LogoContainer>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

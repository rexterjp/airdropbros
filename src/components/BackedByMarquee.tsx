"use client";

import { motion } from 'framer-motion';

const logos = [
  "Paradigm",
  "a16z",
  "Sequoia",
  "Pantera",
  "Dragonfly",
  "Coinbase Ventures",
  "Binance Labs",
  "Polychain",
  "Electric Capital",
  "Fabric Ventures",
];

const marqueeVariants = {
  animate: {
    x: [0, -1000],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 20,
        ease: "linear",
      },
    },
  },
};

export function BackedByMarquee() {
  return (
    <section className="my-16">
      <div className="relative">
        <div className="font-body text-sm inline-block bg-black text-white px-3 py-1 mb-2 ml-4 md:ml-0">
          [ BACKED BY THE GIANTS ]
        </div>
        <div className="w-full overflow-hidden border-y-4 border-black bg-muted py-8">
          <motion.div
            className="flex gap-20 whitespace-nowrap"
            variants={marqueeVariants}
            animate="animate"
            whileHover={{
                animationPlayState: 'paused'
            }}
          >
            {[...logos, ...logos].map((logo, index) => (
              <div key={index} className="flex-shrink-0 font-headline text-3xl text-black uppercase">
                {logo}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

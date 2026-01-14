
"use client";

import { motion } from 'framer-motion';

const BackerName = ({ name }: { name: string }) => (
  <div className="flex-shrink-0 px-8 py-4 flex items-center">
    <span className="font-marquee text-4xl md:text-5xl font-bold text-black/20">
      {name}
    </span>
  </div>
);

const ventureNames = [
    "Paradigm",
    "a16z",
    "Polychain",
    "Sequoia",
    "Coinbase Ventures",
    "Pantera",
    "Dragonfly",
    "Electric Capital",
    "Fabric Ventures",
    "Placeholder",
    "Bain Capital Crypto",
    "Galaxy Digital"
];


const marqueeVariants = {
  animate: {
    x: [0, '-100%'],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 60,
        ease: "linear",
      },
    },
  },
};

export function BackedByMarquee() {
  const allNames = [...ventureNames, ...ventureNames];

  return (
    <section className="mt-16 mb-16">
      <h2 className="font-headline text-3xl md:text-4xl uppercase text-center mb-8">
        Backed By
      </h2>
      <div className="w-full overflow-hidden bg-background py-4">
        <motion.div
          className="flex whitespace-nowrap"
          variants={marqueeVariants}
          animate="animate"
        >
          {allNames.map((name, index) => (
            <BackerName key={index} name={name} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

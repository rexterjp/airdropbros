"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';

const LogoContainer = ({ logo }: { logo: { name: string, imageUrl: string } }) => (
  <div className="flex-shrink-0 w-64 h-16 flex items-center justify-center gap-4 text-black font-bold text-xl font-headline">
    <Image 
      src={logo.imageUrl}
      alt={`${logo.name} logo`}
      width={48}
      height={48}
      className="rounded-full object-cover w-12 h-12 border-2 border-black"
    />
    <span>{logo.name}</span>
  </div>
);

const logos = [
  { name: 'Paradigm', imageUrl: 'https://picsum.photos/seed/paradigm/48/48' },
  { name: 'a16z', imageUrl: 'https://picsum.photos/seed/a16z/48/48' },
  { name: 'Sequoia', imageUrl: 'https://picsum.photos/seed/sequoia/48/48' },
  { name: 'Pantera', imageUrl: 'https://picsum.photos/seed/pantera/48/48' },
  { name: 'Dragonfly', imageUrl: 'https://picsum.photos/seed/dragonfly/48/48' },
  { name: 'Coinbase Ventures', imageUrl: 'https://picsum.photos/seed/coinbase/48/48' },
  { name: 'Binance Labs', imageUrl: 'https://picsum.photos/seed/binance/48/48' },
  { name: 'Polychain', imageUrl: 'https://picsum.photos/seed/polychain/48/48' },
  { name: 'Electric Capital', imageUrl: 'https://picsum.photos/seed/electric/48/48' },
  { name: 'Fabric Ventures', imageUrl: 'https://picsum.photos/seed/fabric/48/48' },
];

const marqueeVariants = {
  animate: {
    x: [0, -1 * logos.length * (256 + 64)], // w-64 (256px) + gap-16 (64px)
    transition: {
      x: {
        repeat: Infinity,
        repeatType: "loop",
        duration: logos.length * 4, // Adjust duration based on number of logos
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
      <div className="w-full overflow-hidden border-y-4 border-black bg-background py-8">
        <motion.div
          className="flex gap-16 whitespace-nowrap"
          variants={marqueeVariants}
          animate="animate"
          whileHover={{
              animationPlayState: 'paused'
          }}
        >
          {allLogos.map((logo, index) => (
            <LogoContainer key={index} logo={logo} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

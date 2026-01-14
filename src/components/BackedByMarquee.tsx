"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';

const LogoContainer = ({ logo }: { logo: { name: string, imageUrl: string } }) => (
  <div className="flex-shrink-0 w-24 h-24 flex items-center justify-center p-2">
    <Image 
      src={logo.imageUrl}
      alt={`${logo.name} logo`}
      width={64}
      height={64}
      className="rounded-full object-contain w-16 h-16"
    />
  </div>
);

const logos = [
  { name: 'Paradigm', imageUrl: 'https://picsum.photos/seed/paradigm/64/64' },
  { name: 'a16z', imageUrl: 'https://picsum.photos/seed/a16z/64/64' },
  { name: 'Sequoia', imageUrl: 'https://picsum.photos/seed/sequoia/64/64' },
  { name: 'Pantera', imageUrl: 'https://picsum.photos/seed/pantera/64/64' },
  { name: 'Dragonfly', imageUrl: 'https://picsum.photos/seed/dragonfly/64/64' },
  { name: 'Coinbase Ventures', imageUrl: 'https://picsum.photos/seed/coinbase/64/64' },
  { name: 'Binance Labs', imageUrl: 'https://picsum.photos/seed/binance/64/64' },
  { name: 'Polychain', imageUrl: 'https://picsum.photos/seed/polychain/64/64' },
  { name: 'Electric Capital', imageUrl: 'https://picsum.photos/seed/electric/64/64' },
  { name: 'Fabric Ventures', imageUrl: 'https://picsum.photos/seed/fabric/64/64' },
];

const marqueeVariants = {
  animate: {
    x: [0, -1 * logos.length * (96)], // w-24 (96px)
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
    <section>
       <h2 className="font-headline text-3xl md:text-4xl uppercase text-center mb-8">
        Backed By
      </h2>
      <div className="w-full overflow-hidden bg-background py-8">
        <motion.div
          className="flex gap-0 whitespace-nowrap"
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

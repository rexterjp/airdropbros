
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
      className="object-contain w-16 h-16"
    />
  </div>
);

const logos = [
  { name: 'Paradigm', imageUrl: 'https://i.ibb.co/7N8KbMP/images-4-1-1.png' },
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
  const allLogos = [...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos, ...logos];

  return (
    <section className="mt-16 mb-16">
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

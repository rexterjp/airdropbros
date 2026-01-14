
"use client";

import { airdrops } from '@/lib/airdrops';
import { motion } from 'framer-motion';

const FundingAmount = ({ amount }: { amount: string }) => (
  <div className="flex-shrink-0 px-8 py-4">
    <span className="font-marquee text-4xl md:text-5xl font-bold text-black/20">
      {amount}
    </span>
  </div>
);

const fundingAmounts = airdrops.map(a => a.raised);

const marqueeVariants = {
  animate: {
    x: [0, '-100%'],
    transition: {
      x: {
        repeat: Infinity,
        repeatType: "loop",
        duration: 30,
        ease: "linear",
      },
    },
  },
};

export function BackedByMarquee() {
  const allAmounts = [...fundingAmounts, ...fundingAmounts, ...fundingAmounts, ...fundingAmounts];

  return (
    <section className="mt-16 mb-16">
      <h2 className="font-headline text-3xl md:text-4xl uppercase text-center mb-8">
        Total Funding
      </h2>
      <div className="w-full overflow-hidden bg-background py-4">
        <motion.div
          className="flex whitespace-nowrap"
          variants={marqueeVariants}
          animate="animate"
        >
          {allAmounts.map((amount, index) => (
            <FundingAmount key={index} amount={amount} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

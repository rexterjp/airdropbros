

import { X } from "lucide-react";

export function Hero() {
  return (
    <header className="relative text-center py-16 md:py-24 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-foreground/5 font-headline text-[40vw] md:text-[30vw] lg:text-[25vw] leading-none pointer-events-none">
        *
      </div>
      <h1 className="font-headline text-[12vw] md:text-[10vw] lg:text-[8vw] leading-[0.85] uppercase text-center break-words relative z-10">
        <span className="relative inline-block">
          <span className="absolute -left-4 -top-2 md:-left-8 md:-top-4 font-headline text-2xl md:text-5xl text-primary">[</span>
          Airdrop
          <span className="absolute -right-4 -top-2 md:-right-8 md:-top-4 font-headline text-2xl md:text-5xl text-primary">]</span>
        </span>
        <br />
        <span className="text-stroke">Bros ID</span>
      </h1>
      <p className="font-body mt-4 max-w-lg mx-auto text-center">
        Airdrop di sini sudah difilter untuk meminimalisir risiko scam. Your text-only guide to crypto airdrops.
      </p>
    </header>
  );
}

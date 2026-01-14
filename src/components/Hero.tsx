
import { X } from "lucide-react";

export function Hero() {
  return (
    <header className="relative text-center py-16 md:py-24 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-foreground/5 font-headline text-[40vw] md:text-[30vw] lg:text-[25vw] leading-none pointer-events-none">
        <X className="inline-block" />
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
      <div className="relative z-10 flex justify-center items-center gap-4 mt-6">
          <span className="w-16 h-1 bg-primary"></span>
          <h2 className="font-headline text-2xl md:text-4xl uppercase text-black">
              X Airdrop Barbarian
          </h2>
          <span className="w-16 h-1 bg-primary"></span>
      </div>
      <p className="font-body text-base md:text-lg mt-8 max-w-2xl mx-auto">
        Semua airdrop yang ada disini sudah melewati riset & filter untuk meminimalisir resiko scam. Tetap DYOR.
      </p>
    </header>
  );
}

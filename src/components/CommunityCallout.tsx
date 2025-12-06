
import { Send } from 'lucide-react';
import Link from 'next/link';

export function CommunityCallout() {
  return (
    <section className="my-16">
      <Link href="/social/telegram" className="group block bg-white border-4 border-black shadow-[8px_8px_0px_#000] p-8 transition-transform duration-300 hover:scale-[1.02] hover:rotate-[-1deg]">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <h3 className="font-headline text-4xl md:text-5xl uppercase text-primary">Bingung Garap Sendiri?</h3>
            <p className="font-body text-lg mt-2">Gabung komunitas buat tanya-tanya & garap bareng!</p>
          </div>
          <div className="flex-shrink-0">
             <div className="group relative block w-full">
                <span className="absolute inset-0 border-[3px] border-black bg-black transition-transform transform-gpu group-hover:translate-x-1 group-hover:translate-y-1"></span>
                <span className="relative flex items-center justify-center gap-4 border-[3px] border-black bg-white px-8 py-4 font-headline text-2xl uppercase text-black">
                    <Send className="w-8 h-8" />
                    Join Telegram
                </span>
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
}

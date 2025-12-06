
import { Input } from './ui/input';

const FooterMarquee = () => {
    const marqueeText = "⚠️ DYOR (DO YOUR OWN RESEARCH) • 🚫 NFA (NOT FINANCIAL ADVICE) • 💎 DIAMOND HANDS ONLY • 🚀 WAGMI •";
    const repeatedText = Array(5).fill(marqueeText).join(" ");

    return (
        <div className="relative flex overflow-x-hidden font-body font-bold text-black bg-accent-yellow py-3 border-y-[3px] border-black">
            <div className="flex animate-marquee whitespace-nowrap">
                <span className="mx-4">{repeatedText}</span>
                <span className="mx-4">{repeatedText}</span>
            </div>
        </div>
    );
};

const FooterButton = ({ children }: { children: React.ReactNode }) => (
    <button className="group relative block w-full">
        <span className="absolute inset-0 border-[3px] border-white bg-white transition-transform transform-gpu group-hover:translate-x-1 group-hover:translate-y-1"></span>
        <span className="relative block border-[3px] border-white bg-black px-6 py-3 font-headline text-lg uppercase text-white transition-colors group-hover:bg-white group-hover:text-black">
            {children}
        </span>
    </button>
);


export function Footer() {
    return (
        <footer className="bg-[#111] text-white">
            <FooterMarquee />
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 border-b-[3px] border-white pb-8">
                    <div>
                        <h2 className="font-headline text-3xl uppercase text-secondary">Airdrop Hunter</h2>
                        <p className="mt-4 max-w-xs font-body text-sm">
                            Platform cari cuan jalur airdrop. Jangan lupa sedekah kalau JP.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2">
                        <div className="space-y-4">
                            <FooterButton>Join Telegram</FooterButton>
                            <FooterButton>Follow Twitter X</FooterButton>
                            <FooterButton>Discord Server</FooterButton>
                        </div>
                        <div className="flex flex-col">
                            <label htmlFor="email" className="font-body text-sm uppercase mb-2">
                                Newsletter Terminal:
                            </label>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Input 
                                    type="email" 
                                    id="email"
                                    placeholder="enter_email_address_here..."
                                    className="bg-black border-[3px] border-white font-body text-white placeholder:text-gray-500 focus:ring-secondary focus:border-secondary flex-grow"
                                />
                                <button className="group relative block">
                                    <span className="absolute inset-0 border-[3px] border-secondary bg-secondary transition-transform transform-gpu group-hover:translate-x-1 group-hover:translate-y-1"></span>
                                    <span className="relative block border-[3px] border-secondary bg-black px-6 py-2.5 font-headline text-base uppercase text-secondary transition-colors group-hover:bg-secondary group-hover:text-black">
                                        Subscribe
                                    </span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 text-center font-body text-xs">
                    <p>© 2025 Airdrop Hunter. Built by Degens, for Degens.</p>
                </div>
            </div>
        </footer>
    );
}

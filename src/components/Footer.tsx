
import { Input } from './ui/input';
import Link from 'next/link';
import { Send, Twitter, Smile } from 'lucide-react';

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

const FooterButton = ({ children, href, 'aria-label': ariaLabel }: { children: React.ReactNode, href: string, 'aria-label'?: string }) => (
    <Link href={href} aria-label={ariaLabel} className="group relative block w-full">
        <span className="absolute inset-0 border-[3px] border-white bg-white transition-transform transform-gpu group-hover:translate-x-1 group-hover:translate-y-1"></span>
        <span className="relative flex justify-center items-center border-[3px] border-white bg-black px-6 py-3 font-headline text-lg uppercase text-white transition-colors group-hover:bg-white group-hover:text-black">
            {children}
        </span>
    </Link>
);

const DiscordIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M8 12a3 3 0 0 0 3-3V8a3 3 0 0 0-6 0v1a3 3 0 0 0 3 3zm8 0a3 3 0 0 0 3-3V8a3 3 0 0 0-6 0v1a3 3 0 0 0 3 3z"/><path d="M8.5 17.5c1.5 1 3.5 1.5 5.5 1.5s4-.5 5.5-1.5"/></svg>
)


export function Footer() {
    return (
        <footer className="bg-[#111] text-white">
            <FooterMarquee />
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 border-b-[3px] border-white pb-8">
                    <div>
                        <h2 className="font-headline text-3xl uppercase text-secondary">Airdrop Bros ID</h2>
                        <p className="mt-4 max-w-xs font-body text-sm">
                            Platform cari cuan jalur airdrop. Jangan lupa sedekah kalau JP.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2">
                        <div className="flex items-center gap-4">
                            <FooterButton href="/social/telegram" aria-label="Join Telegram"><Send className="w-6 h-6" /></FooterButton>
                            <FooterButton href="/social/twitter" aria-label="Follow Twitter"><Twitter className="w-6 h-6" /></FooterButton>
                            <FooterButton href="/social/discord" aria-label="Join Discord Server"><DiscordIcon className="w-6 h-6" /></FooterButton>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="email" className="font-body text-sm uppercase">
                                Newsletter Terminal:
                            </label>
                            <form action="/social/newsletter" className="flex gap-2">
                                <div className="flex h-12 w-12 items-center justify-center border-[3px] border-white bg-black">
                                    <Smile className="h-6 w-6 text-white" />
                                </div>
                                <Input 
                                    type="email" 
                                    id="email"
                                    name="email"
                                    placeholder="enter_email_address_here."
                                    className="h-12 flex-grow bg-black border-[3px] border-white font-body text-white placeholder:text-gray-500 focus:ring-secondary focus:border-secondary"
                                    required
                                />
                                <button type="submit" className="group relative block">
                                    <span className="relative flex h-12 items-center justify-center border-[3px] border-secondary bg-black px-6 font-headline text-base uppercase text-secondary transition-colors group-hover:bg-secondary group-hover:text-black">
                                        Subscribe
                                    </span>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="mt-8 text-center font-body text-xs">
                    <p>
                        <Link href="/admin" className="opacity-50 hover:opacity-100 transition-opacity">
                            © 2025 Airdrop Bros ID.
                        </Link>
                        {' '}Built by Degens, for Degens.
                    </p>
                </div>
            </div>
        </footer>
    );
}

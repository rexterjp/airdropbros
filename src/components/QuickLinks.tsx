
import Link from 'next/link';
import { Globe, BookText, Twitter, Send } from 'lucide-react';

const links = [
    { icon: <Globe />, text: "Website", href: "https://allscale.io/" },
    { icon: <BookText />, text: "Docs", href: "https://docs.allscale.io/" },
    { icon: <Twitter />, text: "Twitter", href: "https://x.com/allscaleio" },
    { icon: <Send />, text: "Discord", href: "https://discord.com/invite/allscale" }
]

interface QuickLinksProps {
    direction?: 'horizontal' | 'vertical' | 'horizontal-mobile';
}

export function QuickLinks({ direction = 'horizontal' }: QuickLinksProps) {
    const containerClasses = {
        horizontal: "flex flex-wrap justify-center items-center gap-2 bg-background p-2 border-4 border-black shadow-hard rounded-md",
        vertical: "flex flex-col items-stretch justify-center gap-2",
        "horizontal-mobile": "flex flex-wrap justify-end items-center gap-2"
    };

    const linkClasses = {
        horizontal: "flex items-center gap-2 font-headline uppercase px-3 py-1 text-sm md:px-4 md:py-2 md:text-base border-4 border-black transition-all duration-200 bg-background text-black hover:bg-muted hover:scale-105 active:scale-95",
        vertical: "flex items-center gap-2 font-headline uppercase px-3 py-1 text-sm border-4 border-black transition-all duration-200 bg-background text-black hover:bg-muted hover:scale-105 active:scale-95",
        "horizontal-mobile": "flex items-center justify-center p-2 border-4 border-black bg-white text-black transition-all duration-200 hover:bg-primary hover:text-white active:scale-95"
    }

    return (
        <div className={containerClasses[direction]}>
            {links.map((link) => (
                <Link
                    key={link.text}
                    href={link.href}
                    target="_blank"
                    className={linkClasses[direction]}
                    title={link.text}
                >
                   {link.icon} 
                   <span className={direction === 'horizontal-mobile' ? 'sr-only' : ''}>{link.text}</span>
                </Link>
            ))}
        </div>
    )
}

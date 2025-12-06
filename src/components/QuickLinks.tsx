
import Link from 'next/link';
import { Globe, BookText, Twitter, Send } from 'lucide-react';

const links = [
    { icon: <Globe />, text: "Website", href: "#" },
    { icon: <BookText />, text: "Docs", href: "#" },
    { icon: <Twitter />, text: "Twitter", href: "#" },
    { icon: <Send />, text: "Discord", href: "#" }
]

interface QuickLinksProps {
    direction?: 'horizontal' | 'vertical';
}

export function QuickLinks({ direction = 'horizontal' }: QuickLinksProps) {
    const containerClasses = {
        horizontal: "flex flex-wrap justify-center items-center gap-2 bg-background p-2 border-4 border-black shadow-hard rounded-md",
        vertical: "flex flex-col items-stretch justify-center gap-2"
    };

    const linkClasses = {
        horizontal: "flex items-center gap-2 font-headline uppercase px-3 py-1 text-sm md:px-4 md:py-2 md:text-base border-4 border-black transition-all duration-200 bg-background text-black hover:bg-muted hover:scale-105 active:scale-95",
        vertical: "flex items-center gap-2 font-headline uppercase px-3 py-1 text-sm border-4 border-black transition-all duration-200 bg-background text-black hover:bg-muted hover:scale-105 active:scale-95"
    }

    return (
        <div className={containerClasses[direction]}>
            {links.map((link) => (
                <Link
                    key={link.text}
                    href={link.href}
                    target="_blank"
                    className={linkClasses[direction]}
                >
                   {link.icon} {link.text}
                </Link>
            ))}
        </div>
    )
}

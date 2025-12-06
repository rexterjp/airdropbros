
import Link from 'next/link';
import { Globe, BookText, Twitter, Send } from 'lucide-react';

const links = [
    { icon: <Globe />, text: "Website", href: "#" },
    { icon: <BookText />, text: "Docs", href: "#" },
    { icon: <Twitter />, text: "Twitter", href: "#" },
    { icon: <Send />, text: "Discord", href: "#" }
]

export function QuickLinks() {
    return (
        <div className="sticky bottom-4 z-20 flex justify-center mt-8">
            <div className="flex flex-wrap justify-center items-center gap-2 bg-background p-2 border-4 border-black shadow-hard rounded-md">
                {links.map((link) => (
                    <Link
                        key={link.text}
                        href={link.href}
                        target="_blank"
                        className="flex items-center gap-2 font-headline uppercase px-3 py-1 text-sm md:px-4 md:py-2 md:text-base border-4 border-black transition-all duration-200 bg-background text-black hover:bg-muted hover:scale-105 active:scale-95"
                    >
                       {link.icon} {link.text}
                    </Link>
                ))}
            </div>
        </div>
    )
}

    
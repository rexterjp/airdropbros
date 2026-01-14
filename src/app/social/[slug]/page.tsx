
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function SocialRedirectPage({ params }: { params: { slug: string } }) {
  
  const socialDetails: {[key: string]: { name: string, url: string }} = {
    'telegram': { name: 'Telegram', url: 'https://t.me/diskusibarbarianairdrop' },
    'twitter': { name: 'Twitter / X', url: 'https://x.com' },
    'discord': { name: 'Discord', url: 'https://discord.com' },
    'newsletter': { name: 'Newsletter', url: '#' }
  }

  const details = socialDetails[params.slug];

  if (!details) {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground text-center px-4">
            <h1 className="font-headline text-5xl md:text-7xl uppercase mb-4">Link Not Found</h1>
            <p className="font-body text-lg max-w-md mb-8">Sorry, we couldn't find the page you were looking for.</p>
            <Link href="/" className="group flex items-center justify-center gap-2 font-headline uppercase text-lg border-4 border-black px-6 py-3 transition-all duration-200 bg-black text-white hover:bg-white hover:text-black">
                <ArrowLeft className="w-6 h-6 transition-transform group-hover:-translate-x-1" />
                Return Home
            </Link>
        </div>
    )
  }

  if (params.slug === 'newsletter') {
     return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground text-center px-4">
            <h1 className="font-headline text-5xl md:text-7xl uppercase mb-4">Thanks for Subscribing!</h1>
            <p className="font-body text-lg max-w-md mb-8">You're on the list. We'll send the alpha directly to your inbox.</p>
            <Link href="/" className="group flex items-center justify-center gap-2 font-headline uppercase text-lg border-4 border-black px-6 py-3 transition-all duration-200 bg-black text-white hover:bg-white hover:text-black">
                <ArrowLeft className="w-6 h-6 transition-transform group-hover:-translate-x-1" />
                Return Home
            </Link>
        </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground text-center px-4">
      <h1 className="font-headline text-5xl md:text-7xl uppercase mb-4">Redirecting...</h1>
      <p className="font-body text-lg max-w-md mb-8">
        Please wait while we redirect you to our {details.name} page.
      </p>
      <a href={details.url} className="group flex items-center justify-center gap-2 font-headline uppercase text-lg border-4 border-black px-6 py-3 transition-all duration-200 bg-black text-white hover:bg-white hover:text-black">
        Click here if you are not redirected
      </a>
      <div className="mt-12">
        <Link href="/" className="group flex items-center gap-2 font-body uppercase text-sm">
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          Back to Airdrop Bros ID
        </Link>
      </div>
    </div>
  );
}

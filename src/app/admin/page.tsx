
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';

export default function AdminLoginPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground px-4">
      <div className="absolute top-4 left-4 z-20">
        <Link href="/" className="group flex items-center gap-2 font-headline uppercase text-lg border-4 border-black px-6 py-3 transition-all duration-200 bg-black text-white hover:bg-white hover:text-black shadow-hard">
          <ArrowLeft className="w-6 h-6 transition-transform group-hover:-translate-x-1" />
          <span className="hidden md:inline">Back</span>
        </Link>
      </div>

      <div className="w-full max-w-md text-center">
        <h1 className="font-headline text-5xl md:text-7xl uppercase text-black mb-8">
          Admin Access
        </h1>
        <div className="bg-white border-4 border-black shadow-[8px_8px_0px_#000] p-8 text-left">
          <form className="space-y-6">
            <div>
              <label htmlFor="email" className="font-body text-sm uppercase font-bold mb-2 block">
                Email Address
              </label>
              <Input
                type="email"
                id="email"
                name="email"
                placeholder="degen@example.com"
                className="bg-white border-[3px] border-black font-body text-black placeholder:text-gray-500 focus:ring-primary focus:border-primary w-full"
                required
              />
            </div>
            <div>
              <label htmlFor="password" name="password" className="font-body text-sm uppercase font-bold mb-2 block">
                Password
              </label>
              <Input
                type="password"
                id="password"
                name="password"
                placeholder="************"
                className="bg-white border-[3px] border-black font-body text-black placeholder:text-gray-500 focus:ring-primary focus:border-primary w-full"
                required
              />
            </div>
            <div>
              <button type="submit" className="group relative block w-full mt-4">
                <span className="absolute inset-0 bg-black transition-transform transform-gpu group-hover:-translate-y-1"></span>
                <span className="relative flex items-center justify-center gap-2 border-[3px] border-black bg-primary px-4 py-3 font-headline text-lg uppercase text-primary-foreground transition-transform transform-gpu group-hover:-translate-y-1.5">
                  LOGIN
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

import Link from 'next/link';
import { MountainIcon } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-background/95">
      <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-2">
          <MountainIcon className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-lg">Apex Crypto</span>
        </div>
        <p className="text-sm text-foreground/60">
          © {new Date().getFullYear()} Apex Crypto. All rights reserved.
        </p>
        <nav className="flex items-center space-x-4 text-sm font-medium">
          <Link href="#" className="text-foreground/60 transition-colors hover:text-foreground/80">Terms</Link>
          <Link href="#" className="text-foreground/60 transition-colors hover:text-foreground/80">Privacy</Link>
        </nav>
      </div>
    </footer>
  );
}

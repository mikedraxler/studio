import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden py-24 md:py-32 lg:py-40">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(157,60,216,0.3),rgba(255,255,255,0))]"></div>
      <div className="container mx-auto animate-fade-in-up px-4 text-center md:px-6">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline bg-clip-text text-transparent bg-gradient-to-br from-primary via-purple-400 to-accent">
          The Future of Crypto is Here.
        </h1>
        <p className="mx-auto max-w-[700px] text-lg text-foreground/80 md:text-xl">
          Apex Crypto provides cutting-edge tools, real-time data, and AI-powered insights to help you navigate the world of digital assets.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-4 sm:flex-row sm:space-x-4">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground transition-transform duration-300 hover:scale-105">Get Started Now</Button>
          <Button size="lg" variant="outline" className="transition-transform duration-300 hover:scale-105">Learn More</Button>
        </div>
      </div>
    </section>
  );
}

import { Button } from '@/components/ui/button';

export default function HeroSection() {
  return (
    <section className="relative w-full py-24 md:py-32 lg:py-40">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(157,60,216,0.3),rgba(255,255,255,0))]"></div>
      <div className="container mx-auto px-4 md:px-6 text-center space-y-6">
        <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter font-headline bg-clip-text text-transparent bg-gradient-to-br from-primary via-purple-400 to-accent">
          The Future of Crypto is Here.
        </h1>
        <p className="max-w-[700px] mx-auto text-lg md:text-xl text-foreground/80">
          Apex Crypto provides cutting-edge tools, real-time data, and AI-powered insights to help you navigate the world of digital assets.
        </p>
        <div className="space-x-4 pt-4">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">Get Started Now</Button>
          <Button size="lg" variant="outline">Learn More</Button>
        </div>
      </div>
    </section>
  );
}

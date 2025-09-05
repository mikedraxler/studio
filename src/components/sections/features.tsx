import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Bot, BarChart, BookOpen, ShieldCheck, Newspaper, Wallet } from "lucide-react";

const features = [
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: "AI-Powered Investment Tool",
    description: "Get AI-driven market analysis and investment recommendations tailored to your risk profile.",
  },
  {
    icon: <Wallet className="h-8 w-8 text-primary" />,
    title: "Portfolio Tracking",
    description: "Monitor your crypto investments in real-time and analyze historical performance data.",
  },
  {
    icon: <Newspaper className="h-8 w-8 text-primary" />,
    title: "News Aggregator",
    description: "Stay informed with curated news, articles, and social media feeds from top crypto sources.",
  },
  {
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    title: "Educational Resources",
    description: "Learn about blockchain, trading strategies, and more with our extensive knowledge base.",
  },
  {
    icon: <BarChart className="h-8 w-8 text-primary" />,
    title: "Advanced Market Data",
    description: "Access comprehensive, real-time data for thousands of cryptocurrencies.",
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: "Proven Security",
    description: "We partner with top firms to perform regular security audits, ensuring your assets are safe.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-background/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Why Apex Crypto?</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Empowering your crypto journey with a suite of powerful, intuitive, and secure tools.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={feature.title} 
                  className="flex flex-col items-center text-center p-6 bg-card hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-2 animate-fade-in-up"
                  style={{ animationDelay: `${index * 150}ms` }}>
              <CardHeader className="p-0">
                {feature.icon}
                <CardTitle className="mt-4 font-headline">{feature.title}</CardTitle>
              </CardHeader>
              <CardDescription className="mt-2">
                {feature.description}
              </CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

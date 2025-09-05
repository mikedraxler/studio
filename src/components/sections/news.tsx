import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

const newsItems = [
  {
    title: "Bitcoin Surges Past $67,000 as Institutional Interest Grows",
    source: "CoinDesk",
    time: "2h ago",
    link: "#",
  },
  {
    title: "Ethereum's Dencun Upgrade: What to Expect for Gas Fees",
    source: "CryptoBriefing",
    time: "5h ago",
    link: "#",
  },
  {
    title: "Regulatory Update: SEC Delays Decision on Spot Ethereum ETFs",
    source: "The Block",
    time: "1d ago",
    link: "#",
  },
  {
    title: "Solana's Ecosystem Sees Explosive Growth in Q2",
    source: "Decrypt",
    time: "2d ago",
    link: "#",
  },
];

export default function NewsSection() {
  return (
    <section id="news" className="w-full py-12 md:py-24 lg:py-32 bg-background/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Latest Crypto News</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Your daily digest of the most important stories in the crypto world.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-3xl space-y-6">
          {newsItems.map((item) => (
            <Card key={item.title} className="bg-card/50 hover:border-primary/50 transition-colors duration-300">
              <CardHeader className="pb-4">
                <CardTitle className="font-headline text-lg">{item.title}</CardTitle>
                <CardDescription className="flex items-center gap-2 pt-1">
                  <span>{item.source}</span>
                  <span className="text-xs text-muted-foreground">{item.time}</span>
                </CardDescription>
              </CardHeader>
              <CardFooter className="pt-0">
                <Link href={item.link} target="_blank" rel="noopener noreferrer">
                  <Button variant="link" className="p-0 h-auto">
                    Read Full Article
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

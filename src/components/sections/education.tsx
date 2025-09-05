import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const resources = [
  {
    title: "What is Blockchain Technology?",
    description: "A beginner's guide to the foundational tech behind crypto.",
    image: "https://picsum.photos/600/400",
    hint: "blockchain technology",
    link: "#",
  },
  {
    title: "Understanding Smart Contracts",
    description: "Learn how smart contracts automate and decentralize agreements.",
    image: "https://picsum.photos/600/401",
    hint: "digital contract",
    link: "#",
  },
  {
    title: "A Trader's Guide to Market Analysis",
    description: "Explore technical and fundamental analysis for crypto trading.",
    image: "https://picsum.photos/600/402",
    hint: "stock chart",
    link: "#",
  },
  {
    title: "Introduction to DeFi",
    description: "Dive into the world of decentralized finance and its potential.",
    image: "https://picsum.photos/600/403",
    hint: "financial network",
    link: "#",
  },
];

export default function EducationSection() {
  return (
    <section id="resources" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Expand Your Knowledge</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              From beginner guides to advanced trading strategies, our resources are here to help you grow.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {resources.map((resource) => (
            <Link key={resource.title} href={resource.link} className="group">
              <Card className="overflow-hidden h-full bg-card/50 hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-1">
                <Image
                  src={resource.image}
                  alt={resource.title}
                  width={600}
                  height={400}
                  data-ai-hint={resource.hint}
                  className="w-full h-40 object-cover"
                />
                <CardContent className="p-4">
                  <h3 className="text-lg font-bold font-headline mb-2">{resource.title}</h3>
                  <p className="text-sm text-muted-foreground">{resource.description}</p>
                  <div className="flex items-center text-sm text-primary mt-4">
                    Read more
                    <ArrowUpRight className="h-4 w-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

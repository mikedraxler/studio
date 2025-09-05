'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { ArrowUpRight } from "lucide-react";
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const chartData = [
  { date: "Jan", value: 8000 },
  { date: "Feb", value: 9500 },
  { date: "Mar", value: 12000 },
  { date: "Apr", value: 11000 },
  { date: "May", value: 14000 },
  { date: "Jun", value: 13500 },
  { date: "Jul", value: 15500 },
];

const chartConfig = {
  value: {
    label: "Portfolio Value",
    color: "hsl(var(--primary))",
  },
};

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="w-full py-12 md:py-24 lg:py-32 bg-background/50 animate-fade-in-up">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Track Your Portfolio</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              A comprehensive overview of your crypto assets. Visualize your growth and stay on top of your investments.
            </p>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card className="md:col-span-2 lg:col-span-2 bg-card/50">
            <CardHeader>
              <CardTitle className="font-headline">Portfolio Performance</CardTitle>
              <CardDescription>Last 7 months</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
                    <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} />
                    <YAxis
                      tickFormatter={(value) => `$${value / 1000}k`}
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                    />
                    <Tooltip
                      cursor={{ fill: "hsl(var(--accent) / 0.1)" }}
                      content={<ChartTooltipContent indicator="line" />}
                    />
                    <Line
                      dataKey="value"
                      type="monotone"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
          <div className="space-y-6">
            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle className="font-headline text-lg">Total Balance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">$15,500.00</p>
                <div className="flex items-center text-sm text-green-400 mt-1">
                  <ArrowUpRight className="h-4 w-4" />
                  <span>$350.10 (2.3%) today</span>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card/50">
              <CardHeader>
                <CardTitle className="font-headline text-lg">Top Gainers</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span>Solana (SOL)</span>
                  <span className="text-green-400">+5.8%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Bitcoin (BTC)</span>
                  <span className="text-green-400">+2.5%</span>
                </div>
                 <div className="flex justify-between items-center">
                  <span>BNB</span>
                  <span className="text-green-400">+0.5%</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

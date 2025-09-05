import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight, ArrowDownRight, Bitcoin, CircleDollarSign } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';

const marketData = [
  {
    id: 1,
    name: 'Bitcoin',
    symbol: 'BTC',
    price: 67123.45,
    change: 2.5,
    marketCap: 1.32,
    volume: 45.6,
    icon: <Bitcoin className="h-6 w-6" />,
  },
  {
    id: 2,
    name: 'Ethereum',
    symbol: 'ETH',
    price: 3456.78,
    change: -1.2,
    marketCap: 415.2,
    volume: 22.1,
    icon: (
      <svg className="h-6 w-6 text-foreground" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 22.5L12 15.3M12 22.5L5.4 12.3L12 15.3L18.6 12.3L12 22.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M12 1.5L5.4 12.3L12 15.3L18.6 12.3L12 1.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M5.4 12.3L12 15.3V22.5L5.4 12.3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M18.6 12.3L12 15.3V22.5L18.6 12.3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 3,
    name: 'Solana',
    symbol: 'SOL',
    price: 150.11,
    change: 5.8,
    marketCap: 69.5,
    volume: 5.2,
    icon: <CircleDollarSign className="h-6 w-6 text-purple-400" />,
  },
  {
    id: 4,
    name: 'BNB',
    symbol: 'BNB',
    price: 580.9,
    change: 0.5,
    marketCap: 85.7,
    volume: 2.1,
    icon: <CircleDollarSign className="h-6 w-6 text-yellow-400" />,
  },
  {
    id: 5,
    name: 'Cardano',
    symbol: 'ADA',
    price: 0.45,
    change: -3.1,
    marketCap: 16.2,
    volume: 0.8,
    icon: <CircleDollarSign className="h-6 w-6 text-blue-400" />,
  },
];

export default function MarketDataSection() {
  return (
    <section id="market" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Live Market Data</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Stay ahead of the curve with real-time cryptocurrency prices and market metrics.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-5xl mt-12 animate-fade-in-up">
          <Card className="border-0 bg-card/50">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px] text-center">#</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                    <TableHead className="text-right">24h %</TableHead>
                    <TableHead className="hidden sm:table-cell text-right">Market Cap</TableHead>
                    <TableHead className="hidden md:table-cell text-right">Volume (24h)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {marketData.map((coin) => (
                    <TableRow key={coin.id} className="transition-colors hover:bg-muted/50">
                      <TableCell className="font-medium text-center">{coin.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          {coin.icon}
                          <div className="font-medium">{coin.name}</div>
                          <Badge variant="outline" className="hidden sm:inline-flex text-muted-foreground">{coin.symbol}</Badge>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">${coin.price.toLocaleString('en-US')}</TableCell>
                      <TableCell className="text-right">
                        <div className={cn("flex items-center justify-end gap-1", coin.change > 0 ? "text-green-400" : "text-red-400")}>
                          {coin.change > 0 ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                          {Math.abs(coin.change)}%
                        </div>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell text-right">${coin.marketCap.toFixed(1)}T</TableCell>
                      <TableCell className="hidden md:table-cell text-right">${coin.volume.toFixed(1)}B</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
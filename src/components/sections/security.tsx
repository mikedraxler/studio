import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';

const auditData = [
  {
    component: "Smart Contracts v2.1",
    firm: "CertiK",
    date: "2024-05-15",
    status: "Passed",
    link: "#",
  },
  {
    component: "Wallet Infrastructure",
    firm: "Trail of Bits",
    date: "2024-03-22",
    status: "Passed",
    link: "#",
  },
  {
    component: "API Endpoints",
    firm: "Halborn",
    date: "2024-02-10",
    status: "Passed",
    link: "#",
  },
  {
    component: "Mobile Application",
    firm: "Quantstamp",
    date: "2023-12-01",
    status: "Passed",
    link: "#",
  },
];

export default function SecuritySection() {
  return (
    <section id="security" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Security & Trust</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Your security is our top priority. We undergo regular audits by leading security firms.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-4xl">
          <Card className="bg-card/50">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Component</TableHead>
                  <TableHead>Audited By</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Report</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {auditData.map((audit) => (
                  <TableRow key={audit.component}>
                    <TableCell>
                      <div className="flex items-center gap-2 font-medium">
                        <ShieldCheck className="h-4 w-4 text-primary" />
                        {audit.component}
                      </div>
                    </TableCell>
                    <TableCell>{audit.firm}</TableCell>
                    <TableCell>{audit.date}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-green-400 border-green-400/50">{audit.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Link href={audit.link} target="_blank" rel="noopener noreferrer">
                         <Button variant="ghost" size="icon">
                            <ExternalLink className="h-4 w-4" />
                         </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>
      </div>
    </section>
  );
}

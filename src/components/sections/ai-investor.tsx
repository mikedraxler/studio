'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateInvestmentStrategy, type GenerateInvestmentStrategyOutput } from '@/ai/flows/generate-investment-strategy';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Bot, Sparkles } from 'lucide-react';
import { Skeleton } from '../ui/skeleton';

const formSchema = z.object({
  riskTolerance: z.string({
    required_error: "Please select your risk tolerance.",
  }),
  investmentGoals: z.string().min(10, {
    message: "Investment goals must be at least 10 characters.",
  }),
});

export default function AiInvestorSection() {
  const [result, setResult] = useState<GenerateInvestmentStrategyOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      investmentGoals: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const strategy = await generateInvestmentStrategy(values);
      setResult(strategy);
    } catch (error) {
      console.error("Failed to generate investment strategy:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate investment strategy. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section id="ai-tool" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">AI-Powered</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Your Personal Crypto Strategist</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
              Leverage the power of artificial intelligence to build a crypto investment strategy that aligns with your financial goals and risk tolerance. Our AI analyzes market data to provide you with actionable insights.
            </p>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pt-4">
                <FormField
                  control={form.control}
                  name="riskTolerance"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Risk Tolerance</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your risk tolerance" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="investmentGoals"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Investment Goals</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="e.g., Long-term growth, passive income, diversification..."
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? 'Generating...' : 'Generate Strategy'}
                  <Sparkles className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </Form>
          </div>
          <div className="flex items-center justify-center">
            <Card className="w-full max-w-md bg-card/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="h-6 w-6 text-primary" />
                  <span className="font-headline">Generated Strategy</span>
                </CardTitle>
                <CardDescription>
                  This is an AI-generated recommendation based on your input.
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isLoading && (
                  <div className="space-y-4">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-1/2" />
                  </div>
                )}
                {result ? (
                  <p className="text-sm text-foreground/90 whitespace-pre-wrap">{result.strategy}</p>
                ) : !isLoading && (
                  <p className="text-sm text-muted-foreground">Your personalized investment strategy will appear here once generated.</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

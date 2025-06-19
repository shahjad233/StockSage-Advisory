// src/app/(main)/track-sheet/page.tsx
"use client";
import SectionWrapper from '@/components/SectionWrapper';
import SectionTitle from '@/components/SectionTitle';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, BarChartHorizontalBig, AreaChart, TrendingUp, TrendingDown, Percent } from 'lucide-react';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Line, LineChart, Pie, PieChart, Cell } from "recharts";
import { useState, useEffect } from 'react';

const monthlyPerformanceData = [
  { month: "Jan 2024", profit: 120000, accuracy: 92 },
  { month: "Feb 2024", profit: 150000, accuracy: 88 },
  { month: "Mar 2024", profit: 110000, accuracy: 95 },
  { month: "Apr 2024", profit: 180000, accuracy: 90 },
  { month: "May 2024", profit: 165000, accuracy: 93 },
];

const tradeAccuracyData = [
  { name: 'Profitable Trades', value: 92, fill: 'hsl(var(--chart-2))' },
  { name: 'Loss Trades', value: 8, fill: 'hsl(var(--destructive))' },
];

const returnsComparisonData = [
  { name: 'Equity Cash', ourReturn: 15, benchmark: 8 },
  { name: 'Stock Futures', ourReturn: 22, benchmark: 12 },
  { name: 'Index Options', ourReturn: 35, benchmark: 15 },
  { name: 'Custom HNI', ourReturn: 28, benchmark: 10 },
];

const chartConfig = {
  profit: { label: "Profit (₹)", color: "hsl(var(--chart-1))" },
  accuracy: { label: "Accuracy (%)", color: "hsl(var(--chart-2))" },
  ourReturn: { label: "Our Return (%)", color: "hsl(var(--primary))" },
  benchmark: { label: "Benchmark Return (%)", color: "hsl(var(--muted))" },
};


export default function TrackSheetPage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  return (
    <>
      <SectionWrapper className="bg-primary text-primary-foreground">
        <div className="container text-center">
            <h1 className="font-headline text-4xl md:text-5xl font-bold">Our Performance Track Sheet</h1>
            <p className="mt-4 text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto">
                Transparency is key. View our past recommendations and performance, updated weekly.
            </p>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <SectionTitle subtitle="Review our monthly performance, trade accuracy, and returns.">
          Performance Overview
        </SectionTitle>

        <Card className="mb-8 shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center font-headline text-2xl text-primary">
              <AreaChart className="mr-2 h-6 w-6" /> Monthly Performance Snapshot
            </CardTitle>
            <CardDescription>Profit and accuracy figures for the recent months.</CardDescription>
          </CardHeader>
          <CardContent className="h-[400px]">
            {isClient && (
              <ChartContainer config={chartConfig} className="w-full h-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyPerformanceData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" stroke="hsl(var(--chart-1))" />
                    <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--chart-2))" />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <ChartLegend content={<ChartLegendContent />} />
                    <Line yAxisId="left" type="monotone" dataKey="profit" stroke="hsl(var(--chart-1))" strokeWidth={2} name="Profit (₹)" />
                    <Line yAxisId="right" type="monotone" dataKey="accuracy" stroke="hsl(var(--chart-2))" strokeWidth={2} name="Accuracy (%)" />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            )}
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center font-headline text-2xl text-primary">
                <Percent className="mr-2 h-6 w-6" /> Trade-wise Accuracy
              </CardTitle>
              <CardDescription>Breakdown of profitable vs. loss-making trades.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px] flex items-center justify-center">
             {isClient && (
                <ChartContainer config={chartConfig} className="w-full h-full aspect-square">
                    <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <ChartTooltip content={<ChartTooltipContent nameKey="name" hideLabel />} />
                        <Pie data={tradeAccuracyData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label >
                            {tradeAccuracyData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                            ))}
                        </Pie>
                         <ChartLegend content={<ChartLegendContent />} />
                    </PieChart>
                    </ResponsiveContainer>
                </ChartContainer>
             )}
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center font-headline text-2xl text-primary">
                <BarChartHorizontalBig className="mr-2 h-6 w-6" /> Returns Comparison
              </CardTitle>
              <CardDescription>Our service returns vs. benchmark market returns.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              {isClient && (
                <ChartContainer config={chartConfig} className="w-full h-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={returnsComparisonData} layout="vertical" margin={{ right: 30 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="name" type="category" width={100} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <ChartLegend content={<ChartLegendContent />} />
                      <Bar dataKey="ourReturn" fill="hsl(var(--primary))" radius={4} name="Our Return (%)" />
                      <Bar dataKey="benchmark" fill="hsl(var(--muted))" radius={4} name="Benchmark Return (%)" />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
            <Download className="mr-2 h-5 w-5" /> Download Full Performance Report (PDF)
          </Button>
          <p className="mt-2 text-sm text-muted-foreground">
            Note: Full PDF report download is a placeholder.
          </p>
        </div>
      </SectionWrapper>
    </>
  );
}

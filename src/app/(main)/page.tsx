// src/app/(main)/page.tsx
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import SectionWrapper from '@/components/SectionWrapper';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, ShieldCheck, BarChartBig, Users, Eye, ArrowRight, DollarSign, Activity, PieChart } from 'lucide-react';
import SectionTitle from '@/components/SectionTitle';

const whyChooseUsItems = [
  {
    icon: <ShieldCheck className="h-8 w-8 text-accent" />,
    title: 'SEBI Registered Experts',
    description: 'Trustworthy advice from certified professionals.',
  },
  {
    icon: <BarChartBig className="h-8 w-8 text-accent" />,
    title: '90%+ Accuracy',
    description: 'High success rate in our recommendations.',
  },
  {
    icon: <Users className="h-8 w-8 text-accent" />,
    title: 'Dedicated Client Support',
    description: 'Personalized assistance for all your queries.',
  },
  {
    icon: <Eye className="h-8 w-8 text-accent" />,
    title: 'Transparent Performance',
    description: 'Clear and open track record of our services.',
  },
];

const servicesPreview = [
  {
    icon: <DollarSign className="h-10 w-10 text-accent" />,
    title: 'Equity Cash',
    description: 'Profit from short-term price movements in cash segment stocks with our expert analysis.',
  },
  {
    icon: <Activity className="h-10 w-10 text-accent" />,
    title: 'Stock Futures',
    description: 'Leverage market volatility and trade stock futures with our timely and accurate guidance.',
  },
  {
    icon: <PieChart className="h-10 w-10 text-accent" />,
    title: 'Index Options',
    description: 'Capitalize on Nifty & Bank Nifty movements with our specialized index options strategies.',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <SectionWrapper className="bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground pt-20 pb-20 md:pt-32 md:pb-32">
        <div className="container text-center">
          <h1 className="font-headline text-4xl font-bold md:text-5xl lg:text-6xl">
            Accurate Tips, Powerful Results
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-primary-foreground/90">
            Your Stock Market Growth Partner
          </p>
          <p className="mt-6 max-w-2xl mx-auto text-lg text-primary-foreground/80">
            We offer premium advisory services in Equity, Futures, and Options with a verified track record. Serving traders and investors with real-time signals and strong support.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg">
              <Link href="/contact#free-trial">Book Free Demo</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
              <Link href="/services">View Our Services</Link>
            </Button>
          </div>
        </div>
      </SectionWrapper>

      {/* Why Choose Us Section */}
      <SectionWrapper>
        <SectionTitle>Why Choose StockSage?</SectionTitle>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {whyChooseUsItems.map((item, index) => (
            <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="items-center">
                {item.icon}
                <CardTitle className="mt-4 font-headline text-xl text-primary">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionWrapper>

      {/* Quick Intro (as part of About preview or general info) */}
      <SectionWrapper className="bg-secondary">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-headline text-3xl font-bold text-primary mb-6">
                Expert Guidance for Your Financial Growth
              </h2>
              <p className="text-lg text-foreground/80 mb-4">
                At StockSage Advisory, we empower you to navigate the complexities of the stock market with confidence. Our team of SEBI registered experts is dedicated to providing you with accurate, timely, and well-researched financial advice.
              </p>
              <p className="text-lg text-foreground/80 mb-6">
                Whether you're a seasoned trader or just starting out, our tailored services in Equity, Futures, and Options are designed to help you achieve your investment goals.
              </p>
              <Button asChild className="text-lg">
                <Link href="/about">
                  Learn More About Us <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-2 grid-rows-2 gap-4">
              <Image
                src="https://placehold.co/600x400.png"
                alt="Stock market analysis 1"
                width={600}
                height={400}
                className="rounded-lg shadow-xl col-span-2 row-span-1"
                data-ai-hint="stock market chart"
              />
              <Image
                src="https://placehold.co/300x200.png"
                alt="Stock market analysis 2"
                width={300}
                height={200}
                className="rounded-lg shadow-xl"
                data-ai-hint="financial planning"
              />
               <Image
                src="https://placehold.co/300x200.png"
                alt="Stock market analysis 3"
                width={300}
                height={200}
                className="rounded-lg shadow-xl"
                data-ai-hint="investment growth"
              />
            </div>
          </div>
      </SectionWrapper>

      {/* Our Services Section */}
      <SectionWrapper>
        <SectionTitle>Our Services</SectionTitle>
        <div className="grid gap-8 md:grid-cols-3">
          {servicesPreview.map((service, index) => (
            <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader>
                <div className="flex items-center gap-4">
                  {service.icon}
                  <CardTitle className="font-headline text-xl text-primary">{service.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button asChild size="lg">
            <Link href="/services">
              Explore All Services <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </SectionWrapper>
    </>
  );
}

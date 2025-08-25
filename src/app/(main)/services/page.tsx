// src/app/(main)/services/page.tsx
import SectionWrapper from '@/components/SectionWrapper';
import SectionTitle from '@/components/SectionTitle';
import PricingTable from '@/components/pages/services/PricingTable';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { DollarSign, Activity, PieChart, BarChart2, TrendingUp, Settings2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

const servicesData = [
  {
    category: "Equity Cash",
    icon: <DollarSign className="h-6 w-6 text-primary mr-3" />,
    description: "Ideal for traders looking to profit from short-term price movements in cash segment stocks.",
    tiers: [
      {
        title: "Basic Service",
        plans: [
          { plan: "Basic", duration: "Monthly", price: "₹12,000" },
          { plan: "Pro", duration: "Quarterly", price: "₹30,000" },
          { plan: "Elite", duration: "Half-Yearly", price: "₹55,000" },
          { plan: "Premium", duration: "Yearly", price: "₹1,00,000" },
        ],
      },
      {
        title: "Pro Service",
        plans: [
          { plan: "Basic", duration: "Monthly", price: "₹17,000" },
          { plan: "Pro", duration: "Quarterly", price: "₹42,000" },
          { plan: "Elite", duration: "Half-Yearly", price: "₹77,000" },
          { plan: "Premium", duration: "Yearly", price: "₹1,40,000" },
        ],
      },
      {
        title: "HNI Service",
        plans: [
          { plan: "Basic", duration: "Monthly", price: "₹24,000" },
          { plan: "Pro", duration: "Quarterly", price: "₹60,000" },
          { plan: "Elite", duration: "Half-Yearly", price: "₹1,10,000" },
          { plan: "Premium", duration: "Yearly", price: "₹2,00,000" },
        ],
      },
    ],
  },
  {
    category: "Stock Futures",
    icon: <Activity className="h-6 w-6 text-primary mr-3" />,
    description: "Trade stock futures with expert guidance for leveraging market volatility.",
    tiers: [
      {
        title: "Basic Service",
        plans: [
          { plan: "Basic", duration: "Monthly", price: "₹25,000" },
          { plan: "Pro", duration: "Quarterly", price: "₹70,000" },
          { plan: "Elite", duration: "Half-Yearly", price: "₹1,25,000" },
          { plan: "Premium", duration: "Yearly", price: "₹2,00,000" },
        ],
      },
      {
        title: "Pro Service",
        plans: [
          { plan: "Basic", duration: "Monthly", price: "₹35,000" },
          { plan: "Pro", duration: "Quarterly", price: "₹98,000" },
          { plan: "Elite", duration: "Half-Yearly", price: "₹1,75,000" },
          { plan: "Premium", duration: "Yearly", price: "₹2,80,000" },
        ],
      },
      {
        title: "HNI Service",
        plans: [
          { plan: "Basic", duration: "Monthly", price: "₹50,000" },
          { plan: "Pro", duration: "Quarterly", price: "₹1,40,000" },
          { plan: "Elite", duration: "Half-Yearly", price: "₹2,50,000" },
          { plan: "Premium", duration: "Yearly", price: "₹4,00,000" },
        ],
      },
    ],
  },
  {
    category: "Index Futures",
    icon: <BarChart2 className="h-6 w-6 text-primary mr-3" />,
    description: "Capitalize on Nifty & Bank Nifty movements with our specialized index futures advisory.",
    tiers: [
        {
        title: "Basic Service",
        plans: [
            { plan: "Basic", duration: "Monthly", price: "₹20,000" },
            { plan: "Pro", duration: "Quarterly", price: "₹55,000" },
            { plan: "Elite", duration: "Half-Yearly", price: "₹1,00,000" },
            { plan: "Premium", duration: "Yearly", price: "₹1,75,000" },
        ],
        },
        {
        title: "Pro Service",
        plans: [
            { plan: "Basic", duration: "Monthly", price: "₹28,000" },
            { plan: "Pro", duration: "Quarterly", price: "₹77,000" },
            { plan: "Elite", duration: "Half-Yearly", price: "₹1,40,000" },
            { plan: "Premium", duration: "Yearly", price: "₹2,45,000" },
        ],
        },
        {
        title: "HNI Service",
        plans: [
            { plan: "Basic", duration: "Monthly", price: "₹40,000" },
            { plan: "Pro", duration: "Quarterly", price: "₹1,10,000" },
            { plan: "Elite", duration: "Half-Yearly", price: "₹2,00,000" },
            { plan: "Premium", duration: "Yearly", price: "₹3,50,000" },
        ],
        },
    ],
  },
  {
    category: "Stock Options",
    icon: <PieChart className="h-6 w-6 text-primary mr-3" />,
    description: "Strategic stock options trading for beginners, professionals, and HNIs.",
    tiers: [
        {
        title: "Basic Service",
        plans: [
            { plan: "Basic", duration: "Monthly", price: "₹20,000" },
            { plan: "Pro", duration: "Quarterly", price: "₹55,000" },
            { plan: "Elite", duration: "Half-Yearly", price: "₹1,00,000" },
            { plan: "Premium", duration: "Yearly", price: "₹1,75,000" },
        ],
        },
        {
        title: "Pro Service",
        plans: [
            { plan: "Basic", duration: "Monthly", price: "₹28,000" },
            { plan: "Pro", duration: "Quarterly", price: "₹77,000" },
            { plan: "Elite", duration: "Half-Yearly", price: "₹1,40,000" },
            { plan: "Premium", duration: "Yearly", price: "₹2,45,000" },
        ],
        },
        {
        title: "HNI Service",
        plans: [
            { plan: "Basic", duration: "Monthly", price: "₹40,000" },
            { plan: "Pro", duration: "Quarterly", price: "₹1,10,000" },
            { plan: "Elite", duration: "Half-Yearly", price: "₹2,00,000" },
            { plan: "Premium", duration: "Yearly", price: "₹3,50,000" },
        ],
        },
    ],
  },
  {
    category: "Index Options",
    icon: <TrendingUp className="h-6 w-6 text-primary mr-3" />,
    description: "Maximize returns with our Nifty & Bank Nifty options strategies.",
    tiers: [
        {
        title: "Basic Service",
        plans: [
            { plan: "Basic", duration: "Monthly", price: "₹25,000" },
            { plan: "Pro", duration: "Quarterly", price: "₹70,000" },
            { plan: "Elite", duration: "Half-Yearly", price: "₹1,25,000" },
            { plan: "Premium", duration: "Yearly", price: "₹2,00,000" },
        ],
        },
        {
        title: "Pro Service",
        plans: [
            { plan: "Basic", duration: "Monthly", price: "₹35,000" },
            { plan: "Pro", duration: "Quarterly", price: "₹98,000" },
            { plan: "Elite", duration: "Half-Yearly", price: "₹1,75,000" },
            { plan: "Premium", duration: "Yearly", price: "₹2,80,000" },
        ],
        },
        {
        title: "HNI Service",
        plans: [
            { plan: "Basic", duration: "Monthly", price: "₹50,000" },
            { plan: "Pro", duration: "Quarterly", price: "₹1,40,000" },
            { plan: "Elite", duration: "Half-Yearly", price: "₹2,50,000" },
            { plan: "Premium", duration: "Yearly", price: "₹4,00,000" },
        ],
        },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <SectionWrapper className="bg-primary text-primary-foreground">
        <div className="container text-center">
            <h1 className="font-headline text-4xl md:text-5xl font-bold">Our Advisory Services</h1>
            <p className="mt-4 text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto">
                Tailored solutions for every trader and investor. Choose the perfect plan to match your trading style and capital.
            </p>
        </div>
      </SectionWrapper>
      
      <SectionWrapper>
        <SectionTitle subtitle="We offer multiple categories of advisory services tailored for beginners, professional traders, and HNIs.">
          Explore Our Service Plans
        </SectionTitle>
        <Accordion type="single" collapsible className="w-full">
          {servicesData.map((service, index) => (
            <AccordionItem value={`item-${index}`} key={index} className="mb-4 border rounded-lg shadow-md bg-card">
              <AccordionTrigger className="p-6 text-xl font-headline hover:no-underline">
                <div className="flex items-center">
                  {service.icon} {service.category}
                </div>
              </AccordionTrigger>
              <AccordionContent className="p-6 pt-0">
                <p className="text-muted-foreground mb-6">{service.description}</p>
                <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6">
                  {service.tiers.map((tier) => (
                    <PricingTable
                      key={tier.title}
                      title={tier.title}
                      plans={tier.plans}
                    />
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </SectionWrapper>

      <SectionWrapper className="bg-secondary">
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
                <Settings2 className="h-16 w-16 text-primary mb-6" />
                <h2 className="font-headline text-3xl font-bold text-primary mb-4">
                Customised Services
                </h2>
                <p className="text-lg text-foreground/80 mb-4">
                For high-net-worth individuals, portfolio managers, and institutions, we offer bespoke advisory services. Our customised plans include:
                </p>
                <ul className="list-disc list-inside text-lg text-foreground/80 space-y-2 mb-6">
                    <li>Dedicated Analyst Support</li>
                    <li>Capital-Based Strategy Formulation</li>
                    <li>Exclusive 1-on-1 Calls & Consultations</li>
                    <li>Portfolio Review and Optimization</li>
                </ul>
                <Badge variant="outline" className="text-md p-2 bg-accent text-accent-foreground border-accent mb-6">Pricing on request.</Badge>
                <p className="text-lg text-foreground/80 mb-6">
                Contact us for a personalized plan that aligns perfectly with your unique financial objectives.
                </p>
                <Button asChild size="lg">
                    <Link href="/contact">Enquire Now</Link>
                </Button>
            </div>
            <div className="flex justify-center">
                <Image
                    src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&h=500&q=80"
                    alt="A modern business advisory meeting with a financial analyst"
                    width={500}
                    height={500}
                    className="rounded-full shadow-xl object-cover"
                    data-ai-hint="business meeting"
                />
            </div>
        </div>
      </SectionWrapper>
    </>
  );
}

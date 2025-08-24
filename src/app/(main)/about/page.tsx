// src/app/(main)/about/page.tsx
import Image from 'next/image';
import SectionWrapper from '@/components/SectionWrapper';
import SectionTitle from '@/components/SectionTitle';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Users, MessageSquareText, ShieldCheck, Award, TrendingUp } from 'lucide-react';

const highlights = [
  {
    icon: <Award className="h-10 w-10 text-accent" />,
    title: '10+ Years of Experience',
    description: 'A decade of expertise in stock market advisory, guiding clients to success.',
  },
  {
    icon: <Users className="h-10 w-10 text-accent" />,
    title: 'Thousands of Satisfied Clients',
    description: 'A strong base of happy clients across India, reflecting our commitment and results.',
  },
  {
    icon: <MessageSquareText className="h-10 w-10 text-accent" />,
    title: 'Real-time Support',
    description: 'Prompt assistance via WhatsApp/SMS for all your trading queries and needs.',
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-accent" />,
    title: 'SEBI Compliant & Transparent',
    description: 'Adherence to SEBI regulations and complete transparency in all operations.',
  },
];

export default function AboutPage() {
  return (
    <>
      <SectionWrapper className="bg-primary text-primary-foreground">
        <div className="container text-center">
            <h1 className="font-headline text-4xl md:text-5xl font-bold">About StockSage Advisory</h1>
            <p className="mt-4 text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto">
                Your trusted partner in navigating the stock market for profitable and stress-free trading.
            </p>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Image
              src="https://placehold.co/600x450.png"
              alt="Our team at StockSage Advisory"
              width={600}
              height={450}
              className="rounded-lg shadow-xl"
              data-ai-hint="team collaboration"
            />
          </div>
          <div>
            <h2 className="font-headline text-3xl font-bold text-primary mb-6">
              Our Mission: Your Financial Success
            </h2>
            <p className="text-lg text-foreground/80 mb-4">
              StockSage Advisory is a leading stock market advisory firm committed to providing accurate, timely, and well-researched recommendations to our clients. We specialize in equity, futures, and options, catering to a diverse clientele ranging from novice traders to high-net-worth individuals (HNIs).
            </p>
            <p className="text-lg text-foreground/80 mb-4">
              Our core mission is to demystify stock trading, making it a profitable and stress-free venture for everyone. We believe in empowering our clients with knowledge, insights, and dedicated support to help them make informed investment decisions and achieve their financial aspirations.
            </p>
            <p className="text-lg text-foreground/80">
              With a foundation built on trust, transparency, and expertise, we strive to be the most reliable advisory partner in your investment journey.
            </p>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-secondary">
        <SectionTitle>Our Strengths</SectionTitle>
        <div className="grid gap-8 md:grid-cols-2">
          {highlights.map((highlight, index) => (
            <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="flex flex-row items-start gap-4">
                {highlight.icon}
                <div>
                  <CardTitle className="font-headline text-xl text-primary">{highlight.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{highlight.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionWrapper>
      
      <SectionWrapper>
        <div className="text-center">
          <SectionTitle>Meet Our Experts</SectionTitle>
          <p className="text-lg text-foreground/80 max-w-3xl mx-auto mb-10">
            Our team comprises seasoned financial analysts and SEBI registered advisors who bring a wealth of knowledge and experience. We are passionate about the markets and dedicated to helping you grow your wealth.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {[
              { name: "Ananya Sharma", role: "Chief Market Strategist", image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=300&h=300&crop=faces&fit=crop", hint:"woman portrait" },
              { name: "Rohan Verma", role: "Head of Equity Research", image: "https://images.unsplash.com/photo-1603415526960-f8f0a8a0c66b?w=300&h=300&crop=faces&fit=crop", hint:"man portrait" },
              { name: "Priya Singh", role: "Senior Derivatives Analyst", image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=300&h=300&crop=faces&fit=crop", hint:"woman professional" },
            ].map((expert) => (
              <Card key={expert.name} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <Image src={expert.image} alt={expert.name} width={300} height={300} className="w-full h-auto object-cover" data-ai-hint={expert.hint} />
                <CardContent className="p-6 text-center">
                  <h3 className="font-headline text-xl font-semibold text-primary">{expert.name}</h3>
                  <p className="text-accent">{expert.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}

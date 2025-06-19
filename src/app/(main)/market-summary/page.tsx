// src/app/(main)/market-summary/page.tsx
import SectionWrapper from '@/components/SectionWrapper';
import MarketSummaryForm from '@/components/pages/market-summary/MarketSummaryForm';

export default function MarketSummaryPage() {
  return (
    <>
      <SectionWrapper className="bg-primary text-primary-foreground">
        <div className="container text-center">
            <h1 className="font-headline text-4xl md:text-5xl font-bold">AI-Powered Market Summary</h1>
            <p className="mt-4 text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto">
                Get quick summaries and insights from lengthy market articles using our advanced AI tool.
            </p>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <MarketSummaryForm />
      </SectionWrapper>
    </>
  );
}

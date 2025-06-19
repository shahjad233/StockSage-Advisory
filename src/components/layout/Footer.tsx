// src/components/layout/Footer.tsx
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PhoneCall, CalendarCheck, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container py-12">
        <div className="mb-8 text-center">
          <h2 className="font-headline text-3xl font-semibold text-primary mb-2">Want to know more?</h2>
          <p className="text-foreground/80 max-w-xl mx-auto">
            Let’s help you trade smarter. Explore our services or book a free consultation today!
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row mb-10">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
            <Link href="/contact">
              <PhoneCall className="mr-2 h-5 w-5" /> Talk to Advisor
            </Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary/10 hover:text-primary">
            <Link href="/contact#free-trial"> {/* Assuming a section for free trial on contact page */}
              <CalendarCheck className="mr-2 h-5 w-5" /> Book Free Trial
            </Link>
          </Button>
        </div>
        <div className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} StockSage Advisory. All rights reserved.
        </div>
      </div>
      <a
        href="https://wa.me/YOUR_WHATSAPP_NUMBER" // Replace with actual WhatsApp number
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-transform hover:scale-110"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </footer>
  );
}

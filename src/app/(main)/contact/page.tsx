// src/app/(main)/contact/page.tsx
import SectionWrapper from '@/components/SectionWrapper';
import SectionTitle from '@/components/SectionTitle';
import ContactForm from '@/components/pages/contact/ContactForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone, MapPin, MessageCircle, Clock } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ContactPage() {
  return (
    <>
      <SectionWrapper className="bg-primary text-primary-foreground">
        <div className="container text-center">
            <h1 className="font-headline text-4xl md:text-5xl font-bold">Contact Us</h1>
            <p className="mt-4 text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto">
                We're here to help. Reach out for service inquiries, support, or a free consultation.
            </p>
        </div>
      </SectionWrapper>

      <SectionWrapper>
        <div className="grid lg:grid-cols-2 gap-12">
          <Card className="shadow-xl">
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary">Send Us an Inquiry</CardTitle>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>

          <div className="space-y-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-xl text-primary flex items-center">
                  <MapPin className="mr-3 h-6 w-6 text-accent" /> Office Address
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/80">
                  StockSage Advisory Pvt. Ltd.<br />
                  123 Market Street, Financial District,<br />
                  Mumbai, Maharashtra - 400001, India
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-xl text-primary flex items-center">
                  <Phone className="mr-3 h-6 w-6 text-accent" /> Helpline
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/80">
                  <Link href="tel:+919876543210" className="hover:text-primary transition-colors">
                    +91 98765 43210
                  </Link>
                </p>
                <p className="text-sm text-muted-foreground flex items-center mt-1">
                  <Clock className="mr-1.5 h-4 w-4" /> Mon–Sat, 9 AM to 8 PM IST
                </p>
              </CardContent>
            </Card>
            
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-xl text-primary flex items-center">
                  <Mail className="mr-3 h-6 w-6 text-accent" /> Email Support
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/80">
                  <Link href="mailto:support@stocksage.com" className="hover:text-primary transition-colors">
                    support@stocksage.com
                  </Link>
                </p>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle className="font-headline text-xl text-primary flex items-center">
                  <MessageCircle className="mr-3 h-6 w-6 text-accent" /> WhatsApp Support
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/80">
                  <Link 
                    href="https://wa.me/919876543210" // Replace with actual WhatsApp number
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hover:text-primary transition-colors"
                  >
                    Chat with us on WhatsApp
                  </Link>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper id="free-trial" className="bg-secondary">
          <SectionTitle>Book Your Free Trial</SectionTitle>
          <p className="text-center text-lg text-foreground/80 max-w-2xl mx-auto mb-6">
              Experience our premium advisory services with a no-obligation free trial. Fill out the form above and mention "Free Trial" in your message, or contact us directly.
          </p>
          {/* You can add a specific form or CTA for free trial here if needed */}
      </SectionWrapper>

      <SectionWrapper className="pb-0">
        <SectionTitle>Find Us On The Map</SectionTitle>
        <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow-xl border">
            {/* Placeholder for Google Maps Embed. User should replace src. */}
            <Image 
                src="https://placehold.co/1200x500.png" 
                alt="Office location on map" 
                width={1200} 
                height={500} 
                className="w-full h-full object-cover"
                data-ai-hint="city map" 
            />
             {/* 
                To embed Google Maps, replace the Image component with an iframe like this:
                <iframe 
                    src="YOUR_GOOGLE_MAPS_EMBED_URL" 
                    width="100%" 
                    height="450" 
                    style={{border:0}} 
                    allowFullScreen="" 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade">
                </iframe>
             */}
        </div>
      </SectionWrapper>
    </>
  );
}

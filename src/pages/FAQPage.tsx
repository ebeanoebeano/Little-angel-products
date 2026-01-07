import React from 'react';
import UserLayout from '@/components/layouts/UserLayout';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from 'lucide-react';

const FAQPage = () => {
  const faqs = [
    {
      question: "How do I track my order?",
      answer: "You can track your order by logging into your account and viewing the 'Orders' section. You'll find real-time tracking information for all your shipments."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a 30-day return policy for most items. Products must be unused and in their original packaging. Simply contact our support team to initiate a return."
    },
    {
      question: "How long does shipping take?",
      answer: "Standard shipping typically takes 5-7 business days. Express shipping options are available at checkout for faster delivery (2-3 business days)."
    },
    {
      question: "Do you ship internationally?",
      answer: "Yes, we ship to most countries worldwide. Shipping costs and delivery times vary by location. You can see the exact shipping cost during checkout."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and other secure payment methods. All transactions are encrypted for your security."
    },
    {
      question: "How do I cancel or modify my order?",
      answer: "You can cancel or modify your order within 1 hour of placement. After that, please contact our customer support team, and we'll do our best to assist you."
    },
    {
      question: "Are the products authentic?",
      answer: "Yes, we guarantee 100% authentic products. We work directly with authorized distributors and brands to ensure you receive genuine items."
    },
    {
      question: "How do I contact customer support?",
      answer: "You can reach our customer support team via email at support@shophub.com, phone at +1 (555) 123-4567, or through our contact form. We're available Monday-Friday, 9AM-6PM."
    },
    {
      question: "Do you offer gift wrapping?",
      answer: "Yes, we offer gift wrapping services for a small additional fee. You can select this option during checkout."
    },
    {
      question: "What if I receive a damaged item?",
      answer: "If you receive a damaged item, please contact us within 48 hours with photos of the damage. We'll arrange for a replacement or full refund immediately."
    }
  ];

  return (
    <UserLayout>
      <div className="relative min-h-screen">
        {/* Hero Section with Background */}
        <div 
          className="relative bg-gradient-to-br from-primary/10 via-accent/5 to-background py-16 mb-12"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1556742393-d75f468bfcb0?w=1200&h=400&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundBlendMode: 'overlay'
          }}
        >
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-3xl mx-auto">
              <HelpCircle className="h-16 w-16 text-primary mx-auto mb-4" />
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Frequently Asked Questions
              </h1>
              <p className="text-xl text-muted-foreground">
                Find answers to common questions about ShopHub
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Content */}
        <div className="container mx-auto px-4 pb-16">
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`item-${index}`}
                  className="bg-card border border-border rounded-lg px-6"
                >
                  <AccordionTrigger className="text-left hover:no-underline py-4">
                    <span className="font-semibold text-foreground">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            {/* Contact CTA */}
            <div className="mt-12 text-center p-8 bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl border border-border">
              <h3 className="text-2xl font-bold text-foreground mb-2">Still have questions?</h3>
              <p className="text-muted-foreground mb-4">
                Our support team is here to help you
              </p>
              <a 
                href="/contact" 
                className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors"
              >
                Contact Support
              </a>
            </div>
          </div>
        </div>
      </div>
    </UserLayout>
  );
};

export default FAQPage;

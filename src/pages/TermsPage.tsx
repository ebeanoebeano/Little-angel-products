import React from 'react';
import UserLayout from '@/components/layouts/UserLayout';
import { FileText } from 'lucide-react';

const TermsPage = () => {
  return (
    <UserLayout>
      <div className="relative min-h-screen">
        {/* Hero Section */}
        <div className="relative bg-gradient-to-br from-primary/10 via-accent/5 to-background py-16 mb-12">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
              <FileText className="h-16 w-16 text-primary mx-auto mb-4" />
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Terms of Service
              </h1>
              <p className="text-xl text-muted-foreground">
                Please read these terms carefully before using ShopHub
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Last updated: {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 pb-16">
          <div className="max-w-4xl mx-auto prose prose-lg">
            <div className="bg-card border border-border rounded-lg p-8 space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">1. Acceptance of Terms</h2>
                <p className="text-muted-foreground">
                  By accessing and using ShopHub, you accept and agree to be bound by the terms and provision of
                  this agreement. If you do not agree to these terms, please do not use our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">2. Use of Service</h2>
                <p className="text-muted-foreground mb-3">
                  You agree to use ShopHub only for lawful purposes. You are prohibited from:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Violating any applicable laws or regulations</li>
                  <li>Infringing on intellectual property rights</li>
                  <li>Transmitting harmful code or viruses</li>
                  <li>Attempting to gain unauthorized access to our systems</li>
                  <li>Engaging in fraudulent activities</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">3. Account Responsibilities</h2>
                <p className="text-muted-foreground mb-3">
                  When you create an account with us, you must:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Provide accurate and complete information</li>
                  <li>Maintain the security of your password</li>
                  <li>Notify us immediately of any unauthorized access</li>
                  <li>Be responsible for all activities under your account</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">4. Products and Pricing</h2>
                <p className="text-muted-foreground">
                  We strive to provide accurate product descriptions and pricing. However, we reserve the right to
                  correct any errors, inaccuracies, or omissions and to change or update information at any time
                  without prior notice. All prices are subject to change without notice.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">5. Orders and Payment</h2>
                <p className="text-muted-foreground mb-3">
                  By placing an order, you:
                </p>
                <ul className="list-disc pl-6 text-muted-foreground space-y-2">
                  <li>Agree to provide current, complete, and accurate purchase information</li>
                  <li>Authorize us to charge your payment method for the total amount</li>
                  <li>Understand that we may cancel orders if fraud is suspected</li>
                  <li>Acknowledge that order acceptance is subject to product availability</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">6. Returns and Refunds</h2>
                <p className="text-muted-foreground">
                  Our return policy allows returns within 30 days of purchase for most items. Items must be unused
                  and in original packaging. Refunds will be processed to the original payment method within 5-10
                  business days of receiving the returned item.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">7. Limitation of Liability</h2>
                <p className="text-muted-foreground">
                  ShopHub shall not be liable for any indirect, incidental, special, consequential, or punitive
                  damages resulting from your use of or inability to use the service, even if we have been advised
                  of the possibility of such damages.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">8. Intellectual Property</h2>
                <p className="text-muted-foreground">
                  All content on ShopHub, including text, graphics, logos, images, and software, is the property
                  of ShopHub or its content suppliers and is protected by intellectual property laws.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">9. Modifications to Terms</h2>
                <p className="text-muted-foreground">
                  We reserve the right to modify these terms at any time. Changes will be effective immediately
                  upon posting to the website. Your continued use of ShopHub after changes constitutes acceptance
                  of the modified terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4">10. Contact Information</h2>
                <p className="text-muted-foreground">
                  For questions about these Terms of Service, please contact us at:
                </p>
                <div className="mt-3 p-4 bg-muted/50 rounded-lg">
                  <p className="text-foreground font-semibold">ShopHub Legal Team</p>
                  <p className="text-muted-foreground">Email: legal@shophub.com</p>
                  <p className="text-muted-foreground">Phone: +1 (555) 123-4567</p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </UserLayout>
  );
};

export default TermsPage;

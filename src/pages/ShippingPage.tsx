import React from 'react';
import UserLayout from '@/components/layouts/UserLayout';
import { Truck, Package, Clock, MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const ShippingPage = () => {
  return (
    <UserLayout>
      <div className="relative min-h-screen">
        {/* Hero Section */}
        <div 
          className="relative bg-gradient-to-br from-primary/10 via-accent/5 to-background py-16 mb-12"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=1200&h=400&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundBlendMode: 'overlay'
          }}
        >
          <div className="absolute inset-0 bg-background/85 backdrop-blur-sm"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-3xl mx-auto">
              <Truck className="h-16 w-16 text-primary mx-auto mb-4" />
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Shipping Information
              </h1>
              <p className="text-xl text-muted-foreground">
                Fast, reliable delivery to your doorstep
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 pb-16">
          <div className="max-w-5xl mx-auto">
            {/* Shipping Options */}
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Package className="h-8 w-8 text-primary" />
                    <CardTitle>Standard Shipping</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery Time:</span>
                    <span className="font-semibold">5-7 business days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Cost:</span>
                    <span className="font-semibold">$5.99</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Free on orders:</span>
                    <span className="font-semibold">Over $50</span>
                  </div>
                  <p className="text-sm text-muted-foreground pt-2">
                    Perfect for regular purchases with reliable tracking
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <Clock className="h-8 w-8 text-accent" />
                    <CardTitle>Express Shipping</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Delivery Time:</span>
                    <span className="font-semibold">2-3 business days</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Cost:</span>
                    <span className="font-semibold">$14.99</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Free on orders:</span>
                    <span className="font-semibold">Over $150</span>
                  </div>
                  <p className="text-sm text-muted-foreground pt-2">
                    Get your items faster with priority handling
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* International Shipping */}
            <Card className="mb-12">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <MapPin className="h-8 w-8 text-primary" />
                  <CardTitle>International Shipping</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  We ship to over 100 countries worldwide. International shipping times and costs vary by destination.
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-semibold mb-1">North America</h4>
                    <p className="text-sm text-muted-foreground">7-10 business days</p>
                    <p className="text-sm font-semibold text-primary mt-1">From $15.99</p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-semibold mb-1">Europe</h4>
                    <p className="text-sm text-muted-foreground">10-14 business days</p>
                    <p className="text-sm font-semibold text-primary mt-1">From $19.99</p>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <h4 className="font-semibold mb-1">Asia & Others</h4>
                    <p className="text-sm text-muted-foreground">12-18 business days</p>
                    <p className="text-sm font-semibold text-primary mt-1">From $24.99</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Additional Info */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Order Processing</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Orders placed before 2 PM EST ship same day</li>
                    <li>• Orders placed after 2 PM EST ship next business day</li>
                    <li>• You'll receive tracking information via email</li>
                    <li>• Track your order anytime in your account</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Important Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• PO Boxes accepted for standard shipping only</li>
                    <li>• Signature may be required for high-value items</li>
                    <li>• Customs fees may apply for international orders</li>
                    <li>• Holiday seasons may affect delivery times</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </UserLayout>
  );
};

export default ShippingPage;

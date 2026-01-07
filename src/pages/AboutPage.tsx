import React from 'react';
import { Users, Award, Truck, Shield } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import UserLayout from '@/components/layouts/UserLayout';

const AboutPage = () => {
  return (
    <UserLayout>
      <div className="relative min-h-screen">
        {/* Hero Section with Background */}
        <div 
          className="relative bg-gradient-to-br from-primary via-accent to-primary py-20 mb-12 overflow-hidden"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1556742393-d75f468bfcb0?w=1600&h=400&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundBlendMode: 'overlay'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-accent/85 to-primary/90 backdrop-blur-sm"></div>
          
          {/* Animated background patterns */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-20 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-10 right-20 w-96 h-96 bg-accent rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
          </div>
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
                About ShopHub
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Your trusted e-commerce destination for quality products, exceptional service, 
                and seamless shopping experiences since 2024.
              </p>
            </div>
          </div>
        </div>
        
        <div className="container mx-auto px-4 pb-16">
          
          {/* Our Story Section */}
          <section className="mb-16">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold text-center mb-8 text-foreground">Our Story</h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p className="text-lg">
                  Founded in 2024, ShopHub began with a simple vision: to create an online shopping experience 
                  that combines quality, convenience, and trust. What started as a small team of passionate 
                  entrepreneurs has grown into a thriving e-commerce platform serving thousands of satisfied 
                  customers worldwide.
                </p>
                <p className="text-lg">
                  Our journey started when our founders recognized a gap in the market for a platform that 
                  truly prioritizes customer satisfaction. They envisioned a place where shoppers could find 
                  premium products, enjoy seamless transactions, and receive exceptional support at every step.
                </p>
                <p className="text-lg">
                  Today, ShopHub stands as a testament to our commitment to excellence. We've built lasting 
                  relationships with trusted suppliers, implemented cutting-edge security measures, and 
                  continuously evolved our platform based on customer feedback. Every product in our catalog 
                  is carefully vetted to ensure it meets our high standards of quality and value.
                </p>
              </div>
            </div>
          </section>

          {/* Mission & Vision */}
          <section className="mb-16">
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              <Card className="backdrop-blur-md bg-gradient-to-br from-primary/10 to-accent/10 border-primary/30 shadow-lg">
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-4">
                      <Award className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    To revolutionize online shopping by delivering exceptional products and services that 
                    exceed customer expectations. We strive to make quality accessible to everyone while 
                    maintaining the highest standards of integrity, sustainability, and innovation in 
                    everything we do.
                  </p>
                </CardContent>
              </Card>
              
              <Card className="backdrop-blur-md bg-gradient-to-br from-accent/10 to-primary/10 border-accent/30 shadow-lg">
                <CardContent className="pt-6">
                  <div className="text-center mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/20 mb-4">
                      <Shield className="h-8 w-8 text-accent" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    To become the world's most trusted e-commerce platform, known for our unwavering 
                    commitment to customer satisfaction, ethical business practices, and positive impact 
                    on communities. We envision a future where online shopping is not just convenient, 
                    but also meaningful and enriching.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Core Values */}
          <section className="mb-16">
            <h2 className="text-4xl font-bold text-center mb-12 text-foreground">Our Core Values</h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg hover:shadow-xl transition-all group">
                <CardContent className="pt-6 text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                    <Users className="h-7 w-7 text-primary" />
                  </div>
                  <h4 className="font-bold text-lg mb-3">Customer Obsession</h4>
                  <p className="text-sm text-muted-foreground">
                    We put customers at the heart of every decision, ensuring their needs and satisfaction 
                    drive our innovation and growth.
                  </p>
                </CardContent>
              </Card>

              <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg hover:shadow-xl transition-all group">
                <CardContent className="pt-6 text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 mb-4 group-hover:bg-accent/20 transition-colors">
                    <Award className="h-7 w-7 text-accent" />
                  </div>
                  <h4 className="font-bold text-lg mb-3">Uncompromising Quality</h4>
                  <p className="text-sm text-muted-foreground">
                    Every product is rigorously vetted to meet our exacting standards, ensuring you receive 
                    only the best.
                  </p>
                </CardContent>
              </Card>

              <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg hover:shadow-xl transition-all group">
                <CardContent className="pt-6 text-center">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                    <Shield className="h-7 w-7 text-primary" />
                  </div>
                  <h4 className="font-bold text-lg mb-3">Trust & Transparency</h4>
                  <p className="text-sm text-muted-foreground">
                    We believe in honest communication and secure transactions, building lasting relationships 
                    based on trust.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Statistics */}
          <section className="mb-16">
            <div className="bg-gradient-to-br from-primary via-accent to-primary rounded-2xl p-12 shadow-2xl">
              <h2 className="text-3xl font-bold text-center mb-12 text-white">ShopHub by the Numbers</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div className="space-y-2">
                  <div className="text-4xl md:text-5xl font-bold text-white">50K+</div>
                  <div className="text-white/90 font-medium">Happy Customers</div>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl md:text-5xl font-bold text-white">10K+</div>
                  <div className="text-white/90 font-medium">Products</div>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl md:text-5xl font-bold text-white">99.9%</div>
                  <div className="text-white/90 font-medium">Satisfaction Rate</div>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl md:text-5xl font-bold text-white">24/7</div>
                  <div className="text-white/90 font-medium">Support Available</div>
                </div>
              </div>
            </div>
          </section>

        {/* Features Grid */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-12 text-foreground">Why Choose ShopHub</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 backdrop-blur-md bg-white/80 border-primary/20 shadow-lg hover:shadow-xl hover:border-primary/40 transition-all group">
              <CardContent className="pt-6">
                <Users className="h-12 w-12 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold mb-2">Customer First</h3>
                <p className="text-sm text-muted-foreground">
                  Dedicated to providing exceptional customer service and support
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 backdrop-blur-md bg-white/80 border-primary/20 shadow-lg hover:shadow-xl hover:border-primary/40 transition-all group">
              <CardContent className="pt-6">
                <Award className="h-12 w-12 text-accent mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold mb-2">Quality Products</h3>
                <p className="text-sm text-muted-foreground">
                  Carefully curated selection of premium items from trusted brands
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 backdrop-blur-md bg-white/80 border-primary/20 shadow-lg hover:shadow-xl hover:border-primary/40 transition-all group">
              <CardContent className="pt-6">
                <Truck className="h-12 w-12 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold mb-2">Fast Delivery</h3>
                <p className="text-sm text-muted-foreground">
                  Quick and reliable shipping options to your doorstep
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 backdrop-blur-md bg-white/80 border-primary/20 shadow-lg hover:shadow-xl hover:border-primary/40 transition-all group">
              <CardContent className="pt-6">
                <Shield className="h-12 w-12 text-accent mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold mb-2">Secure Shopping</h3>
                <p className="text-sm text-muted-foreground">
                  Safe and secure payment processing with buyer protection
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Team Section */}
        <section>
          <h2 className="text-4xl font-bold text-center mb-12 text-foreground">Meet Our Leadership</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="pt-6 text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-4"></div>
                <h4 className="font-bold text-lg mb-1">Sarah Johnson</h4>
                <p className="text-sm text-accent font-medium mb-3">Chief Executive Officer</p>
                <p className="text-sm text-muted-foreground">
                  15+ years of e-commerce experience, driving innovation and growth
                </p>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="pt-6 text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent to-primary mx-auto mb-4"></div>
                <h4 className="font-bold text-lg mb-1">Michael Chen</h4>
                <p className="text-sm text-accent font-medium mb-3">Chief Technology Officer</p>
                <p className="text-sm text-muted-foreground">
                  Tech visionary dedicated to creating seamless shopping experiences
                </p>
              </CardContent>
            </Card>

            <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg hover:shadow-xl transition-all">
              <CardContent className="pt-6 text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent mx-auto mb-4"></div>
                <h4 className="font-bold text-lg mb-1">Emily Rodriguez</h4>
                <p className="text-sm text-accent font-medium mb-3">Head of Customer Success</p>
                <p className="text-sm text-muted-foreground">
                  Passionate about delivering exceptional customer experiences
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
        </div>
      </div>
    </UserLayout>
  );
};

export default AboutPage;

import React from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import UserLayout from "@/components/layouts/UserLayout";

const ContactPage = () => {
  return (
    <UserLayout>
      <div className="relative min-h-screen">
        {/* Hero Section with Background */}
        <div
          className="relative bg-gradient-to-br from-primary via-accent to-primary py-20 mb-12 overflow-hidden"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1600&h=400&fit=crop)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundBlendMode: "overlay",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-accent/85 to-primary/90 backdrop-blur-sm"></div>

          {/* Animated background patterns */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
            <div
              className="absolute bottom-10 right-10 w-96 h-96 bg-accent rounded-full blur-3xl animate-pulse"
              style={{ animationDelay: "1s" }}
            ></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 animate-fade-in">
                Contact Us
              </h1>
              <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                Get in touch with our team. We're here to help!
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 pb-16">
          {/* Why Contact Us Section */}
          <section className="mb-12">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl font-bold mb-4 text-foreground">
                We're Here to Help
              </h2>
              <p className="text-muted-foreground text-lg">
                Have questions about your order, need product recommendations,
                or want to provide feedback? Our dedicated support team is ready
                to assist you with any inquiries.
              </p>
            </div>
          </section>

          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {/* Contact Info */}
              <div className="space-y-6">
                <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-primary">Get in Touch</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">Email</p>
                        <p className="text-muted-foreground">
                          support@shophub.com
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">Phone</p>
                        <p className="text-muted-foreground">
                          +1 (555) 123-4567
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <MapPin className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">Address</p>
                        <p className="text-muted-foreground">
                          123 Commerce St, City, ST 12345
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">Business Hours</p>
                        <p className="text-muted-foreground">
                          Mon-Fri: 9AM-6PM EST
                        </p>
                        <p className="text-muted-foreground text-sm">
                          Sat-Sun: 10AM-4PM EST
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="backdrop-blur-md bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-primary">
                      Support Channels
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <Mail className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium mb-1">Email Support</p>
                        <p className="text-sm text-muted-foreground">
                          Response within 24 hours for general inquiries
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <Phone className="h-4 w-4 text-accent" />
                      </div>
                      <div>
                        <p className="font-medium mb-1">Phone Support</p>
                        <p className="text-sm text-muted-foreground">
                          Immediate assistance during business hours
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <Clock className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium mb-1">Live Chat</p>
                        <p className="text-sm text-muted-foreground">
                          Quick answers to urgent questions (Mon-Fri 9AM-6PM)
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Form */}
              <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-primary">
                    Send Us a Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" placeholder="John Doe" />
                    </div>

                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <Label htmlFor="subject">Subject</Label>
                      <Input id="subject" placeholder="How can we help?" />
                    </div>

                    <div>
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Tell us more about your inquiry..."
                        rows={6}
                      />
                    </div>

                    <Button type="submit" className="w-full">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* FAQ Section */}
            <section className="mb-16">
              <h2 className="text-3xl font-bold text-center mb-8 text-foreground">
                Frequently Asked Questions
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-md hover:shadow-lg transition-all">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      What are your shipping times?
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">
                      Standard shipping typically takes 5-7 business days.
                      Express shipping options are available for 2-3 day
                      delivery. International orders may take 10-14 business
                      days.
                    </p>
                  </CardContent>
                </Card>

                <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-md hover:shadow-lg transition-all">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      What is your return policy?
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">
                      We offer a 30-day return policy for most items. Products
                      must be unused and in original packaging. Contact our
                      support team to initiate a return.
                    </p>
                  </CardContent>
                </Card>

                <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-md hover:shadow-lg transition-all">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      Do you offer international shipping?
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">
                      Yes! We ship to over 50 countries worldwide. Shipping
                      costs and delivery times vary by destination. Check our
                      shipping page for detailed information.
                    </p>
                  </CardContent>
                </Card>

                <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-md hover:shadow-lg transition-all">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      How can I track my order?
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">
                      Once your order ships, you'll receive a tracking number
                      via email. You can also track your order in your account
                      dashboard under "My Orders".
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Location Map Placeholder */}
            <section>
              <h2 className="text-3xl font-bold text-center mb-8 text-foreground">
                Visit Our Office
              </h2>
              <Card className="backdrop-blur-md bg-white/80 border-primary/20 shadow-lg overflow-hidden">
                <div
                  className="h-64 bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center"
                  style={{
                    backgroundImage:
                      "url(https://images.unsplash.com/photo-1524813686514-a57563d77965?w=1200&h=400&fit=crop)",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundBlendMode: "overlay",
                  }}
                >
                  <div className="text-center">
                    <MapPin className="h-16 w-16 text-white mx-auto mb-4 drop-shadow-lg" />
                    <p className="text-white font-semibold text-xl drop-shadow-lg">
                      123 Commerce Street
                    </p>
                    <p className="text-white/90 drop-shadow-lg">
                      City, State 12345
                    </p>
                  </div>
                </div>
                <CardContent className="pt-6">
                  <div className="grid md:grid-cols-3 gap-6 text-center">
                    <div>
                      <p className="font-semibold mb-1">Parking</p>
                      <p className="text-sm text-muted-foreground">
                        Free parking available
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Public Transit</p>
                      <p className="text-sm text-muted-foreground">
                        Metro accessible
                      </p>
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Wheelchair Access</p>
                      <p className="text-sm text-muted-foreground">
                        Fully accessible
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </div>
        </div>
      </div>
    </UserLayout>
  );
};

export default ContactPage;

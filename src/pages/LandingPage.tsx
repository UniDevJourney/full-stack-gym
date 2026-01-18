import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Check, Star, Play, Menu, X, ArrowRight, TrendingUp, ShieldCheck, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
            <TrendingUp className="h-8 w-8 text-primary" />
            FitZone
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/"><a className="text-sm font-medium hover:text-primary transition-colors">Home</a></Link>
            <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">Features</a>
            <a href="#testimonials" className="text-sm font-medium hover:text-primary transition-colors">Stories</a>
            <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">Pricing</a>
            <Link href="/owner/login">
              <Button variant="outline" size="sm">Owner Login</Button>
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-background border-b p-4 space-y-4">
            <Link href="/"><a className="block text-sm font-medium" onClick={() => setIsMenuOpen(false)}>Home</a></Link>
            <a href="#features" className="block text-sm font-medium" onClick={() => setIsMenuOpen(false)}>Features</a>
            <a href="#testimonials" className="block text-sm font-medium" onClick={() => setIsMenuOpen(false)}>Stories</a>
            <a href="#pricing" className="block text-sm font-medium" onClick={() => setIsMenuOpen(false)}>Pricing</a>
            <Link href="/owner/login">
              <Button variant="outline" className="w-full mt-2">Owner Login</Button>
            </Link>
          </div>
        )}
      </header>

      <main className="pt-16">

        {/* HERO SECTION */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <Badge variant="destructive" className="px-4 py-1 text-base rounded-full animate-pulse">
                🔥 Limited Offer: 12 Spots Left
              </Badge>
              <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight leading-tight">
                Transform Your Body <span className="text-primary">In 90 Days</span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Join 2,847 members who shattered their limits. Personal training, nutrition plans, and guaranteed results or your money back.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg px-8 py-6 shadow-xl hover:scale-105 transition-transform">
                  Start Transformation <ArrowRight className="ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                  View Success Stories
                </Button>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gray-200 border-2 border-background" />
                  ))}
                </div>
                <div>
                  <div className="flex text-yellow-500"><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /><Star size={14} fill="currentColor" /></div>
                  <span className="font-bold text-foreground">4.9/5</span> from 1,200+ reviews
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-square rounded-3xl bg-gradient-to-tr from-gray-900 to-gray-800 flex items-center justify-center relative shadow-2xl overflow-hidden group cursor-pointer">
                {/* Placeholder for Hero Video/Image */}
                <div className="absolute inset-0 bg-cover bg-center opacity-60 group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1000)' }}></div>
                <div className="w-20 h-20 bg-primary/90 rounded-full flex items-center justify-center backdrop-blur-sm z-10 group-hover:scale-110 transition-transform">
                  <Play fill="white" className="text-white ml-1" />
                </div>
              </div>
              {/* Floating Badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl border"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600 font-bold">
                    <TrendingUp size={20} />
                  </div>
                  <div>
                    <div className="text-sm font-bold">Average Result</div>
                    <div className="text-xs text-muted-foreground">-15.7 lbs in 90 days</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* FEATURES GRID */}
        <section id="features" className="py-24 bg-muted/50">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-bold tracking-tight mb-4">Why FitZone Works</h2>
              <p className="text-muted-foreground text-lg">We don't just give you a gym membership. We give you a blueprint for success tailored to your unique body and goals.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: ShieldCheck, title: "Guaranteed Results", desc: "Follow our plan for 90 days. If you don't transform, we refund every penny." },
                { icon: Users, title: "Expert Coaching", desc: "Get matched with a certified personal trainer who guides you 24/7." },
                { icon: TrendingUp, title: "Smart Tracking", desc: "Visualize your progress with our advanced app analytics." },
                { icon: Star, title: "Premium Facility", desc: "Access top-tier equipment in a motivating, high-energy environment." }
              ].map((feature, i) => (
                <Card key={i} className="border-none shadow-lg hover:-translate-y-1 transition-transform duration-300">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 text-primary">
                      <feature.icon size={24} />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold tracking-tight mb-4">Choose Your Path</h2>
              <p className="text-lg text-muted-foreground">Transparent pricing. No hidden fees. Cancel anytime.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                { name: "Starter", price: "$29", period: "/mo", features: ["Gym Access", "Locker Room", "Free Wi-Fi"], popular: false },
                { name: "Transformer", price: "$69", period: "/3 mo", features: ["Everything in Starter", "Personal Trainer", "Nutrition Plan", "Group Classes"], popular: true, savings: "Save 30%" },
                { name: "Champion", price: "$199", period: "/yr", features: ["All Access VIP", "Weekly Massage", "Supplements Pack", "Priority Support"], popular: false }
              ].map((plan, i) => (
                <Card key={i} className={`relative flex flex-col ${plan.popular ? 'border-primary shadow-2xl scale-105' : 'border-border'}`}>
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold">
                      MOST POPULAR
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    {plan.savings && <Badge variant="secondary" className="w-fit mt-2">{plan.savings}</Badge>}
                    <div className="mt-4 flex items-baseline">
                      <span className="text-4xl font-extrabold">{plan.price}</span>
                      <span className="text-muted-foreground ml-1">{plan.period}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <ul className="space-y-4">
                      {plan.features.map((feat, k) => (
                        <li key={k} className="flex items-center gap-2 text-sm">
                          <Check className="h-4 w-4 text-green-500" /> {feat}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full" variant={plan.popular ? "default" : "outline"}>
                      Get Started
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ - Accordion */}
        <section className="py-24 bg-muted/30">
          <div className="container mx-auto px-4 max-w-3xl">
            <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>What happens if I don't see results?</AccordionTrigger>
                <AccordionContent>
                  We strive for your success. If you stick to our plan for 90 days and don't see measurable results, we will refund your membership in full.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Is the personal trainer included?</AccordionTrigger>
                <AccordionContent>
                  Yes! Our Transformer and Champion plans include dedicated personal training sessions to ensure you're performing exercises correctly and efficiently.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Can I freeze my membership?</AccordionTrigger>
                <AccordionContent>
                  Absolutely. Life happens. You can freeze your membership for up to 30 days once a year at no extra cost.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-gray-900 text-gray-300 py-12">
          <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <TrendingUp className="text-primary" /> FitZone
              </div>
              <p className="max-w-xs text-gray-400">
                Building stronger humans, one rep at a time. Join the revolution today.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Success Stories</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Locations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Legal</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="container mx-auto px-4 mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
            © 2026 FitZone Inc. All rights reserved.
          </div>
        </footer>

      </main>
    </div>
  );
}

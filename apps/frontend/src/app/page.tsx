"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { 
  ArrowRight, Layers, Zap, 
  FileText, Monitor, Printer, Cpu, Code, 
  FileCheck2, CheckCircle2, 
  Mail, Phone, MapPin
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col relative font-sans selection:bg-blue-500/30">
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-[-10%] w-[40%] h-[500px] bg-blue-500/20 rounded-full mix-blend-multiply filter blur-[120px] opacity-70 animate-pulse" />
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[500px] bg-purple-500/20 rounded-full mix-blend-multiply filter blur-[120px] opacity-70 animate-pulse delay-700" />
        <div className="absolute bottom-[-10%] left-[20%] w-[50%] h-[500px] bg-indigo-500/20 rounded-full mix-blend-multiply filter blur-[120px] opacity-60 animate-pulse delay-1000" />
      </div>

      {/* Navbar */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 z-50 w-full backdrop-blur-xl bg-background/70 border-b border-border/40 shadow-sm"
      >
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo(0,0)}>
            <div className="h-12 w-12 relative overflow-hidden rounded-md group-hover:scale-105 transition-transform bg-white p-1">
              <Image src="/logo.jpg" alt="Vardhman Logo" fill className="object-contain" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Vardhman
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-muted-foreground">
            <Link href="#services" className="hover:text-primary transition-colors">Services</Link>
            <Link href="#it-solutions" className="hover:text-primary transition-colors">IT Solutions</Link>
            <Link href="#features" className="hover:text-primary transition-colors">Why Us</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login" className="hidden sm:block">
              <Button variant="ghost" className="font-semibold hover:bg-blue-50 dark:hover:bg-blue-950/50 rounded-xl">Log in</Button>
            </Link>
            <Link href="/login">
              <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-0 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all rounded-xl h-10 px-6 font-semibold">
                Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <main className="flex-1 w-full pt-32 pb-20 px-6 relative z-10 flex items-center min-h-[90vh]">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Hero Text content */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="space-y-8 text-center lg:text-left"
            >
              <motion.div variants={fadeIn} className="flex justify-center lg:justify-start">
                <span className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-bold tracking-wide border border-blue-200/50 dark:border-blue-800/50 shadow-sm">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600"></span>
                  </span>
                  Your Digital Kiosk & IT Partner
                </span>
              </motion.div>
              
              <motion.h1 variants={fadeIn} className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-foreground leading-[1.15]">
                Welcome to <br />
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Vardhmaan Online Services
                </span>
              </motion.h1>

              <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                We bridge the gap between traditional government services and cutting-edge digital IT solutions. Get all your forms, documents, and web technologies sorted in one place.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5 pt-4"
                variants={fadeIn}
              >
                <Link href="/login" className="w-full sm:w-auto">
                  <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-base font-bold bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 border-0 rounded-2xl shadow-xl shadow-blue-500/30 group transition-all hover:scale-105">
                    Get Started Free
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1.5 transition-transform" />
                  </Button>
                </Link>
                <Link href="#services" className="w-full sm:w-auto">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-base font-bold rounded-2xl backdrop-blur-md bg-background/50 border-border hover:bg-muted/80 transition-all hover:scale-105 shadow-sm">
                    View Services
                  </Button>
                </Link>
              </motion.div>
              
              {/* Trust indicators */}
              <motion.div variants={fadeIn} className="pt-8 flex items-center justify-center lg:justify-start gap-6 text-sm font-semibold text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" /> Highly Secure
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" /> Fast Processing
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-green-500" /> Expert Support
                </div>
              </motion.div>
            </motion.div>

            {/* Hero Animated Graphic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block relative h-[600px] w-full"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"></div>
              
              {/* Main floating dashboard card */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] bg-background/80 backdrop-blur-2xl border border-white/20 dark:border-white/10 rounded-3xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.2)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] p-6 z-20"
              >
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-border/50">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-red-400"></div>
                    <div className="h-3 w-3 rounded-full bg-yellow-400"></div>
                    <div className="h-3 w-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="text-xs font-semibold text-muted-foreground">Dashboard Analytics</div>
                </div>
                <div className="space-y-4">
                  <div className="h-24 rounded-2xl bg-gradient-to-r from-blue-500/10 to-indigo-500/10 flex items-center p-4 gap-4 border border-blue-500/20">
                     <div className="h-12 w-12 rounded-xl bg-blue-500/20 flex items-center justify-center"><CheckCircle2 className="text-blue-500 h-6 w-6"/></div>
                     <div>
                       <div className="text-sm font-semibold text-muted-foreground">Total Services Processed</div>
                       <div className="text-2xl font-bold">12,450+</div>
                     </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-20 rounded-2xl bg-muted/50 p-4 border border-border/50">
                       <div className="text-xs font-semibold text-muted-foreground mb-1">Active Users</div>
                       <div className="text-xl font-bold">3,204</div>
                    </div>
                    <div className="h-20 rounded-2xl bg-muted/50 p-4 border border-border/50">
                       <div className="text-xs font-semibold text-muted-foreground mb-1">Uptime</div>
                       <div className="text-xl font-bold text-green-500">99.9%</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Decorative floating elements */}
              <motion.div 
                animate={{ y: [0, 20, 0], rotate: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                className="absolute top-20 right-10 p-4 bg-background/90 backdrop-blur-xl rounded-2xl shadow-xl border border-border/50 z-30 flex items-center gap-3"
              >
                <div className="bg-purple-500/20 p-2 rounded-lg"><Cpu className="h-5 w-5 text-purple-600"/></div>
                <div>
                  <div className="text-sm font-bold">AI Automation</div>
                  <div className="text-xs text-muted-foreground">Active Processing</div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, -25, 0], rotate: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-20 left-4 p-4 bg-background/90 backdrop-blur-xl rounded-2xl shadow-xl border border-border/50 z-30 flex items-center gap-3"
              >
                <div className="bg-green-500/20 p-2 rounded-lg"><FileCheck2 className="h-5 w-5 text-green-600"/></div>
                <div>
                  <div className="text-sm font-bold">Govt Services</div>
                  <div className="text-xs text-muted-foreground">Forms & Certs</div>
                </div>
              </motion.div>

            </motion.div>
          </div>
        </div>
      </main>

      {/* Services Section */}
      <section id="services" className="py-24 relative z-10 bg-muted/30 border-y border-border/50">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn} className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">Our Core Services</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-medium">We offer a wide array of digital kiosk and government services tailored for your everyday needs.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              { icon: FileText, title: "Govt Vacancy Forms", desc: "Expert assistance in filling and submitting government job applications accurately." },
              { icon: FileCheck2, title: "Certificates & IDs", desc: "Aadhaar, PAN Card, Voter ID, Income, Caste, and Domicile certificates." },
              { icon: Printer, title: "Photocopy & Printout", desc: "High-quality document photocopying, and direct WhatsApp document printouts." },
              { icon: Monitor, title: "Hindi & English Typing", desc: "Professional, fast, and accurate typing services for official documents." },
              { icon: Zap, title: "Instant Recharges", desc: "Mobile recharges, bill payments, AEPS, and domestic money transfers (DMT)." },
              { icon: CheckCircle2, title: "Govt Schemes", desc: "Enrollment in PM Kisan, PMAY, Ayushman Card, and Ration Card services." }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-background border border-border/60 p-8 rounded-3xl shadow-lg hover:shadow-xl hover:border-blue-500/40 transition-all group"
              >
                <div className="h-14 w-14 rounded-2xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:text-white transition-all duration-300 shadow-sm">
                  <service.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed font-medium">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-6 max-w-6xl">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn} className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">How It Works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-medium">Three simple steps to get your government services or IT projects completed effortlessly.</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting Line (hidden on mobile) */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-blue-500/0 via-blue-500/30 to-blue-500/0"></div>

            {[
              { icon: FileText, step: "01", title: "Submit Request", desc: "Share your requirements, documents, or forms directly through our secure platform or at our desk." },
              { icon: Cpu, step: "02", title: "We Process It", desc: "Our experts carefully verify your details, process applications, or write the code for your IT needs." },
              { icon: CheckCircle2, step: "03", title: "Get Results Fast", desc: "Receive your final certificates, printouts, or access your new website in record time." }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative bg-background/50 backdrop-blur-sm border border-border/60 p-8 rounded-3xl shadow-md hover:shadow-xl transition-all text-center group"
              >
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold text-sm h-10 w-10 rounded-full flex items-center justify-center shadow-lg border-4 border-background z-10 group-hover:scale-110 transition-transform">
                  {item.step}
                </div>
                <div className="mt-6 mb-6 inline-flex h-16 w-16 rounded-2xl bg-blue-50 dark:bg-blue-900/20 items-center justify-center text-blue-600 dark:text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  <item.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed font-medium text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* IT Solutions Section */}
      <section id="it-solutions" className="py-32 relative z-10">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeIn} className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Next-Gen IT Solutions</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-medium">Propel your business forward with our specialized, high-end technology services.</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-950 to-indigo-950 text-white p-10 lg:p-14 shadow-2xl group"
            >
              <div className="absolute top-0 right-0 -mt-10 -mr-10 h-64 w-64 bg-blue-500/20 rounded-full blur-3xl group-hover:bg-blue-500/30 transition-all"></div>
              <Code className="h-14 w-14 text-blue-400 mb-8" />
              <h3 className="text-3xl font-extrabold mb-6">Web Development</h3>
              <p className="text-blue-100/90 leading-relaxed mb-8 text-lg">
                Custom, responsive, and high-performance websites tailored to your brand. From elegant landing pages to full-scale enterprise ERP platforms, we build digital experiences that convert.
              </p>
              <ul className="space-y-4 text-blue-200 font-medium">
                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-blue-400" /> Modern UI/UX Design & Prototyping</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-blue-400" /> High-conversion E-commerce Solutions</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-blue-400" /> Scalable & Secure Web Applications</li>
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-purple-950 to-pink-950 text-white p-10 lg:p-14 shadow-2xl group"
            >
              <div className="absolute top-0 right-0 -mt-10 -mr-10 h-64 w-64 bg-purple-500/20 rounded-full blur-3xl group-hover:bg-purple-500/30 transition-all"></div>
              <Cpu className="h-14 w-14 text-purple-400 mb-8" />
              <h3 className="text-3xl font-extrabold mb-6">AI Automation</h3>
              <p className="text-purple-100/90 leading-relaxed mb-8 text-lg">
                Transform your business workflows with intelligent AI agents and automation pipelines. Reduce manual effort and increase accuracy with state-of-the-art machine learning tools.
              </p>
              <ul className="space-y-4 text-purple-200 font-medium">
                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-purple-400" /> Intelligent Workflow Automation</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-purple-400" /> 24/7 AI Chatbots & Customer Assistants</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-purple-400" /> Advanced Data Processing & Analytics</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enhanced Footer with robust sections */}
      <footer className="relative z-10 bg-muted/40 border-t border-border pt-20">
        <div className="container mx-auto px-6 max-w-7xl">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand Column */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 relative overflow-hidden rounded-md bg-white shadow-md p-1">
                  <Image src="/logo.jpg" alt="Vardhman Logo" fill className="object-contain" />
                </div>
                <span className="font-extrabold text-xl tracking-tight text-foreground">
                  Vardhman
                </span>
              </div>
              <p className="text-muted-foreground leading-relaxed font-medium text-sm">
                Simplifying government services, document processing, and delivering top-tier IT solutions to modern businesses.
              </p>
              <div className="flex gap-4 pt-2">
                <a href="#" className="h-10 w-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-blue-600 hover:border-blue-600 hover:shadow-md transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href="#" className="h-10 w-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-blue-400 hover:border-blue-400 hover:shadow-md transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
                </a>
                <a href="#" className="h-10 w-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-pink-600 hover:border-pink-600 hover:shadow-md transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </a>
                <a href="#" className="h-10 w-10 rounded-full bg-background border border-border flex items-center justify-center text-muted-foreground hover:text-blue-700 hover:border-blue-700 hover:shadow-md transition-all">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="space-y-6">
              <h4 className="font-bold text-lg text-foreground">Quick Links</h4>
              <ul className="space-y-3 text-sm font-medium text-muted-foreground">
                <li><Link href="#services" className="hover:text-blue-600 transition-colors">Digital Services</Link></li>
                <li><Link href="#it-solutions" className="hover:text-blue-600 transition-colors">Web Development</Link></li>
                <li><Link href="#it-solutions" className="hover:text-blue-600 transition-colors">AI Automation</Link></li>
                <li><Link href="/login" className="hover:text-blue-600 transition-colors">Customer Login</Link></li>
              </ul>
            </div>

            {/* Legal Column */}
            <div className="space-y-6">
              <h4 className="font-bold text-lg text-foreground">Legal</h4>
              <ul className="space-y-3 text-sm font-medium text-muted-foreground">
                <li><Link href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-blue-600 transition-colors">Terms & Conditions</Link></li>
                <li><Link href="#" className="hover:text-blue-600 transition-colors">Refund Policy</Link></li>
                <li><Link href="#" className="hover:text-blue-600 transition-colors">Disclaimer</Link></li>
              </ul>
            </div>

            {/* Contact Column */}
            <div className="space-y-6">
              <h4 className="font-bold text-lg text-foreground">Contact Us</h4>
              <ul className="space-y-4 text-sm font-medium text-muted-foreground">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                  <span>123 Tech Park, Digital Avenue<br/>City Name, State 123456</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-blue-600 shrink-0" />
                  <span>+91 98765 43210</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-blue-600 shrink-0" />
                  <span>support@vardhmaan.com</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 pb-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm font-medium text-muted-foreground text-center md:text-left">
              &copy; {new Date().getFullYear()} Vardhmaan Online Services. All rights reserved.
            </p>
            <div className="text-sm font-medium text-muted-foreground">
              Designed with ❤️ for Digital India
            </div>
          </div>
          
        </div>
      </footer>
    </div>
  );
}

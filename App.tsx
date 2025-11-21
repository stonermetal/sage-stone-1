import React, { useEffect, useState } from 'react';
import { 
  ArrowRight, 
  Leaf, 
  Calendar, 
  MessageCircle, 
  Sun, 
  Wind, 
  Heart, 
  Menu, 
  X,
  CheckCircle2
} from 'lucide-react';

// --- Global Styles & CSS Variables ---
// Injecting the requested Sage & Sand palette directly into the component styles
const GlobalStyles = () => (
  <style>{`
    :root {
      /* Base HSL Values derived from OKLCH description */
      /* Background: Warm Sand (oklch(0.98 0.01 90)) approx #FAF9F6 */
      --background: 40 20% 97%;
      --foreground: 145 20% 20%; /* Dark Green-Grey text */

      /* Primary: Deep Sage (oklch(0.45 0.08 140)) approx #4A6758 */
      --primary: 148 16% 35%;
      --primary-foreground: 40 20% 97%;

      /* Secondary: Terracotta/Clay approx #C5896D */
      --secondary: 19 44% 60%;
      --secondary-foreground: 40 20% 97%;

      /* Accents */
      --muted: 148 10% 90%; /* Light sage mist */
      --muted-foreground: 148 10% 40%;
      --accent: 19 44% 94%; /* Very light clay tint */
      --accent-foreground: 19 44% 40%;

      --border: 148 10% 85%;
      --input: 148 10% 85%;
      --ring: 148 16% 35%;

      --radius: 1rem;
    }

    /* Smooth Scroll */
    html {
      scroll-behavior: smooth;
    }
    
    body {
      background-color: hsl(var(--background));
      color: hsl(var(--foreground));
    }

    /* Animation Utilities */
    .float-slow {
      animation: float 8s ease-in-out infinite;
    }
    .float-delayed {
      animation: float 8s ease-in-out 4s infinite;
    }

    @keyframes float {
      0% { transform: translateY(0px); }
      50% { transform: translateY(-20px); }
      100% { transform: translateY(0px); }
    }
    
    /* Hide scrollbar for horizontal scroll areas but keep functionality */
    .no-scrollbar::-webkit-scrollbar {
      display: none;
    }
    .no-scrollbar {
      -ms-overflow-style: none;
      scrollbar-width: none;
    }
  `}</style>
);

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Approach', href: '#approach' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-background/80 backdrop-blur-md shadow-sm py-4' 
        : 'bg-transparent py-6'
    }`}>
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#" className="font-serif text-2xl font-semibold tracking-tight text-primary flex items-center gap-2">
          <Leaf className="w-6 h-6" />
          <span>Sage & Stone</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
              {link.name}
            </a>
          ))}
          <button className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-medium hover:bg-primary/90 transition-transform hover:scale-105 active:scale-95">
            Book Consultation
          </button>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-foreground">
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-background border-b border-border p-6 md:hidden flex flex-col gap-4 animate-in slide-in-from-top-5">
           {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-serif text-foreground hover:text-primary"
            >
              {link.name}
            </a>
          ))}
           <button className="bg-primary text-primary-foreground px-6 py-3 rounded-full w-full mt-2">
            Book Consultation
          </button>
        </div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 px-6 md:px-12 overflow-hidden flex items-center">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="space-y-8 relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/50 border border-primary/10 text-primary text-xs font-medium tracking-wide uppercase">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Accepting New Patients
          </div>
          
          <h1 className="font-serif text-5xl md:text-7xl leading-[1.1] text-foreground">
            Reclaim your <br/>
            <span className="italic text-primary">inner peace.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-light max-w-md">
            A modern approach to mindfulness-based therapy. Rediscover clarity, balance, and a deeper connection to yourself.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="group bg-primary text-primary-foreground px-8 py-4 rounded-full text-base font-medium hover:bg-primary/90 transition-all hover:shadow-lg hover:shadow-primary/20 flex items-center justify-center gap-2">
              Start Your Journey
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 rounded-full text-base font-medium text-foreground hover:bg-muted/50 transition-colors border border-transparent hover:border-border">
              Learn More
            </button>
          </div>

          <div className="pt-8 flex items-center gap-4 text-sm text-muted-foreground">
             <div className="flex -space-x-3">
               {[1,2,3].map(i => (
                 <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-gray-200 overflow-hidden">
                    <img src={`https://picsum.photos/100/100?random=${i + 20}`} alt="User" className="w-full h-full object-cover" />
                 </div>
               ))}
             </div>
             <p>Trusted by 500+ clients</p>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative h-[500px] md:h-[700px] w-full flex items-center justify-center">
            {/* Abstract Background Blobs */}
            <div className="absolute top-1/4 right-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl float-slow"></div>
            <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-primary/20 rounded-full blur-3xl float-delayed"></div>
            
            {/* Main Image Mask */}
            <div className="relative w-full max-w-md aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[10rem] shadow-2xl shadow-stone-500/10 transform md:translate-x-10 border-[8px] border-white/50 backdrop-blur-sm">
               <img 
                 src="https://picsum.photos/800/1200?grayscale&blur=1" 
                 className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-[2s]"
                 alt="Calm nature scene"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-stone-900/20 to-transparent"></div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute bottom-20 left-0 md:-left-10 bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-xl max-w-xs float-delayed border border-white/50">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 bg-green-100 rounded-full text-green-700"><Sun size={20} /></div>
                <h3 className="font-serif text-lg text-foreground">Daily Calm</h3>
              </div>
              <p className="text-sm text-muted-foreground italic">"Peace comes from within. Do not seek it without."</p>
            </div>
        </div>
      </div>
    </section>
  );
};

const TheHook = () => {
  return (
    <section id="approach" className="py-24 px-6 md:px-12 bg-white/40">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl text-foreground mb-4">Why are you here today?</h2>
          <p className="text-muted-foreground text-lg">
            Life can feel overwhelming. Whether you're facing specific challenges or seeking general growth, we create a space tailored to your needs.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
          
          {/* Card 1: Anxiety */}
          <div className="group relative p-8 rounded-3xl bg-[#F2F4F3] hover:bg-[#E8EFE9] transition-colors duration-500 overflow-hidden md:col-span-2 flex flex-col justify-between">
             <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl group-hover:bg-primary/10 transition-colors"></div>
             <div>
               <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary mb-6 shadow-sm">
                 <Wind />
               </div>
               <h3 className="font-serif text-2xl text-foreground mb-2">Anxiety & Overwhelm</h3>
               <p className="text-muted-foreground max-w-sm">Quiet the noise. Learn grounded techniques to manage stress and regain control of your thoughts.</p>
             </div>
             <div className="flex justify-end">
               <button className="w-10 h-10 rounded-full border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                 <ArrowRight size={18} />
               </button>
             </div>
          </div>

          {/* Card 2: Relationships */}
          <div className="group relative p-8 rounded-3xl bg-[#FBF5F2] hover:bg-[#F5EBE6] transition-colors duration-500 flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-secondary mb-6 shadow-sm">
                 <Heart />
               </div>
               <h3 className="font-serif text-2xl text-foreground mb-2">Relationships</h3>
               <p className="text-muted-foreground">Navigating connection with yourself and others.</p>
            </div>
          </div>

          {/* Card 3: Growth (Tall) */}
          <div className="group relative p-8 rounded-3xl bg-white border border-dashed border-primary/20 hover:border-primary/50 transition-all duration-500 flex flex-col justify-center items-center text-center md:row-span-1">
             <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
               <Sun size={32} />
             </div>
             <h3 className="font-serif text-2xl text-foreground mb-2">Personal Growth</h3>
             <p className="text-muted-foreground text-sm">Unlock your potential and find purpose.</p>
          </div>

          {/* Card 4: Trauma */}
          <div className="group relative p-8 rounded-3xl bg-[#F5F7F6] hover:bg-[#EDF1EF] transition-colors duration-500 md:col-span-2 flex flex-col justify-between">
             <div className="flex items-start gap-6">
               <div className="flex-1">
                 <h3 className="font-serif text-2xl text-foreground mb-3">Heal the Past</h3>
                 <p className="text-muted-foreground">Evidence-based trauma processing to help you move forward with confidence and lightness.</p>
               </div>
               <div className="w-32 h-32 rounded-2xl overflow-hidden opacity-80 group-hover:opacity-100 transition-opacity">
                 <img src="https://picsum.photos/200/200?grayscale" className="w-full h-full object-cover" alt="Stones" />
               </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const MeetThePro = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 relative overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center gap-16">
          
          {/* Image Frame */}
          <div className="w-full md:w-1/2 relative">
            <div className="absolute inset-0 border border-secondary/30 rounded-t-full rounded-b-[12rem] translate-x-4 translate-y-4"></div>
            <div className="w-full aspect-[3/4] rounded-t-full rounded-b-[12rem] overflow-hidden shadow-2xl relative z-10">
               <img 
                 src="https://picsum.photos/600/800?person" 
                 alt="Therapist Portrait" 
                 className="w-full h-full object-cover"
               />
            </div>
            {/* Name Tag */}
            <div className="absolute bottom-12 -right-6 z-20 bg-white p-6 rounded-xl shadow-lg max-w-[200px]">
              <p className="font-serif text-xl text-foreground">Dr. Sarah Jenkins</p>
              <p className="text-xs text-primary uppercase tracking-widest mt-1">Clinical Psychologist</p>
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full md:w-1/2 space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl text-foreground">
              Hi, I'm Sarah. <br/>
              <span className="text-secondary italic text-3xl md:text-4xl">Let's navigate this together.</span>
            </h2>
            <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed">
              <p>
                I believe that therapy shouldn't feel clinical or cold. It should feel like a conversation in a safe living room, grounded in empathy and scientific expertise.
              </p>
              <p>
                With over 10 years of experience in mindfulness-based cognitive therapy, I help individuals and couples find the tools they need not just to survive, but to flourish.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 pt-4">
               <div className="p-4 rounded-2xl bg-secondary/10">
                 <p className="font-serif text-3xl text-secondary">10+</p>
                 <p className="text-sm text-muted-foreground">Years Experience</p>
               </div>
               <div className="p-4 rounded-2xl bg-primary/10">
                 <p className="font-serif text-3xl text-primary">PhD</p>
                 <p className="text-sm text-muted-foreground">Clinical Psychology</p>
               </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Individual Therapy",
      price: "$150",
      period: "per session",
      desc: "One-on-one sessions dedicated to your personal growth and mental well-being.",
      features: ["50-minute sessions", "Personalized plan", "Secure messaging"]
    },
    {
      title: "Couples Counseling",
      price: "$200",
      period: "per session",
      desc: "Navigate conflict and deepen intimacy in a safe, mediated environment.",
      features: ["80-minute sessions", "Conflict resolution", "Communication tools"]
    },
    {
      title: "Mindfulness Workshops",
      price: "$500",
      period: "4-week course",
      desc: "Group sessions focused on stress reduction and meditation techniques.",
      features: ["Weekly group calls", "Guided meditations", "Community support"]
    }
  ];

  return (
    <section id="services" className="py-24 px-6 md:px-12 bg-gradient-to-b from-transparent to-white/50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-foreground mb-4">Therapy Offerings</h2>
          <p className="text-muted-foreground">Simple, transparent pricing for your peace of mind.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group bg-white p-8 rounded-[2rem] shadow-sm border border-transparent hover:border-border hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col"
            >
              <h3 className="font-serif text-2xl text-foreground mb-2">{service.title}</h3>
              <p className="text-muted-foreground text-sm mb-8 h-10">{service.desc}</p>
              
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-serif text-primary">{service.price}</span>
                <span className="text-muted-foreground text-sm">/ {service.period}</span>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="w-4 h-4 text-primary/60" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button className="w-full py-3 rounded-xl border border-primary/20 text-primary font-medium group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Timeline = () => {
  return (
    <section className="py-24 px-6 md:px-12">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-foreground">Your Path to Healing</h2>
        </div>

        <div className="relative flex flex-col md:flex-row justify-between items-center gap-8 md:gap-4">
          {/* Connector Line */}
          <div className="absolute left-1/2 md:left-0 md:top-1/2 w-0.5 h-full md:w-full md:h-0.5 bg-dashed border-t-2 border-l-2 border-primary/20 md:border-l-0 -z-10 transform -translate-x-1/2 md:translate-x-0 md:-translate-y-1/2"></div>

          {[
            { icon: Calendar, title: "Book", desc: "Schedule your initial free 15-min consultation." },
            { icon: MessageCircle, title: "Connect", desc: "We meet virtually or in-person to discuss needs." },
            { icon: Leaf, title: "Heal", desc: "Begin your personalized journey towards peace." }
          ].map((step, i) => (
            <div key={i} className="bg-background p-4 flex flex-col items-center text-center max-w-[250px]">
              <div className="w-20 h-20 rounded-full bg-white border border-primary/20 flex items-center justify-center text-primary mb-6 shadow-lg relative">
                 <step.icon size={32} />
                 <div className="absolute -top-2 -right-2 w-8 h-8 bg-secondary rounded-full flex items-center justify-center text-white text-sm font-serif">
                   {i + 1}
                 </div>
              </div>
              <h3 className="font-serif text-xl text-foreground mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-sm">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BookingSection = () => {
  return (
    <section id="booking" className="py-24 px-6 md:px-12 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
         <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-white rounded-full blur-[100px]"></div>
         <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-secondary rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8">
            <h2 className="font-serif text-5xl md:text-6xl leading-tight">
              Ready to start <br/> your conversation?
            </h2>
            <p className="text-primary-foreground/80 text-lg font-light max-w-md">
              Take the first step towards a calmer, more centered you. The calendar is open for new consultations this week.
            </p>
            <div className="flex gap-4 pt-4">
              <div className="flex items-center gap-3">
                 <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                   <MessageCircle />
                 </div>
                 <div>
                   <p className="text-sm uppercase tracking-wider opacity-70">Email</p>
                   <p className="font-medium">hello@sageandstone.com</p>
                 </div>
              </div>
            </div>
          </div>

          {/* Simulated Cal.com Widget Container */}
          <div className="bg-white rounded-3xl shadow-2xl p-1 md:p-2 rotate-1 hover:rotate-0 transition-transform duration-500">
            <div className="bg-background rounded-[1.4rem] p-6 md:p-8 h-[500px] flex flex-col items-center justify-center text-center border border-border/50">
               <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6">
                 <Calendar size={32} />
               </div>
               <h3 className="font-serif text-2xl text-foreground mb-2">Schedule Consultation</h3>
               <p className="text-muted-foreground mb-8 max-w-xs text-sm">
                 Select a time that works for you. 15 minutes, free of charge.
               </p>
               
               {/* Mock Calendar UI */}
               <div className="w-full max-w-xs grid grid-cols-4 gap-2 opacity-50 mb-6 pointer-events-none">
                  {[...Array(12)].map((_, i) => (
                    <div key={i} className={`h-10 rounded-lg flex items-center justify-center text-xs ${i === 5 ? 'bg-primary text-white' : 'bg-gray-100'}`}>
                       {9 + i}:00
                    </div>
                  ))}
               </div>
               
               <button className="w-full max-w-xs bg-primary text-primary-foreground py-3 rounded-xl font-medium shadow-lg hover:bg-primary/90 transition-colors">
                 Open Calendar
               </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-background pt-20 pb-10 px-6 md:px-12 border-t border-border">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2 text-primary font-serif font-semibold text-xl">
          <Leaf className="w-5 h-5" />
          Sage & Stone
        </div>
        <div className="flex gap-8 text-sm text-muted-foreground">
          <a href="#" className="hover:text-primary transition-colors">Privacy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms</a>
          <a href="#" className="hover:text-primary transition-colors">Instagram</a>
        </div>
        <p className="text-xs text-muted-foreground/60">
          © 2024 Sage & Stone Therapy. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

// Main Page Layout
const LandingPage = () => {
  return (
    <div className="min-h-screen font-sans text-foreground selection:bg-secondary/30">
      <GlobalStyles />
      <Navbar />
      <Hero />
      <TheHook />
      <MeetThePro />
      <Services />
      <Timeline />
      <BookingSection />
      <Footer />
    </div>
  );
};

export default LandingPage;
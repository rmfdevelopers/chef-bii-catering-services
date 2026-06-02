'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Award, 
  ChefHat, 
  UtensilsCrossed, 
  Trophy, 
  Users, 
  GlassWater, 
  Phone, 
  Instagram, 
  Mail, 
  MapPin, 
  CheckCheck, 
  Loader2, 
  ArrowRight, 
  ImageOff,
  Menu,
  X
} from 'lucide-react';

// DESIGN DECISIONS:
// Layout Energy: bold
// Depth Treatment: layered
// Divider Style: D-STAT
// Typography Personality: oversized

// --- Types ---
interface SectionProps {
  isVisible: boolean;
}

// --- Hooks ---
const useScrollReveal = (threshold = 0.15) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
};

// --- Components ---
function SafeImage({ src, alt, fill, width, height, className, priority, fallbackClassName }: {
  src: string; alt: string; fill?: boolean; width?: number; height?: number;
  className?: string; priority?: boolean; fallbackClassName?: string;
}) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-accent border border-white/5 ${fallbackClassName ?? className ?? ''}`}>
        <ImageOff size={28} className="text-white/20" />
      </div>
    );
  }
  return (
    <Image 
      src={src} 
      alt={alt} 
      fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className} 
      priority={priority}
      onError={() => setError(true)} 
    />
  );
}

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'bg-accent/95 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-8'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#hero" className="group">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary flex items-center justify-center font-heading font-black text-xl text-white">B</div>
            <span className="font-heading font-black text-2xl tracking-tighter text-white">CHEF BII</span>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-10">
          {[
            { name: "The Founder", href: "#about" },
            { name: "Menu", href: "#products" },
            { name: "Experience", href: "#features" }
          ].map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-white/70 hover:text-primary transition-colors tracking-widest uppercase">
              {link.name}
            </a>
          ))}
          <a href="#contact" className="bg-primary text-white px-8 py-3 font-bold text-sm tracking-widest uppercase hover:brightness-110 transition-all">
            Book Now
          </a>
        </div>

        <button onClick={() => setMobileOpen(true)} className="md:hidden text-white">
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-accent z-[60] transition-transform duration-500 flex flex-col p-8 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <button onClick={() => setMobileOpen(false)} className="self-end text-white mb-12">
          <X size={32} />
        </button>
        <div className="flex flex-col gap-8">
          {[
            { name: "Home", href: "#hero" },
            { name: "The Founder", href: "#about" },
            { name: "Menu", href: "#products" },
            { name: "Experience", href: "#features" },
            { name: "Inquire", href: "#contact" }
          ].map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setMobileOpen(false)}
              className="text-4xl font-heading font-black text-white hover:text-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>
        <div className="mt-auto pt-12 border-t border-white/10">
          <p className="text-white/40 uppercase tracking-widest text-xs mb-4">Quick Contact</p>
          <p className="text-white font-bold">wa.me/c/2348156902959</p>
        </div>
      </div>
    </nav>
  );
};

const Hero = ({ isVisible }: SectionProps) => {
  return (
    <section id="hero" className="min-h-screen relative flex items-center justify-center bg-accent px-6 overflow-hidden">
      {/* Dynamic Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
      
      {/* Visual Depth Orbs */}
      <div className="absolute top-1/4 -left-20 w-[40rem] h-[40rem] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-[80px] pointer-events-none" />
      
      {/* Decorative Image Mask */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[80vh] opacity-20 max-w-6xl rounded-[4rem] overflow-hidden rotate-2 transition-all duration-1000 ${isVisible ? 'scale-100' : 'scale-90'}`}>
        <SafeImage 
          src="https://images.unsplash.com/photo-1742134517713-63b4455d5f7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" 
          alt="Chef Bii Fine Dining" 
          fill 
          className="object-cover" 
          priority 
        />
      </div>

      <div className="relative z-10 text-center max-w-6xl">
        <p className={`text-primary font-bold tracking-[0.6em] uppercase mb-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100' : 'opacity-0 translate-y-4'}`}>
          The Good Food Catering Company
        </p>
        <h1 className={`font-heading text-[12vw] md:text-[8vw] font-black text-white leading-[0.85] tracking-tighter uppercase italic transition-all duration-1000 ${isVisible ? 'opacity-100 skew-y-0 translate-y-0' : 'opacity-0 skew-y-2 translate-y-20'}`}>
          Elevate Your <br />
          <span className="text-primary">Palate</span>
        </h1>
        <p className={`text-white/50 mt-10 text-xl md:text-2xl max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          Fine dining experiences curated for the discerning few in Lagos, Abuja, and Kwara.
        </p>
        <div className={`flex flex-col sm:flex-row gap-6 justify-center mt-14 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
          <a href="#contact" className="bg-primary text-white px-12 py-5 font-black text-lg tracking-widest uppercase hover:scale-105 transition-all duration-300 shadow-[0_20px_50px_rgba(255,0,0,0.2)]">
            Book Experience
          </a>
          <a href="#products" className="border border-white/20 text-white px-12 py-5 font-bold text-lg tracking-widest uppercase hover:bg-white/5 transition-all duration-300">
            View Menu
          </a>
        </div>
      </div>
    </section>
  );
};

const DividerStats = () => {
  const stats = [
    { number: '3', label: 'Chef Awards' },
    { number: '1k+', label: 'Connoisseurs' },
    { number: '500+', label: 'Luxury Events' }
  ];
  return (
    <div className="bg-primary py-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/20 text-center">
        {stats.map((s, i) => (
          <div key={i} className="px-8 py-8 md:py-4">
            <p className="text-6xl font-black text-white tracking-tight">{s.number}</p>
            <p className="text-white/70 text-sm mt-2 font-bold uppercase tracking-[0.3em]">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const Features = ({ isVisible }: SectionProps) => {
  const features = [
    { title: "Award-Winning Craft", description: "Led by Salawu Abiola Zainab, three-time winner of the Best Chef award (2022, 2023, 2024).", icon: Award },
    { title: "Bespoke Menus", description: "Tailored culinary experiences designed specifically for your event's unique theme and guest list.", icon: ChefHat },
    { title: "Premium Sourcing", description: "We use only the finest local and imported ingredients to ensure unmatched flavor profiles.", icon: UtensilsCrossed }
  ];

  return (
    <section id="features" className="py-32 px-6 bg-accent border-b border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div 
              key={i} 
              style={{ transitionDelay: `${i * 150}ms` }}
              className={`bg-[#0d0d0d] p-10 rounded-3xl border border-white/5 hover:border-primary/50 transition-all duration-500 group ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary transition-all duration-500">
                <f.icon className="text-primary group-hover:text-white transition-colors" size={32} />
              </div>
              <h3 className="font-heading text-3xl font-black text-white mb-4 italic">{f.title}</h3>
              <p className="text-white/40 leading-relaxed text-lg">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = ({ isVisible }: SectionProps) => {
  return (
    <section id="about" className="py-32 px-6 bg-accent overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div className={`relative aspect-[4/5] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
          <div className="absolute -inset-4 border-2 border-primary/20 rotate-3 -z-10" />
          <SafeImage 
            src="https://images.unsplash.com/photo-1742134517660-bf2cc93905a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" 
            alt="Chef Abiola Zainab" 
            fill 
            className="object-cover grayscale hover:grayscale-0 transition-all duration-700" 
          />
          <div className="absolute bottom-10 -right-10 bg-primary p-8 shadow-2xl">
            <p className="text-white font-heading font-black text-3xl tracking-tighter">SINCE 2022</p>
          </div>
        </div>
        
        <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
          <p className="text-primary font-bold tracking-widest uppercase mb-6 flex items-center gap-4">
            <span className="w-12 h-px bg-primary" /> The Visionary
          </p>
          <h2 className="font-heading text-5xl md:text-7xl font-black text-white mb-8 leading-tight uppercase italic">
            Salawu Abiola <span className="text-primary">Zainab</span>
          </h2>
          <div className="space-y-6 text-white/50 text-xl leading-relaxed">
            <p>Chef Bii was founded on the philosophy that food is art. Our founder has dedicated her career to perfecting the balance between traditional heat and modern luxury.</p>
            <p>Her excellence has been recognized with the 'Best Chef' award for three consecutive years (2022-2024), cementing her place as a culinary leader in Nigeria.</p>
          </div>
          <div className="mt-12 flex gap-8">
            <div className="text-center">
              <Trophy className="text-primary mb-2 mx-auto" />
              <p className="text-xs text-white font-bold uppercase tracking-widest">3x Best Chef</p>
            </div>
            <div className="text-center border-l border-white/10 pl-8">
              <Users className="text-primary mb-2 mx-auto" />
              <p className="text-xs text-white font-bold uppercase tracking-widest">Global Standards</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Products = ({ isVisible }: SectionProps) => {
  const products = [
    { name: "Signature Ayamase Platter", description: "Rich, spicy assorted green pepper sauce served with premium ofada rice and proteins.", price: "₦15,000", image: "https://images.unsplash.com/photo-1742134516273-03ec7c4eb0c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" },
    { name: "Cheese Stir Fry Rice", description: "A creamy, savory fusion of premium basmati, melted cheese, and garden-fresh vegetables.", price: "₦12,500", image: "https://images.unsplash.com/photo-1695606452859-bb6ef0ec0b02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" },
    { name: "Chilli Vermicelli Deluxe", description: "Spicy plain vermicelli noodles paired with perfectly charred peri peri baby corn.", price: "₦9,500", image: "https://images.unsplash.com/photo-1742134517713-63b4455d5f7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" },
    { name: "Linguine Pasta Deluxe", description: "Silky linguine tossed in a signature herb-infused sauce with succulent prawns.", price: "₦18,000", image: "https://images.unsplash.com/photo-1672636402078-4b957a572e4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080" }
  ];

  return (
    <section id="products" className="py-32 px-6 bg-accent">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div className="max-w-2xl">
            <h2 className="font-heading text-6xl md:text-8xl font-black text-white leading-none uppercase italic">
              The Menu <br /> <span className="text-primary">Collection</span>
            </h2>
          </div>
          <p className="text-white/40 text-xl hidden md:block max-w-xs text-right italic">Explore our most requested luxury dishes, sharp delivery nationwide.</p>
        </div>

        <div className="space-y-32">
          {products.map((p, i) => (
            <div 
              key={i} 
              className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-16 md:gap-24 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
            >
              <div className="w-full md:w-1/2 relative group">
                <div className="aspect-[4/3] relative rounded-3xl overflow-hidden shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]">
                  <SafeImage src={p.image} alt={p.name} fill className="object-cover" />
                  <div className="absolute inset-0 bg-accent/20 group-hover:bg-transparent transition-all duration-500" />
                </div>
                <div className={`absolute -bottom-10 ${i % 2 === 0 ? '-right-10' : '-left-10'} w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10`} />
              </div>
              
              <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'text-left' : 'md:text-right'}`}>
                <span className="text-primary font-black text-lg tracking-[0.4em] uppercase mb-4 block">Selection 0{i + 1}</span>
                <h3 className="font-heading text-4xl md:text-6xl font-black text-white mb-6 leading-tight italic">{p.name}</h3>
                <p className="text-white/40 text-xl leading-relaxed mb-10 max-w-lg">{p.description}</p>
                <div className="flex items-center gap-8 justify-start md:justify-end">
                  <span className="text-4xl font-black text-white">{p.price}</span>
                  <a href="#contact" className="bg-white text-accent px-10 py-4 font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all">Order Now</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = ({ isVisible }: SectionProps) => {
  const imgs = [
    "https://images.unsplash.com/photo-1742134517713-63b4455d5f7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1742134516273-03ec7c4eb0c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1742134517660-bf2cc93905a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    "https://images.unsplash.com/photo-1672636402078-4b957a572e4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
  ];
  return (
    <section className="py-20 bg-[#0a0a0a]">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
        {imgs.map((src, i) => (
          <div key={i} className={`relative aspect-square overflow-hidden transition-all duration-1000 ease-out ${isVisible ? 'max-w-full opacity-100' : 'max-w-0 opacity-0'}`} style={{ transitionDelay: `${i * 200}ms` }}>
            <SafeImage src={src} alt="Gallery item" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700" />
          </div>
        ))}
      </div>
    </section>
  );
};

const Testimonials = ({ isVisible }: SectionProps) => {
  const reviews = [
    { name: "Adeola Balogun", text: "The Ayamase was life-changing. I've never had catering this refined in Lagos.", role: "Wedding Client" },
    { name: "Dr. Tunde Alabi", text: "Professional, punctual, and the food tastes even better than it looks.", role: "Corporate Gala Host" },
    { name: "Fatima Hassan", text: "Chef Bii's cheese stir fry rice is a masterpiece. Truly premium service.", role: "Private Dinner Client" }
  ];

  return (
    <section className="py-32 px-6 bg-accent relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <h2 className="font-heading text-5xl md:text-7xl font-black text-white text-center mb-20 italic">The Connoisseurs' <span className="text-primary">Verdict</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <div 
              key={i} 
              style={{ transitionDelay: `${i * 150}ms` }}
              className={`bg-white/5 p-12 rounded-[2rem] border border-white/5 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-12 blur-sm'}`}
            >
              <div className="flex gap-1 mb-8">
                {[1, 2, 3, 4, 5].map(n => <div key={n} className="w-2 h-2 rounded-full bg-primary" />)}
              </div>
              <p className="text-white/80 text-xl leading-relaxed italic mb-10">&ldquo;{r.text}&rdquo;</p>
              <div className="flex items-center gap-4 pt-8 border-t border-white/10">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center font-black text-white text-lg">
                  {r.name.charAt(0)}
                </div>
                <div>
                  <p className="font-black text-white uppercase text-sm tracking-widest">{r.name}</p>
                  <p className="text-white/40 text-xs uppercase tracking-tighter">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = ({ isVisible }: SectionProps) => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  return (
    <section id="contact" className="py-32 px-6 bg-accent relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 -skew-x-12 translate-x-20 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10 grid md:grid-cols-2 gap-20 items-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
          <h2 className="font-heading text-7xl md:text-9xl font-black text-white leading-none mb-10 italic">Reserve Your <span className="text-primary">Date</span></h2>
          <div className="space-y-8">
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-primary transition-all">
                <Phone className="text-primary group-hover:text-white" />
              </div>
              <div>
                <p className="text-white/40 text-xs uppercase tracking-[0.3em] font-bold">WhatsApp</p>
                <p className="text-white font-black text-lg">wa.me/c/2348156902959</p>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-primary transition-all">
                <Instagram className="text-primary group-hover:text-white" />
              </div>
              <div>
                <p className="text-white/40 text-xs uppercase tracking-[0.3em] font-bold">Instagram</p>
                <p className="text-white font-black text-lg">@chefbiicateringservices</p>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-primary transition-all">
                <MapPin className="text-primary group-hover:text-white" />
              </div>
              <div>
                <p className="text-white/40 text-xs uppercase tracking-[0.3em] font-bold">Regions</p>
                <p className="text-white font-black text-lg">Lagos, Abuja & Kwara</p>
              </div>
            </div>
          </div>
        </div>

        <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          {sent ? (
            <div className="bg-[#0d0d0d] p-12 rounded-[3rem] border border-white/10 text-center animate-scaleIn">
              <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mb-8 mx-auto border border-primary/40">
                <CheckCheck size={48} className="text-primary" />
              </div>
              <h3 className="font-heading text-4xl font-black text-white mb-4 italic">Message Received</h3>
              <p className="text-white/60 text-lg leading-relaxed">Thank you. Our luxury concierge team will respond shortly to curate your experience.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-[#0d0d0d] p-10 md:p-14 rounded-[3rem] border border-white/10 shadow-2xl relative">
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 blur-[80px] rounded-full pointer-events-none" />
              <div className="relative z-10 space-y-6">
                <h3 className="font-heading text-3xl font-black text-white mb-8 italic">Event Inquiry</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="Full Name"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/30 outline-none focus:border-primary transition-all"
                    onChange={e => setForm({...form, name: e.target.value})}
                  />
                  <input
                    type="text"
                    placeholder="Phone"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/30 outline-none focus:border-primary transition-all"
                    onChange={e => setForm({...form, phone: e.target.value})}
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/30 outline-none focus:border-primary transition-all"
                  onChange={e => setForm({...form, email: e.target.value})}
                />
                <textarea
                  rows={4}
                  placeholder="Tell us about your luxury event..."
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder-white/30 outline-none focus:border-primary transition-all resize-none"
                  onChange={e => setForm({...form, message: e.target.value})}
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-white py-6 rounded-2xl font-black text-lg tracking-[0.2em] uppercase hover:brightness-110 transition-all flex justify-center items-center gap-3 group"
                >
                  {loading ? <Loader2 className="animate-spin" /> : <>Send Inquiry <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" /></>}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-accent border-t border-white/5 pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-primary flex items-center justify-center font-heading font-black text-2xl text-white">B</div>
              <span className="font-heading font-black text-3xl tracking-tighter text-white">CHEF BII</span>
            </div>
            <p className="text-white/40 text-xl leading-relaxed max-w-sm italic">
              Exquisite fine dining catering specializing in luxury Nigerian and continental fusion.
            </p>
          </div>
          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8">Navigation</h4>
            <div className="flex flex-col gap-4 text-white/50 font-bold uppercase tracking-tighter text-sm">
              <a href="#about" className="hover:text-primary transition-colors">The Founder</a>
              <a href="#products" className="hover:text-primary transition-colors">The Menu</a>
              <a href="#features" className="hover:text-primary transition-colors">Experience</a>
              <a href="#contact" className="hover:text-primary transition-colors">Booking</a>
            </div>
          </div>
          <div>
            <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8">Headquarters</h4>
            <p className="text-white/50 font-bold uppercase tracking-tighter text-sm leading-relaxed">
              Lagos, Nigeria<br />
              Abuja & Kwara States<br />
              Open Mon — Sat
            </p>
          </div>
        </div>
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-xs font-mono tracking-widest uppercase">
            © {new Date().getFullYear()} Chef Bii Catering Services. Sharp delivery nationwide.
          </p>
          <div className="flex gap-8">
            <a href="https://wa.me/c/2348156902959" target="_blank" className="text-white/20 hover:text-primary transition-colors">
              <Phone size={20} />
            </a>
            <a href="https://instagram.com/@chefbiicateringservices" target="_blank" className="text-white/20 hover:text-primary transition-colors">
              <Instagram size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function Page() {
  const heroReveal = useScrollReveal();
  const featuresReveal = useScrollReveal();
  const aboutReveal = useScrollReveal();
  const productsReveal = useScrollReveal();
  const galleryReveal = useScrollReveal();
  const testimonialsReveal = useScrollReveal();
  const contactReveal = useScrollReveal();

  return (
    <main className="bg-accent overflow-x-hidden">
      <Navbar />
      
      <section ref={heroReveal.ref}><Hero isVisible={heroReveal.isVisible} /></section>
      
      <DividerStats />
      
      <section ref={featuresReveal.ref}><Features isVisible={featuresReveal.isVisible} /></section>
      
      <section ref={aboutReveal.ref}><About isVisible={aboutReveal.isVisible} /></section>
      
      <div className="py-16 flex items-center gap-8 px-8 max-w-6xl mx-auto">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <span className="text-primary font-bold text-xs tracking-[0.4em] uppercase whitespace-nowrap opacity-70 italic">
          Signature Craft
        </span>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      </div>

      <section ref={productsReveal.ref}><Products isVisible={productsReveal.isVisible} /></section>
      
      <section ref={galleryReveal.ref}><Gallery isVisible={galleryReveal.isVisible} /></section>
      
      <section ref={testimonialsReveal.ref}><Testimonials isVisible={testimonialsReveal.isVisible} /></section>
      
      <section ref={contactReveal.ref}><Contact isVisible={contactReveal.isVisible} /></section>
      
      <Footer />
    </main>
  );
}
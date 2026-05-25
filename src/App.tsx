/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  ArrowDownRight, 
  Ruler, 
  MousePointer2, 
  ArrowRight, 
  Building2, 
  Calendar, 
  Instagram, 
  ArrowRightCircle,
  Menu,
  X,
  Phone,
  MapPin,
  Clock,
  Compass,
  HardHat,
  Briefcase,
  Star,
  CheckCircle2,
  Send
} from 'lucide-react';
import { useState, useRef } from 'react';

// --- Components ---

const GrainTexture = () => (
  <div 
    className="fixed inset-0 pointer-events-none z-50 opacity-[0.03]" 
    style={{ 
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
    }} 
  />
);

const ArchitecturalGrid = () => (
  <div className="fixed inset-0 pointer-events-none z-0 flex justify-between px-6 md:px-24 opacity-30">
    <div className="w-px h-full bg-line" />
    <div className="w-px h-full bg-line hidden md:block" />
    <div className="w-px h-full bg-line hidden md:block" />
    <div className="w-px h-full bg-line" />
  </div>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-40 bg-base/80 backdrop-blur-md border-b border-line h-20 flex items-center justify-between px-6 md:px-24 transition-all duration-500">
      <div className="flex items-center gap-4">
        <a href="#" className="text-txt-primary hover:opacity-70 transition-opacity text-xl md:text-2xl font-bold tracking-tighter">
          lat <span className="font-light italic">Builders</span>
        </a>
      </div>
      
      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-12 font-mono text-[10px] tracking-widest uppercase">
        <a href="#services" className="text-txt-secondary hover:text-accent transition-colors">Services</a>
        <a href="#gallery" className="text-txt-secondary hover:text-accent transition-colors">Gallery</a>
        <a href="#testimonials" className="text-txt-secondary hover:text-accent transition-colors">Client Voices</a>
        <a href="#appointment" className="px-4 py-2 border border-txt-primary hover:bg-txt-primary hover:text-white transition-all duration-300">
          Book Appointment
        </a>
      </div>

      {/* Mobile Toggle */}
      <button 
        className="md:hidden text-txt-primary"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-20 left-0 w-full bg-base border-b border-line p-6 flex flex-col gap-6 md:hidden font-mono text-[10px] tracking-widest uppercase"
        >
          <a href="#services" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#gallery" onClick={() => setIsOpen(false)}>Gallery</a>
          <a href="#testimonials" onClick={() => setIsOpen(false)}>Client Voices</a>
          <a href="#appointment" onClick={() => setIsOpen(false)}>Inquire</a>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <header className="relative pt-32 pb-20 px-6 md:px-24 min-h-screen flex flex-col justify-center overflow-hidden">
      <div className="max-w-[1600px] mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center relative z-10">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="order-2 lg:order-1 space-y-8"
        >
          <div className="font-mono text-xs text-accent flex items-center gap-3">
             <span className="w-8 h-px bg-accent"></span>
             ARCHITECTURAL ENGINEERING / INTERIOR / VASTU
          </div>
          
          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl leading-[0.9] text-txt-primary tracking-tight">
            Planning <br />
            <span className="italic font-light text-txt-secondary text-[0.8em]">the Future</span> <br />
            of Spaces.
          </h1>

          <p className="text-lg md:text-xl text-txt-secondary font-light max-w-md leading-relaxed">
            From technical civil engineering to mindful Vastu consultancy, we bridge the gap between structure and soul in Rewa, MP.
          </p>

          <div className="pt-8 flex flex-col md:flex-row items-start md:items-center gap-8">
             <a href="#gallery" className="flex items-center gap-4 group cursor-pointer">
                <div className="w-12 h-12 rounded-full border border-line flex items-center justify-center group-hover:bg-txt-primary group-hover:text-white transition-all duration-300">
                  <ArrowDownRight size={20} />
                </div>
                <span className="font-mono text-xs uppercase tracking-widest">View Portfolio</span>
             </a>
             <div className="flex items-center gap-2 text-txt-secondary">
               <Phone size={14} className="text-accent" />
               <span className="font-mono text-xs">088396 77837</span>
             </div>
          </div>
        </motion.div>

        {/* 3D Composition Area */}
        <div className="order-1 lg:order-2 perspective-container h-[50vh] md:h-[600px] w-full flex items-center justify-center relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotateY: 20 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative w-64 md:w-80 h-80 md:h-96 preserve-3d animate-float-slow"
          >
            {/* Back Plane (Drafting) */}
            <div className="absolute inset-0 bg-white shadow-xl transform -translate-z-12 rotate-y-12 border border-line p-2 opacity-90 transition-transform duration-700">
              <div 
                className="w-full h-full bg-cover bg-center grayscale opacity-80" 
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1503387762-592ccb295965?q=80&w=2000&auto=format&fit=crop")' }}
              />
            </div>

            {/* Main Plane (Modern Interior) */}
            <div className="absolute inset-0 bg-white shadow-2xl transform translate-x-8 translate-y-8 translate-z-5 -rotate-y-1 overflow-hidden border-4 border-white transition-transform duration-700">
               <div 
                className="w-full h-full bg-cover bg-center" 
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop")' }}
               />
               <div className="absolute inset-0 bg-black/5" />
            </div>

            {/* Detail Element */}
            <div className="absolute -bottom-12 -left-12 w-40 h-48 bg-white shadow-lg transform translate-z-16 rotate-x-3 p-4 flex flex-col justify-between animate-float-delayed">
               <div className="font-mono text-[10px] text-txt-muted uppercase">Blueprint</div>
               <div 
                className="w-full h-24 bg-cover bg-center" 
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?q=80&w=2000&auto=format&fit=crop")' }}
               />
               <div className="flex justify-between items-end border-t border-line pt-2">
                 <span className="font-display italic text-lg text-accent">Tech</span>
                 <span className="font-mono text-[8px]">001</span>
               </div>
            </div>

            <div className="absolute -top-20 -right-20 w-64 h-64 border border-accent/20 rounded-full transform -translate-z-24 animate-spin-slow pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </header>
  );
};

const ServicesAction = () => {
  const services = [
    { title: "Vastu Consultant", icon: Compass, text: "Harmonizing spaces with ancient energy principles for prosperity." },
    { title: "Architectural Engineering", icon: Building2, text: "Structural integrity meets aesthetic brilliance in every design." },
    { title: "Project Management", icon: Briefcase, text: "End-to-end oversight ensuring timelines and quality are never compromised." },
    { title: "Civil Engineering", icon: HardHat, text: "Expert consulting on infrastructure, foundations, and urban layouts." },
    { title: "Construction Company", icon: Ruler, text: "From groundbreaking to final finish, we build lasting monuments." },
    { title: "Environmental Engineering", icon: CheckCircle2, text: "Sustainable practices integrated into the core of your project." }
  ];

  return (
    <section id="services" className="py-32 px-6 md:px-24 bg-panel border-y border-line">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16">
          <div className="md:col-span-4 sticky top-32 h-fit">
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               className="flex items-center gap-2 mb-6"
             >
                <HardHat className="text-accent h-6 w-6" />
                <h2 className="font-mono text-xs text-accent tracking-widest uppercase">Expertise</h2>
             </motion.div>
             <h3 className="font-display text-4xl text-txt-primary leading-none">
               Comprehensive <br /> Engineering Solutions.
             </h3>
          </div>
          
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-8 border border-line bg-base transition-all hover:border-accent group"
              >
                 <service.icon className="h-8 w-8 text-accent mb-6 group-hover:scale-110 transition-transform" />
                 <h4 className="font-display text-2xl text-txt-primary mb-3">{service.title}</h4>
                 <p className="text-sm text-txt-secondary font-light leading-relaxed">
                   {service.text}
                 </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const projects = [
    { title: 'Commercial Plaza', location: 'Rewa Core', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop' },
    { title: 'Modern Villa', location: 'Nehru Nagar', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop' },
    { title: 'Urban Complex', location: 'MP Center', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop' },
    { title: 'Interior Studio', location: 'Rewa West', image: 'https://images.unsplash.com/photo-1534349762230-e0cadf78f5db?q=80&w=2070&auto=format&fit=crop' }
  ];

  return (
    <section id="gallery" className="py-32 bg-base overflow-hidden">
      <div className="px-6 md:px-24 mb-16 flex flex-col md:flex-row justify-between items-end">
         <h2 className="font-display text-6xl text-txt-primary tracking-tight">
          Visual <span className="italic text-accent">Archive</span>
         </h2>
         <div className="flex items-center gap-2 font-mono text-xs text-txt-muted uppercase mt-4 md:mt-0">
           <MousePointer2 className="h-4 w-4" />
           Explore
         </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex overflow-x-auto gap-8 px-6 md:px-24 pb-12 snap-x snap-mandatory scrollbar-hide w-full"
      >
        {projects.map((project, idx) => (
          <motion.div 
            key={idx}
            className="snap-center shrink-0 w-[85vw] md:w-[600px] h-[60vh] relative group overflow-hidden"
          >
            <img 
              src={project.image} 
              className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105" 
              alt={project.title} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-40 group-hover:opacity-60 transition-opacity" />
            <div className="absolute bottom-0 left-0 w-full p-8 translate-y-4 group-hover:translate-y-0 transition-all">
              <div className="border-t border-white/20 pt-4">
                <p className="font-mono text-[10px] text-white/60 uppercase">{project.location}</p>
                <h3 className="font-display text-3xl text-white mt-1 italic">{project.title}</h3>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Rahul S.", role: "Rewa Resident", text: "lat Builders changed how I see my living space. The Vastu integration brought so much peace." },
    { name: "Suman K.", role: "Developer", text: "Technical precision in soil testing and foundation planning saved us lakhs in potential rework." },
    { name: "Amit P.", role: "Business Owner", text: "A truly professional construction company. Timely delivery and exceptional finish." }
  ];

  return (
    <section id="testimonials" className="py-24 px-6 md:px-24 bg-panel">
      <div className="max-w-[1600px] mx-auto">
        <h2 className="font-display text-4xl text-txt-primary mb-16 text-center">Client Testimonials</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="p-8 border border-line bg-base relative"
            >
              <Star className="text-accent h-5 w-5 mb-6 fill-accent" />
              <p className="text-txt-secondary italic font-light mb-8 leading-relaxed">"{rev.text}"</p>
              <div>
                <p className="font-bold text-txt-primary">{rev.name}</p>
                <p className="font-mono text-[10px] text-txt-muted uppercase">{rev.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Appointment = () => {
  return (
    <section id="appointment" className="py-32 px-6 md:px-24 bg-base relative overflow-hidden">
      <div className="max-w-[1000px] mx-auto glass-card p-12 md:p-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="font-display text-5xl text-txt-primary mb-6">Let's <span className="italic text-accent">Design.</span></h2>
            <p className="text-txt-secondary font-light mb-8">Ready to start your journey? Book a technical consultation with Rewa's finest planners.</p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Phone className="text-accent h-5 w-5" />
                <span className="font-mono text-sm">088396 77837</span>
              </div>
              <div className="flex items-center gap-4">
                <MapPin className="text-accent h-5 w-5" />
                <span className="font-mono text-sm leading-tight text-txt-secondary">Nehru Nagar, Rewa, MP 486001</span>
              </div>
            </div>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="font-mono text-[10px] uppercase text-txt-muted">Full Name</label>
              <input type="text" className="w-full bg-transparent border-b border-line py-2 outline-none focus:border-accent transition-colors" placeholder="John Doe" />
            </div>
            <div className="space-y-2">
              <label className="font-mono text-[10px] uppercase text-txt-muted">Service Required</label>
              <select className="w-full bg-transparent border-b border-line py-2 outline-none focus:border-accent transition-colors">
                <option>Architectural Engineering</option>
                <option>Vastu Consultation</option>
                <option>Interior Design</option>
                <option>Project Management</option>
              </select>
            </div>
            <button className="w-full h-14 bg-txt-primary text-white font-mono text-xs uppercase tracking-widest flex items-center justify-center gap-4 hover:bg-accent transition-colors">
               Submit Request <Send size={14} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="py-20 px-6 md:px-24 bg-txt-primary text-base relative overflow-hidden">
      <div className="max-w-[1600px] mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-20">
          <div className="max-w-md">
            <h2 className="font-display text-5xl text-white mb-8 tracking-tighter">lat <span className="italic opacity-50">Builders</span></h2>
            <div className="flex items-start gap-4 mb-4">
              <MapPin className="text-accent h-5 w-5 mt-1" />
              <p className="text-white/60 font-light leading-relaxed">Nehru Nagar, Rewa, Madhya Pradesh 486001</p>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="text-accent h-5 w-5" />
              <p className="text-white/60">088396 77837</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
            <div>
              <p className="font-mono text-[10px] text-white/40 uppercase mb-4 tracking-widest">Operating Hours</p>
              <div className="space-y-2 text-white/60 font-mono text-[11px]">
                <p className="flex justify-between gap-8"><span>Sun - Mon:</span> <span>8:00 AM – 9:00 PM</span></p>
                <p className="flex justify-between gap-8"><span className="text-accent">Tue:</span> <span>10:00 AM – 2:00 PM</span></p>
                <p className="flex justify-between gap-8"><span>Wed - Sat:</span> <span>8:00 AM – 9:00 PM</span></p>
              </div>
            </div>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-txt-primary transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-txt-primary transition-all">
                <ArrowRightCircle size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center border-t border-white/5 pt-8 gap-4">
           <p className="font-mono text-[9px] text-white/30 uppercase tracking-[0.2em]">© 2026 LAT BUILDERS. EXCELLENCE IN ENGINEERING.</p>
           <a href="#appointment" className="text-white/50 hover:text-white transition-colors text-[9px] font-mono uppercase">Request Quote</a>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="relative selection:bg-accent selection:text-white">
      <GrainTexture />
      <ArchitecturalGrid />
      <Navbar />
      <Hero />
      <ServicesAction />
      <Gallery />
      <Testimonials />
      <Appointment />
      <Footer />
    </div>
  );
}

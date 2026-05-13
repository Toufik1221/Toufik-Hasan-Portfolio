/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Briefcase, 
  Search, 
  Target, 
  TrendingUp, 
  Layout, 
  Layers, 
  ArrowRight, 
  Menu, 
  X, 
  Mail, 
  MessageCircle, 
  Facebook,
  ChevronRight,
  CheckCircle2,
  ExternalLink,
  BarChart3,
  PieChart as PieIcon,
  Globe,
  Zap,
  Activity
} from 'lucide-react';

// --- Mock Data for Visuals ---

const growthData = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 700 },
  { name: 'Jun', value: 1100 },
  { name: 'Jul', value: 1300 },
];

const seoData = [
  { name: 'Direct', value: 30, color: '#3b82f6' },
  { name: 'Organic', value: 55, color: '#14b8a6' },
  { name: 'Social', value: 15, color: '#6366f1' },
];

// --- Sub-components for Visuals (Rugged Stability Version) ---

const SimpleAreaChart = () => (
  <div className="h-32 w-full bg-slate-100 rounded-xl p-2 flex items-end gap-1">
    {[40, 30, 60, 80, 70, 90, 100].map((h, i) => (
      <div 
        key={i} 
        style={{ height: `${h}%` }} 
        className="flex-1 bg-primary-200 rounded-t-[2px]"
      />
    ))}
  </div>
);

const MarketingPerformanceVisual = () => (
  <div className="grid grid-cols-2 gap-3">
    <div className="bg-slate-100 p-3 rounded-xl">
      <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Conversion</p>
      <div className="flex items-end gap-1">
        <span className="text-lg font-bold text-slate-900">4.8%</span>
        <span className="text-[10px] text-teal-600 font-bold mb-0.5">+12%</span>
      </div>
    </div>
    <div className="bg-slate-100 p-3 rounded-xl">
      <p className="text-[10px] font-bold text-slate-500 uppercase mb-1">Reach</p>
      <div className="flex items-end gap-1">
        <span className="text-lg font-bold text-slate-900">85K</span>
        <span className="text-[10px] text-teal-600 font-bold mb-0.5">+24%</span>
      </div>
    </div>
  </div>
);

const SEOAnalyticsVisual = () => (
  <div className="flex flex-col gap-3">
    <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase">
      <span>Keyword Rankings</span>
      <span className="text-primary-500">Top 3</span>
    </div>
    <div className="space-y-3">
      {[
        { label: "Business Strategy", width: "90%", color: "bg-primary-500" },
        { label: "SEO Services", width: "75%", color: "bg-teal-500" },
        { label: "Digital Growth", width: "60%", color: "bg-indigo-500" },
      ].map((item, i) => (
        <div key={i} className="space-y-1">
          <div className="flex justify-between text-[9px] text-slate-400 font-bold uppercase">
            <span>{item.label}</span>
          </div>
          <div className="h-2 w-full bg-slate-800 rounded-full flex items-center">
            <div 
              style={{ width: item.width }}
              className={`h-full ${item.color} rounded-full`}
            />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const FunnelVisual = () => (
  <div className="space-y-4">
    <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase">
      <span>Conversion Funnel</span>
      <span className="text-teal-400">8.4%</span>
    </div>
    <div className="space-y-2">
      {[
        { label: "Awareness", val: "100%", color: "bg-primary-900", text: "text-white" },
        { label: "Consideration", val: "65%", color: "bg-primary-800", text: "text-white" },
        { label: "Conversion", val: "25%", color: "bg-primary-600", text: "text-white" },
      ].map((step, i) => (
        <div key={i} className="h-10 w-full bg-slate-800 rounded-lg overflow-hidden flex items-center">
          <div 
            style={{ width: step.val }}
            className={`h-full ${step.color} flex items-center px-4`}
          >
            <span className={`text-[10px] font-bold ${step.text} uppercase`}>{step.label}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const CampaignROIVisual = () => (
  <div className="grid grid-cols-3 gap-2">
    {[
      { label: "ROAS", val: "4.2x", sub: "+0.8", icon: Target },
      { label: "CPA", val: "$12.4", sub: "-15%", icon: Zap },
      { label: "LTV", val: "$840", sub: "+$120", icon: TrendingUp },
    ].map((stat, i) => (
      <div key={i} className="bg-slate-800 p-2 rounded-xl border border-slate-700">
        <div className="w-5 h-5 rounded bg-slate-700 flex items-center justify-center mb-1">
          <stat.icon size={10} className="text-teal-400" />
        </div>
        <p className="text-[7px] font-bold text-slate-500 uppercase mb-0.5">{stat.label}</p>
        <p className="text-xs font-bold text-white tracking-tight">{stat.val}</p>
      </div>
    ))}
  </div>
);

const StrategyVisual = () => (
  <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-200">
    {[
      { icon: Search, label: "Audit" },
      { icon: Target, label: "Strategy" },
      { icon: Zap, label: "Execute" },
      { icon: Activity, label: "Optimize" },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center gap-1">
        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center border border-slate-200">
          <item.icon size={14} className="text-primary-600" />
        </div>
        <span className="text-[7px] font-bold uppercase tracking-tight text-slate-400">{item.label}</span>
      </div>
    ))}
  </div>
);

const StrategyVisualDark = () => (
  <div className="flex items-center justify-between mt-6 pt-6 border-t border-slate-800">
    {[
      { icon: Search, label: "Audit" },
      { icon: Target, label: "Strategy" },
      { icon: Zap, label: "Execute" },
      { icon: Activity, label: "Optimize" },
    ].map((item, i) => (
      <div key={i} className="flex flex-col items-center gap-1">
        <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center border border-slate-700">
          <item.icon size={14} className="text-teal-400" />
        </div>
        <span className="text-[7px] font-bold uppercase tracking-tight text-slate-500">{item.label}</span>
      </div>
    ))}
  </div>
);

// --- Global Components ---

const PortfolioShowcase = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-6">
      <div 
        className="md:col-span-12 bg-white border border-slate-200 rounded-[2rem] p-8 md:p-10"
      >
        <div className="flex flex-col md:flex-row justify-between md:items-center mb-10 gap-6">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-600 mb-2 block">System Results</span>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Campaign Performance & ROI</h2>
            <p className="text-slate-500 text-sm max-w-xl leading-relaxed">
              Real-world marketing reports demonstrating sustainable growth through structured strategy and SEO.
            </p>
          </div>
          <div className="flex gap-4">
             <div className="bg-slate-100 px-4 py-2 rounded-xl border border-slate-200">
                <p className="text-[10px] font-bold text-slate-500 uppercase">Avg. Growth</p>
                <p className="text-lg font-bold text-teal-600">+142%</p>
             </div>
             <div className="bg-slate-100 px-4 py-2 rounded-xl border border-slate-200">
                <p className="text-[10px] font-bold text-slate-500 uppercase">Retention</p>
                <p className="text-lg font-bold text-primary-600">89%</p>
             </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          <div className="space-y-6 lg:col-span-1">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest flex items-center gap-2">
              <Globe size={14} className="text-primary-500" /> Audience Insights
            </h4>
            <div className="space-y-4">
              {[
                { label: "Search Engine", value: "65%", color: "bg-teal-600" },
                { label: "Direct Traffic", value: "20%", color: "bg-primary-600" },
                { label: "Social", value: "15%", color: "bg-indigo-600" },
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-xs font-bold text-slate-600">{item.label}</span>
                    <span className="text-xs font-bold text-slate-900">{item.value}</span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      style={{ width: item.value }}
                      className={`h-full ${item.color} rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 bg-slate-50 rounded-3xl p-6 border border-slate-200">
            <div className="flex justify-between items-center mb-6">
               <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest">Growth Forecast</h4>
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-primary-600" />
                 <span className="text-[10px] font-bold text-slate-500 uppercase">Organic Traffic</span>
               </div>
            </div>
            
            <div className="h-48 w-full mb-8 flex items-end justify-between gap-1 md:gap-2 px-2 border-b border-slate-200">
               {[30, 45, 40, 65, 75, 95, 100].map((v, i) => (
                 <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                    <div 
                      style={{ height: `${v}%` }}
                      className="w-full bg-primary-600 rounded-t-sm"
                    />
                 </div>
               ))}
            </div>

            <div className="bg-slate-900 p-4 rounded-2xl">
              <p className="text-[9px] font-bold text-slate-500 uppercase mb-3 text-center tracking-widest">Campaign ROI Analytics</p>
              <CampaignROIVisual />
            </div>
          </div>

          <div className="lg:col-span-1 bg-slate-900 rounded-3xl p-6 border border-slate-800">
             <h4 className="text-xs font-bold text-teal-400 uppercase tracking-widest mb-6">Strategy Funnel</h4>
             <FunnelVisual />
             <div className="mt-6 pt-6 border-t border-slate-800 text-center">
                <span className="text-2xl font-bold text-teal-400">92%</span>
                <span className="text-[9px] text-slate-500 font-bold uppercase block mt-1">Health Score</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Experience', href: '#experience' },
    { name: 'Approach', href: '#approach' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 ${isScrolled ? 'bg-white border-b border-slate-200 py-2' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-xl font-display font-bold tracking-tight text-slate-900">
          Toufic<span className="text-primary-600">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            className="px-5 py-2 bg-slate-900 text-white rounded-full text-sm font-medium hover:bg-slate-800 transition-colors"
          >
            Work with me
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-slate-600"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div 
          className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
        >
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-slate-800"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center py-3 bg-primary-600 text-white rounded-xl font-medium"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

const SectionHeading = ({ children, badge, alignment = 'center' }: { children: React.ReactNode, badge?: string, alignment?: 'center' | 'left' }) => (
  <div className={`mb-12 ${alignment === 'center' ? 'text-center' : 'text-left'}`}>
    {badge && (
      <span className="inline-block px-3 py-1 bg-primary-50 text-primary-600 text-[10px] font-bold uppercase tracking-wider rounded-full mb-3">
        {badge}
      </span>
    )}
    <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{children}</h2>
    <div className={`h-1 w-20 bg-primary-600 rounded-full ${alignment === 'center' ? 'mx-auto' : ''}`} />
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-12 overflow-x-hidden w-full relative">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 pt-24 md:pt-32 flex flex-col gap-6">
        
        {/* TOP ROW: Hero, Profile & Quick Contact */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div 
            className="md:col-span-6 bg-white border border-slate-200 rounded-3xl p-8 md:p-10 flex flex-col justify-center relative"
          >
            <div className="flex items-center gap-3 mb-6 relative z-10">
              <div className="w-2.5 h-2.5 rounded-full bg-teal-500"></div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">Strategic Consultation Available</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight mb-4 relative z-10 leading-tight">
              Toufic <span className="text-primary-600">Hasan</span>
            </h1>
            
            <div className="flex flex-wrap gap-x-3 gap-y-1 text-primary-700 font-semibold mb-6 items-center relative z-10 text-sm md:text-base">
              <span>Strategist</span>
              <span className="text-slate-300">|</span>
              <span>SEO Expert</span>
              <span className="text-slate-300">|</span>
              <span>Digital Growth</span>
            </div>
            
            <p className="text-slate-500 max-w-2xl text-base leading-relaxed relative z-10">
              Transforming businesses through structured marketing systems and data-driven SEO strategies.
            </p>

            <div className="mt-8 flex gap-4 relative z-10">
               <a href="#experience" className="text-sm font-bold text-slate-900 flex items-center gap-2 hover:translate-x-1 transition-all">
                View Experience <ArrowRight size={16} className="text-primary-600" />
               </a>
            </div>
          </div>

          {/* Marketing Authority Block */}
          <div 
            className="md:col-span-3 h-64 md:h-auto bg-slate-900 rounded-3xl relative p-8 flex flex-col justify-end"
          >
            <div className="absolute inset-x-8 top-12 bottom-24 flex items-end justify-between gap-1">
               {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                 <div 
                   key={i}
                   style={{ height: `${h}%` }}
                   className="flex-1 bg-primary-600 rounded-sm"
                 />
               ))}
            </div>

            <div className="relative z-10">
              <p className="text-teal-400 font-bold uppercase tracking-[0.2em] text-[10px] mb-2">Market Authority</p>
              <h3 className="text-white font-bold text-lg leading-tight">Digital Presence Optimized</h3>
            </div>
          </div>

          <div 
            className="md:col-span-3 bg-slate-900 text-white rounded-3xl p-8 flex flex-col justify-between border border-slate-800 relative"
          >
            <div>
              <p className="text-xs text-slate-400 uppercase tracking-widest mb-6 font-bold">Connect</p>
              <div className="flex flex-col gap-2">
                <a href="https://wa.me/8801325450948" target="_blank" rel="noopener noreferrer" className="bg-slate-800 border border-slate-700 px-4 py-3 rounded-xl flex justify-between items-center text-white">
                  <div className="flex items-center gap-3">
                    <MessageCircle size={16} className="text-teal-400" />
                    <span className="text-xs font-medium">WhatsApp</span>
                  </div>
                </a>
                <a href="mailto:toufik1hasan@gmail.com" className="bg-slate-800 border border-slate-700 px-4 py-3 rounded-xl flex justify-between items-center text-white">
                  <div className="flex items-center gap-3">
                    <Mail size={16} className="text-primary-400" />
                    <span className="text-xs font-medium">Email</span>
                  </div>
                </a>
                <a href="https://www.facebook.com/profile.php?id=61579426404814" target="_blank" rel="noopener noreferrer" className="bg-slate-800 border border-slate-700 px-4 py-3 rounded-xl flex justify-between items-center text-white">
                  <div className="flex items-center gap-3">
                    <Facebook size={16} className="text-blue-400" />
                    <span className="text-xs font-medium">Facebook</span>
                  </div>
                </a>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-1">Direct</p>
              <p className="text-xs font-bold font-mono">+880 1325 450948</p>
            </div>
          </div>
        </div>

        {/* MIDDLE ROW: Services & Experience */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div 
            className="md:col-span-4 bg-white border border-slate-200 rounded-3xl p-8 flex flex-col"
          >
            <h3 id="services" className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-8 pb-4 border-b border-slate-100">Expert Services</h3>
            <div className="grid gap-3 mb-8">
              {[
                { title: "Business Strategy", icon: Target },
                { title: "SEO Optimization", icon: Search },
                { title: "Digital Marketing", icon: TrendingUp },
              ].map((service, idx) => (
                <div key={idx} className="flex items-center gap-4 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="w-10 h-10 flex items-center justify-center bg-teal-600 text-white rounded-xl">
                    <service.icon size={18} />
                  </div>
                  <span className="text-sm font-bold text-slate-700">{service.title}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-auto">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-4">Traffic Performance</p>
              <SimpleAreaChart />
            </div>
          </div>

          <div 
            className="md:col-span-8 bg-white border border-slate-200 rounded-3xl p-8 md:p-10 flex flex-col"
          >
            <div className="flex flex-col md:flex-row justify-between md:items-center mb-8 pb-4 border-b border-slate-100 gap-4">
              <h3 id="experience" className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Professional Experience</h3>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-8 mb-10">
              {[
                { company: "Global IT Park", role: "Marketing Officer", color: "bg-teal-600" },
                { company: "Gulbahar", role: "SEO & Digital Strategy", color: "bg-primary-600" },
                { company: "Marketing Graphs", role: "SEO Expert", color: "bg-slate-400" },
                { company: "Masum Survey", role: "Graphic Designer", color: "bg-slate-400" },
              ].map((exp, idx) => (
                <div key={idx} className="relative pl-5 border-l-2 border-slate-100">
                  <div className={`absolute top-0 left-[-2px] w-[2px] h-full ${exp.color}`} />
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">{exp.company}</p>
                  <h4 className="text-base font-bold text-slate-900 leading-tight">{exp.role}</h4>
                </div>
              ))}
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-end p-6 bg-slate-900 rounded-3xl mt-auto border border-slate-800">
              <div className="relative">
                <p className="text-primary-400 text-[10px] font-bold uppercase tracking-widest mb-2">SEO Authority</p>
                <h4 className="text-white text-xl font-bold mb-4">Dominating Search Results</h4>
                <SEOAnalyticsVisual />
              </div>
              <div className="relative">
                 <MarketingPerformanceVisual />
                 <p className="text-[10px] text-slate-500 mt-4 leading-relaxed font-bold">
                    "Structured workflows that drive long-term ROI."
                 </p>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-primary-600">
                  <Layers size={18} />
                </div>
                <p className="text-[10px] text-slate-500 font-medium max-w-[200px]">
                  Specialized in <span className="text-slate-900 font-bold">scalable software planning</span> and robust business systems.
                </p>
              </div>
              <ExternalLink size={16} className="text-slate-400" />
            </div>
          </div>
        </div>

        {/* PORTFOLIO SHOWCASE: Marketing Analytics */}
        <PortfolioShowcase />

        {/* BOTTOM ROW: Focus & Approach */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div 
            className="md:col-span-6 bg-white border border-slate-200 rounded-3xl p-8 md:p-10 flex flex-col justify-between"
          >
            <div>
              <h3 id="about" className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-6 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-teal-500 rounded-full"></span> Professional Focus
              </h3>
              <p className="text-base text-slate-600 leading-relaxed font-bold">
                Data-driven strategies centered on business systems that are <span className="text-slate-900">scalable and sustainable</span> for long-term brand growth.
              </p>
            </div>
            
            <div className="mt-8 p-4 bg-slate-100 rounded-2xl border border-slate-200 flex items-center gap-6">
              <div className="flex-1">
                <p className="text-[10px] font-bold text-slate-500 uppercase mb-2">Portfolio ROI Index</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-slate-900">185%</span>
                  <span className="text-[10px] text-teal-600 font-bold uppercase">Avg Growth</span>
                </div>
              </div>
              <div className="w-24 h-10 flex items-end justify-between gap-1">
                {[45, 65, 85, 100].map((h, i) => (
                  <div 
                    key={i} 
                    style={{ height: `${h}%` }} 
                    className="flex-1 bg-primary-600 rounded-t-[2px]"
                  />
                ))}
              </div>
            </div>
          </div>

          <div 
            className="md:col-span-6 bg-teal-600 text-white rounded-3xl p-8 md:p-10 relative flex flex-col justify-center"
          >
            <h3 id="approach" className="text-xs font-bold uppercase tracking-[0.2em] text-teal-100 mb-6 font-bold">Core Philosophy</h3>
            <ul className="space-y-4">
              {[
                { label: "Process Centric", text: "Marketing systems beat chaotic random activity." },
                { label: "Data Validated", text: "Every strategic move is backed by real performance metrics." },
              ].map((item, idx) => (
                <li key={idx} className="flex gap-4">
                  <div className="w-5 h-5 rounded-full border border-white/40 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <p className="text-sm leading-snug">
                    <span className="font-bold text-white block mb-0.5">{item.label}</span>
                    <span className="text-teal-100">{item.text}</span>
                  </p>
                </li>
              ))}
            </ul>
            <StrategyVisualDark />
          </div>
        </div>

        {/* MINI FOOTER */}
        <div className="flex flex-col md:flex-row justify-between items-center px-4 mt-8 gap-4">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em]">
            © {new Date().getFullYear()} Toufic Hasan — Strategist & Consultant
          </p>
          <div className="flex gap-8">
            {["Business Growth", "SEO Systems", "Strategic Design"].map((tag) => (
              <span key={tag} className="text-[10px] text-slate-300 font-bold uppercase tracking-widest">{tag}</span>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
}

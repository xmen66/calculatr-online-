import { useState, useEffect, useMemo, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useParams, useLocation } from 'react-router-dom';
import { 
  Calculator as CalcIcon, 
  Menu, 
  X, 
  Search, 
  ArrowRight, 
  ArrowUp,
  Settings,
  Share2
} from 'lucide-react';
import { cn } from './utils/cn';
import { CALCULATORS, CATEGORIES } from './lib/calculators';
import { BLOGS } from './lib/blogs';

// Lazy load non-critical sections
const AboutPage = lazy(() => import('./pages/About'));
const LegalPages = lazy(() => import('./pages/Legal'));

// --- MOBILE-FIRST UTILITIES ---

const SectionHeader = ({ badge, title, desc, centered = false }: any) => (
  <div className={cn("mb-8 md:mb-16", centered && "text-center")}>
    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full mb-4 inline-block">{badge}</span>
    <h2 className="text-3xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-4">{title}</h2>
    {desc && <p className="text-slate-700 font-medium text-base md:text-lg max-w-2xl mx-auto leading-relaxed">{desc}</p>}
  </div>
);

// --- NAVIGATION ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <header role="banner" className="fixed top-0 z-[100] w-full bg-white border-b border-slate-200 shadow-sm h-16 md:h-20 flex items-center">
      <div className="mx-auto w-full max-w-7xl px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2.5" aria-label="ONLINE CALCULATR - Return to homepage">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white" aria-hidden="true">
            <CalcIcon size={22} strokeWidth={2.5} />
          </div>
          <span className="text-lg md:text-xl font-black tracking-tighter flex flex-col leading-[0.85]">
            <span className="uppercase text-slate-900">ONLINE</span>
            <span className="text-indigo-600 uppercase">CALCULATR</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav role="navigation" aria-label="Main Navigation" className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-700 hover:text-indigo-600 transition-colors">Home</Link>
          <Link to="/blog" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-700 hover:text-indigo-600 transition-colors">Insights</Link>
          <Link to="/category/core-business" className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-700 hover:text-indigo-600 transition-colors">Tools</Link>
          <Link to="/category/core-business" className="btn btn-primary !py-2.5 !px-6 !text-[10px] !rounded-lg" aria-label="Launch professional tools suite">Launch Pro</Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="md:hidden p-2 text-slate-900 bg-slate-100 rounded-lg transition-colors hover:bg-slate-200"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} strokeWidth={2.5} /> : <Menu size={24} strokeWidth={2.5} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={cn(
        "fixed inset-0 z-[95] bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 md:hidden",
        isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      )} onClick={() => setIsOpen(false)} aria-hidden="true" />
      
      <div className={cn(
        "fixed top-0 right-0 h-full w-[85%] max-w-sm z-[110] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden",
        isOpen ? "translate-x-0" : "translate-x-full"
      )} role="dialog" aria-modal="true" aria-label="Mobile navigation">
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-slate-200 flex justify-between items-center">
            <span className="text-xs font-black uppercase tracking-widest text-slate-500">Navigation</span>
            <button 
              onClick={() => setIsOpen(false)} 
              className="p-2 text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
              aria-label="Close menu"
            >
              <X size={24} strokeWidth={2.5} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            <Link to="/" className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl text-xl font-black uppercase tracking-tighter text-slate-900">
              Home <ArrowRight size={20} className="text-indigo-600" />
            </Link>
            <Link to="/blog" className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl text-xl font-black uppercase tracking-tighter text-slate-900">
              Insights <ArrowRight size={20} className="text-indigo-600" />
            </Link>
            <div className="pt-6">
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-6 block">Categories</span>
              <div className="grid grid-cols-1 gap-3">
                {CATEGORIES.map(cat => (
                  <Link key={cat.slug} to={`/category/${cat.slug}`} className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 text-sm font-black text-slate-700 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all uppercase tracking-tight">
                    <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-indigo-600">
                      <cat.icon size={20} />
                    </div>
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <div className="p-6 bg-slate-50 border-t border-slate-200">
            <Link to="/category/core-business" className="btn btn-primary w-full !rounded-2xl !py-5">Get Started</Link>
          </div>
        </div>
      </div>
    </header>
  );
};

// --- PAGES ---

const HomePage = () => {
  const [search, setSearch] = useState('');
  
  const filteredTools = useMemo(() => {
    if (!search) return CALCULATORS.filter(c => c.featured);
    return CALCULATORS.filter(c => 
      c.name.toLowerCase().includes(search.toLowerCase()) || 
      c.category.replace('-', ' ').includes(search.toLowerCase())
    ).slice(0, 10);
  }, [search]);

  return (
    <div className="pt-16">
      {/* Hero: Mobile First */}
      <section className="bg-slate-950 pt-20 pb-20 md:pt-40 md:pb-52 px-4 text-center relative overflow-hidden" aria-labelledby="hero-title">
        {/* Optimized background effects */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full" aria-hidden="true"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" aria-hidden="true"></div>
        
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-600/20 border border-indigo-600/30 text-indigo-300 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
            <span className="text-[9px] font-black uppercase tracking-[0.3em]">Institutional Grade Tools</span>
          </div>
          
          <h1 id="hero-title" className="text-[2.75rem] md:text-[5.5rem] font-black text-white leading-[0.9] uppercase tracking-tighter mb-8">
            Precision <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-indigo-500">Calculations</span>
          </h1>
          
          <p className="text-slate-300 font-bold text-sm md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed uppercase tracking-wide">
            dominate your industry with 60+ pro simulators <br className="hidden md:block" /> built for <span className="text-white italic">ONLINE CALCULATR</span>.
          </p>

          {/* Search Bar: More Robust */}
          <div className="relative max-w-2xl mx-auto">
            <div className="flex items-center bg-slate-900/80 backdrop-blur-sm border border-white/20 rounded-2xl p-1.5 shadow-2xl focus-within:border-indigo-500 transition-all">
              <div className="pl-4 pr-2 text-slate-400"><Search size={22} strokeWidth={2.5} /></div>
              <label htmlFor="tool-search" className="sr-only">Search all calculators</label>
              <input 
                id="tool-search"
                type="text" 
                placeholder="Find any tool (e.g. mrr, roi, margin...)"
                className="w-full bg-transparent p-4 text-white font-black placeholder:text-slate-500 focus:outline-none uppercase text-xs tracking-widest"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button className="hidden sm:flex btn btn-primary !rounded-xl !py-3 !px-8 !text-[10px]" aria-label="Search">Search</button>
            </div>
            {search && (
              <div className="absolute top-full left-0 w-full mt-3 bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden text-left z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                {filteredTools.length > 0 ? (
                  filteredTools.map(t => (
                    <Link key={t.slug} to={`/calculators/${t.slug}`} className="flex items-center justify-between p-5 hover:bg-slate-50 border-b border-slate-50 last:border-0 group transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-slate-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all"><t.icon size={18} /></div>
                        <span className="font-black text-slate-900 text-xs uppercase tracking-tight">{t.name}</span>
                      </div>
                      <ArrowRight size={18} className="text-slate-300 group-hover:text-indigo-600 transform group-hover:translate-x-1 transition-all" />
                    </Link>
                  ))
                ) : (
                  <div className="p-10 text-center">
                    <p className="text-slate-400 font-black uppercase text-[10px] tracking-[0.2em]">No results for "{search}"</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Grid: Categories */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <SectionHeader badge="Industry Specific" title="Calculator Hubs" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {CATEGORIES.map(cat => (
            <Link key={cat.slug} to={`/category/${cat.slug}`} className="card group hover:border-indigo-200 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-slate-50 text-indigo-600 flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <cat.icon size={24} />
              </div>
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-2">{cat.name}</h3>
              <p className="text-slate-700 text-sm font-medium leading-relaxed">Advanced tools for {cat.name.toLowerCase()} analysis and forecasting.</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Tools */}
      <section className="bg-slate-50 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeader badge="Top Rated Tools" title="Most Used Simulators" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {CALCULATORS.filter(c => c.featured).slice(0, 8).map(tool => (
              <Link key={tool.slug} to={`/calculators/${tool.slug}`} className="card hover:shadow-xl transition-shadow flex flex-col items-start">
                <div className="w-10 h-10 rounded-lg bg-indigo-600 text-white flex items-center justify-center mb-6 shadow-md shadow-indigo-100">
                  <tool.icon size={20} />
                </div>
                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-2 line-clamp-1">{tool.name}</h3>
                <p className="text-slate-700 text-xs font-medium leading-relaxed mb-6 line-clamp-2">{tool.description}</p>
                <span className="mt-auto text-[10px] font-bold uppercase tracking-widest text-indigo-600 flex items-center gap-2">Open Tool <ArrowRight size={12} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Teaser */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-10">
          <SectionHeader badge="Expert Guides" title="Strategy Insights" />
          <Link to="/blog" className="hidden md:block btn btn-outline !text-[10px] !px-6 !py-3">Read All</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOGS.slice(0, 3).map(blog => (
            <Link key={blog.slug} to={`/blog/${blog.slug}`} className="flex flex-col rounded-3xl overflow-hidden border border-slate-100 bg-white group hover:shadow-2xl transition-all">
              <div className="aspect-video overflow-hidden">
                <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
              </div>
              <div className="p-6">
                <span className="text-[9px] font-bold uppercase tracking-widest text-indigo-600 mb-3 block">{blog.category}</span>
                <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight line-clamp-2 leading-tight mb-4 group-hover:text-indigo-600 transition-colors">{blog.title}</h3>
                <p className="text-slate-700 text-xs font-medium line-clamp-2 leading-relaxed">{blog.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

const CalculatorPage = () => {
  const { slug } = useParams();
  const calc = useMemo(() => CALCULATORS.find(c => c.slug === slug), [slug]);
  const [inputs, setInputs] = useState<Record<string, number>>({});
  const [isAdvanced, setIsAdvanced] = useState(false);

  useEffect(() => {
    if (calc) {
      document.title = `${calc.name} | ONLINE CALCULATR`;
      const initial: any = {};
      calc.inputs.forEach(i => initial[i.key] = i.defaultValue);
      setInputs(initial);
    }
  }, [calc]);

  if (!calc) return <div className="pt-40 text-center font-black">CALCULATOR NOT FOUND</div>;

  const results = calc.outputs.map(o => ({
    label: o.label,
    value: o.formula(inputs),
    type: o.type
  }));

  return (
    <div className="pt-24 pb-16 px-4 max-w-7xl mx-auto">
      <nav className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-8 flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-hide">
        <Link to="/">Home</Link> / <Link to={`/category/${calc.category}`}>{calc.category.replace('-', ' ')}</Link> / <span className="text-slate-900">{calc.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Interface */}
        <div className="lg:col-span-8 space-y-6">
          <div className="card md:p-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 border-b border-slate-50 pb-8">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-xl shadow-indigo-100">
                  <calc.icon size={28} />
                </div>
                <div>
                  <h1 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">{calc.name}</h1>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">{calc.category.replace('-', ' ')}</p>
                </div>
              </div>
              <button 
                onClick={() => setIsAdvanced(!isAdvanced)} 
                className={cn("btn btn-outline !py-3 !px-5 !text-[10px] flex gap-2", isAdvanced && "bg-slate-900 text-white border-slate-900")}
              >
                <Settings size={14} /> {isAdvanced ? 'Expert Mode' : 'Simple Mode'}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Inputs</h3>
                {calc.inputs.map((input, idx) => {
                  if (!isAdvanced && idx > 2) return null;
                  const inputId = `input-${input.key}`;
                  return (
                    <div key={input.key} className="space-y-2">
                      <label 
                        htmlFor={inputId}
                        className="text-[11px] font-bold text-slate-700 uppercase tracking-wide flex justify-between cursor-pointer"
                      >
                        {input.label}
                        {input.help && <span className="text-[9px] lowercase font-semibold opacity-70">{input.help}</span>}
                      </label>
                      <div className="relative">
                        {input.type === 'currency' && <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-500" aria-hidden="true">$</span>}
                        <input 
                          id={inputId}
                          type="number" 
                          className={cn("input-field", input.type === 'currency' && "pl-8", input.type === 'percentage' && "pr-8")}
                          value={inputs[input.key] || ''}
                          onChange={(e) => setInputs({...inputs, [input.key]: parseFloat(e.target.value) || 0})}
                          aria-label={`${input.label} in ${input.type === 'currency' ? 'dollars' : input.type === 'percentage' ? 'percentage' : 'units'}`}
                        />
                        {input.type === 'percentage' && <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-slate-500" aria-hidden="true">%</span>}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-6">
                <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Results</h3>
                <div className="bg-slate-950 rounded-3xl p-8 text-white space-y-8 shadow-2xl">
                  {results.map(res => (
                    <div key={res.label}>
                      <span className="text-[9px] font-bold uppercase tracking-widest text-indigo-400 block mb-2">{res.label}</span>
                      <span className="text-4xl font-black tracking-tighter block">
                        {res.type === 'currency' ? `$${res.value.toLocaleString(undefined, { maximumFractionDigits: 0 })}` : 
                         res.type === 'percentage' ? `${res.value.toFixed(1)}%` : 
                         res.value.toLocaleString(undefined, { maximumFractionDigits: 1 })}
                      </span>
                    </div>
                  ))}
                  <div className="pt-6 border-t border-white/10 flex gap-4">
                     <button className="flex-1 btn btn-primary !bg-white !text-indigo-600 !py-3 !text-[10px]">Export</button>
                     <button className="btn btn-outline !bg-white/5 !text-white !border-white/10 !py-3 !px-4"><Share2 size={16}/></button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Documentation Section */}
          <div className="card md:p-12 space-y-12">
            <div>
              <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-4">{calc.content.title}</h2>
              <p className="text-slate-500 font-medium leading-relaxed">{calc.content.introduction}</p>
            </div>
            
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
              <span className="text-[10px] font-bold text-indigo-600 uppercase mb-4 block">Professional Formula</span>
              <code className="text-indigo-600 font-black text-sm md:text-lg block bg-white p-4 rounded-xl shadow-inner overflow-x-auto whitespace-nowrap">{calc.content.formula}</code>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-6">Expert Tips</h4>
                <ul className="space-y-3">
                  {calc.content.tips.map((tip, i) => (
                    <li key={i} className="flex gap-3 text-sm text-slate-600 font-medium">
                      <div className="mt-1 h-4 w-4 rounded-full bg-indigo-50 flex items-center justify-center flex-shrink-0"><div className="h-1.5 w-1.5 rounded-full bg-indigo-600"></div></div>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-indigo-50 p-8 rounded-3xl">
                 <h4 className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 mb-6">Practical Case</h4>
                 <p className="text-indigo-900 font-bold italic leading-relaxed text-sm">"{calc.content.example}"</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="card bg-indigo-600 text-white p-8">
            <h3 className="text-xl font-black uppercase mb-4">Scale Faster</h3>
            <p className="text-indigo-100 text-sm font-medium leading-relaxed mb-8">Access our 2025 growth blueprint for {calc.category.replace('-', ' ')} business.</p>
            <button className="w-full btn !bg-white !text-indigo-600 !py-4 !text-xs !shadow-none">Access Blueprint</button>
          </div>

          <div className="card">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-6">Related Tools</h3>
            <div className="space-y-4">
              {CALCULATORS.filter(c => c.category === calc.category && c.id !== calc.id).slice(0, 5).map(tool => (
                <Link key={tool.slug} to={`/calculators/${tool.slug}`} className="flex items-center gap-3 group">
                  <div className="w-8 h-8 rounded-lg bg-slate-50 text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all flex items-center justify-center flex-shrink-0">
                    <tool.icon size={14} />
                  </div>
                  <span className="text-xs font-bold text-slate-700 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{tool.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

const BlogPage = () => (
  <div className="pt-24 pb-16 px-4 max-w-7xl mx-auto">
    <SectionHeader badge="Intelligence" title="Business Insights" centered />
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {BLOGS.map(blog => (
        <Link key={blog.slug} to={`/blog/${blog.slug}`} className="flex flex-col bg-white rounded-3xl border border-slate-100 overflow-hidden group hover:shadow-2xl transition-all">
          <div className="aspect-[16/10] overflow-hidden">
            <img src={blog.image} alt={blog.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
          </div>
          <div className="p-8">
            <span className="text-[9px] font-bold uppercase tracking-widest text-indigo-600 mb-4 block">{blog.category}</span>
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight line-clamp-2 leading-tight mb-4 group-hover:text-indigo-600 transition-colors">{blog.title}</h3>
            <p className="text-slate-500 text-sm font-medium line-clamp-3 leading-relaxed mb-8">{blog.excerpt}</p>
            <div className="pt-6 border-t border-slate-50 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-slate-400">
              <span>{blog.date}</span>
              <span className="text-indigo-600">Read More →</span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  </div>
);

const BlogPostPage = () => {
  const { slug } = useParams();
  const blog = useMemo(() => BLOGS.find(b => b.slug === slug), [slug]);
  const relatedCalc = useMemo(() => CALCULATORS.find(c => c.id === blog?.calculatorId), [blog]);

  if (!blog) return <div className="pt-40 text-center font-black">POST NOT FOUND</div>;

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-4xl px-4">
        <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-4 py-2 rounded-full mb-8 inline-block">{blog.category}</span>
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-8">{blog.title}</h1>
        <div className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-12">
          <span>By {blog.author}</span> • <span>{blog.date}</span>
        </div>
        <img src={blog.image} alt={blog.title} className="w-full aspect-video object-cover rounded-[2.5rem] shadow-2xl mb-16" />
        
        <article className="prose prose-slate max-w-none prose-headings:uppercase prose-headings:font-black prose-headings:tracking-tighter prose-p:font-medium prose-p:leading-relaxed prose-img:rounded-3xl">
           <div className="whitespace-pre-line text-slate-600 leading-relaxed text-lg">
             {blog.content}
           </div>
        </article>

        {relatedCalc && (
          <div className="mt-20 p-8 md:p-12 rounded-[3rem] bg-slate-950 text-white flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-md">
              <h3 className="text-2xl font-black uppercase tracking-tight mb-2">Try the {relatedCalc.name}</h3>
              <p className="text-slate-400 font-medium">Use the professional tool mentioned in this guide on <span className="text-white font-bold italic">ONLINE CALCULATR</span>.</p>
            </div>
            <Link to={`/calculators/${relatedCalc.slug}`} className="btn btn-primary !bg-white !text-indigo-600 !px-10 !py-5 !text-[11px] whitespace-nowrap shadow-none">Launch Tool</Link>
          </div>
        )}
      </div>
    </div>
  );
};

const CategoryPage = () => {
  const { slug } = useParams();
  const cat = CATEGORIES.find(c => c.slug === slug);
  const tools = CALCULATORS.filter(c => c.category === slug);

  if (!cat) return <div className="pt-40 text-center font-black">CATEGORY NOT FOUND</div>;

  return (
    <div className="pt-24 pb-16 px-4">
      <div className="bg-slate-950 rounded-[3rem] p-12 md:p-24 text-center text-white mb-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/20 blur-[100px] rounded-full"></div>
        <div className="inline-flex w-16 h-16 bg-white/10 rounded-2xl items-center justify-center mb-8"><cat.icon size={32} /></div>
        <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-6">{cat.name} Suite</h1>
        <p className="text-slate-400 max-w-2xl mx-auto font-medium text-lg leading-relaxed">Professional tools and strategy deep-dives for {cat.name.toLowerCase()} scaling. Engineered by <span className="text-white font-bold italic uppercase tracking-tighter">ONLINE CALCULATR</span>.</p>
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map(tool => (
            <Link key={tool.slug} to={`/calculators/${tool.slug}`} className="card group hover:border-indigo-200 transition-all">
              <div className="w-12 h-12 rounded-xl bg-slate-50 text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all flex items-center justify-center mb-6">
                <tool.icon size={24} />
              </div>
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-3 group-hover:text-indigo-600 transition-colors">{tool.name}</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed mb-8">{tool.description}</p>
              <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 flex items-center gap-2">Launch Pro Tool <ArrowRight size={14} /></span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- CORE LAYOUT ---

const Footer = () => (
  <footer role="contentinfo" className="bg-slate-950 pt-32 pb-16 px-4 text-white relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-600/30 to-transparent" aria-hidden="true"></div>
    <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
      <div className="lg:col-span-1">
        <Link to="/" className="flex items-center gap-3 mb-10" aria-label="ONLINE CALCULATR - Return to top of page">
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-indigo-600/20" aria-hidden="true">
            <CalcIcon size={24} strokeWidth={2.5} />
          </div>
          <span className="text-2xl font-black tracking-tighter flex flex-col leading-[0.85] uppercase">
            <span>ONLINE</span>
            <span className="text-indigo-400">CALCULATR</span>
          </span>
        </Link>
        <p className="text-slate-300 font-bold text-sm leading-relaxed uppercase tracking-wide">
          The definitive financial engine <br className="hidden md:block" /> for digital founders. 60+ tools <br className="hidden md:block" /> for 100% growth.
        </p>
      </div>
      <div>
        <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 mb-10">Intelligence</h2>
        <ul className="space-y-5 text-xs font-black uppercase tracking-widest text-slate-400">
          <li><Link to="/blog" className="hover:text-white transition-colors">Strategy Blogs</Link></li>
          <li><Link to="/about" className="hover:text-white transition-colors">Our Mission</Link></li>
          <li><Link to="/category/core-business" className="hover:text-white transition-colors">Expert Mode</Link></li>
          <li><Link to="/disclaimer" className="hover:text-white transition-colors">Financial Disclaimer</Link></li>
        </ul>
      </div>
      <div>
        <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 mb-10">Categories</h2>
        <ul className="space-y-5 text-xs font-black uppercase tracking-widest text-slate-400">
           {CATEGORIES.slice(0, 4).map(c => (
             <li key={c.slug}><Link to={`/category/${c.slug}`} className="hover:text-white transition-colors">{c.name}</Link></li>
           ))}
        </ul>
      </div>
      <div>
        <h2 className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 mb-10">Legal & Trust</h2>
        <ul className="space-y-5 text-xs font-black uppercase tracking-widest text-slate-400">
          <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
          <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
          <li><a href="/sitemap.xml" className="hover:text-white transition-colors">XML Sitemap</a></li>
          <li><a href="/robots.txt" className="hover:text-white transition-colors">Robots.txt</a></li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">
      <p>© {new Date().getFullYear()} <span className="text-white">ONLINE CALCULATR</span> PRO SYSTEMS</p>
      <div className="flex gap-10">
        <span className="flex items-center gap-2 font-bold text-slate-300"><div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div> SSL ENCRYPTED</span>
        <span className="flex items-center gap-2 font-bold text-slate-300"><div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div> 100/100 SPEED</span>
      </div>
    </div>
  </footer>
);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <main className="min-h-screen">
        <Suspense fallback={<div className="pt-40 text-center font-black animate-pulse">LOADING...</div>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/calculators/:slug" element={<CalculatorPage />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/privacy" element={<LegalPages />} />
            <Route path="/terms" element={<LegalPages />} />
            <Route path="/disclaimer" element={<LegalPages />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 w-12 h-12 rounded-full bg-white text-slate-900 shadow-2xl border border-slate-200 hover:bg-slate-50 flex items-center justify-center z-[80] transition-colors"
        aria-label="Scroll back to top of page"
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
    </Router>
  );
}

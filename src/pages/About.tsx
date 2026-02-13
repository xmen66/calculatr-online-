export default function About() {
  return (
    <div className="pt-32 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-indigo-600 mb-6 block">Our Mission</span>
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-10">
          The Math of <br /> <span className="text-indigo-600">Growth.</span>
        </h1>
        <div className="prose prose-slate max-w-none text-slate-600 font-medium leading-relaxed space-y-8">
          <p className="text-xl text-slate-900 font-black uppercase tracking-tight italic">
            ONLINE CALCULATR is the definitive resource for 60+ advanced business, SaaS, and ecommerce calculators.
          </p>
          <p>
            Numbers don't lie, but they can be hard to track. We built <span className="text-indigo-600 font-bold uppercase">ONLINE CALCULATR</span> to give founders and finance teams a standardized, industrial-grade suite of tools for rapid decision making.
          </p>
          <p>
            Every formula is vetted against industry benchmarks for SaaS (MRR, LTV, CAC), Ecommerce (FBA, Shopify, Returns), and Finance (NPV, IRR, Working Capital). 
          </p>
          <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-100">
             <h3 className="text-slate-900 font-black uppercase mb-4 tracking-tight">Our Core Principles</h3>
             <ul className="space-y-4 text-sm font-bold">
                <li className="flex gap-3"><div className="h-2 w-2 rounded-full bg-indigo-600 mt-1.5"></div> ACCURACY OVER EVERYTHING</li>
                <li className="flex gap-3"><div className="h-2 w-2 rounded-full bg-indigo-600 mt-1.5"></div> ZERO LOAD LATENCY</li>
                <li className="flex gap-3"><div className="h-2 w-2 rounded-full bg-indigo-600 mt-1.5"></div> MOBILE-FIRST ACCESSIBILITY</li>
                <li className="flex gap-3"><div className="h-2 w-2 rounded-full bg-indigo-600 mt-1.5"></div> NO-FRILLS DATA PRIVACY</li>
             </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

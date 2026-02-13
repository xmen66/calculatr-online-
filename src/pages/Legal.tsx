import { useLocation } from 'react-router-dom';

export default function Legal() {
  const { pathname } = useLocation();
  const title = pathname.includes('privacy') ? 'Privacy Policy' : pathname.includes('terms') ? 'Terms of Service' : 'Legal Disclaimer';
  const TODAY = new Date().toLocaleDateString();

  return (
    <div className="pt-32 pb-20 px-4">
      <div className="max-w-3xl mx-auto">
        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-indigo-600 mb-6 block">Transparency</span>
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-10">{title}</h1>
        <div className="prose prose-slate max-w-none text-slate-600 font-medium leading-relaxed space-y-8">
          <p className="font-black text-slate-900">LAST UPDATED: {TODAY}</p>
          <p>
            Welcome to <span className="font-bold text-indigo-600 uppercase">ONLINE CALCULATR</span>. We are committed to transparency in our calculations and data practices.
          </p>
          
          <h2 className="text-slate-900 font-black uppercase tracking-tight text-2xl pt-6">1. Information Accuracy</h2>
          <p>
            While every effort is made to ensure the mathematical accuracy of our 60+ business calculators, <span className="font-bold">ONLINE CALCULATR</span> provides these tools for informational purposes only. Results should not be considered binding financial, legal, or tax advice.
          </p>

          <h2 className="text-slate-900 font-black uppercase tracking-tight text-2xl pt-6">2. Data & Privacy</h2>
          <p>
            Our calculators run entirely in your local browser environment. We do not store, process, or sell any data you input into our tools. Your business math is yours alone.
          </p>

          <h2 className="text-slate-900 font-black uppercase tracking-tight text-2xl pt-6">3. Use of Content</h2>
          <p>
            All content on <span className="font-bold uppercase">ONLINE CALCULATR</span>, including our proprietary formulas and blog insights, is protected by international copyright law. Unauthorized scraping or redistribution is strictly prohibited.
          </p>

          <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 mt-12">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-relaxed">
              If you have any questions regarding these terms, please reach out to our legal department at legal@online-calculatr.com.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import { ArrowRight, Sparkles, Upload } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen mesh-gradient">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-2xl z-50 border-b border-white/20">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-3xl font-heading font-bold text-gradient">
              HueFit
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-10">
            <a href="#features" className="text-sm font-bold text-slate-800 hover:text-violet-700 transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-bold text-slate-800 hover:text-violet-700 transition-colors">How it works</a>
          </nav>
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard"
              className="px-6 py-3 rounded-2xl bg-gray-900 text-white text-sm font-bold hover:bg-violet-600 transition-all shadow-lg hover:shadow-violet-200"
            >
              Launch App
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-48 md:pb-36 px-6 relative overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 text-left space-y-8 animate-in slide-in-from-left duration-700">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-violet-600/10 text-violet-600 text-xs font-bold uppercase tracking-widest border border-violet-600/10">
                <Sparkles className="w-4 h-4" />
                <span>AI Personal Stylist V1.0</span>
              </div>
              <h1 className="text-6xl md:text-8xl font-heading font-black text-slate-950 leading-[0.9] tracking-tighter">
                Discover your <span className="text-gradient">perfect colors</span> with AI.
              </h1>
              <p className="text-xl text-slate-600 max-w-xl leading-relaxed font-medium">
                Stop guessing what to wear. HueFit uses advanced AI to analyze your skin tone and recommend styles that make you shine.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                <Link
                  href="/dashboard/analysis"
                  className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-gray-900 text-white font-bold flex items-center justify-center gap-2 hover:bg-violet-600 transition-all hover:scale-105 shadow-2xl shadow-gray-200"
                >
                  Start Analysis <Upload className="w-4 h-4" />
                </Link>
                <Link
                  href="#features"
                  className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-white/50 backdrop-blur-md border border-white text-gray-700 font-bold flex items-center justify-center gap-2 hover:bg-white/80 transition-all"
                >
                  View Demo <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="w-full lg:w-1/2 relative animate-in zoom-in duration-1000">
              <div className="aspect-[4/5] rounded-[4rem] bg-gradient-to-tr from-violet-200 via-pink-100 to-white p-8 animate-float shadow-2xl overflow-hidden group">
                <div className="w-full h-full rounded-[3rem] border-4 border-white overflow-hidden relative">
                  <div className="absolute inset-0 bg-gray-900 group-hover:scale-105 transition-transform duration-700 flex items-center justify-center">
                    <Sparkles className="w-20 h-20 text-white/20 animate-pulse" />
                  </div>
                </div>
              </div>
              {/* Floating Cards */}
              <div className="absolute -left-12 top-1/2 glass-card p-6 rounded-3xl animate-float [animation-delay:-2s]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-violet-600" />
                  <div>
                    <p className="text-[10px] font-bold text-gray-400">YOUR PALETTE</p>
                    <p className="text-sm font-bold">Deep Winter</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-32 px-6" id="features">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Color Analysis", desc: "Get your seasonal palette based on real-time skin tone extraction.", icon: Sparkles },
              { title: "Smart Wardrobe", desc: "Digitize your closet and let AI coordinate your items for the best impact.", icon: Upload },
              { title: "Visual Try-On", desc: "See yourself in new outfit combinations before you even put them on.", icon: ArrowRight }
            ].map((f, i) => (
              <div key={i} className="glass-card p-10 rounded-[3rem] group hover:bg-violet-600 transition-all duration-500">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-8 shadow-sm group-hover:scale-110 group-hover:rotate-12 transition-transform">
                  <f.icon className="w-8 h-8 text-violet-600" />
                </div>
                <h3 className="font-heading font-bold text-2xl mb-4 text-slate-950 group-hover:text-white transition-colors">{f.title}</h3>
                <p className="text-slate-600 group-hover:text-white/90 transition-colors leading-relaxed font-medium">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

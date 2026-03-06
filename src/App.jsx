import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  Zap, 
  ShieldAlert, 
  Coffee, 
  Github, 
  Linkedin, 
  Twitter, 
  ExternalLink,
  Menu,
  X,
  Clock,
  Briefcase,
  User,
  Layout,
  MousePointer2
} from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [stressLevel, setStressLevel] = useState(42);
  const [activeTab, setActiveTab] = useState('performance');

  // Simulate a fluctuating "Stress Level" for humor
  useEffect(() => {
    const interval = setInterval(() => {
      setStressLevel(prev => {
        const change = Math.floor(Math.random() * 11) - 5;
        return Math.min(Math.max(prev + change, 10), 99);
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const stats = [
    { label: 'Pixels Pushed', value: '4.2M+', icon: <Layout className="w-5 h-5 text-blue-400" /> },
    { label: 'Win Rate', value: '64.2%', icon: <TrendingUp className="w-5 h-5 text-emerald-400" /> },
    { label: 'User Interviews', value: '802', icon: <User className="w-5 h-5 text-purple-400" /> },
    { label: 'Hair Loss Progress', value: 'Terminal', icon: <ShieldAlert className="w-5 h-5 text-red-400" /> },
  ];

  const projects = [
    {
      title: "The 'Bottom' Finder",
      desc: "A UX-heavy trading dashboard designed to buy the dip. Currently undergoing a 'pivotal' redesign after a 20% drawdown.",
      tech: ["Figma", "React", "Crying"],
      stat: "+14.2% YTD"
    },
    {
      title: "Fintech Design System",
      desc: "Creating 400+ components so other traders can lose money in high-definition with 8px grid precision.",
      tech: ["Design Ops", "Tokens", "Speed"],
      stat: "Atomic"
    },
    {
      title: "Sentiment Engine",
      desc: "A UX research tool that scrapes Reddit to see which meme coin is about to ruin people's lives.",
      tech: ["NLP", "User Research", "Memes"],
      stat: "High Risk"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500/30">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-500 rounded flex items-center justify-center font-bold text-slate-950 text-xs">
                UX/T
              </div>
              <span className="font-bold text-xl tracking-tight uppercase">Design<span className="text-emerald-500">Alpha</span></span>
            </div>
            
            <div className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-wider">
              <a href="#about" className="hover:text-emerald-400 transition-colors">Portfolio</a>
              <a href="#stats" className="hover:text-emerald-400 transition-colors">Stats</a>
              <a href="#strategy" className="hover:text-emerald-400 transition-colors">Case Studies</a>
              <a href="#contact" className="px-4 py-2 bg-emerald-500 text-slate-950 rounded hover:bg-emerald-400 transition-all">Request Alpha</a>
            </div>

            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 py-6 space-y-4">
            <a href="#about" className="block text-lg" onClick={() => setIsMenuOpen(false)}>Portfolio</a>
            <a href="#stats" className="block text-lg" onClick={() => setIsMenuOpen(false)}>Stats</a>
            <a href="#strategy" className="block text-lg" onClick={() => setIsMenuOpen(false)}>Case Studies</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
              <MousePointer2 className="w-3 h-3" /> Senior UX Designer & Trader
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
              I design for <span className="text-emerald-500">users</span> & trade for <span className="text-blue-500">liquidity</span>.
            </h1>
            <p className="text-slate-400 text-lg mb-8 max-w-xl">
              8+ years of experience crafting seamless financial interfaces and even more years trying to understand why my stop-losses always get hit. I bridge the gap between human-centric design and market-centric chaos.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-emerald-500 text-slate-950 font-bold rounded flex items-center gap-2 hover:bg-emerald-400 transition-all transform hover:-translate-y-1 shadow-lg shadow-emerald-500/20">
                View Portfolio <Layout className="w-5 h-5" />
              </button>
              <button className="px-8 py-4 bg-slate-800 text-white font-bold rounded flex items-center gap-2 hover:bg-slate-700 transition-all border border-slate-700">
                The Trading Log
              </button>
            </div>
          </div>
          
          <div className="order-1 md:order-2 flex justify-center items-center">
            <div className="relative w-full max-w-md">
              {/* Photo Frame Container */}
              <div className="relative z-10 p-2 bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden group">
                {/* Space for Photo */}
                <div className="aspect-[4/5] w-full rounded-2xl bg-slate-800 overflow-hidden relative border border-slate-700/50">
                   {/* Fallback Image / Placeholder */}
                   <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950">
                      <User className="w-32 h-32 text-slate-700 opacity-50" />
                      {/* User instructions: Replace the src below with your actual photo URL */}
                      <img 
                        src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1000&auto=format&fit=crop" 
                        alt="Senior UX Designer"
                        className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                        onError={(e) => e.target.style.display = 'none'}
                      />
                   </div>

                   {/* Floating UI Overlays */}
                   <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md border border-slate-700 px-3 py-1.5 rounded-lg">
                      <div className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">Current Mood</div>
                      <div className="text-xs text-emerald-400 font-mono">BULLISH_ON_UI</div>
                   </div>

                   <div className="absolute bottom-4 right-4 bg-slate-950/80 backdrop-blur-md border border-slate-700 px-3 py-1.5 rounded-lg animate-pulse">
                      <div className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">UX Health</div>
                      <div className="text-xs text-blue-400 font-mono">100%_ACCESSIBLE</div>
                   </div>
                </div>

                {/* Dashboard Stats below photo */}
                <div className="mt-4 p-4 space-y-4 bg-slate-950/50 rounded-xl border border-slate-800/50">
                    <div className="flex justify-between items-center">
                      <div className="text-xs font-mono text-slate-500">USER_ID: SR_UX_092</div>
                      <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></div>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                       <div className="bg-gradient-to-r from-blue-500 to-emerald-500 h-full transition-all duration-1000" style={{ width: `${stressLevel}%` }} />
                    </div>
                    <div className="flex justify-between text-[10px] font-mono text-slate-500">
                       <span>STRESS_INDEX</span>
                       <span className={stressLevel > 70 ? 'text-red-400' : 'text-emerald-400'}>{stressLevel}%</span>
                    </div>
                </div>
              </div>

              {/* Decorative elements behind photo */}
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/10 blur-[80px] rounded-full"></div>
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/10 blur-[80px] rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="py-20 bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center group">
                <div className="inline-flex p-3 bg-slate-950 rounded-xl mb-4 border border-slate-800 group-hover:border-emerald-500/50 transition-colors">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-slate-500 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Strategies / Projects */}
      <section id="strategy" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-bold mb-4">Case <span className="text-emerald-500">Studies</span></h2>
              <p className="text-slate-400">Where data-driven design meets high-frequency heart rates.</p>
            </div>
            <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
              {['UX Design', 'Trading Alpha'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 rounded-md text-sm font-bold uppercase transition-all ${activeTab === (tab === 'UX Design' ? 'performance' : 'philosophy') ? 'bg-emerald-500 text-slate-950 shadow-lg' : 'text-slate-500 hover:text-white'}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((p, i) => (
              <div key={i} className="bg-slate-900/40 border border-slate-800 p-8 rounded-2xl hover:bg-slate-900 transition-all hover:border-slate-700 group">
                <div className="flex justify-between items-start mb-6">
                  <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div className="text-xs font-mono font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">
                    {p.stat}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-emerald-400 transition-colors">{p.title}</h3>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  {p.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t, j) => (
                    <span key={j} className="text-[10px] font-bold px-2 py-1 bg-slate-800 rounded text-slate-400 uppercase">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials / Humor Section */}
      <section className="py-20 bg-slate-950 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold italic">"He's got a great eye for color... and red candles."</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 italic text-slate-400">
            <div className="bg-slate-900/20 p-8 rounded-lg border border-slate-800 relative">
              <span className="text-6xl absolute -top-4 -left-2 text-slate-800">"</span>
              <p className="mb-4 relative z-10">Best UX Designer I've ever seen. He once wireframed a full banking app in a single candle. Unfortunately, it was a 15-minute chart.</p>
              <div className="text-sm font-bold text-slate-300">— Former Creative Director</div>
            </div>
            <div className="bg-slate-900/20 p-8 rounded-lg border border-slate-800 relative">
              <span className="text-6xl absolute -top-4 -left-2 text-slate-800">"</span>
              <p className="mb-4 relative z-10">I asked for a simple login page, and he gave me a Web3-integrated dashboard with live RSI monitoring. I love it?</p>
              <div className="text-sm font-bold text-slate-300">— Confused Startup Founder</div>
            </div>
            <div className="bg-slate-900/20 p-8 rounded-lg border border-slate-800 relative">
              <span className="text-6xl absolute -top-4 -left-2 text-slate-800">"</span>
              <p className="mb-4 relative z-10">Stop redesigning the trading terminal icons every time you take a loss. It doesn't change the outcome.</p>
              <div className="text-sm font-bold text-slate-300">— My Broker's UI Lead</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Contact */}
      <footer id="contact" className="bg-slate-900 pt-20 pb-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Hire me for <span className="text-blue-500">Design</span>, Stay for the <span className="text-emerald-500">Alpha</span></h2>
          <p className="text-slate-400 mb-10 max-w-lg mx-auto">
            Open for Senior UX roles, Design System architecture, or debating why the 61.8% Retracement is the only Fibonacci that matters.
          </p>
          
          <div className="flex justify-center gap-6 mb-16">
            <a href="#" className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-500 hover:text-slate-950 transition-all">
              <Twitter />
            </a>
            <a href="#" className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-500 hover:text-slate-950 transition-all">
              <Linkedin />
            </a>
            <a href="#" className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-500 hover:text-slate-950 transition-all">
              <Github />
            </a>
          </div>

          <div className="max-w-2xl mx-auto bg-slate-950 p-6 rounded-xl border border-slate-800 text-left mb-20">
            <h4 className="text-sm font-bold text-red-500 flex items-center gap-2 mb-4 uppercase tracking-tighter">
              <ShieldAlert className="w-4 h-4" /> Professional Warning
            </h4>
            <p className="text-[10px] text-slate-600 leading-tight uppercase font-mono">
              Working with me may cause sudden urges to check Figma at 4 AM or open trading charts during design reviews. All UI components are battle-tested in high-volatility environments. Past design awards are not indicative of future market returns.
            </p>
          </div>

          <div className="text-slate-600 text-xs flex flex-col md:flex-row justify-between items-center gap-4">
            <div>© 2024 SENIOR UX DESIGNER & TRADER. ALL RIGHTS RESERVED.</div>
            <div className="flex items-center gap-2">
              <Clock className="w-3 h-3" /> System Status: DESIGNING_STILL
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
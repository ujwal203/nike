"use client";

import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Sparkles, 
  Bot, 
  Command, 
  ShieldCheck, 
  Zap, 
  Globe,
  Network,
  Menu,
  X,
  ArrowRight
} from "lucide-react";

export default function ProfessionalAIBrowser() {
  const [query, setQuery] = useState("");
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div 
      className="min-h-screen bg-[#fcfaf8] text-zinc-900 transition-colors duration-300 selection:bg-[#c05800] selection:text-white"
      style={{ 
        fontFamily: '"Google Sans", sans-serif',
        fontOpticalSizing: 'auto',
        fontWeight: 400,
        fontStyle: 'normal'
      }}
    >
      {/* --- NAVIGATION --- */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-zinc-200/80 shadow-sm">
        <div className="px-6 py-4 md:px-12 flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="bg-[#c05800] p-2 rounded-xl text-white shadow-[0_4px_14px_rgba(192,88,0,0.3)]">
              <Globe className="w-5 h-5" />
            </div>
            <div className="text-xl font-extrabold tracking-tight text-zinc-900">
              AgentOS
            </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-10 text-sm font-bold text-zinc-600">
            <a href="#features" className="hover:text-[#c05800] transition-colors">Integrations</a>
            <a href="#workflows" className="hover:text-[#c05800] transition-colors">Workflows</a>
            <a href="#performance" className="hover:text-[#c05800] transition-colors">Performance</a>
          </div>

          <div className="flex items-center gap-2 md:gap-4 text-sm font-medium">
            <Button className="bg-[#c05800] hover:bg-[#a04900] text-white rounded-full px-7 py-5 transition-all hidden md:flex border-none font-bold shadow-[0_4px_14px_rgba(192,88,0,0.25)] hover:shadow-[0_6px_20px_rgba(192,88,0,0.4)] hover:-translate-y-0.5">
              Download Beta
            </Button>

            {/* Mobile Menu Toggle */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="md:hidden text-zinc-900 rounded-lg hover:bg-zinc-100"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-zinc-200 shadow-2xl px-6 py-8 flex flex-col gap-6 animate-in slide-in-from-top-2 duration-200">
            <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold text-zinc-900 hover:text-[#c05800] transition-colors flex items-center justify-between">Integrations <ArrowRight className="w-5 h-5 text-zinc-400" /></a>
            <div className="w-full h-px bg-zinc-100"></div>
            <a href="#workflows" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold text-zinc-900 hover:text-[#c05800] transition-colors flex items-center justify-between">Workflows <ArrowRight className="w-5 h-5 text-zinc-400" /></a>
            <div className="w-full h-px bg-zinc-100"></div>
            <a href="#performance" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-bold text-zinc-900 hover:text-[#c05800] transition-colors flex items-center justify-between">Performance <ArrowRight className="w-5 h-5 text-zinc-400" /></a>
            <Button className="w-full bg-[#c05800] hover:bg-[#a04900] text-white rounded-xl py-6 transition-colors border-none font-bold text-lg mt-4 shadow-lg shadow-[#c05800]/20">
              Download Beta
            </Button>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="px-6 py-24 md:py-36 max-w-5xl mx-auto text-center flex flex-col items-center relative">
        
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#c05800]/5 blur-[120px] rounded-full pointer-events-none -z-10" />
        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight leading-[1.05] mb-8 text-zinc-900" style={{ fontWeight: 800 }}>
          The autonomous <br />
          <span className="text-[#c05800] relative">
            web browser.
            <svg className="absolute w-full h-3 -bottom-2 left-0 text-[#c05800]/20" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0 5 Q 50 15 100 5" stroke="currentColor" strokeWidth="4" fill="transparent"/>
            </svg>
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl max-w-2xl mb-14 leading-relaxed text-zinc-600 font-medium">
          A fast, private browser built around a native AI agent. Delegate research, connect your apps, and execute complex workflows without lifting a finger.
        </p>

        {/* AI Search / Command Input */}
        <div className="w-full max-w-3xl relative flex items-center gap-2 z-10 group">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#c05800]/20 to-amber-500/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
          <Search className="absolute left-8 w-6 h-6 text-zinc-400 pointer-events-none z-20" />
          <Input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-white border-2 border-zinc-200 focus-visible:ring-0 focus-visible:border-[#c05800] rounded-2xl py-10 pl-20 pr-40 text-xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all placeholder:text-zinc-400 text-zinc-900 relative z-10 font-medium"
            placeholder="Ask a question, enter a URL, or type a command..."
          />
          <Button className="absolute right-3 bg-[#c05800] hover:bg-[#a04900] text-white rounded-xl px-8 h-[70%] font-bold text-lg border-none shadow-md z-20 hover:shadow-lg hover:-translate-y-0.5 transition-all">
            Execute
          </Button>
        </div>

        {/* Real Brand Integrations Row */}
        <div className="mt-32 flex flex-col items-center w-full">
          <p className="text-sm font-bold text-zinc-400 uppercase tracking-widest mb-10">Natively integrated with your workspace</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/googledrive.svg" alt="Google Drive" className="w-10 h-10 hover:scale-110 hover:-translate-y-1 transition-all" />
            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/googlesheets.svg" alt="Google Sheets" className="w-10 h-10 hover:scale-110 hover:-translate-y-1 transition-all" />
            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/gmail.svg" alt="Gmail" className="w-10 h-10 hover:scale-110 hover:-translate-y-1 transition-all" />
            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/slack.svg" alt="Slack" className="w-10 h-10 hover:scale-110 hover:-translate-y-1 transition-all" />
            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/notion.svg" alt="Notion" className="w-10 h-10 hover:scale-110 hover:-translate-y-1 transition-all" />
            <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/github.svg" alt="GitHub" className="w-10 h-10 hover:scale-110 hover:-translate-y-1 transition-all" />
          </div>
        </div>
      </section>

      {/* --- FEATURE 1: Connected Knowledge --- */}
      <section id="features" className="py-32 px-6 md:px-12 bg-white border-y border-zinc-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16 md:gap-24">
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 text-[#c05800] font-bold uppercase tracking-widest text-sm bg-[#c05800]/10 px-4 py-2 rounded-full">
              <Network className="w-5 h-5" /> Connected Knowledge
            </div>
            <h2 className="text-5xl md:text-6xl font-extrabold leading-[1.1] text-zinc-900">
              Stop searching. <br /> Start synthesizing.
            </h2>
            <p className="text-xl leading-relaxed text-zinc-600 font-medium">
              AgentOS doesn't just scan the public web. With your permission, it securely connects to your Drive, Notion, and GitHub to synthesize answers from your internal docs and the internet simultaneously.
            </p>
            <ul className="space-y-4 pt-4">
              <li className="flex items-center gap-4 text-zinc-800 font-bold text-lg">
                <div className="w-8 h-8 rounded-full bg-[#c05800]/10 flex items-center justify-center text-[#c05800]">✓</div>
                Real-time multi-tab analysis
              </li>
              <li className="flex items-center gap-4 text-zinc-800 font-bold text-lg">
                <div className="w-8 h-8 rounded-full bg-[#c05800]/10 flex items-center justify-center text-[#c05800]">✓</div>
                Bypasses SEO spam perfectly
              </li>
            </ul>
          </div>
          
          <div className="flex-1 w-full flex justify-center">
            {/* Exuberant Floating Ring */}
            <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] border-4 border-dashed border-zinc-200 rounded-full flex items-center justify-center relative animate-[spin_60s_linear_infinite]">
              {/* Center Node */}
              <div className="w-24 h-24 bg-[#c05800] rounded-full flex items-center justify-center animate-[spin_60s_linear_infinite_reverse] shadow-[0_0_50px_rgba(192,88,0,0.3)]">
                <Sparkles className="w-10 h-10 text-white" />
              </div>

              {/* Orbiting Cards */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-white p-4 rounded-2xl border border-zinc-100 shadow-[0_8px_30px_rgb(0,0,0,0.08)] animate-[spin_60s_linear_infinite_reverse]">
                <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/googledrive.svg" className="w-8 h-8" alt="Drive" />
              </div>
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white p-4 rounded-2xl border border-zinc-100 shadow-[0_8px_30px_rgb(0,0,0,0.08)] animate-[spin_60s_linear_infinite_reverse]">
                <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/github.svg" className="w-8 h-8" alt="GitHub" />
              </div>
              <div className="absolute top-1/2 -left-6 -translate-y-1/2 bg-white p-4 rounded-2xl border border-zinc-100 shadow-[0_8px_30px_rgb(0,0,0,0.08)] animate-[spin_60s_linear_infinite_reverse]">
                <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/slack.svg" className="w-8 h-8" alt="Slack" />
              </div>
              <div className="absolute top-1/2 -right-6 -translate-y-1/2 bg-white p-4 rounded-2xl border border-zinc-100 shadow-[0_8px_30px_rgb(0,0,0,0.08)] animate-[spin_60s_linear_infinite_reverse]">
                <img src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/notion.svg" className="w-8 h-8" alt="Notion" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURE 2: Auto-Pilot Pipelines --- */}
      <section id="workflows" className="py-32 px-6 md:px-12 bg-[#fcfaf8]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row-reverse items-center gap-16 md:gap-24">
          <div className="flex-1 space-y-8">
            <div className="inline-flex items-center gap-2 text-[#c05800] font-bold uppercase tracking-widest text-sm bg-[#c05800]/10 px-4 py-2 rounded-full">
              <Bot className="w-5 h-5" /> Auto-Pilot Action
            </div>
            <h2 className="text-5xl md:text-6xl font-extrabold leading-[1.1] text-zinc-900">
              Let the browser <br /> click for you.
            </h2>
            <p className="text-xl leading-relaxed text-zinc-600 font-medium">
              Tell the browser to book a flight based on a Slack message, or scrape data into Google Sheets. The AI navigates the DOM, inputs text, and executes multi-step workflows autonomously.
            </p>
            <div className="pt-4">
              <Button variant="outline" className="border-2 border-[#c05800] text-[#c05800] hover:bg-[#c05800] hover:text-white rounded-full px-8 py-7 text-lg font-bold transition-all shadow-sm hover:shadow-lg hover:-translate-y-0.5">
                View Workflow Examples <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
          
          <div className="flex-1 w-full relative">
            <div className="absolute -inset-4 bg-[#c05800]/5 rounded-[2.5rem] transform -rotate-3 z-0"></div>
            {/* Visual Abstract: Light Theme Terminal */}
            <div className="w-full aspect-[4/3] bg-white border border-zinc-200 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.06)] p-8 font-mono text-base flex flex-col relative z-10">
              <div className="flex items-center gap-3 mb-8 pb-6 border-b border-zinc-100">
                <div className="w-4 h-4 rounded-full bg-red-400"></div>
                <div className="w-4 h-4 rounded-full bg-amber-400"></div>
                <div className="w-4 h-4 rounded-full bg-green-400"></div>
              </div>
              <div className="space-y-5 flex-1">
                <div className="text-zinc-900 font-bold text-lg">➜ agentos execute "book flight"</div>
                <div className="text-[#c05800] font-semibold flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#c05800] animate-pulse"></div>
                  Connecting to Slack API...
                </div>
                <div className="text-zinc-500 pl-4 border-l-2 border-zinc-200">[OK] Extracted dates: Oct 12 - Oct 16</div>
                <div className="text-[#c05800] font-semibold flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#c05800] animate-pulse"></div>
                  Initializing headless navigation...
                </div>
                <div className="text-zinc-500 pl-4 border-l-2 border-zinc-200 space-y-2">
                  <div>[OK] Opened Google Flights</div>
                  <div>[OK] Input origin: SFO</div>
                  <div>[OK] Input destination: JFK</div>
                </div>
                <div className="text-[#c05800] font-bold animate-pulse flex items-center gap-2">
                  <Search className="w-4 h-4" /> Scanning DOM for lowest fares_
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- COMMAND PALETTE SECTION --- */}
      <section className="py-32 px-6 md:px-12 bg-white border-y border-zinc-100 text-center flex flex-col items-center">
        <div className="relative z-10 flex flex-col items-center max-w-3xl">
          <div className="bg-[#c05800]/10 p-5 rounded-2xl mb-8 border border-[#c05800]/20 text-[#c05800]">
            <Command className="w-14 h-14" strokeWidth={2.5} />
          </div>
          <h2 className="text-5xl md:text-6xl font-extrabold mb-8 text-zinc-900 tracking-tight">Universal Control.</h2>
          <p className="text-xl md:text-2xl text-zinc-600 mb-12 leading-relaxed font-medium">
            Hit <kbd className="bg-zinc-100 px-4 py-2 rounded-lg mx-2 font-mono text-lg border border-zinc-200 text-[#c05800] shadow-sm">Cmd + K</kbd> anywhere on your machine. Access your tabs, search Gmail, or kick off an autonomous workflow without ever touching your mouse.
          </p>
        </div>
      </section>

      {/* --- NUMBERS / PERFORMANCE --- */}
      <section id="performance" className="py-32 px-6 md:px-12 bg-[#fcfaf8]">
        <div className="max-w-7xl mx-auto text-center mb-24">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6 text-zinc-900 tracking-tight">Heavy lifting. Zero bloat.</h2>
          <p className="text-xl text-zinc-600 max-w-2xl mx-auto font-medium">Engineered from the ground up to prioritize performance, security, and absolute data privacy.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          <div className="p-10 border border-zinc-200 rounded-3xl bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgb(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 bg-[#c05800]/10 rounded-2xl flex items-center justify-center mb-8">
              <ShieldCheck className="w-8 h-8 text-[#c05800]" strokeWidth={2} />
            </div>
            <div className="text-5xl font-black text-zinc-900 mb-4">0</div>
            <div className="text-xl font-bold text-zinc-900 mb-4">Ads & Trackers</div>
            <p className="text-zinc-500 leading-relaxed font-medium">Native engine-level blocking prevents data scraping and intrusive ads by default.</p>
          </div>
          
          <div className="p-10 border border-zinc-200 rounded-3xl bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgb(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 bg-[#c05800]/10 rounded-2xl flex items-center justify-center mb-8">
              <Zap className="w-8 h-8 text-[#c05800]" strokeWidth={2} />
            </div>
            <div className="text-5xl font-black text-zinc-900 mb-4">3x</div>
            <div className="text-xl font-bold text-zinc-900 mb-4">Faster Rendering</div>
            <p className="text-zinc-500 leading-relaxed font-medium">Stripped of legacy background processes. Web pages load near-instantly.</p>
          </div>
          
          <div className="p-10 border border-zinc-200 rounded-3xl bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgb(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-300">
            <div className="w-16 h-16 bg-[#c05800]/10 rounded-2xl flex items-center justify-center mb-8">
              <Bot className="w-8 h-8 text-[#c05800]" strokeWidth={2} />
            </div>
            <div className="text-5xl font-black text-zinc-900 mb-4">100%</div>
            <div className="text-xl font-bold text-zinc-900 mb-4">Local AI Option</div>
            <p className="text-zinc-500 leading-relaxed font-medium">Download open-source models to run agents entirely on-device for total privacy.</p>
          </div>
        </div>
      </section>

      {/* --- CTA --- */}
      <section className="py-40 px-6 border-y border-zinc-200 bg-white text-center">
        <h2 className="text-5xl md:text-7xl font-extrabold mb-12 text-zinc-900 tracking-tight">Upgrade your internet.</h2>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Button className="bg-[#c05800] hover:bg-[#a04900] text-white px-12 py-8 rounded-2xl text-xl font-bold w-full sm:w-auto border-none shadow-[0_8px_30px_rgba(192,88,0,0.25)] hover:shadow-[0_12px_40px_rgba(192,88,0,0.4)] hover:-translate-y-1 transition-all">
            Download for Mac
          </Button>
          <Button variant="outline" className="px-12 py-8 rounded-2xl text-xl font-bold border-2 border-zinc-200 bg-transparent hover:bg-zinc-50 text-zinc-900 w-full sm:w-auto hover:-translate-y-1 transition-all shadow-sm">
            Read the Documentation
          </Button>
        </div>
        <p className="mt-10 text-base text-zinc-500 font-medium">Windows and Linux versions currently in closed Alpha.</p>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-20 px-6 md:px-12 bg-[#fcfaf8]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-16 md:gap-8">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-[#c05800] p-1.5 rounded-lg text-white shadow-sm">
                <Globe className="w-5 h-5" />
              </div>
              <div className="text-2xl font-extrabold tracking-tight text-zinc-900">
                AgentOS
              </div>
            </div>
            <p className="text-zinc-500 text-base max-w-xs leading-relaxed font-medium">
              The autonomous web browser. Making the internet work for you, not the other way around.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-16 sm:gap-24">
            <div className="flex flex-col gap-5 text-base">
              <span className="font-extrabold text-zinc-900 uppercase tracking-widest text-xs mb-2">Product</span>
              <a href="#" className="text-zinc-500 font-medium hover:text-[#c05800] transition-colors">Download</a>
              <a href="#" className="text-zinc-500 font-medium hover:text-[#c05800] transition-colors">Pricing</a>
              <a href="#" className="text-zinc-500 font-medium hover:text-[#c05800] transition-colors">Changelog</a>
            </div>
            <div className="flex flex-col gap-5 text-base">
              <span className="font-extrabold text-zinc-900 uppercase tracking-widest text-xs mb-2">Company</span>
              <a href="#" className="text-zinc-500 font-medium hover:text-[#c05800] transition-colors">About Us</a>
              <a href="#" className="text-zinc-500 font-medium hover:text-[#c05800] transition-colors">Careers</a>
              <a href="#" className="text-zinc-500 font-medium hover:text-[#c05800] transition-colors">Privacy Policy</a>
            </div>
            <div className="flex flex-col gap-5 text-base">
              <span className="font-extrabold text-zinc-900 uppercase tracking-widest text-xs mb-2">Connect</span>
              <a href="#" className="text-zinc-500 font-medium hover:text-[#c05800] transition-colors">Twitter / X</a>
              <a href="#" className="text-zinc-500 font-medium hover:text-[#c05800] transition-colors">GitHub</a>
              <a href="#" className="text-zinc-500 font-medium hover:text-[#c05800] transition-colors">Discord</a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-zinc-200 text-base text-zinc-400 font-medium flex flex-col md:flex-row justify-between items-center gap-6">
          <p>© {new Date().getFullYear()} AgentOS Inc. All rights reserved.</p>
          <div className="flex items-center gap-3 bg-white px-5 py-2.5 rounded-xl border border-zinc-200 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-[#c05800] animate-pulse"></span>
            <span className="font-bold text-xs uppercase tracking-widest text-zinc-900">All systems operational</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
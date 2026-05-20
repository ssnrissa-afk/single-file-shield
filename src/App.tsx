import React, { useState, useEffect } from "react";
import { 
  Shield, 
  Lock, 
  Zap, 
  Globe, 
  Smartphone, 
  Server, 
  ArrowRight, 
  Download,
  Menu,
  X,
  CheckCircle2,
  Activity,
  ChevronRight
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Toaster, toast } from "sonner";

const LOGO_URL = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/2fc98d7d-427b-4390-a16a-9135b1df9578/vpn-logo-50c0696c-1779270781535.webp";
const HERO_URL = "https://storage.googleapis.com/dala-prod-public-storage/generated-images/2fc98d7d-427b-4390-a16a-9135b1df9578/vpn-hero-230ce914-1779270781560.webp";

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const features = [
    {
      title: "Secure Tunneling",
      description: "Military-grade encryption for all your network traffic using advanced VpnService architecture.",
      icon: Shield,
      color: "text-blue-500",
      bg: "bg-blue-500/10"
    },
    {
      title: "Ultra Low Latency",
      description: "Direct socket connections with optimized buffer sizes for seamless streaming and gaming.",
      icon: Zap,
      color: "text-purple-500",
      bg: "bg-purple-500/10"
    },
    {
      title: "Global Reach",
      description: "Connect to our worldwide network of high-speed proxy servers with a single tap.",
      icon: Globe,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 selection:bg-purple-500/30">
      <Toaster position="top-center" richColors />
      
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-slate-950/80 backdrop-blur-md border-b border-slate-800 py-3" : "bg-transparent py-5"}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="Logo" className="w-10 h-10 rounded-xl" />
            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
              K.BlissEaziTecH
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Features</a>
            <a href="#android" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Android Shell</a>
            <a href="#servers" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Network</a>
            <Button variant="outline" className="border-slate-700 bg-slate-900/50 hover:bg-slate-800">
              Client Portal
            </Button>
            <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500">
              Get Started
            </Button>
          </div>

          <button className="md:hidden text-slate-400" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-slate-950 pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              <a href="#features" className="text-lg font-medium border-b border-slate-800 pb-2" onClick={() => setIsMobileMenuOpen(false)}>Features</a>
              <a href="#android" className="text-lg font-medium border-b border-slate-800 pb-2" onClick={() => setIsMobileMenuOpen(false)}>Android Shell</a>
              <a href="#servers" className="text-lg font-medium border-b border-slate-800 pb-2" onClick={() => setIsMobileMenuOpen(false)}>Network</a>
              <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 py-6">Download Now</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-1 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Badge variant="outline" className="mb-6 border-blue-500/30 bg-blue-500/5 text-blue-400 px-4 py-1">
                  Next-Gen VPN Architecture
                </Badge>
                <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
                  Secure Your Digital <br />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
                    Legacy Everywhere.
                  </span>
                </h1>
                <p className="text-slate-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                  K.BlissEaziTecH provides high-performance VPN solutions for Android. Experience unrestricted access with our custom-built proxy tunnel technology.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button size="lg" className="bg-white text-slate-950 hover:bg-slate-200 h-14 px-8 text-lg font-semibold group">
                    Deploy Android Shell <Download className="ml-2 w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
                  </Button>
                  <Button size="lg" variant="outline" className="border-slate-700 hover:bg-slate-900 h-14 px-8 text-lg">
                    View Network Status
                  </Button>
                </div>
              </motion.div>
            </div>
            
            <motion.div 
              className="flex-1 w-full max-w-[500px]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-3xl blur-2xl opacity-20 animate-pulse" />
                <img 
                  src={HERO_URL} 
                  alt="VPN Interface" 
                  className="relative rounded-3xl border border-slate-800 shadow-2xl w-full"
                />
                
                {/* Floating UI element */}
                <div className="absolute -bottom-6 -left-6 bg-slate-900/90 backdrop-blur border border-slate-800 p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce-slow">
                  <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="text-emerald-500" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">STATUS</div>
                    <div className="text-sm font-bold">TUNNEL ACTIVE</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Stats Section */}
      <section className="py-20 border-y border-slate-900 bg-slate-950/50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Active Nodes", value: "240+" },
              { label: "Daily Users", value: "15k+" },
              { label: "Uptime", value: "99.99%" },
              { label: "Countries", value: "62" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-bold mb-1 text-white">{stat.value}</div>
                <div className="text-sm text-slate-500 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Engineered for Performance</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Our architecture focuses on minimal overhead and maximum security using standard Android VpnService components.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <Card key={i} className="bg-slate-900/50 border-slate-800 hover:border-blue-500/50 transition-colors group">
                <CardContent className="p-8">
                  <div className={`w-14 h-14 ${feature.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon className={`w-8 h-8 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-slate-400 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Android Shell Info Section */}
      <section id="android" className="py-24 bg-slate-900/30">
        <div className="container mx-auto px-6">
          <div className="bg-slate-900 border border-slate-800 rounded-[2rem] overflow-hidden flex flex-col lg:flex-row">
            <div className="p-10 lg:p-16 flex-1">
              <Badge className="bg-purple-500/20 text-purple-400 hover:bg-purple-500/20 mb-6">
                Developer Release
              </Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Android Shell Ready</h2>
              <p className="text-slate-400 text-lg mb-8">
                Our lightweight Android implementation allows developers to deploy a full VPN client in minutes. The single-file Kotlin shell handles system-level tunnel establishment and data relaying.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Native Android VpnService integration",
                  "Single-file Kotlin implementation",
                  "Custom Proxy-over-Socket relay",
                  "Foreground notification support",
                  "Auto-reconnect capabilities"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-purple-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                onClick={() => toast.success("Opening repository for download...")}
                className="bg-purple-600 hover:bg-purple-500 h-14 px-10 text-lg"
              >
                Access Kotlin Source <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
            
            <div className="flex-1 bg-slate-950 p-6 flex items-center justify-center relative overflow-hidden group">
               {/* Code Preview Mockup */}
               <div className="w-full h-full bg-slate-900 rounded-xl border border-slate-800 p-6 font-mono text-xs text-blue-300 overflow-hidden shadow-2xl relative z-10">
                 <div className="flex gap-2 mb-4">
                   <div className="w-3 h-3 rounded-full bg-red-500/50" />
                   <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                   <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
                 </div>
                 <div className="space-y-1">
                   <p><span className="text-purple-400">class</span> MainActivity : AppCompatActivity() &#123;</p>
                   <p className="pl-4"><span className="text-purple-400">private fun</span> startVpn() &#123;</p>
                   <p className="pl-8 text-slate-500">// Establish tunnel</p>
                   <p className="pl-8">vpnInterface = Builder()</p>
                   <p className="pl-12">.setSession(<span className="text-orange-300">"K.BlissEaziTecH"</span>)</p>
                   <p className="pl-12">.addAddress(VPN_ADDRESS, VPN_PREFIX)</p>
                   <p className="pl-12">.addRoute(<span className="text-orange-300">"0.0.0.0"</span>, 0)</p>
                   <p className="pl-12">.establish()</p>
                   <p className="pl-4">&#125;</p>
                   <p>&#125;</p>
                 </div>
               </div>
               
               <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/10 blur-[80px] rounded-full group-hover:bg-purple-600/20 transition-colors" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-slate-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={LOGO_URL} alt="Logo" className="w-8 h-8 rounded-lg" />
                <span className="font-bold text-lg tracking-tight">K.BlissEaziTecH VPN</span>
              </div>
              <p className="text-slate-500 text-sm max-w-xs">
                Premium network privacy tools for the modern age. Built with passion for security.
              </p>
            </div>
            
            <div className="flex gap-8 text-sm text-slate-500">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Documentation</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
            
            <div className="text-slate-600 text-sm">
              &copy; {new Date().getFullYear()} K.BlissEaziTecH. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
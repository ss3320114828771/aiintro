import Image from 'next/image';
import Link from 'next/link';

export default function LoginPage() {
  const socialLogins = [
    { name: 'WhatsApp', icon: '💬', color: 'hover:bg-green-600', border: 'border-green-500/50' },
    { name: 'YouTube', icon: '📺', color: 'hover:bg-red-600', border: 'border-red-500/50' },
    { name: 'Facebook', icon: '👥', color: 'hover:bg-blue-600', border: 'border-blue-500/50' },
    { name: 'GitHub', icon: '🐙', color: 'hover:bg-gray-800', border: 'border-gray-500/50' },
  ];

  return (
    <main className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/nature1.jpg" 
          alt="background" 
          fill 
          className="object-cover opacity-10 scale-110 blur-sm"
        />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* RGB Animated Container */}
        <div className="glass-card p-8 md:p-12 animate-rgb-glow border-2 shadow-2xl">
          
          <div className="text-center mb-10">
            <div className="relative w-20 h-20 mx-auto mb-4 rounded-2xl overflow-hidden border-2 border-white/20">
              <Image src="/sajid.jpeg" alt="Sajid AI" fill className="object-cover" />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tighter">AGENTIC PORTAL</h1>
            <p className="text-gray-400 text-sm mt-2 uppercase tracking-widest">Secure Access Terminal</p>
          </div>

          {/* Standard Login Fields */}
          <form className="space-y-4 mb-8">
            <div className="space-y-1">
              <input 
                type="hafizsyedsajidhussain@gmail.com" 
                placeholder="Access Identity (Email)" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-all"
              />
            </div>
            <div className="space-y-1">
              <input 
                type="password" 
                placeholder="Security Key" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-all"
              />
            </div>
            <button className="w-full bg-linear-to-r from-purple-600 to-blue-600 text-white font-black py-3 rounded-xl shadow-lg hover:shadow-purple-500/20 transform transition active:scale-95 uppercase tracking-widest">
              Authorize Entry
            </button>
          </form>

          {/* Divider */}
          <div className="relative flex items-center mb-8">
            <div className="grow border-t border-white/10"></div>
            <span className="shrink mx-4 text-gray-500 text-xs font-bold uppercase">Or Link Via</span>
            <div className="grow border-t border-white/10"></div>
          </div>

          {/* Social Social Media Grid */}
          <div className="grid grid-cols-2 gap-4">
            {socialLogins.map((app) => (
              <button 
                key={app.name}
                className={`flex items-center justify-center gap-2 p-3 rounded-xl border ${app.border} bg-white/5 text-white text-sm font-bold transition-all duration-300 ${app.color} group`}
              >
                <span className="text-lg group-hover:scale-125 transition-transform">{app.icon}</span>
                {app.name}
              </button>
            ))}
          </div>

          <div className="mt-8 text-center text-xs text-gray-500">
            <p>New to the Agentic Revolution? <Link href="/contact" className="text-purple-400 hover:underline">Request Access</Link></p>
          </div>
        </div>

        {/* Branding Footer */}
        <p className="text-center mt-6 text-gray-600 font-mono text-[10px] uppercase tracking-[0.3em]">
          Powered by Sajid.AI &bull; Secure Protocol 2026
        </p>
      </div>
    </main>
  );
}
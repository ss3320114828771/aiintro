import Image from 'next/image';
import { ActionButton } from '@/components/MulticolouredButton';

export default function AboutPage() {
  const stats = [
    { label: "Automations Built", value: "500+" },
    { label: "AI Agents Deployed", value: "120+" },
    { label: "Efficiency Gains", value: "85%" },
    { label: "Coffee Consumed", value: "∞" },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-white pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black mb-4">
            The Vision Behind <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-600">Sajid.AI</span>
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            We don't just build websites; we build autonomous digital ecosystems that think, learn, and evolve.
          </p>
        </div>

        {/* Hero Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          
          {/* Main Profile Card */}
          <div className="md:col-span-2 glass-card p-8 flex flex-col md:flex-row items-center gap-8 border-t-4 border-t-purple-500">
            <div className="relative w-48 h-48 shrink-0 animate-rgb-glow rounded-2xl overflow-hidden border-2">
              <Image 
                src="/sajid.jpeg" 
                alt="Sajid - AI Architect" 
                fill 
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl font-bold mb-3">Sajid — Lead AI Architect</h2>
              <p className="text-gray-300 leading-relaxed">
                With a passion for **Agentic Automation**, Sajid focuses on bridging the gap between human 
                creativity and machine efficiency. Specializing in Next.js and advanced AI orchestration, 
                every project is built with the future in mind.
              </p>
            </div>
          </div>

          {/* Secondary Image Card */}
          <div className="glass-card overflow-hidden relative group">
            <Image 
              src="/n1.jpeg" 
              alt="Workstation" 
              fill 
              className="object-cover transition duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/40 flex items-end p-6">
              <p className="font-bold text-xl uppercase tracking-tighter">Precision Engineering</p>
            </div>
          </div>
        </div>

        {/* Nature & Tech Integration Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative h-100 rounded-3xl overflow-hidden shadow-2xl">
            <Image 
              src="/nature1.jpg" // Ensure you have this or similar in /public
              alt="Natural Intelligence" 
              fill 
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-transparent to-transparent" />
          </div>
          
          <div className="space-y-6">
            <h3 className="text-4xl font-black">Inspired by Nature, <br/>Perfected by Code</h3>
            <p className="text-gray-400 text-lg italic">
              "Nature is the ultimate automation system. We replicate its efficiency using TypeScript and Neural Networks."
            </p>
            <div className="flex gap-4">
              <ActionButton text="Our Process" colorClass="bg-emerald-500 text-white border-emerald-700" />
              <ActionButton text="Connect" colorClass="bg-pink-500 text-white border-pink-700" />
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="glass-card p-6 text-center border-b-4 border-b-cyan-500">
              <div className="text-4xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500 uppercase font-bold tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}
"use client"; 

import Image from 'next/image';
import { ActionButton } from '@/components/MulticolouredButton';
// Line 5 Fix: Ensure RGBText.tsx exists in src/components/
import RGBText from '@/components/RGBText'; 

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white pt-32 pb-20 px-4 relative overflow-hidden">
      
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tighter">
            LET&apos;S <RGBText>AUTOMATE</RGBText> YOUR WORLD
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Ready to deploy an Agentic AI solution? Drop a message and let&apos;s build the future together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          {/* Contact Info Section */}
          <div className="space-y-6">
            <div className="glass-card p-8 h-full relative overflow-hidden group">
              <Image 
                src="/nature2.jpg" 
                alt="Connect with Nature" 
                fill 
                className="object-cover opacity-30 transition duration-700 group-hover:scale-110"
              />
              <div className="relative z-10">
                <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
                <div className="space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/50">
                      📍
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 uppercase font-bold">Location</p>
                      <p className="font-medium">AI Innovation Hub, Digital Street</p>
                    </div>
                  </div>
                  {/* ... other info items ... */}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Section */}
          <div className="glass-card p-8 md:p-12 border-l-4 border-l-yellow-400">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-gray-400">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Sajid ..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-yellow-400 transition"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-gray-400">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="hello@ai.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-yellow-400 transition"
                  />
                </div>
              </div>

              <div className="pt-4">
                <ActionButton 
                  text="Send Message" 
                  colorClass="bg-yellow-400 text-black border-yellow-700 w-full md:w-auto" 
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
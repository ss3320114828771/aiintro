"use client"; // Interactivity ke liye lazmi hai

import Image from 'next/image';
/**
 * FIX 1: Path ko '@/components/...' mein badal diya hai.
 * FIX 2: Spelling 'MultiColoredButton' check karein (American spelling aksar standard hoti hai).
 */
import { ActionButton } from '@/components/MulticolouredButton'; 
import RGBText from '@/components/RGBText'; 

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white pt-32 pb-20 px-4 relative overflow-hidden">
      
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full -z-10 animate-pulse" />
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
          
          {/* Contact Info & Image Section */}
          <div className="space-y-6">
            <div className="relative group rounded-3xl overflow-hidden border border-white/10 bg-white/5 p-8 h-full">
              <Image 
                src="/nature2.jpg" 
                alt="Connect with Nature" 
                fill 
                className="object-cover opacity-20 transition duration-700 group-hover:scale-110 -z-10"
              />
              <div className="relative z-10">
                <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
                <div className="space-y-8">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center border border-purple-500/50 shadow-lg shadow-purple-500/20">
                      📍
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Location</p>
                      <p className="font-medium text-lg text-gray-200">AI Innovation Hub, Digital Street</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center border border-blue-500/50 shadow-lg shadow-blue-500/20">
                      📧
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">Email</p>
                      <p className="font-medium text-lg text-gray-200">sajid@agentic-automation.ai</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center border border-green-500/50 shadow-lg shadow-green-500/20">
                      💬
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase font-bold tracking-widest">WhatsApp</p>
                      <p className="font-medium text-lg text-gray-200">+123 456 7890</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Section (Glassmorphism) */}
          <div className="backdrop-blur-xl bg-white/3 p-8 md:p-12 border border-white/10 rounded-3xl shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-yellow-400" />
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Sajid ..."
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-yellow-400 focus:bg-white/10 transition"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="hello@ai.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-yellow-400 focus:bg-white/10 transition"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Project Type</label>
                <div className="relative">
                  <select className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-yellow-400 transition appearance-none cursor-pointer">
                    <option>Agentic AI Development</option>
                    <option>Web Automation</option>
                    <option>E-commerce Integration</option>
                    <option>General Inquiry</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">▼</div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Your Message</label>
                <textarea 
                  rows={4} 
                  placeholder="How can we help your business thrive?"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-yellow-400 focus:bg-white/10 transition resize-none"
                ></textarea>
              </div>

              <div className="pt-4">
                <ActionButton 
                  text="Send Message" 
                  colorClass="bg-yellow-400 text-black border-yellow-700 w-full font-bold py-4 rounded-xl hover:scale-[1.02] transition-transform shadow-xl shadow-yellow-400/10" 
                />
              </div>
            </form>
          </div>

        </div>
      </div>
    </main>
  );
}
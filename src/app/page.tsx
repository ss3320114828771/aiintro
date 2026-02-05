"use client"; 

import Image from 'next/image';
/**
 * FIX: Spelling match karna lazmi hai. 
 * Maine isse standard 'MultiColoredButton' par set kar diya hai.
 */
import { ActionButton } from '@/components/MulticolouredButton'; 
import RGBText from '@/components/RGBText'; 

export default function Home() {
  return (
    <main className="min-h-screen pt-32 px-4 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
            Next-Gen <RGBText>Agentic</RGBText> Automation
          </h1>
          <p className="text-xl text-gray-400 mb-8 font-medium">
            Empowering business with autonomous AI workflows.
          </p>
          <div className="flex flex-wrap gap-4">
            <ActionButton text="Get Started" colorClass="bg-yellow-400 text-black border-yellow-600" />
            <ActionButton text="View Portfolio" colorClass="bg-cyan-400 text-black border-cyan-600" />
          </div>
        </div>

        <div className="relative flex justify-center">
          {/* Main Hero Image */}
          <div className="relative w-80 h-80 animate-rgb-glow rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl">
            <Image 
              src="/sajid.jpeg" 
              alt="Sajid Portrait" 
              fill 
              className="object-cover" 
              priority 
            />
          </div>
          {/* Decorative Side Image */}
          <div className="absolute -bottom-10 -right-10 w-48 h-48 border-4 border-white rounded-3xl overflow-hidden hidden lg:block shadow-2xl">
            <Image 
              src="/n1.jpeg" 
              alt="Automation Concept" 
              fill 
              className="object-cover" 
            />
          </div>
        </div>
      </div>

      <section className="mt-40 max-w-4xl mx-auto pb-20">
        <h2 className="text-4xl font-bold mb-6 border-l-4 border-purple-500 pl-4">
          Redefining Efficiency
        </h2>
        <div className="text-gray-300 leading-relaxed text-lg space-y-4">
          <p>
            In the rapidly evolving landscape of 2026, **Agentic AI** has moved beyond simple chat. 
            It is about systems that can reason, plan, and execute tasks independently.
          </p>
        </div>
      </section>
    </main>
  );
}
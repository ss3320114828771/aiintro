// src/components/Navbar.tsx
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 p-4">
      <div className="max-w-7xl mx-auto glass-card px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-black italic text-transparent bg-clip-text bg-linear-to-r from-purple-400 to-pink-600">
          SAJID.AI
        </Link>
        <div className="hidden md:flex space-x-8 font-medium">
          <Link href="/" className="hover:text-purple-400">Home</Link>
          <Link href="/about" className="hover:text-purple-400">About</Link>
          <Link href="/scope" className="hover:text-purple-400">AI Scope</Link>
          <Link href="/contact" className="hover:text-purple-400">Contact</Link>
        </div>
        <Link href="/login">
          <button className="bg-white text-black px-4 py-2 rounded-lg font-bold hover:bg-purple-500 hover:text-white transition">Login</button>
        </Link>
      </div>
    </nav>
  );
}
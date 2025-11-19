"use client";

import Link from "next/link";

export default function Navbar({ onOpenModal, onOpenSignup }) {
  return (
    <header className="w-full bg-white border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        <div className="flex items-center gap-10">

          <Link href="/">
            <span className="text-2xl font-bold text-purple-700 cursor-pointer">
              podia
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-700">
            <button className="hover:text-black flex items-center gap-1">
              Features 
            </button>
            <Link href="#" className="hover:text-black">Examples</Link>
            <Link href="#" className="hover:text-black">Pricing</Link>
            <Link href="#" className="hover:text-black">Demo</Link>
            <button className="hover:text-black flex items-center gap-1">
              Resources 
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button 
            className="text-sm text-gray-700 hover:text-black" 
            onClick={onOpenModal}
          >
            Login
          </button>

          <button 
            className="bg-purple-700 text-white text-sm px-5 py-2 rounded-full hover:bg-purple-800 transition"
            onClick={onOpenSignup}
          >
            Sign up free
          </button>
        </div>
      </div>
    </header>
  );
}

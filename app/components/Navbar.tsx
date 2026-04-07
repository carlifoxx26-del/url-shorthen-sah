'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="container mx-auto px-6 py-10">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-10">
          <Link href="/">
            <Image src="/images/logo.svg" alt="Shortly Logo" width={121} height={33} />
          </Link>
          <div className="hidden md:flex items-center gap-8 font-bold text-neutral-grayish-violet text-sm">
            <Link href="#" className="hover:text-neutral-very-dark-blue transition-colors">Features</Link>
            <Link href="#" className="hover:text-neutral-very-dark-blue transition-colors">Pricing</Link>
            <Link href="#" className="hover:text-neutral-very-dark-blue transition-colors">Resources</Link>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-8 font-bold text-neutral-grayish-violet text-sm">
          <Link href="#" className="hover:text-neutral-very-dark-blue transition-colors">Login</Link>
          <Link href="#" className="bg-primary-cyan hover:bg-primary-cyan-hover text-white px-6 py-2 rounded-full transition-colors">Sign Up</Link>
        </div>

        {/* Mobile Hamburger Icon */}
        <button className="md:hidden focus:outline-none" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <svg className="w-6 h-6 text-neutral-grayish-violet" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M4 6h16M4 12h16m-7 6h7"></path>
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-24 left-6 right-6 bg-primary-dark-violet rounded-xl p-6 flex flex-col items-center gap-6 text-white font-bold z-50">
          <Link href="#">Features</Link>
          <Link href="#">Pricing</Link>
          <Link href="#">Resources</Link>
          <div className="w-full border-t border-neutral-grayish-violet opacity-30 my-2"></div>
          <Link href="#">Login</Link>
          <Link href="#" className="bg-primary-cyan w-full text-center py-3 rounded-full hover:bg-primary-cyan-hover transition-colors">Sign Up</Link>
        </div>
      )}
    </nav>
  );
}

'use client';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Shortener from './components/Shortener';
import LinkItem from './components/LinkItem';
import Statistics from './components/Statistics';
import CTA from './components/CTA';
import Footer from './components/Footer';

interface LinkPair {
  original: string;
  short: string;
}

export default function Home() {
  const [links, setLinks] = useState<LinkPair[]>([]);

  // Load from local/session storage on initial client render
  useEffect(() => {
    const saved = localStorage.getItem('shortly-links');
    if (saved) {
      try {
        // eslint-disable-next-line react-hooks/rules-of-hooks, @typescript-eslint/no-explicit-any, react-hooks/exhaustive-deps
        setLinks(JSON.parse(saved));
      } catch {
        // ignore
      }
    }
  }, []);

  const handleShorten = (original: string, short: string) => {
    const newLinks = [{ original, short }, ...links];
    setLinks(newLinks);
    localStorage.setItem('shortly-links', JSON.stringify(newLinks));
  };

  return (
    <div className="flex flex-col min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      
      {/* Background for the lower section starts behind the shortener */}
      <div className="bg-neutral-100 bg-opacity-50 relative mt-20">
        <Shortener onShorten={handleShorten} />
        
        {/* Links List Area */}
        <div className="container mx-auto px-6 max-w-6xl mt-6 md:mt-10 relative z-10 flex flex-col gap-4">
          {links.map((link, i) => (
             <LinkItem key={i} originalUrl={link.original} shortUrl={link.short} />
          ))}
        </div>

        <Statistics />
      </div>

      <CTA />
      <Footer />
    </div>
  );
}

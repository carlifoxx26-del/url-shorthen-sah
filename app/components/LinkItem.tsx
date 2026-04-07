'use client';
import { useState } from 'react';

interface LinkItemProps {
  originalUrl: string;
  shortUrl: string;
}

export default function LinkItem({ originalUrl, shortUrl }: LinkItemProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm flex flex-col md:flex-row items-center justify-between p-4 md:p-6 mb-4 w-full">
      <p className="text-neutral-very-dark-blue truncate w-full md:w-auto md:max-w-[50%] pb-3 md:pb-0 border-b md:border-b-0 border-gray-200 mb-3 md:mb-0">
        {originalUrl}
      </p>
      
      <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
        <p className="text-primary-cyan w-full text-left md:w-auto">
          {shortUrl}
        </p>
        <button
          onClick={handleCopy}
          className={`w-full md:w-auto px-8 py-2 rounded-lg font-bold text-white transition-colors duration-200 ${
            copied ? 'bg-primary-dark-violet' : 'bg-primary-cyan hover:bg-primary-cyan-hover'
          }`}
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
    </div>
  );
}

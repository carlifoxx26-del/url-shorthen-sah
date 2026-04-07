'use client';
import { useState } from 'react';
import axios from 'axios';

interface ShortenerProps {
  onShorten: (original: string, short: string) => void;
}

export default function Shortener({ onShorten }: ShortenerProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) {
      setError('Please add a link');
      return;
    }

    // Basic URL validation
    try {
      new URL(url.startsWith('http') ? url : `https://${url}`);
    } catch {
      setError('Please enter a valid link');
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      // Using spoo.me free API for URL shortening
      const formattedUrl = url.startsWith('http') ? url : `https://${url}`;
      
      const params = new URLSearchParams();
      params.append('url', formattedUrl);

      const response = await axios.post('https://spoo.me/', params, {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          'Accept': 'application/json',
        },
      });

      onShorten(formattedUrl, response.data.short_url);
      setUrl('');
    } catch (err: any) {
      console.error('Axios error:', err);
      setError('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative -mt-20 md:-mt-24 z-10 mx-6 md:mx-auto max-w-6xl">
      <div 
        className="bg-primary-dark-violet rounded-lg p-6 md:p-12"
        style={{
          backgroundImage: 'url(/images/bg-shorten-desktop.svg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Mobile background override via media query inside class below could be an option, but for simplicity we rely on background-size cover. Alternatively we can use Tailwind background image arbitrary values classes with modifiers */}
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 md:gap-6 relative">
          <div className="flex-1 w-full m-0 p-0 relative bg-white bg-opacity-50 rounded-lg">
            <input
              type="text"
              placeholder="Shorten a link here..."
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (error) setError('');
              }}
              className={`w-full py-4 px-6 rounded-lg text-lg focus:outline-none placeholder-neutral-grayish-violet ${
                error ? 'border-4 border-secondary-red' : ''
              }`}
            />
            {error && (
              <p className="absolute -bottom-6 left-0 text-secondary-red text-sm italic font-medium mt-2 md:mt-0">
                {error}
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full md:w-auto bg-primary-cyan hover:bg-primary-cyan-hover text-white font-bold text-lg py-4 px-10 rounded-lg transition-colors whitespace-nowrap disabled:opacity-75 md:mt-0"
          >
            {isLoading ? 'Shortening...' : 'Shorten It!'}
          </button>
        </form>
      </div>
    </div>
  );
}

import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-32">
      <div className="container mx-auto px-6 flex flex-col-reverse md:flex-row items-center mt-10 md:mt-24">
        {/* Text Content */}
        <div className="w-full md:w-1/2 text-center md:text-left mt-12 md:mt-0 px-2 lg:pr-24">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4 tracking-tight">
            More than just shorter links
          </h1>
          <p className="text-neutral-grayish-violet text-lg md:text-xl mb-8 leading-relaxed max-w-lg mx-auto md:mx-0">
            Build your brand&apos;s recognition and get detailed insights on how your links are performing.
          </p>
          <Link href="#" className="inline-block bg-primary-cyan hover:bg-primary-cyan-hover text-white font-bold px-10 py-4 rounded-full transition-colors text-lg">
            Get Started
          </Link>
        </div>

        {/* Illustration */}
        <div className="w-full md:w-1/2 relative min-h-[300px] md:min-h-[400px] flex justify-center md:justify-end">
          <div className="absolute top-0 right-[-100px] md:right-[-200px] w-[130%] max-w-[800px]">
            <Image 
              src="/images/illustration-working.svg" 
              alt="Person working at a desk" 
              width={733} 
              height={482} 
              className="w-full h-auto object-cover md:object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

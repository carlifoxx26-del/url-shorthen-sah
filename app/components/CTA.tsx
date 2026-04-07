import Link from 'next/link';

export default function CTA() {
  return (
    <section 
      className="bg-primary-dark-violet py-16 text-center"
      style={{
        backgroundImage: 'url(/images/bg-boost-desktop.svg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Boost your links today</h2>
        <Link href="#" className="inline-block bg-primary-cyan hover:bg-primary-cyan-hover text-white font-bold px-10 py-3 rounded-full transition-colors text-lg">
          Get Started
        </Link>
      </div>
    </section>
  );
}

import Image from 'next/image';

export default function Statistics() {
  const cards = [
    {
      title: 'Brand Recognition',
      body: "Boost your brand recognition with each click. Generic links don't mean a thing. Branded links help instill confidence in your content.",
      icon: '/images/icon-brand-recognition.svg',
      offset: 'md:mt-0',
    },
    {
      title: 'Detailed Records',
      body: 'Gain insights into who is clicking your links. Knowing when and where people engage with your content helps inform better decisions.',
      icon: '/images/icon-detailed-records.svg',
      offset: 'md:mt-12',
    },
    {
      title: 'Fully Customizable',
      body: 'Improve brand awareness and content discoverability through customizable links, supercharging audience engagement.',
      icon: '/images/icon-fully-customizable.svg',
      offset: 'md:mt-24',
    },
  ];

  return (
    <section className="pt-32 pb-40 text-center">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="mb-24">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Advanced Statistics</h2>
          <p className="text-neutral-grayish-violet max-w-[500px] mx-auto leading-relaxed">
            Track how your links are performing across the web with our advanced statistics dashboard.
          </p>
        </div>

        <div className="relative flex flex-col md:flex-row gap-8">
          {/* Cyan connecting line */}
          <div className="absolute left-1/2 md:left-0 top-0 bottom-0 md:top-1/2 w-2 md:w-full md:h-2 bg-primary-cyan transform -translate-x-1/2 md:translate-x-0 md:-translate-y-1/2 z-0"></div>

          {cards.map((card, index) => (
            <div key={index} className={`relative bg-white rounded-md p-8 pt-0 shadow-sm text-center md:text-left z-10 flex-1 ${card.offset}`}>
              {/* Icon floating circle */}
              <div className="bg-primary-dark-violet rounded-full w-20 h-20 flex items-center justify-center p-5 absolute -top-10 left-1/2 md:left-8 transform -translate-x-1/2 md:translate-x-0">
                <Image src={card.icon} alt={card.title} width={40} height={40} className="w-full h-full object-contain" />
              </div>
              
              <h3 className="text-xl font-bold text-neutral-very-dark-blue mt-16 mb-4">{card.title}</h3>
              <p className="text-neutral-grayish-violet text-sm leading-relaxed">
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

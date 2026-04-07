import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-neutral-very-dark-violet text-white py-16">
      <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row justify-between items-center md:items-start text-center md:text-left gap-10 md:gap-0">
        
        {/* Logo */}
        <div className="md:w-1/4 pt-2">
          {/* Using a filter to make the SVG white, or we could just use Next/Image with a generic SVG and CSS filter. As it's an inline SVG in the original design often, we'll try a css filter approach or assume we have a white logo. The design shows a white logo.  */}
          {/* Note: since logo.svg is dark, we can apply an invert filter or brightness filter */}
          <Link href="/">
            <Image 
              src="/images/logo.svg" 
              alt="Shortly Logo" 
              width={121} 
              height={33} 
              className="brightness-0 invert mx-auto md:mx-0"
            />
          </Link>
        </div>

        {/* Links Container */}
        <div className="flex flex-col md:flex-row gap-10 md:gap-20">
          <div>
            <h4 className="font-bold mb-4 md:mb-6">Features</h4>
            <ul className="flex flex-col gap-2 text-sm text-neutral-grayish-violet">
              <li><Link href="#" className="hover:text-primary-cyan transition-colors">Link Shortening</Link></li>
              <li><Link href="#" className="hover:text-primary-cyan transition-colors">Branded Links</Link></li>
              <li><Link href="#" className="hover:text-primary-cyan transition-colors">Analytics</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 md:mb-6">Resources</h4>
            <ul className="flex flex-col gap-2 text-sm text-neutral-grayish-violet">
              <li><Link href="#" className="hover:text-primary-cyan transition-colors">Blog</Link></li>
              <li><Link href="#" className="hover:text-primary-cyan transition-colors">Developers</Link></li>
              <li><Link href="#" className="hover:text-primary-cyan transition-colors">Support</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 md:mb-6">Company</h4>
            <ul className="flex flex-col gap-2 text-sm text-neutral-grayish-violet">
              <li><Link href="#" className="hover:text-primary-cyan transition-colors">About</Link></li>
              <li><Link href="#" className="hover:text-primary-cyan transition-colors">Our Team</Link></li>
              <li><Link href="#" className="hover:text-primary-cyan transition-colors">Careers</Link></li>
              <li><Link href="#" className="hover:text-primary-cyan transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        {/* Social Icons */}
        <div className="flex gap-6 items-start mt-4 md:mt-0">
          <Link href="#" className="hover:opacity-75 transition-opacity">
            <Image src="/images/icon-facebook.svg" alt="Facebook" width={24} height={24} />
          </Link>
          <Link href="#" className="hover:opacity-75 transition-opacity">
            <Image src="/images/icon-twitter.svg" alt="Twitter" width={24} height={20} />
          </Link>
          <Link href="#" className="hover:opacity-75 transition-opacity">
            <Image src="/images/icon-pinterest.svg" alt="Pinterest" width={24} height={24} />
          </Link>
          <Link href="#" className="hover:opacity-75 transition-opacity">
            <Image src="/images/icon-instagram.svg" alt="Instagram" width={24} height={24} />
          </Link>
        </div>

      </div>
    </footer>
  );
}

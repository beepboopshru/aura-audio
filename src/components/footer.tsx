import Link from 'next/link';
import { Music, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { EmailSignupForm } from './email-signup-form';

export function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-gray-300">
      <div className="container py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <Music className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-white font-headline">
                Aura Audio
              </span>
            </Link>
            <p className="text-sm">
              Premium headphones for exceptional audio experiences.
            </p>
            <div className="mt-4 flex space-x-4">
              <Link href="#" className="text-gray-400 hover:text-primary"><Facebook /></Link>
              <Link href="#" className="text-gray-400 hover:text-primary"><Twitter /></Link>
              <Link href="#" className="text-gray-400 hover:text-primary"><Instagram /></Link>
              <Link href="#" className="text-gray-400 hover:text-primary"><Youtube /></Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-2">
            <div>
              <h3 className="font-semibold text-white">Quick Links</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="/" className="hover:text-primary">Home</Link></li>
                <li><Link href="#products" className="hover:text-primary">Products</Link></li>
                <li><Link href="#" className="hover:text-primary">Support</Link></li>
                <li><Link href="#" className="hover:text-primary">Warranty</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white">Contact Us</h3>
              <ul className="mt-4 space-y-2">
                <li>support@auraaudio.com</li>
                <li>+1 (555) 123-4567</li>
              </ul>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-white">Stay Updated</h3>
            <p className="mt-4 text-sm">Subscribe for the latest product updates and offers.</p>
            <EmailSignupForm className="mt-4" buttonText="Subscribe" />
          </div>
        </div>
        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Aura Audio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

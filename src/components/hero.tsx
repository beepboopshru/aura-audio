import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import { EmailSignupForm } from './email-signup-form';

const features = [
  'Active Noise Cancellation',
  '40-Hour Battery Life',
  'Premium Comfort Cushions',
  'Hi-Res Audio Certified',
  'Seamless Bluetooth 5.2',
];

export function Hero() {
  return (
    <section className="relative h-[calc(100vh-3.5rem)] min-h-[600px] w-full">
      <Image
        src="https://picsum.photos/1920/1080"
        alt="Person wearing headphones"
        data-ai-hint="person headphones"
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent" />
      <div className="relative z-10 flex h-full items-center justify-center text-center text-white">
        <div className="container flex flex-col items-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline">
            Premium Sound, Unmatched Comfort
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-neutral-200 sm:text-xl">
            Experience music like never before with our cutting-edge headphone technology designed for audiophiles and casual listeners alike.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-2 text-left sm:grid-cols-3 md:flex md:flex-wrap md:justify-center md:space-x-8">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center text-sm sm:text-base">
                <CheckCircle2 className="mr-2 h-5 w-5 text-primary" />
                {feature}
              </li>
            ))}
          </ul>
          <EmailSignupForm className="mt-10" />
        </div>
      </div>
    </section>
  );
}

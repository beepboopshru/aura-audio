import { ProductCard } from './product-card';

export interface Product {
  name: string;
  description: string;
  price: number;
  image: string;
  aiHint: string;
}

export const products: Product[] = [
  {
    name: 'SoundWave Pro',
    description: 'Our flagship model with industry-leading noise cancellation and premium sound quality.',
    price: 299.99,
    image: 'https://picsum.photos/seed/picsum1/600/600',
    aiHint: 'professional headphones',
  },
  {
    name: 'SoundWave Sport',
    description: 'Sweat-resistant and secure-fit headphones designed for your active lifestyle.',
    price: 199.99,
    image: 'https://picsum.photos/seed/picsum2/600/600',
    aiHint: 'sport earbuds',
  },
  {
    name: 'SoundWave Lite',
    description: 'Lightweight, comfortable, and affordable without compromising on sound quality.',
    price: 129.99,
    image: 'https://picsum.photos/seed/picsum3/600/600',
    aiHint: 'casual headphones',
  },
];


export function Products() {
  return (
    <section id="products" className="py-12 sm:py-24">
      <div className="container">
        <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl font-headline">
          Our Products
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

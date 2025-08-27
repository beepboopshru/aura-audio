'use client';

import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { Products, products } from '@/components/products';
import { QualityCta } from '@/components/quality-cta';
import { RecommendedProducts } from '@/components/recommended-products';
import { Footer } from '@/components/footer';
import type { ProductRecommendationInput } from '@/ai/flows/product-recommendation';


export default function Home() {
  const productDataForAI: ProductRecommendationInput = {
    productNames: products.map(p => p.name),
    productDescriptions: products.map(p => p.description),
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Products />
        <QualityCta />
        <RecommendedProducts productData={productDataForAI} />
      </main>
      <Footer />
    </div>
  );
}

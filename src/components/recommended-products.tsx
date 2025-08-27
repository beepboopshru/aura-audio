"use client";

import { useEffect, useState } from 'react';
import { getProductRecommendations, ProductRecommendationInput, ProductRecommendationOutput } from '@/ai/flows/product-recommendation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Wand2 } from 'lucide-react';

interface RecommendedProductsProps {
  productData: ProductRecommendationInput;
}

export function RecommendedProducts({ productData }: RecommendedProductsProps) {
  const [recommendations, setRecommendations] = useState<ProductRecommendationOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchRecommendations() {
      try {
        setLoading(true);
        setError(null);
        const result = await getProductRecommendations(productData);
        setRecommendations(result);
      } catch (e) {
        console.error(e);
        setError('Could not fetch recommendations.');
      } finally {
        setLoading(false);
      }
    }

    if (productData.productNames.length > 0) {
      fetchRecommendations();
    } else {
        setLoading(false);
    }
  }, [productData]);

  if (loading) {
    return (
      <section className="py-12 sm:py-24">
        <div className="container">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline">
                <Wand2 className="text-primary" />
                Just For You
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center gap-2 text-muted-foreground min-h-[100px]">
              <Loader2 className="animate-spin" />
              <p>Finding products you might like...</p>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  if (error || !recommendations || recommendations.recommendations.length === 0) {
    return null;
  }

  return (
    <section className="py-12 sm:py-24">
      <div className="container">
        <Card className="bg-accent/20 border-accent">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline text-accent">
              <Wand2 />
              You Might Also Like
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {recommendations.recommendations.map((rec, index) => (
                <li key={index} className="p-4 bg-background rounded-lg shadow-sm text-center font-medium">
                  {rec}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Product } from "@/components/products";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <Card className={cn('overflow-hidden flex flex-col group', className)}>
      <CardHeader className="p-0">
        <div className="overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            data-ai-hint={product.aiHint}
            width={600}
            height={600}
            className="object-cover aspect-square w-full transition-transform duration-500 ease-in-out group-hover:scale-105"
          />
        </div>
      </CardHeader>
      <CardContent className="p-6 flex-grow">
        <CardTitle className="font-headline text-2xl">{product.name}</CardTitle>
        <CardDescription className="mt-2">{product.description}</CardDescription>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex justify-between items-center">
        <p className="text-2xl font-bold text-primary">${product.price.toFixed(2)}</p>
        <Button>Buy Now</Button>
      </CardFooter>
    </Card>
  );
}

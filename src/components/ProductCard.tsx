'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback } from 'react';
import { useCartStore } from '@/store/cartStore';
import type { Product } from '@/types';

interface Props {
  product: Product;
}

export function ProductCard({ product }: Props) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      addItem(product);
    },
    [addItem, product],
  );

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow bg-white">
        <div className="relative aspect-video bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-4">
          <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
            {product.category}
          </span>
          <h2 className="mt-2 text-sm font-semibold text-gray-900 line-clamp-2 leading-snug">
            {product.name}
          </h2>
          <div className="mt-1 flex items-center gap-1">
            <span className="text-yellow-400 text-xs">★</span>
            <span className="text-xs text-gray-500">{product.rating.toFixed(1)}</span>
          </div>
          <div className="mt-3 flex items-center justify-between gap-2">
            <span className="text-base font-bold text-gray-900">
              ¥{product.price.toLocaleString()}
            </span>
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="text-xs bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-gray-200 disabled:text-gray-400 text-white px-3 py-1.5 rounded transition-colors whitespace-nowrap"
            >
              {product.stock === 0 ? '在庫なし' : 'カートへ'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}

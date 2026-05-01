'use client';

import { useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useProduct } from '@/hooks/useProducts';
import { useCartStore } from '@/store/cartStore';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: product, loading, error } = useProduct(Number(id));
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = useCallback(() => {
    if (!product) return;
    addItem(product);
    router.push('/cart');
  }, [addItem, product, router]);

  if (loading) {
    return (
      <div className="animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-24 mb-6" />
        <div className="grid md:grid-cols-2 gap-10">
          <div className="aspect-video bg-gray-200 rounded-xl" />
          <div className="space-y-4">
            <div className="h-5 bg-gray-200 rounded w-1/3" />
            <div className="h-8 bg-gray-200 rounded" />
            <div className="h-4 bg-gray-200 rounded" />
            <div className="h-4 bg-gray-200 rounded w-3/4" />
            <div className="h-10 bg-gray-200 rounded mt-6" />
          </div>
        </div>
      </div>
    );
  }

  if (error ?? !product) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500 mb-4">商品が見つかりませんでした。</p>
        <Link href="/" className="text-blue-600 hover:underline text-sm">
          商品一覧に戻る
        </Link>
      </div>
    );
  }

  const stockLabel =
    product.stock === 0
      ? '在庫なし'
      : product.stock <= 10
      ? `残り${product.stock}点`
      : '在庫あり';

  return (
    <div>
      <Link href="/" className="text-sm text-blue-600 hover:underline mb-6 inline-block">
        ← 商品一覧に戻る
      </Link>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>
        <div>
          <span className="text-sm text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">
            {product.category}
          </span>
          <h1 className="mt-3 text-2xl font-bold text-gray-900 leading-snug">
            {product.name}
          </h1>
          <div className="mt-2 flex items-center gap-1.5">
            <span className="text-yellow-400">★</span>
            <span className="text-sm text-gray-600">{product.rating.toFixed(1)}</span>
          </div>
          <p className="mt-4 text-3xl font-bold text-gray-900">
            ¥{product.price.toLocaleString()}
            <span className="text-sm text-gray-400 font-normal ml-1">（税別）</span>
          </p>
          <p className="mt-4 text-sm text-gray-600 leading-relaxed">{product.description}</p>
          <p
            className={`mt-3 text-sm font-medium ${
              product.stock === 0
                ? 'text-red-500'
                : product.stock <= 10
                ? 'text-orange-500'
                : 'text-green-600'
            }`}
          >
            {stockLabel}
          </p>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="mt-6 w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:bg-gray-200 disabled:text-gray-400 text-white py-3 rounded-lg font-medium transition-colors"
          >
            {product.stock === 0 ? '在庫なし' : 'カートに追加して購入へ'}
          </button>
        </div>
      </div>
    </div>
  );
}

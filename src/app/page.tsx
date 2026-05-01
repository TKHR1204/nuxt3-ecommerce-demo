'use client';

import { useMemo, useState } from 'react';
import { useProducts } from '@/hooks/useProducts';
import { ProductCard } from '@/components/ProductCard';
import type { SortKey } from '@/types';

const CATEGORIES = ['すべて', '電子機器', 'アクセサリー', 'ゲーミング'] as const;

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'rating-desc', label: '評価が高い順' },
  { value: 'price-asc', label: '価格が安い順' },
  { value: 'price-desc', label: '価格が高い順' },
  { value: 'name-asc', label: '名前順' },
];

export default function ProductListPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('すべて');
  const [sortKey, setSortKey] = useState<SortKey>('rating-desc');

  const { data: products, loading, error } = useProducts(
    selectedCategory === 'すべて' ? undefined : selectedCategory,
  );

  const sorted = useMemo(() => {
    if (!products) return [];
    const copy = [...products];
    switch (sortKey) {
      case 'price-asc':
        return copy.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return copy.sort((a, b) => b.price - a.price);
      case 'rating-desc':
        return copy.sort((a, b) => b.rating - a.rating);
      case 'name-asc':
        return copy.sort((a, b) => a.name.localeCompare(b.name, 'ja'));
    }
  }, [products, sortKey]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">商品一覧</h1>

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'border-gray-300 text-gray-600 hover:border-blue-400 bg-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <select
          value={sortKey}
          onChange={(e) => setSortKey(e.target.value as SortKey)}
          className="ml-auto text-sm border border-gray-300 rounded-lg px-3 py-1.5 text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {loading && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="border border-gray-200 rounded-lg overflow-hidden bg-white animate-pulse">
              <div className="aspect-video bg-gray-200" />
              <div className="p-4 space-y-2">
                <div className="h-3 bg-gray-200 rounded w-1/3" />
                <div className="h-4 bg-gray-200 rounded" />
                <div className="h-4 bg-gray-200 rounded w-2/3" />
                <div className="h-8 bg-gray-200 rounded mt-3" />
              </div>
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className="text-center py-16">
          <p className="text-red-500 text-sm">エラー: {error}</p>
        </div>
      )}

      {!loading && !error && sorted.length === 0 && (
        <div className="text-center py-16">
          <p className="text-gray-500 text-sm">該当する商品が見つかりませんでした。</p>
        </div>
      )}

      {!loading && !error && sorted.length > 0 && (
        <>
          <p className="text-xs text-gray-400 mb-3">{sorted.length}件</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {sorted.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

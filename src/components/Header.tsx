'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { useCartStore, selectTotalItems } from '@/store/cartStore';

export function Header() {
  const items = useCartStore((state) => state.items);
  const totalItems = useMemo(() => selectTotalItems(items), [items]);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-gray-900">
          EC Demo
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
            商品一覧
          </Link>
          <Link
            href="/cart"
            className="relative inline-flex items-center text-sm text-gray-600 hover:text-gray-900 transition-colors"
          >
            カート
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-5 bg-red-500 text-white text-xs font-bold rounded-full min-w-[20px] h-5 flex items-center justify-center px-1">
                {totalItems > 99 ? '99+' : totalItems}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}

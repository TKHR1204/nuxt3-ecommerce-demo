'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useCartStore } from '@/store/cartStore';
import { CartItem } from '@/components/CartItem';

const CartSummary = dynamic(
  () => import('@/components/CartSummary').then((m) => m.CartSummary),
  {
    loading: () => (
      <div className="animate-pulse bg-gray-100 rounded-lg h-64 sticky top-24" />
    ),
    ssr: false,
  },
);

export default function CartPage() {
  const items = useCartStore((state) => state.items);

  if (items.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-4xl mb-4 text-gray-300">[ ]</p>
        <p className="text-gray-500 mb-6">カートに商品が入っていません。</p>
        <Link
          href="/"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors"
        >
          商品一覧を見る
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">ショッピングカート</h1>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-white rounded-lg border border-gray-200 px-6">
          {items.map((item) => (
            <CartItem key={item.product.id} item={item} />
          ))}
        </div>
        <div>
          <CartSummary />
        </div>
      </div>
    </div>
  );
}

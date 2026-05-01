'use client';

import { useMemo } from 'react';
import { useCartStore, selectTotalPrice, selectTotalItems } from '@/store/cartStore';

const TAX_RATE = 0.1;

export function CartSummary() {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const subtotal = useMemo(() => selectTotalPrice(items), [items]);
  const totalItems = useMemo(() => selectTotalItems(items), [items]);
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + tax;

  return (
    <div className="bg-gray-50 rounded-lg p-6 sticky top-24">
      <h2 className="text-lg font-semibold text-gray-900 mb-4">注文サマリー</h2>
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between text-gray-600">
          <dt>小計 ({totalItems}点)</dt>
          <dd>¥{subtotal.toLocaleString()}</dd>
        </div>
        <div className="flex justify-between text-gray-600">
          <dt>消費税 (10%)</dt>
          <dd>¥{tax.toLocaleString()}</dd>
        </div>
        <div className="flex justify-between text-gray-600">
          <dt>送料</dt>
          <dd className="text-green-600 font-medium">無料</dd>
        </div>
        <div className="flex justify-between font-bold text-gray-900 text-base pt-3 border-t border-gray-200 mt-2">
          <dt>合計 (税込)</dt>
          <dd>¥{total.toLocaleString()}</dd>
        </div>
      </dl>
      <button className="mt-6 w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white py-3 rounded-lg font-medium transition-colors">
        購入手続きへ
      </button>
      <button
        onClick={clearCart}
        className="mt-2 w-full text-sm text-gray-400 hover:text-gray-600 py-2 transition-colors"
      >
        カートを空にする
      </button>
    </div>
  );
}

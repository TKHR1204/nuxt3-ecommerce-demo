'use client';

import Image from 'next/image';
import { useCartStore } from '@/store/cartStore';
import type { CartItem as CartItemType } from '@/types';

interface Props {
  item: CartItemType;
}

export function CartItem({ item }: Props) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);

  return (
    <div className="flex gap-4 py-4 border-b border-gray-100 last:border-0">
      <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
        <Image
          src={item.product.image}
          alt={item.product.name}
          fill
          sizes="80px"
          className="object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-900 truncate">{item.product.name}</p>
        <p className="text-sm font-bold text-gray-900 mt-0.5">
          ¥{item.product.price.toLocaleString()}
        </p>
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
            aria-label="数量を減らす"
            className="w-7 h-7 rounded border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors"
          >
            −
          </button>
          <span className="text-sm w-6 text-center tabular-nums">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
            disabled={item.quantity >= item.product.stock}
            aria-label="数量を増やす"
            className="w-7 h-7 rounded border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50 disabled:opacity-40 transition-colors"
          >
            ＋
          </button>
          <button
            onClick={() => removeItem(item.product.id)}
            className="ml-auto text-xs text-red-500 hover:text-red-700 transition-colors"
          >
            削除
          </button>
        </div>
      </div>
    </div>
  );
}

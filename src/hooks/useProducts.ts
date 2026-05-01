'use client';

import { useState, useEffect } from 'react';
import type { Product } from '@/types';

interface FetchState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

function useFetch<T>(url: string): FetchState<T> {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;
    setState({ data: null, loading: true, error: null });

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<T>;
      })
      .then((data) => {
        if (!cancelled) setState({ data, loading: false, error: null });
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setState({
            data: null,
            loading: false,
            error: err instanceof Error ? err.message : '不明なエラー',
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [url]);

  return state;
}

export function useProducts(category?: string): FetchState<Product[]> {
  const url = category
    ? `/api/products?category=${encodeURIComponent(category)}`
    : '/api/products';
  return useFetch<Product[]>(url);
}

export function useProduct(id: number): FetchState<Product> {
  return useFetch<Product>(`/api/products/${id}`);
}

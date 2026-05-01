import { http, HttpResponse, delay } from 'msw';
import { products } from './data';

export const handlers = [
  http.get('/api/products', async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const category = url.searchParams.get('category');

    const result = category
      ? products.filter((p) => p.category === category)
      : products;

    return HttpResponse.json(result);
  }),

  http.get('/api/products/:id', async ({ params }) => {
    await delay(200);
    const product = products.find((p) => p.id === Number(params.id));

    if (!product) {
      return HttpResponse.json(
        { error: 'Product not found' },
        { status: 404 },
      );
    }

    return HttpResponse.json(product);
  }),
];

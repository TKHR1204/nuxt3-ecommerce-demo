# EC Demo — Next.js + TypeScript

> 実務レベルを想定した EC サイトのフロントエンドデモ実装

バックエンド API を持たずに完結する構成で、**状態管理・API モック・型安全・パフォーマンス最適化**をすべて含んだポートフォリオ用サンプルです。

---

## 画面一覧

| 画面 | パス | 主な機能 |
|---|---|---|
| 商品一覧 | `/` | カテゴリ絞り込み・4種ソート・スケルトンローディング |
| 商品詳細 | `/products/:id` | 在庫状況・説明・カートに追加して購入フローへ遷移 |
| カート | `/cart` | 数量変更・削除・消費税込み合計・注文サマリー |

---

## 技術スタック

| カテゴリ | 技術・バージョン | 採用理由 |
|---|---|---|
| フレームワーク | Next.js 14 (App Router) | ファイルベースルーティング、`dynamic import` による分割読み込み |
| 言語 | TypeScript 5（strict） | `any` 禁止・型推論の最大活用でバグを設計段階で防止 |
| 状態管理 | Zustand 4 + persist | ボイラープレートが少なく、セレクタ設計でパフォーマンスを制御しやすい |
| API モック | MSW (Mock Service Worker) v2 | Service Worker レイヤーでインターセプトするため、fetch / axios どちらでも動作する |
| スタイリング | Tailwind CSS v3 | ユーティリティクラスで設計コストを下げつつ一貫した UI を実現 |

---

## 機能詳細

### 商品一覧（`/`）
- カテゴリボタン（すべて / 電子機器 / アクセサリー / ゲーミング）でフィルタリング
- 評価順・価格昇順/降順・名前順の 4 種ソートを `useMemo` で効率化
- データ取得中はスケルトン UI を表示（`animate-pulse`）
- API エラー時はエラーメッセージを表示

### 商品詳細（`/products/:id`）
- 在庫数に応じて「在庫あり」「残り N 点」「在庫なし」を色分け表示
- 在庫なしの場合はカートボタンを `disabled` に
- 戻るリンクで一覧ページにスムーズに遷移

### カート（`/cart`）
- カート内商品の数量を上下ボタンで変更（上限: 在庫数）
- 数量を 0 にすると自動で商品を削除
- 小計・消費税（10%）・合計を `useMemo` でリアルタイム計算
- Zustand `persist` により **ページリロード後もカートを保持**
- `CartSummary` コンポーネントを `next/dynamic` で **遅延ロード**

---

## アーキテクチャ概要

```
ブラウザ
  │
  ├── MSW (Service Worker)        ← /api/* リクエストをインターセプト
  │       └── handlers.ts         ← モックレスポンスを返却（delay 付き）
  │
  ├── Next.js App Router
  │       ├── layout.tsx           ← MSWProvider（初期化完了まで描画をブロック）
  │       ├── page.tsx             ← 商品一覧
  │       ├── products/[id]/       ← 商品詳細
  │       └── cart/                ← カート（CartSummary を dynamic import）
  │
  ├── カスタムフック
  │       └── useProducts.ts       ← useFetch<T>（汎用・キャンセル対応）
  │
  └── Zustand Store
          └── cartStore.ts         ← persist で localStorage に永続化
```

---

## フォルダ構成

```
src/
├── app/
│   ├── layout.tsx                 # ルートレイアウト（MSWProvider / Header）
│   ├── page.tsx                   # 商品一覧ページ
│   ├── products/[id]/
│   │   └── page.tsx               # 商品詳細ページ
│   └── cart/
│       └── page.tsx               # カートページ
├── components/
│   ├── MSWProvider.tsx            # MSW 初期化ゲート（完了まで描画ブロック）
│   ├── Header.tsx                 # グローバルナビ（カートバッジ付き）
│   ├── ProductCard.tsx            # 商品カード（useCallback で最適化）
│   ├── CartItem.tsx               # カート行アイテム（数量変更・削除）
│   └── CartSummary.tsx            # 注文サマリー（dynamic import で遅延読み込み）
├── hooks/
│   └── useProducts.ts             # useFetch<T>：キャンセル対応・型安全
├── mocks/
│   ├── browser.ts                 # MSW worker セットアップ
│   ├── handlers.ts                # API ハンドラ定義
│   └── data.ts                    # サンプル商品データ（10件）
├── store/
│   └── cartStore.ts               # Zustand store・pure function セレクタ
└── types/
    └── index.ts                   # 共通型定義（Product / CartItem / SortKey）
```

---

## 実装のポイント

### 1. TypeScript strict による型安全

`"strict": true` を有効にしたうえで `any` を一切使用しない実装です。  
フック層ではジェネリクスを活用し、呼び出し側で型を指定するだけで型推論が通ります。

```ts
// hooks/useProducts.ts
function useFetch<T>(url: string): FetchState<T> { ... }

export function useProducts(category?: string): FetchState<Product[]>
export function useProduct(id: number): FetchState<Product>
```

fetch のキャンセルも `cancelled` フラグで管理し、アンマウント後の state 更新を防止しています。

```ts
useEffect(() => {
  let cancelled = false;
  fetch(url).then(data => {
    if (!cancelled) setState({ data, loading: false, error: null });
  });
  return () => { cancelled = true; };
}, [url]);
```

### 2. Zustand + pure function セレクタ

セレクタを **store の外に pure function として定義**することで、`useMemo` と組み合わせた再計算の最適化が容易になります。

```ts
// store/cartStore.ts
export function selectTotalPrice(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
}

// components/CartSummary.tsx
const items = useCartStore(state => state.items);
const subtotal = useMemo(() => selectTotalPrice(items), [items]);
```

### 3. MSW v2 による本物に近いモック環境

実際の HTTP リクエストを Service Worker でインターセプトするため、`fetch` の挙動をそのままテストできます。`delay()` でネットワーク遅延を再現し、ローディング UI の動作確認も可能です。

```ts
// mocks/handlers.ts
http.get('/api/products', async ({ request }) => {
  await delay(300);
  const category = new URL(request.url).searchParams.get('category');
  const result = category ? products.filter(p => p.category === category) : products;
  return HttpResponse.json(result);
}),
```

### 4. パフォーマンス最適化

| 手法 | 適用箇所 | 効果 |
|---|---|---|
| `useMemo` | 商品ソート結果・カート合計金額 | カテゴリ・ソートが変わった時のみ再計算 |
| `useCallback` | `ProductCard` のカート追加ハンドラ | 親の再レンダリングで子のハンドラ参照が変わることを防止 |
| `next/dynamic` + `ssr: false` | `CartSummary` | カートページの初期バンドルサイズを削減 |
| スケルトン UI | 商品一覧・詳細のローディング状態 | データ取得中のレイアウトシフトを防止 |

---

## セットアップ

```bash
# 依存パッケージのインストール
npm install

# MSW の Service Worker ファイルを生成（初回のみ必須）
npx msw init public/ --save

# 開発サーバーを起動
npm run dev
# → http://localhost:3000
```

> ブラウザの DevTools コンソールに `[MSW] Mocking enabled.` と表示されれば正常動作しています。  
> 表示されない場合は、`public/mockServiceWorker.js` が存在するか確認してください。

---

## 動作確認済み環境

| 項目 | バージョン |
|---|---|
| Node.js | v18 以上推奨 |
| npm | v9 以上 |
| ブラウザ | Chrome / Firefox / Safari（最新版） |

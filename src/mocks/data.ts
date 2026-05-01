import type { Product } from '@/types';

export const products: Product[] = [
  {
    id: 1,
    name: 'ワイヤレスヘッドフォン Pro',
    price: 12800,
    description:
      'アクティブノイズキャンセリング搭載の高音質ワイヤレスヘッドフォン。最大30時間のバッテリー持続。マルチポイント接続で2台のデバイスを同時接続可能。',
    image: 'https://picsum.photos/seed/1/400/300',
    category: '電子機器',
    stock: 50,
    rating: 4.5,
  },
  {
    id: 2,
    name: 'スマートウォッチ Series 5',
    price: 34800,
    description:
      '健康管理・運動追跡・スマート通知機能を搭載。IP68防水仕様で日常使いに最適。GPSと心拍数センサー内蔵。',
    image: 'https://picsum.photos/seed/2/400/300',
    category: '電子機器',
    stock: 30,
    rating: 4.3,
  },
  {
    id: 3,
    name: 'アルミ製ノートPCスタンド',
    price: 3200,
    description:
      '高さと角度を細かく調整できるアルミ合金製スタンド。放熱性に優れた設計で長時間作業をサポート。折りたたみ式で持ち運び便利。',
    image: 'https://picsum.photos/seed/3/400/300',
    category: 'アクセサリー',
    stock: 100,
    rating: 4.7,
  },
  {
    id: 4,
    name: 'メカニカルキーボード TKL',
    price: 8900,
    description:
      'テンキーレス設計のメカニカルキーボード。打鍵感に優れた赤軸スイッチ採用。RGBバックライト搭載。',
    image: 'https://picsum.photos/seed/4/400/300',
    category: '電子機器',
    stock: 40,
    rating: 4.6,
  },
  {
    id: 5,
    name: '4K ウェブカメラ',
    price: 15600,
    description:
      '4K/30fps対応のウェブカメラ。オートフォーカスと低照度補正機能付き。リモートワークやストリーミングに最適。',
    image: 'https://picsum.photos/seed/5/400/300',
    category: '電子機器',
    stock: 25,
    rating: 4.2,
  },
  {
    id: 6,
    name: 'レザーデスクマット',
    price: 4500,
    description:
      'PUレザー製の大型デスクマット（90×45cm）。デスクを傷から守り、スタイリッシュな作業環境を演出。',
    image: 'https://picsum.photos/seed/6/400/300',
    category: 'アクセサリー',
    stock: 60,
    rating: 4.4,
  },
  {
    id: 7,
    name: 'USB-C ハブ 7-in-1',
    price: 5800,
    description:
      'HDMI・USB-A×3・SD・microSD・PD充電対応の7-in-1 USB-Cハブ。4K出力対応、PD最大100W充電可能。',
    image: 'https://picsum.photos/seed/7/400/300',
    category: 'アクセサリー',
    stock: 80,
    rating: 4.5,
  },
  {
    id: 8,
    name: 'ゲーミングマウス Pro',
    price: 7200,
    description:
      '25,600 DPI対応の高精度ゲーミングマウス。カスタマイズ可能な8ボタン搭載。重量調整システム内蔵。',
    image: 'https://picsum.photos/seed/8/400/300',
    category: 'ゲーミング',
    stock: 45,
    rating: 4.8,
  },
  {
    id: 9,
    name: 'ゲーミングチェア エルゴノミクス',
    price: 42000,
    description:
      'ランバーサポート・ヘッドレスト・アームレスト全調整対応のエルゴノミクス設計チェア。長時間ゲーミングに最適。',
    image: 'https://picsum.photos/seed/9/400/300',
    category: 'ゲーミング',
    stock: 15,
    rating: 4.1,
  },
  {
    id: 10,
    name: 'ワイヤレス充電パッド 15W',
    price: 2400,
    description:
      '最大15W高速充電対応のワイヤレス充電パッド。Qi規格対応。ケーブル不要でデスクをすっきり整頓。',
    image: 'https://picsum.photos/seed/10/400/300',
    category: 'アクセサリー',
    stock: 120,
    rating: 4.3,
  },
];

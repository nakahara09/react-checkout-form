# Checkout form

## スクリーンショット
### 1. フォーム入力画面（CheckoutPage）

<img src="./public/CheckoutPage_screenshot.png" alt="CheckoutPage スクリーンショット" width="600" />

---

### 2. 購入確認モーダル（ConfirmModal）

<img src="./public/ConfirmModal_screenshot.png" alt="ConfirmModal スクリーンショット" width="600" />

## 使用技術

- React 18
- TypeScript
- Vite
- Tailwind CSS

## 特徴

- 氏名・電話・住所の入力フォーム（バリデーション付き）
- 支払い方法の選択（ラジオボタン）
- 購入確認モーダル（再利用可能コンポーネント）
- Tailwind CSS によるレスポンシブ対応（スマホ〜PC）

## ディレクトリ構成

```txt
  src/
  ├── components/          # 共通コンポーネント
  │   ├── format.tsx       # 入力補助ユーティリティ
  │   ├── postal.tsx       # 郵便番号検索ユーティリティ
  │   └── types.tsx        # 型定義
  ├── pages/               # ページコンポーネント
  │   ├── CheckoutPage.tsx # メイン画面
  │   └── ConfirmModal.tsx # モーダル
  ├── main.tsx             # アプリのエントリーポイント
  ├── index.css            # 全体スタイル
```

## セットアップ方法

```bash
npm install
npm run dev
```

◆ 補足事項

- src/pages/CheckoutPage.tsx が主要なエントリーポイントです。
- ConfirmModal.tsx は props 経由でデータを受け取る構造になっています。
- バリデーション処理では、該当項目にフォーカスを移動させることでユーザーの操作性を高めています。
- Tailwind CSS によるレスポンシブデザイン対応済みです。
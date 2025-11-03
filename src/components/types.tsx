// 配送先・お支払い方法で使用する型と定数をまとめたファイル

// ユーザーが入力する配送先住所の型定義
export type Address = {
    familyname: string    // 姓
    lastname: string      // 名
    postal: string        // 郵便番号（ハイフン無し7桁など）
    prefecture: string    // 都道府県
    city: string          // 市区町村
    address1: string      // 番地
    address2: string      // 建物名・部屋番号（任意）
    phone: string         // 電話番号（ハイフン無し）
}

// 各アドレス項目に対応するエラーメッセージ一覧
export const ERROR_MESSAGES: { [K in keyof Address]?: string } = {
    familyname: "「姓」を入力してください",
    lastname: "「名」を入力してください",
    postal: "郵便番号を入力してください",
    prefecture: "都道府県を選択してください",
    city: "市区町村を入力してください",
    address1: "番地を入力してください",
    phone: "電話番号を入力してください",
}

// 支払い方法の選択肢（label: 表示名, value: 内部値）
export const paymentOptions = [
    { label: 'クレジットカード（Visa, MasterCard, JCB, American Express）', value: 'card' },
    { label: 'コンビニ決済', value: 'cod' },
    { label: 'キャリア決済', value: 'bank' }
] as const

// 日本全国の都道府県リスト（selectの選択肢用）
export const PREFECTURES = [
    '北海道', '青森県', '岩手県', '宮城県', '秋田県', '山形県', '福島県',
    '茨城県', '栃木県', '群馬県', '埼玉県', '千葉県', '東京都', '神奈川県',
    '新潟県', '富山県', '石川県', '福井県', '山梨県', '長野県',
    '岐阜県', '静岡県', '愛知県', '三重県',
    '滋賀県', '京都府', '大阪府', '兵庫県', '奈良県', '和歌山県',
    '鳥取県', '島根県', '岡山県', '広島県', '山口県',
    '徳島県', '香川県', '愛媛県', '高知県',
    '福岡県', '佐賀県', '長崎県', '熊本県', '大分県', '宮崎県', '鹿児島県', '沖縄県',
] as const;
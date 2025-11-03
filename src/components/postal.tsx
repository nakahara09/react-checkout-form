// 郵便番号から住所（都道府県・市区町村・町域）を取得するユーティリティ

const toHalfWidth = (v: string) => v.replace(/[０-９]/g, s => String.fromCharCode(s.charCodeAt(0) - 0xFEE0));

export type ZipResult = {
  prefecture: string;
  city: string;
  town: string;
};

export async function lookupAddressByPostal(rawPostal: string): Promise<ZipResult | null> {
  const digits = toHalfWidth(rawPostal).replace(/\D/g, '').slice(0, 7); // 7桁に整形
  if (digits.length !== 7) return null;

  const res = await fetch(`https://zipcloud.ibsnet.co.jp/api/search?zipcode=${digits}`);
  const data = await res.json();

  // 失敗 or 該当なし
  if (data.status !== 200 || !data.results || data.results.length === 0) return null;

  // 複数ヒット時は先頭を採用
  const r = data.results[0];
  return {
    prefecture: r.address1, // 都道府県
    city:       r.address2, // 市区町村
    town:       r.address3, // 町域
  };
}

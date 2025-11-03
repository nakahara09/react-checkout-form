// フォーマット関連ユーティリティ

// 全角→半角変換ユーティリティ
function toHalfWidth(value: string) {
  // Unicode範囲：全角０〜９ → 半角0〜9に変換
  return value.replace(/[０-９]/g, (s) => String.fromCharCode(s.charCodeAt(0) - 0xfee0));
}

// 電話番号フォーマット（全角→半角→数字抽出→3-4-4 固定）
export function formatPhone(phone: string) {
  const half = toHalfWidth(phone);          // 全角→半角
  const digits = half.replace(/\D/g, '');   // 数字以外除去
  
  // 11桁（携帯電話）や10桁（固定電話）に対応
  if (digits.length === 11) {
    // 携帯電話（090/080/070など）
    return digits.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
  } else if (digits.length === 10) {
    // 固定電話（03, 06, 04xなど）
    return digits.replace(/(\d{2,3})(\d{3,4})(\d{4})/, '$1-$2-$3');
  }
  // それ以外は整形せずそのまま
  return digits;
}


// 郵便番号フォーマット（全角→半角→数字抽出→3-4）
export function formatPostal(postal: string) {
  const half = toHalfWidth(postal);         // 全角→半角
  const digits = half.replace(/\D/g, '');   // 数字以外除去
  return digits.replace(/(\d{3})(\d{4})/, '$1-$2');
}

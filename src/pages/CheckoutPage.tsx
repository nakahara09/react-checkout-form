// ご購入手続きページのコンポーネント
import { useState, useRef, useEffect } from 'react'
import ConfirmModal from './ConfirmModal'
import { ERROR_MESSAGES, paymentOptions, PREFECTURES } from '../components/types'
import type { Address } from '../components/types'
import { lookupAddressByPostal } from '../components/postal'

// ★ 追加: 全角→半角（0-9）
const toHalfWidth = (v: string) => v.replace(/[０-９]/g, s => String.fromCharCode(s.charCodeAt(0) - 0xFEE0));

export default function CheckoutPage() {
  // 配送先情報のstate
  const [address, setAddress] = useState<Address>({
    familyname: '',
    lastname: '',
    postal: '',
    prefecture: '',
    city: '',
    address1: '',
    address2: '',
    phone: ''
  })

  // 各入力フィールドの DOM 参照を保持（スクロール・フォーカス用）
  const refs = {
    familyname: useRef<HTMLInputElement>(null),
    lastname: useRef<HTMLInputElement>(null),
    phone: useRef<HTMLInputElement>(null),
    postal: useRef<HTMLInputElement>(null),
    prefecture: useRef<HTMLSelectElement>(null),
    city: useRef<HTMLInputElement>(null),
    address1: useRef<HTMLInputElement>(null),
    address2: useRef<HTMLInputElement>(null),
  };

  // 支払い方法
  const [payment, setPayment] = useState<'card' | 'cod' | 'bank'>('card')
  const paymentLabel = paymentOptions.find(opt => opt.value === payment)?.label ?? ''

  // 確認モーダル
  const [openConfirm, setOpenConfirm] = useState(false)

  // 入力項目ごとのバリデーションエラー状態
  const [errors, setErrors] = useState<{ [K in keyof Address]?: boolean }>({});
  const [validated, setValidated] = useState(false)

  // ★ 変更: 郵便番号が7桁になったら自動入力（全角→半角してから判定）
  useEffect(() => {
    const t = setTimeout(async () => {
      const digits = toHalfWidth(address.postal).replace(/\D/g, ''); // ← ここだけ変更
      if (digits.length !== 7) return;

      const result = await lookupAddressByPostal(address.postal);
      if (!result) return;

      setAddress(a => ({
        ...a,
        prefecture: result.prefecture,
        city: result.city,
        address1: result.town || ''
      }));
      setErrors(prev => ({ ...prev, postal: false, prefecture: false, city: false }));
    }, 300);
    return () => clearTimeout(t);
  }, [address.postal]);

  // 入力内容のバリデーション
  const validate = () => {
    setValidated(true);
    const requiredFields: (keyof Address)[] = [
      'familyname', 'lastname', 'phone', 'postal', 'prefecture', 'city', 'address1'
    ];

    const newErrors: { [K in keyof Address]?: boolean } = {};
    let firstErrorField: keyof Address | null = null;

    for (const field of requiredFields) {
      if (!address[field]) {
        newErrors[field] = true;
        if (!firstErrorField) firstErrorField = field;
      }
    }

    setErrors(newErrors);

    if (firstErrorField && refs[firstErrorField]?.current) {
      refs[firstErrorField]!.current!.scrollIntoView({ behavior: 'smooth', block: 'center' });
      refs[firstErrorField]!.current!.focus();
    }

    return Object.keys(newErrors).length === 0;
  };

  // フォーカス時に該当エラーをリセット
  const handleFocus = (field: keyof Address) => {
    setErrors(prev => ({ ...prev, [field]: false }));
  };

  // フォーカスアウト時に値が空ならエラー
  const handleBlur = (field: keyof Address, value: string) => {
    if (!value.trim()) {
      setErrors(prev => ({ ...prev, [field]: true }));
    }
  };

  return (
    <section className="mx-auto w-full max-w-2xl px-4 sm:px-6 py-12">
      <h1 className="mb-10">ご購入手続き</h1>
      <h2>配送先情報</h2>

      <div className="border py-5 px-7 my-6 space-y-4">
        <p className="info-box">
          ※配送先住所に誤りがある場合は、住所不明のため配送不可となります。
          送付先ご住所・郵便番号に誤りがないか十分にご確認をお願いいたします。
        </p>

        {/* 氏名 */}
        <div>
          <label className="label-text">氏名<span className="required-badge">必須</span></label>
          <div className="grid grid-cols-2 gap-2">
            {/* 姓 */}
            <div className="mt-1">
              <input
                type="text"
                ref={refs.familyname}
                placeholder="姓"
                value={address.familyname}
                onChange={e => setAddress(a => ({ ...a, familyname: e.target.value }))}
                onFocus={() => handleFocus('familyname')}
                onBlur={(e) => handleBlur('familyname', e.target.value)}
                className={`input w-full ${validated && errors.familyname ? 'input-error' : ''}`}
              />
              {validated && errors.familyname && (
                <p className="error-message">{ERROR_MESSAGES.familyname}</p>
              )}
            </div>

            {/* 名 */}
            <div className="mt-1">
              <input
                type="text"
                ref={refs.lastname}
                placeholder="名"
                value={address.lastname}
                onChange={e => setAddress(a => ({ ...a, lastname: e.target.value }))}
                onFocus={() => handleFocus('lastname')}
                onBlur={(e) => handleBlur('lastname', e.target.value)}
                className={`input w-full ${validated && errors.lastname ? 'input-error' : ''}`}
              />
              {validated && errors.lastname && (
                <p className="error-message">{ERROR_MESSAGES.lastname}</p>
              )}
            </div>
          </div>
        </div>

        {/* 電話番号 */}
        <div className="col-span-2">
          <label className="label-text block">
            電話番号<span className="required-badge">必須</span>
          </label>
          <input
            type="tel"
            ref={refs.phone}
            placeholder="08012345678"
            value={address.phone}
            onChange={e => setAddress(a => ({ ...a, phone: e.target.value }))}
            onFocus={() => handleFocus('phone')}
            onBlur={(e) => handleBlur('phone', e.target.value)}
            className={`input mt-1 block w-full max-w-[12rem] ${validated && errors.phone ? 'input-error' : ''}`}
          />
          {validated && errors.phone && (
            <p className="error-message">{ERROR_MESSAGES.phone}</p>
          )}
        </div>

        {/* 郵便番号 */}
        <div>
          <label className="label-text">郵便番号<span className="required-badge">必須</span></label>
          <input
            type="text"
            ref={refs.postal}
            placeholder="0000000"
            value={address.postal}
            onChange={e => setAddress(a => ({ ...a, postal: e.target.value }))}
            onFocus={() => handleFocus('postal')}
            onBlur={(e) => handleBlur('postal', e.target.value)}
            className={`input mt-1 block w-full max-w-[7rem] ${validated && errors.postal ? 'input-error' : ''}`}
            inputMode="numeric"
          />
          {validated && errors.postal && (
            <p className="error-message">{ERROR_MESSAGES.postal}</p>
          )}
        </div>

        {/* 都道府県 */}
        <div>
          <label className="label-text">
            都道府県<span className="required-badge">必須</span>
          </label>
          <select
            value={address.prefecture}
            ref={refs.prefecture}
            onChange={e => setAddress(a => ({ ...a, prefecture: e.target.value }))}
            onFocus={() => handleFocus('prefecture')}
            onBlur={(e) => handleBlur('prefecture', e.target.value)}
            className={`input mt-1 block w-full max-w-[12rem] ${validated && errors.prefecture ? 'input-error' : ''}`}
          >
            <option value="">選択してください</option>
            {PREFECTURES.map(pref => (
              <option key={pref} value={pref}>{pref}</option>
            ))}
          </select>
          {validated && errors.prefecture && (
            <p className="error-message">{ERROR_MESSAGES.prefecture}</p>
          )}
        </div>

        {/* 市区町村 */}
        <div>
          <label className="label-text">市区町村<span className="required-badge">必須</span></label>
          <input
            type="text"
            ref={refs.city}
            value={address.city}
            onChange={e => setAddress(a => ({ ...a, city: e.target.value }))}
            onFocus={() => handleFocus('city')}
            onBlur={(e) => handleBlur('city', e.target.value)}
            className={`input mt-1 w-full ${validated && errors.city ? 'input-error' : ''}`}
          />
          {validated && errors.city && (
            <p className="error-message">{ERROR_MESSAGES.city}</p>
          )}
        </div>

        {/* 番地 */}
        <div>
          <label className="label-text">番地<span className="required-badge">必須</span></label>
          <input
            type="text"
            ref={refs.address1}
            value={address.address1}
            onChange={e => setAddress(a => ({ ...a, address1: e.target.value }))}
            onFocus={() => handleFocus('address1')}
            onBlur={(e) => handleBlur('address1', e.target.value)}
            className={`input mt-1 w-full ${validated && errors.address1 ? 'input-error' : ''}`}
          />
          {validated && errors.address1 && (
            <p className="error-message">{ERROR_MESSAGES.address1}</p>
          )}
        </div>

        {/* 建物名・部屋番号 */}
        <div>
          <label className="label-text">建物名・部屋番号</label>
          <input
            type="text"
            value={address.address2}
            onChange={e => setAddress(a => ({ ...a, address2: e.target.value }))}
            className="input mt-1 w-full"
          />
        </div>
      </div>

      {/* 支払い方法 */}
      <div>
        <h2 className='mt-10 mb-5'>お支払い方法</h2>
        <div className="text-sm space-y-2">
          {[
            { label: 'クレジットカード（Visa, MasterCard, JCB, American Express）', value: 'card' },
            { label: 'コンビニ決済', value: 'cod' },
            { label: 'キャリア決済', value: 'bank' },
          ].map((option) => (
            <label key={option.value} className="payment-option">
              <input
                type="radio"
                name="payment"
                value={option.value}
                checked={payment === option.value}
                onChange={() => setPayment(option.value as typeof payment)}
              />
              {option.label}
            </label>
          ))}
        </div>
      </div>

      {/* ボタン */}
      <div className="mt-8 flex flex-col items-center justify-center gap-2 sm:gap-4">
        <button
          className="text-sm w-full sm:w-80 bg-black text-white rounded py-3 font-semibold"
          onClick={() => {
            if (validate()) setOpenConfirm(true);
          }}
          type="button"
        >
          次へ進む
        </button>
        <button className="text-sm w-full sm:w-80 border border-black rounded py-3 font-semibold" type="button">
          戻る
        </button>
      </div>

      {/* 確認モーダルの表示 */}
      <ConfirmModal
        open={openConfirm}
        onClose={() => setOpenConfirm(false)}
        onConfirm={() => setOpenConfirm(false)}
        paymentLabel={paymentLabel}
        address={address}
      />
    </section>
  )
}

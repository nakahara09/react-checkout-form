// 購入内容確認モーダルのコンポーネント
import { formatPhone, formatPostal } from '../components/format';

// ConfirmModalコンポーネントのprops型定義
type ConfirmModalProps = {
  open: boolean;  // モーダルを表示
  onClose: () => void; // バツボタン押下時の処理
  onConfirm?: () => void; // 「注文確定する」ボタン押下時の処理
  paymentLabel: string; // 支払い方法の表示名
  address: { // 配送先の情報
    familyname: string;
    lastname: string;
    postal: string;
    prefecture: string;
    city: string;
    address1: string;
    address2: string;
    phone: string;
  };
};

// モーダル本体のコンポーネント
export default function ConfirmModal({
  open,
  onClose,
  onConfirm,
  paymentLabel,
  address,
}: ConfirmModalProps) {
  // open=falseの場合はモーダルを表示しない
  if (!open) return null;

  return (
    // モーダルウィンドウ本体
    <div className="fixed inset-0 z-50" aria-modal="true" role="dialog">
      <div className="modal" onClick={onClose} />
      <div className="modal-body">
        {/* モーダルヘッダー */}
        <header className="modal-header">
          <p>購入内容確認</p>
          <button
            onClick={onClose} className="modal-close"
            aria-label="閉じる">×
          </button>
        </header>

        {/* モーダルコンテンツ */}
        <div className="px-10">
          {/* 支払い方法 */}
          <section>
            <h2 className="my-5">お支払い方法</h2>
            <div className="modal-box">
              {paymentLabel}
            </div>
          </section>

          {/* 配送先 */}
          <section>
            <h2 className="my-5">配送先</h2>
            <div className="modal-box">
              {/* 氏名 */}
              <div className="mb-1 font-semibold">
                {address.familyname} {address.lastname} 様
              </div>
              {/* 電話番号（整形済み） */}
              <div className="field-label">{formatPhone(address.phone)}</div>
              {/* 郵便番号（整形済み） */}
              <div className="field-label">〒{formatPostal(address.postal)}</div>
              {/* 住所　*/}
              <div className="field-label">
                {address.prefecture}{address.city}{address.address1}
                {address.address2 && ` ${address.address2}`}
              </div>
            </div>
          </section>
        </div>

        {/* モーダルフッター */}
        <footer className="modal-footer">
          {/* 注文確定ボタン */}
          <button
            onClick={() => {
              window.alert("complete");
              onConfirm?.();
              onClose();
            }}
            className="text-sm font-semibold w-60 rounded bg-black text-white py-3"
          >
            注文確定する
          </button>
          {/* 戻る（モーダルを閉じる）ボタン */}
          <button
            onClick={onClose}
            className="text-sm font-semibold w-60 rounded border border-black py-3"
          >
            戻る
          </button>
        </footer>
      </div>
    </div>
  );
}

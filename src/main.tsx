// React アプリのエントリーポイント

import { createRoot } from 'react-dom/client'
import './index.css'
import './component.css'
import CheckoutPage from './pages/CheckoutPage'

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(<CheckoutPage />);
}

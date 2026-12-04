import type { Metadata } from 'next';
import PayClient from './pay-client';

/**
 * Paddle "default payment link" sayfasi.
 *
 * NEDEN BURADA: Paddle her alt alan adini ayri onayliyor ve panel
 * (giris duvari) onaylanmadi. Odeme penceresi onayli alan adinda
 * (www.motofull.com.tr) acilir; islem panelde, sunucuda olusturulur ve
 * buraya yalnizca ?_ptxn=<islem kimligi> ile gelinir. Kart verisi
 * MotoFull'e hic gelmez.
 */
export const metadata: Metadata = {
  title: 'Secure checkout',
  robots: { index: false, follow: false },
};

export default function PayPage() {
  return <PayClient />;
}

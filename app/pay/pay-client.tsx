'use client';

import { useEffect, useState } from 'react';

const PANEL = 'https://panel.motofull.com.tr';
const TXN = /^txn_[a-z0-9]{10,40}$/;
const TOKEN = /^(live|test)_[A-Za-z0-9]{10,64}$/;

type PaddleGlobal = {
  Environment: { set: (e: string) => void };
  Initialize: (o: Record<string, unknown>) => void;
  Checkout: { open: (o: Record<string, unknown>) => void };
};

export default function PayClient() {
  const [state, setState] = useState<'loading' | 'open' | 'invalid' | 'error'>('loading');

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const txn = q.get('_ptxn') || '';
    const token = q.get('ct') || '';
    if (!TXN.test(txn) || !TOKEN.test(token)) { setState('invalid'); return; }

    const s = document.createElement('script');
    s.src = 'https://cdn.paddle.com/paddle/v2/paddle.js';
    s.async = true;
    s.onerror = () => setState('error');
    s.onload = () => {
      const P = (window as unknown as { Paddle?: PaddleGlobal }).Paddle;
      if (!P) { setState('error'); return; }
      if (token.startsWith('test_')) P.Environment.set('sandbox');
      P.Initialize({
        token,
        eventCallback: (e: { name?: string }) => {
          if (e?.name === 'checkout.completed') {
            window.location.assign(`${PANEL}/abonelik/sonuc?durum=isleniyor&ptxn=${encodeURIComponent(txn)}`);
          } else if (e?.name === 'checkout.closed') {
            window.location.assign(`${PANEL}/subscription`);
          }
        },
      });
      // _ptxn sayfa adresinde oldugu icin Paddle.js pencereyi kendisi acar.
      setState('open');
    };
    document.head.appendChild(s);
  }, []);

  return (
    <main className="mx-auto max-w-lg px-6 py-24 text-center">
      <h1 className="text-2xl font-semibold">MotoFull — secure checkout</h1>
      <p className="mt-4 text-slate-600">
        {state === 'invalid'
          ? 'This payment link is not valid. Please start again from your MotoFull panel.'
          : state === 'error'
            ? 'The payment form could not be loaded. Please refresh the page or try again later.'
            : 'Payments are processed by Paddle.com, our Merchant of Record. Your card details never reach MotoFull.'}
      </p>
      <p className="mt-8 text-sm">
        <a href={`${PANEL}/subscription`} className="underline">Back to MotoFull panel</a>
      </p>
    </main>
  );
}

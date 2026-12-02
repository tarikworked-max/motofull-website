// /indir — tek QR, iki mağaza: telefonun işletim sistemine göre doğru mağazaya yönlendirir.
import { NextRequest, NextResponse } from 'next/server';

const PLAY = 'https://play.google.com/store/apps/details?id=com.motofull.mobile';
const APPLE = 'https://apps.apple.com/app/id6824628068';

export const dynamic = 'force-dynamic';

export function GET(req: NextRequest) {
  const ua = req.headers.get('user-agent') || '';
  if (/android/i.test(ua)) return NextResponse.redirect(PLAY, 302);
  if (/iphone|ipad|ipod/i.test(ua)) return NextResponse.redirect(APPLE, 302);
  const html = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MotoFull uygulaması</title><meta name="robots" content="noindex">
<style>body{margin:0;font-family:Arial,Helvetica,sans-serif;background:#F4F5F7;color:#1F2937;display:flex;min-height:100vh;align-items:center;justify-content:center}main{background:#fff;border:1px solid #E4E7EC;border-radius:16px;padding:32px;max-width:360px;text-align:center}a{display:block;margin:12px 0;padding:13px;border-radius:10px;background:#EF7D3C;color:#fff;font-weight:700;text-decoration:none}</style></head>
<body><main><h1 style="font-size:20px;margin:0 0 8px">MotoFull</h1><p style="color:#5B6676;margin:0 0 16px">iPhone / Android</p><a href="${APPLE}">App Store</a><a href="${PLAY}">Google Play</a></main></body></html>`;
  return new NextResponse(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}

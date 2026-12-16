import { NextRequest, NextResponse } from 'next/server';
/* Dil listesi burada ELLE tutulur: lib/i18n çeviri dosyalarını içe aktardığı
   için middleware paketine girerse tüm sözlükler her isteğe yüklenir. */
const CODES = ['en','tr','de','es','it','fr','pt','nl','pl','cs','ro','hu','el','sv','uk','ru','ka','ja','ko','zh','zt'] as const;
type Lang = (typeof CODES)[number];
const DEFAULT_LANG: Lang = 'en';
const LOCALIZED_PATHS = ['/', '/driver'];
const isLang = (v: unknown): v is Lang => typeof v === 'string' && (CODES as readonly string[]).includes(v);

const COOKIE = 'mf-lang';

/** Accept-Language → desteklenen ilk dil ('zh-TW/HK' → zt). */
function fromAcceptLanguage(h: string | null): Lang | null {
  if (!h) return null;
  for (const part of h.split(',')) {
    const tag = part.split(';')[0].trim().toLowerCase();
    if (!tag) continue;
    if (tag.startsWith('zh')) return /tw|hk|mo|hant/.test(tag) ? 'zt' : 'zh';
    const base = tag.split('-')[0];
    if (isLang(base)) return base;
  }
  return null;
}

function withLang(req: NextRequest, lang: Lang, rewriteTo?: URL) {
  const headers = new Headers(req.headers);
  headers.set('x-mf-lang', lang);
  const res = rewriteTo
    ? NextResponse.rewrite(rewriteTo, { request: { headers } })
    : NextResponse.next({ request: { headers } });
  return res;
}

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  // /saha ve /saha/* → Frontend Vercel'e proxy et
  if (pathname.startsWith('/saha')) {
    return NextResponse.rewrite(
      new URL(`${pathname}${search}`, 'https://motofull-zeta.vercel.app')
    );
  }

  const seg = pathname.split('/')[1];

  /* /de, /de/driver … → sayfayı o dilde göster, tercihi hatırla. */
  if (isLang(seg)) {
    const rest = pathname.slice(seg.length + 1) || '/';
    if (seg === DEFAULT_LANG || !LOCALIZED_PATHS.includes(rest)) {
      const r = NextResponse.redirect(new URL(`${rest}${search}`, request.url));
      if (seg === DEFAULT_LANG) r.cookies.set(COOKIE, 'en', { path: '/', maxAge: 31536000, sameSite: 'lax' });
      return r;
    }
    const res = withLang(request, seg, new URL(`${rest}${search}`, request.url));
    res.cookies.set(COOKIE, seg, { path: '/', maxAge: 31536000, sameSite: 'lax' });
    return res;
  }

  /* Öneksiz çevrilmiş sayfa: kayıtlı tercih ya da tarayıcı dili. */
  if (LOCALIZED_PATHS.includes(pathname)) {
    const saved = request.cookies.get(COOKIE)?.value;
    const want = isLang(saved) ? saved : fromAcceptLanguage(request.headers.get('accept-language'));
    if (want && want !== DEFAULT_LANG) {
      const target = pathname === '/' ? `/${want}` : `/${want}${pathname}`;
      return NextResponse.redirect(new URL(`${target}${search}`, request.url));
    }
  }

  return withLang(request, DEFAULT_LANG);
}

export const config = {
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};

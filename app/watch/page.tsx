import type { Metadata } from 'next';

/** Soğuk maillerdeki video görselinin açtığı sayfa: kısa ürün turu + tek düğme. */
export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: 'MotoFull in 51 seconds',
};

export default function WatchPage() {
  return (
    <main
      className="min-h-dvh flex flex-col items-center px-5 py-10"
      style={{ background: 'linear-gradient(160deg,#f4f6f9,#fdeee3)', color: '#111827' }}
    >
      <h1 className="text-2xl font-semibold text-center">MotoFull in 51 seconds</h1>
      <p className="text-center text-sm mt-2 mb-6 max-w-sm" style={{ color: '#4b5563' }}>
        Work orders, service history, customer tracking links and AI fault-code help for motorcycle shops.
      </p>
      <video
        src="/watch/motofull-film-v2.mp4"
        poster="/watch/film-poster-v2.jpg"
        controls
        playsInline
        preload="metadata"
        aria-label="MotoFull film, English voiceover and on-screen text"
        style={{ height: 'min(68dvh, 720px)', aspectRatio: '9 / 16', maxWidth: '100%', borderRadius: 20, background: '#eef1f4', boxShadow: '0 18px 50px rgba(17,24,39,.16)' }}
      />
      <a
        href="https://panel.motofull.com.tr/demo-kayit?lng=en"
        className="mt-7 rounded-xl px-6 py-3.5 font-semibold"
        style={{ background: '#c2410c', color: '#fff' }}
      >
        Start the free 7-day trial
      </a>
      <a href="/" className="mt-4 text-sm underline" style={{ color: '#4b5563' }}>See the full product</a>
    </main>
  );
}

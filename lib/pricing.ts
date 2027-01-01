import { m } from './i18n';
/**
 * pricing.ts — Paket ve fiyat tanımlarının TEK kaynağı.
 *
 * Fiyat sayfası, satın alma akışı ve ödeme sağlayıcısına gönderilen
 * tutarlar buradan okunur. Fiyatı iki yerde tutmak, birinde değiştirip
 * diğerini unutmak demektir — müşteriye gösterilen tutarla tahsil edilen
 * tutarın ayrışması ciddi bir tüketici hukuku sorunudur.
 *
 * PARA BİRİMİ SEÇİMİ: Ziyaretçinin bulunduğu bölgeye göre seçilir.
 * Türkiye → TRY, ABD/Kanada → USD, diğer → EUR.
 */

export type Currency = 'TRY' | 'EUR' | 'USD' | 'GBP';
export type Period = 'monthly' | 'yearly';

export interface PlanPrice {
  monthly: number;
  yearly: number;
}

export interface Plan {
  /** Sistemdeki paket anahtarı — Tenant.planType ile aynı olmalı. */
  id: 'demo' | 'pro' | 'enterprise';
  name: string;
  tagline: string;
  /** null = fiyat yok, teklif usulü. */
  price: Record<Currency, PlanPrice> | null;
  highlight?: boolean;
  features: string[];
  /** Paket kapsamı — panel tarafındaki usageLimits ile tutarlı olmalı. */
  limits: { customers: string; records: string; ai: string; users: string };
}

export const CURRENCY_META: Record<Currency, { symbol: string; locale: string; suffix?: string }> = {
  TRY: { symbol: '₺', locale: 'tr-TR' },
  EUR: { symbol: '€', locale: 'de-DE' },
  USD: { symbol: '$', locale: 'en-US' },
  GBP: { symbol: '£', locale: 'en-GB' },
};


/**
 * Halka acik pazarlama sayfasinda SAYISAL fiyat gosterilmez.
 * Fiyat altyapisi (PLANS[].price) SILINMEDI — panel/odeme tarafi
 * bunu okumaya devam eder. Burada yalnizca SUNUM kapatilir.
 * Public fiyat yayinlama karari verildiginde false yapilmasi yeterli.
 */
export const HIDE_PUBLIC_PRICES = false;

/** Pazar — fiyat bu ikisine gore degisir. */
export type Market = 'EU' | 'EE' | 'US' | 'TR' | 'UK';

/** Pazar -> para birimi. backend/src/utils/pricing.js ile AYNI olmalidir. */
export const MARKET_CURRENCY: Record<Market, Currency> = { EU: 'EUR', EE: 'EUR', US: 'USD', TR: 'TRY', UK: 'GBP' };

/** Birlesik Krallik ve bagli bolgeler — GBP. backend UK_MARKET_COUNTRIES ile AYNI. Irlanda EUR kalir. */
const UK_MARKET_COUNTRIES = new Set(['GB', 'GG', 'IM', 'JE', 'GI']);

/** Bati Avrupa'nin buyuk ulkeleri — tam Avrupa fiyati. backend WEST_EU_COUNTRIES ile AYNI.
    Avrupa listesinde olup burada olmayan ulke 'EE' (Balkanlar + kucuk ulkeler). */
const WEST_EU_COUNTRIES = new Set([
  'DE', 'FR', 'IT', 'ES', 'NL', 'BE', 'AT', 'CH', 'IE', 'SE', 'NO', 'DK', 'FI',
]);

/** 'EE' pazarinin yedek Pro fiyati (EUR). Canli fiyat varsa o gecerlidir. */
export const EAST_EU_PRO: PlanPrice = { monthly: 49, yearly: 490 };

/**
 * Avrupa pazari sayilan ulkeler (ISO 3166-1 alpha-2).
 * backend/src/utils/pricing.js icindeki EU_MARKET_COUNTRIES ile AYNI olmalidir.
 *
 * COGRAFI Avrupa — Euro Bolgesi DEGIL. Norvec, Isvicre ve Birlesik
 * Krallik kendi para birimini kullanir ama MotoFull'un Avrupa fiyat
 * noktasiyla satilir; kartin kendi birimine donusumu bankasi yapar.
 *
 * TURKIYE BU LISTEDE YOKTUR: kendi pazari ve kendi para birimi var.
 * Listede OLMAYAN her ulke USD'ye duser (ROW kurali).
 */
const EU_MARKET_COUNTRIES = new Set([
  // AB uyeleri
  'AT', 'BE', 'BG', 'CY', 'CZ', 'DE', 'DK', 'EE', 'ES', 'FI', 'FR',
  'GR', 'HR', 'HU', 'IE', 'IT', 'LT', 'LU', 'LV', 'MT', 'NL', 'PL',
  'PT', 'RO', 'SE', 'SI', 'SK',
  // AEA / EFTA
  'IS', 'LI', 'NO', 'CH',
  // Birlesik Krallik ve bagli bolgeler: kendi pazari (UK_MARKET_COUNTRIES)
  // Diger Avrupa
  'AL', 'AD', 'BA', 'BY', 'FO', 'MC', 'MD', 'ME', 'MK', 'RS', 'RU',
  'SM', 'UA', 'VA', 'XK', 'AX',
]);

/**
 * Ulke kodundan pazari cozer.
 *
 * KURAL BACKEND ILE AYNI OLMAK ZORUNDA (backend: marketForCountry).
 * Bu dosya bir sure ESKI ve TERS kurali tasidi: "Amerika listesi USD,
 * GERISI EUR". Backend ise yeni kurala gecmisti: "Avrupa listesi EUR,
 * GERISI USD". Ayrisma sessizdi ve parayla olculuyordu — Japonya'daki
 * bir ziyaretci sitede 99 EUR gorup panelde 149 USD ile karsilasiyordu.
 * Gosterilen tutar ile tahsil edilen tutarin ayrismasi yalnizca hata
 * degil, tuketici hukuku sorunudur.
 *
 * Sira onemlidir: once Turkiye, sonra Avrupa listesi, kalan HER SEY
 * (ABD dahil) USD pazaridir — ABD'yi ayrica listelemek iki liste
 * tutmak olurdu ve biri guncellenip digeri unutulurdu.
 *
 * Cografi bilgi HIC yoksa Avrupa'ya duser: "bilinmeyen" ile "dunyanin
 * kalani" ayni sey degildir; iki fiyattan DUSUK olani gostermek
 * yanlislikla fazla ucret istemekten iyidir.
 */
export function marketFromCountry(country?: string | null): Market {
  if (!country || country.length !== 2) return 'EU';
  const code = country.toUpperCase();
  if (code === 'TR') return 'TR';
  if (UK_MARKET_COUNTRIES.has(code)) return 'UK';
  if (WEST_EU_COUNTRIES.has(code)) return 'EU';
  return EU_MARKET_COUNTRIES.has(code) ? 'EE' : 'US';
}

export const PLANS: Plan[] = [
  {
    id: 'demo',
    name: m('Demo'),
    tagline: m('Try MotoFull with sample workshop data'),
    price: null, // ucretsiz
    /**
     * Demo kapsami ACIKCA yazilir. "Sinirli deneme" gibi mugalak bir
     * ifade, kullanicinin limite carptigi anda surpriz olur; sayilar
     * onceden gorunurse limit bir kisitlama degil, bilinen bir sinir olur.
     */
    features: [
      m('Full panel access for 7 days'),
      m('Opens with sample customers, motorcycles and work orders'),
      m('Work orders and service records'),
      m('Catalogue access limited to 40 motorcycle models'),
      m('OBD diagnostics: 3 sessions'),
      m('Inventory: up to 3 items'),
      m('Service templates: up to 2'),
      m('No card required'),
    ],
    /**
     * Sayilar backend/src/models/Tenant.js -> PLAN_DEFAULTS.demo ile
     * AYNI olmalidir. Ayrisirsa musteriye soz verilen kapsam ile
     * sunucunun uyguladigi kapsam birbirini tutmaz.
     */
    limits: {
      customers: m('5 customers'),
      records: m('50 work orders / month'),
      ai: m('10 AI analyses / month'),
      users: m('1 user'),
    },
  },
  {
    id: 'pro',
    name: m('Pro'),
    tagline: m('For growing, multi-user workshops'),
    highlight: true,
    /**
     * Yillik fiyat = aylik x 10 (iki ay bedava). Bu oran pazarlama
     * metnine ELLE yazilmaz; monthsFree() buradan hesaplar.
     */
    price: {
      TRY: { monthly: 3499, yearly: 34990 },
      // 1 Oca 2027: panel fiyatlariyla AYNI; canli fiyat yoksa yedek. EUR = Bati Avrupa (EE: EAST_EU_PRO)
      EUR: { monthly: 69, yearly: 690 },
      USD: { monthly: 79, yearly: 799 },
      GBP: { monthly: 69, yearly: 690 },
    },
    features: [
      m('Unlimited customers, work orders and users'),
      m('OBD/ECU fault diagnosis'),
      m('AI assistant and document reading'),
      m('Voice work-order entry'),
      m('Service templates'),
      m('Advanced reports'),
      m('Priority support'),
    ],
    limits: { customers: m('Unlimited customers'), records: m('Unlimited work orders'), ai: m('Unlimited AI analyses'), users: m('Unlimited users') },
  },
  {
    id: 'enterprise',
    name: m('Enterprise'),
    tagline: m('For multi-location chains and dealers'),
    price: null, // teklif usulü
    features: [
      m('Everything in Pro'),
      m('Unlimited customers, work orders and users'),
      m('Multi-location management'),
      m('Custom integrations'),
      m('Onboarding and data migration support'),
      m('Dedicated service level agreement (SLA)'),
      m('Dedicated account manager'),
    ],
    limits: { customers: m('Unlimited'), records: m('Unlimited'), ai: m('Unlimited'), users: m('Unlimited') },
  },
];

/** Deneme suresi — kart bilgisi istenmez.
    TEK DOGRULUK KAYNAGI. Panel/backend tarafindaki demo suresi de
    bu degerle ayni olmalidir (backend: Tenant.trialEndDate hesabi). */
export const TRIAL_DAYS = 7;

/** Fiyatı yerel biçimde yazar. */
export function formatPrice(amount: number, currency: Currency): string {
  const meta = CURRENCY_META[currency];
  return new Intl.NumberFormat(meta.locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Yıllık alımda kaç ay bedava geliyor.
 * Pazarlama metninde "2 ay bedava" gibi bir ifade kullanılacaksa bu
 * fonksiyondan okunmalı — elle yazılan oran fiyat değişince yanlış kalır
 * ve yanıltıcı reklam sayılabilir.
 */
export function monthsFree(price: PlanPrice): number {
  const full = price.monthly * 12;
  const saved = full - price.yearly;
  return Math.round((saved / price.monthly) * 10) / 10;
}

/** Yıllık alımdaki indirim yüzdesi. */
export function yearlyDiscountPercent(price: PlanPrice): number {
  const full = price.monthly * 12;
  return Math.round(((full - price.yearly) / full) * 100);
}

/**
 * TARAYICI TAHMINI — YALNIZCA SON CARE.
 *
 * KULLANMA: pazar (ve dolayisiyla fiyat) sunucuda, ziyaretcinin IP
 * ulkesinden cozulur (marketFromCountry + app/page.tsx). Buradaki
 * tahmin dil ve saat dilimine bakar; ikisi de kullanici tarafindan
 * degistirilebilir, yani fiyati kullanicinin kendisi secebilirdi.
 *
 * Yalnizca cografi bilginin hic olmadigi durumlar icin durur.
 *
 * Sunucuda çalışmaz (locale tarayıcıdan okunur); bileşen içinde
 * useEffect ile çağrılmalı, ilk render TRY ile yapılmalıdır.
 */
export function guessCurrency(): Currency {
  if (typeof navigator === 'undefined') return 'TRY';
  const locale = navigator.language || '';
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';

  if (locale.startsWith('tr') || tz === 'Europe/Istanbul') return 'TRY';
  if (/^en-(US|CA)/i.test(locale) || tz.startsWith('America/')) return 'USD';
  return 'EUR';
}

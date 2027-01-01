/**
 * livePricing.ts — Canlı fiyatları sunucudan okur.
 *
 * NEDEN: Fiyat artık panelden yönetiliyor (PricingConfig). Bu sitenin
 * kendi PLANS tablosunu göstermesi, yönetici zam yaptığında sitede eski
 * fiyatın kalması demekti — gösterilen tutarla tahsil edilen tutarın
 * ayrışması yalnızca hata değil, tüketici hukuku sorunudur.
 *
 * SİTE AYRI BİR DEPO VE AYRI BİR DAĞITIM. Bu yüzden fiyat derleme
 * anında gömülmez, İSTEK ANINDA okunur; panelden yapılan değişiklik
 * bu siteyi yeniden dağıtmadan yayına girer.
 *
 * ÜÇ EMNİYET KURALI:
 *
 *  1. KISA ZAMAN AŞIMI. Backend Render'da ve soğuk başlangıcı ~22 saniye
 *     sürebiliyor. Fiyat çağrısının ana sayfayı bu kadar bekletmesi
 *     kabul edilemez; 3 saniyede kesilir.
 *  2. YEDEĞE DÜŞME. Çağrı başarısızsa koddaki PLANS tablosu kullanılır.
 *     Fiyatsız bir satış sayfası, biraz bayat fiyattan daha kötüdür.
 *  3. ÜLKE BAŞLIĞI İLETİLİR. Pazar (ve dolayısıyla para birimi)
 *     sunucuda çözülür. İletilmezse herkes Avrupa fiyatını görürdü.
 */
import type { Currency, Market } from './pricing';
import { PLANS, MARKET_CURRENCY, TRIAL_DAYS, EAST_EU_PRO } from './pricing';

/** Sunucudan gelen tek paketin fiyat bilgisi. */
export interface LivePlanPrice {
  id: string;
  /** Müşterinin ödeyeceği aylık tutar (indirim UYGULANMIŞ). */
  amount: number | null;
  /** İndirim öncesi aylık tutar — üstü çizili gösterim için. */
  originalAmount: number | null;
  yearly: number | null;
  yearlyOriginal: number | null;
  currency: Currency;
  contactOnly: boolean;
  discounted: boolean;
}

export interface LiveCampaign {
  badge: { tr: string; en: string };
  discountType: 'percent' | 'fixed';
  discountValue: number;
  appliesTo: string[];
  endsAt: string | null;
}

export interface LivePricing {
  currency: Currency;
  trialDays: number;
  campaign: LiveCampaign | null;
  /** Paket kimliği → fiyat. Eksik paket sayfada statik tabloya düşer. */
  byPlan: Record<string, LivePlanPrice>;
  /** Fiyat gerçekten sunucudan mı geldi — hata ayıklama ve testler için. */
  live: boolean;
  /**
   * Bu para biriminde ÖDEME ALINABİLİYOR MU.
   *
   * FİYAT GÖSTERMEK ile TAHSİL EDEBİLMEK ayrı iki gerçektir. Sunucu
   * hangi birimlerin sözleşmeyle açıldığını biliyor; site bunu
   * okumazsa satın alınamayan bir fiyatı ilan etmiş olur.
   *
   * Yedeğe düşüldüğünde `null` olur: bilmiyoruz demektir, "kapalı"
   * değil — bilmediğimiz için satışı kapatmak da yanlış olurdu.
   */
  currencyAvailable: boolean | null;
  /** 'PENDING_MERCHANT_VERIFICATION' gibi — neden kapalı olduğu. */
  currencyReason: string | null;
}

/** Sunucuya ulaşılamadığında koddaki tablodan üretilen yanıt. */
function fallback(market: Market): LivePricing {
  const currency = MARKET_CURRENCY[market];
  const byPlan: Record<string, LivePlanPrice> = {};

  for (const p of PLANS) {
    const price = p.price
      ? (market === 'EE' && p.id === 'pro' ? EAST_EU_PRO : p.price[currency])
      : null;
    byPlan[p.id] = {
      id: p.id,
      amount: price ? price.monthly : null,
      originalAmount: price ? price.monthly : null,
      yearly: price ? price.yearly : null,
      yearlyOriginal: price ? price.yearly : null,
      currency,
      contactOnly: !p.price,
      discounted: false,
    };
  }

  return {
    currency, trialDays: TRIAL_DAYS, campaign: null, byPlan, live: false,
    /* Sunucuya ulasilamadi: acik mi kapali mi BILMIYORUZ. */
    currencyAvailable: null, currencyReason: null,
  };
}

/**
 * Canlı fiyatları getirir.
 *
 * @param market  Ziyaretçinin pazarı — yedeğe düşülürse para birimi bundan gelir.
 * @param country Ziyaretçinin ülke kodu; sunucunun pazarı çözmesi için iletilir.
 */
export async function getLivePricing(market: Market, country?: string | null): Promise<LivePricing> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) return fallback(market);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);

  try {
    /* Ulke ADRESTE gider: backend istemcinin gonderdigi cografi basliga
       guvenmez, `?country=` ise yalnizca GOSTERIM icindir. Odeme anindaki
       fiyat panelde alicinin kendi IP'sinden yeniden cozulur. */
    const query = country && /^[A-Za-z]{2}$/.test(country) ? `?country=${country.toUpperCase()}` : '';
    const res = await fetch(`${apiUrl.replace(/\/$/, '')}/api/public/pricing${query}`, {
      signal: controller.signal,
      /* 60 saniye önbellek: fiyat dakikada bir değişen bir veri değil,
         ama kampanya bittiğinde sayfanın günlerce bayat kalmaması gerek. */
      next: { revalidate: 60 },
    });
    if (!res.ok) return fallback(market);

    const data = await res.json();
    if (!data || data.success !== true || !Array.isArray(data.plans)) return fallback(market);

    const byPlan: Record<string, LivePlanPrice> = {};
    let offerShown = false;
    for (const p of data.plans) {
      /* Teklif: fiyat zaten düşürülmüş, sunucu yalnız önceki fiyatı
         gönderir. Sayfa için kampanya ile aynı görünüm: üstü çizili. */
      const hasPrevious = typeof p.previousAmount === 'number';
      if (hasPrevious) offerShown = true;
      byPlan[p.id] = {
        id: p.id,
        amount: p.amount ?? null,
        originalAmount: hasPrevious ? p.previousAmount : (p.originalAmount ?? p.amount ?? null),
        yearly: p.yearly ?? null,
        yearlyOriginal: typeof p.previousYearly === 'number'
          ? p.previousYearly
          : (p.yearlyOriginal ?? p.yearly ?? null),
        currency: (p.currency as Currency) || MARKET_CURRENCY[market],
        contactOnly: !!p.contactOnly,
        discounted: !!p.discounted || hasPrevious,
      };
    }
    /* Rozet yalnız teklif birimindeki ziyaretçiye: önceki fiyatı olan
       paket yoksa (ör. Avrupa) teklif rozeti gösterilmez. */
    const offer = offerShown && data.offer ? data.offer : null;

    return {
      currency: (data.currency as Currency) || MARKET_CURRENCY[market],
      trialDays: typeof data.trialDays === 'number' ? data.trialDays : TRIAL_DAYS,
      campaign: data.campaign || (offer
        ? { badge: offer.badge, discountType: 'fixed', discountValue: 0, appliesTo: offer.plans || [], endsAt: offer.endsAt || null }
        : null),
      byPlan,
      live: true,
      /* Sunucu AÇIKÇA söylemediyse `null` bırakılır — `false` yazmak
         "kapalı" demek olurdu ve bu alanı tanımayan eski bir sunucu
         sürümü satışı sessizce kapatırdı. */
      currencyAvailable:
        typeof data.currencyAvailable === 'boolean' ? data.currencyAvailable : null,
      currencyReason: data.currencyReason || null,
    };
  } catch {
    /* Zaman aşımı, ağ hatası, bozuk JSON — hepsi aynı sonuca varır:
       satış sayfası fiyatsız kalmasın. Sessizce yedeğe düşülür. */
    return fallback(market);
  } finally {
    clearTimeout(timer);
  }
}

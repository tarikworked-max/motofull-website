import type { Metadata } from 'next';
import LegalPage, { Section, Table } from '@/components/legal-layout';
import { company } from '@/lib/company';

export const metadata: Metadata = {
  alternates: { canonical: '/cerez-politikasi', languages: { en: '/cookie-policy' } },
  title: 'Çerez Politikası',
  description:
    'MotoFull hangi çerezleri ve tarayıcı depolamasını kullanıyor, neden kullanıyor ve nasıl kapatabilirsiniz.',
};

export default function CookiePage() {
  return (
    <LegalPage
      altHref="/cookie-policy"
      title="Çerez Politikası"
      subtitle="Kısa versiyon: izin vermediğiniz sürece hiçbir reklam veya takip aracı çalışmaz. Kullandığımız az sayıdaki teknoloji aşağıda tek tek açıklanmıştır."
    >
      <Section n={1} title="Reklam ölçümü yalnızca izninizle">
        <p>
          Bu tanıtım sitesinde üçüncü taraf reklam çerezi veya sosyal medya
          piksel&apos;i <strong>bulunmuyor</strong>. <strong>Google Analytics</strong>{' '}
          (Google Ireland Ltd.) <strong>yalnızca sitenin altındaki bildirimde
          &ldquo;Accept&rdquo; (Kabul et) derseniz</strong> çalışır; hangi sayfaların işe
          yaradığını görmemize yarar, IP anonimleştirilir ve reklam özellikleri
          kapalıdır. &ldquo;Only necessary&rdquo; (Yalnız zorunlu) derseniz hiçbir Google
          betiği yüklenmez. Seçiminizi değiştirmek için www.motofull.com.tr site
          verilerini temizleyin.
        </p>
        <p>
          Panelin demo kayıt sayfası, Facebook, Instagram ve Google reklamlarımızdan
          hangisinin kayıt getirdiğini ölçmek için <strong>Meta Pikseli</strong>{' '}
          (Meta Platforms Ireland Ltd.) ve <strong>Google Ads etiketini</strong>{' '}
          (Google Ireland Ltd.) önerir. Bunlar <strong>yalnızca o sayfada
          &ldquo;İzin ver&rdquo;e tıklarsanız yüklenir</strong>; reddederseniz
          yüklenmez. Google Ads etiketinde reklam kişiselleştirme kapalıdır. Google
          reklamından geldiyseniz adresteki tıklama numarası bağlantıyla kayıt
          sayfasına taşınır, bu sitede saklanmaz. Seçiminiz
          {' '}<code>motofull_ad_consent_v2</code> olarak
          saklanır; değiştirmek için panel.motofull.com.tr site verilerini
          temizlemeniz yeterlidir. Panelin içinde bu araçlar yüklenmez.
        </p>
        <p>
          Ziyaret istatistiklerini kendi sunucumuzda tutuyoruz ve bunu yaparken{' '}
          <strong>ham IP adresini saklamıyoruz</strong>: IP, günlük değişen bir
          değerle karıştırılıp geri döndürülemez bir özete çevriliyor. Böylece tekil
          ziyaretçi sayabiliyoruz ama kimseyi günler boyunca izleyemiyoruz.
          Her sayfa görüntülemede sayfayı, geldiğiniz siteyi veya reklamı, cihaz
          türünü, ülkeyi, dili ve saat dilimini kaydediyoruz. Ayrıca barındırma
          sağlayıcımız Vercel, çerez kullanmadan ve IP adresi saklamadan sayfa
          görüntülemelerini sayar.
        </p>
      </Section>

      <Section n={2} title="Kullandığımız depolama kalemleri">
        <Table
          head={['Ad', 'Tür', 'Amaç', 'Süre']}
          rows={[
            [
              <code key="a">motofull-auth</code>,
              'localStorage',
              'Panelde oturumunuzu açık tutar. Olmazsa her sayfada yeniden giriş yapmanız gerekir.',
              'Çıkış yapana kadar',
            ],
            [
              <code key="c">motofull-customer-auth</code>,
              'localStorage',
              'Müşteri portalı oturumu',
              'Çıkış yapana kadar',
            ],
            [
              <code key="l">motofull_lang</code>,
              'localStorage',
              'Seçtiğiniz arayüz dilini hatırlar',
              'Siz değiştirene kadar',
            ],
            [
              <code key="k">motofull_lean_calibration</code>,
              'localStorage',
              'Sürüş takibinde telefonunuzun montaj açısı kalibrasyonu — cihazınızdan çıkmaz',
              'Yeniden kalibre edene kadar',
            ],
            [
              <code key="s">mf-sid</code>,
              'sessionStorage',
              'Aynı ziyarette kaç sayfa görüntülendiğini sayar. Sekmeyi kapatınca silinir.',
              'Sekme kapanana kadar',
            ],
            [
              <code key="p">motofull_ad_consent_v2</code>,
              'localStorage',
              'Demo kayıt sayfasında Meta Pikseline ve Google Ads etiketine izin verip vermediğinizi hatırlar',
              'Siz temizleyene kadar',
            ],
            [
              <code key="f">_fbp</code>,
              'Çerez (Meta)',
              'Reklamdan gelen kayıtları ölçmek için Meta Pikseli tarafından konur. Yalnızca “İzin ver” dediyseniz oluşur.',
              '90 gün',
            ],
            [
              <code key="gcl">_gcl_*</code>,
              'Çerez (Google)',
              'Reklamdan gelen kayıtları ölçmek için Google Ads etiketi tarafından konur. Yalnızca “İzin ver” dediyseniz oluşur.',
              '90 gün',
            ],
            [
              <code key="n">motofull_analytics_consent</code>,
              'localStorage',
              'Sitenin altındaki bildirimde Google Analytics\'i kabul edip etmediğinizi hatırlar.',
              'Siz temizleyene kadar',
            ],
            [
              <code key="ga">_ga, _ga_*</code>,
              'Çerez (Google)',
              'Ziyaret ve sayfa sayımı için Google Analytics tarafından konur. Yalnızca “Kabul et” dediyseniz oluşur.',
              '2 yıl',
            ],
          ]}
        />
        <p className="text-sm text-mist">
          <code>_fbp</code> ve <code>_ga</code> dışındakilerin hiçbiri <strong>çerez değil</strong>,
          tarayıcı depolamasıdır ve sunucuya kendiliğinden gönderilmez.
        </p>
      </Section>

      <Section n={3} title="Onay gerekiyor mu?">
        <p>
          Oturum ve dil tercihi kalemleri, talep ettiğiniz hizmetin çalışması için
          <strong> zorunludur</strong>; bunlar için ayrıca onay aranmaz.
        </p>
        <p>
          Ziyaret istatistiği için kullanılan <code>mf-sid</code> kalemi zorunlu
          olmadığından, tanıtım sitesinde yalnızca &ldquo;Kabul et&rdquo; derseniz
          saklanır. Seçim yapana kadar sayfa görüntülemeleri, tarayıcınıza hiçbir
          şey yazılmadan sunucumuzda sayılır. &ldquo;Yalnız zorunlu&rdquo; derseniz
          sunucumuz ziyaretlerinizi artık saymaz; yalnızca Vercel&apos;in çerezsiz
          sayfa sayımı kalır. Seçiminiz sitenin çalışmasını etkilemez.
        </p>
      </Section>

      <Section n={4} title="Nasıl silerim?">
        <p>
          Tarayıcınızın ayarlarından site verilerini temizleyerek yukarıdaki tüm
          kalemleri silebilirsiniz. Oturum kalemlerini silerseniz yalnızca yeniden
          giriş yapmanız gerekir; veri kaybı olmaz.
        </p>
      </Section>

      <Section n={5} title="Sorularınız">
        <p>
          Bu politikayla ilgili sorularınız için{' '}
          <a href={`mailto:${company.privacyEmail}`} className="text-accent hover:underline">
            {company.privacyEmail}
          </a>{' '}
          adresine yazabilirsiniz.
        </p>
      </Section>
    </LegalPage>
  );
}

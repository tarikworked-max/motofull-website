import type { Metadata } from 'next';
import LegalPage, { Section, Table } from '@/components/legal-layout';
import { company } from '@/lib/company';

/** English version of /cerez-politikasi — keep the storage table in sync with it. */
export const metadata: Metadata = {
  alternates: { canonical: '/cookie-policy', languages: { tr: '/cerez-politikasi' } },
  title: 'Cookie Policy',
  description:
    'Which cookies and browser storage MotoFull uses, why, and how to turn them off.',
};

export default function CookieEnPage() {
  return (
    <LegalPage
      lang="en"
      altHref="/cerez-politikasi"
      title="Cookie Policy"
      subtitle="Short version: no advertising or tracking runs unless you allow it. The few technologies we use are explained one by one below."
    >
      <Section n={1} title="Advertising measurement only with your permission">
        <p>
          This marketing site has <strong>no</strong> third-party advertising
          cookies or social media pixels. <strong>Google Analytics</strong> (Google
          Ireland Ltd.) runs <strong>only if you click &ldquo;Accept&rdquo;</strong> in the
          banner at the bottom of the site; it helps us see which pages are
          useful, with IP anonymisation on and advertising features off. If you
          choose &ldquo;Only necessary&rdquo;, no Google script is loaded. To change your
          choice, clear site data for www.motofull.com.tr. We also
          count page views with <strong>Vercel Web Analytics</strong> (Vercel Inc.,
          our hosting provider), which sets no cookies, stores no IP addresses and
          identifies visitors only by a hash that resets every day, so no one can
          be followed across sites or days.
        </p>
        <p>
          The panel&apos;s demo sign-up page offers the <strong>Meta Pixel</strong>{' '}
          (Meta Platforms Ireland Ltd.) and the <strong>Google Ads tag</strong>{' '}
          (Google Ireland Ltd.), which tell us which of our Facebook, Instagram and
          Google ads led to a sign-up. They are <strong>only loaded if you click
          &ldquo;Allow&rdquo;</strong> on that page; if you decline, these tools
          are not loaded. Ad personalisation is turned off in the Google Ads tag. If you
          came from a Google ad, the click number in the address is passed on to
          the sign-up page in the link; this site does not store it. Your choice is
          stored as <code>motofull_ad_consent_v2</code>. To
          change it, clear site data for panel.motofull.com.tr and the question
          will appear again. Inside the panel itself these tools are not loaded.
        </p>
        <p>
          We keep visit statistics on our own server, and{' '}
          <strong>we do not store raw IP addresses</strong>: the IP is mixed with
          a value that changes daily and turned into an irreversible hash. This
          lets us count unique visitors without being able to follow anyone
          across days. For each page view we record the page, the site or ad
          you came from, device type, country, language and time zone.
        </p>
      </Section>

      <Section n={2} title="Storage items we use">
        <Table
          head={['Name', 'Type', 'Purpose', 'Duration']}
          rows={[
            [
              <code key="a">motofull-auth</code>,
              'localStorage',
              'Keeps you signed in to the panel. Without it you would have to sign in on every page.',
              'Until you sign out',
            ],
            [
              <code key="c">motofull-customer-auth</code>,
              'localStorage',
              'Customer portal session',
              'Until you sign out',
            ],
            [
              <code key="l">motofull_lang</code>,
              'localStorage',
              'Remembers the interface language you chose',
              'Until you change it',
            ],
            [
              <code key="k">motofull_lean_calibration</code>,
              'localStorage',
              'Calibration of your phone’s mounting angle for ride tracking — never leaves your device',
              'Until you recalibrate',
            ],
            [
              <code key="s">mf-sid</code>,
              'sessionStorage',
              'Counts how many pages are viewed in the same visit. Deleted when you close the tab.',
              'Until the tab is closed',
            ],
            [
              <code key="p">motofull_ad_consent_v2</code>,
              'localStorage',
              'Remembers whether you allowed or declined the Meta Pixel and the Google Ads tag on the demo sign-up page',
              'Until you clear it',
            ],
            [
              <code key="f">_fbp</code>,
              'Cookie (Meta)',
              'Set by the Meta Pixel to measure ad sign-ups. Only exists if you clicked “Allow”.',
              '90 days',
            ],
            [
              <code key="gcl">_gcl_*</code>,
              'Cookie (Google)',
              'Set by the Google Ads tag to measure ad sign-ups. Only exists if you clicked “Allow”.',
              '90 days',
            ],
            [
              <code key="n">motofull_analytics_consent</code>,
              'localStorage',
              'Remembers whether you accepted or declined Google Analytics in the banner at the bottom of the site.',
              'Until you clear it',
            ],
            [
              <code key="ga">_ga, _ga_*</code>,
              'Cookie (Google)',
              'Set by Google Analytics to count visits and pages. Only exists if you clicked “Accept”.',
              '2 years',
            ],
          ]}
        />
        <p className="text-sm text-mist">
          Apart from <code>_fbp</code> and <code>_ga</code>, none of these are <strong>cookies</strong>;
          they are browser storage and are not sent to the server automatically.
        </p>
      </Section>

      <Section n={3} title="Is consent required?">
        <p>
          The session and language items are <strong>strictly necessary</strong>{' '}
          for the service you request to work, so no separate consent is asked
          for them.
        </p>
        <p>
          The <code>mf-sid</code> item used for visit statistics is not
          necessary, so on the marketing site it is stored only if you click
          &ldquo;Accept&rdquo;. Until you choose, page views are counted on our server
          without storing anything in your browser. If you choose &ldquo;Only
          necessary&rdquo;, our server no longer counts your visits; only the
          cookieless Vercel page count described above remains. Your choice does
          not affect how the site works.
        </p>
      </Section>

      <Section n={4} title="How do I delete them?">
        <p>
          You can delete all of the items above by clearing site data in your
          browser settings. If you delete the session items you only need to sign
          in again; no data is lost.
        </p>
      </Section>

      <Section n={5} title="Questions">
        <p>
          For questions about this policy, write to{' '}
          <a href={`mailto:${company.privacyEmail}`} className="text-accent hover:underline">
            {company.privacyEmail}
          </a>
          .
        </p>
      </Section>
    </LegalPage>
  );
}

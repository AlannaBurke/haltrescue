import React, {useEffect, useState} from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import {LIVE_CHECKER_URL as CHECKER_URL} from '@site/src/data/live-checker';
import AmplyMatchWidget from '../components/AmplyMatchWidget';
import {trackMetaEvent} from '../lib/meta-pixel';
import styles from './live.module.css';

// Watch page for the rescue's livestreams.
//
// The player finds the current Facebook Live on its own: this page
// polls the HALT Live Checker (an Apps Script web app, see
// ~/workspace/hammy-cam/live-checker/live-checker.gs) every minute.
// The checker asks Facebook's API which of the Page's videos is LIVE
// right now, and the player points at that video. No more hand swaps
// when a stream restarts.
//
// The checker's URL lives in src/data/live-checker.js (shared with
// the LiveBadge corner widget). If the checker cannot be reached, the
// player falls back to FALLBACK_EMBED_URL below, the last hand-set
// stream, so the page never breaks.
const FALLBACK_EMBED_URL =
  'https://www.facebook.com/plugins/video.php?height=315&href=https%3A%2F%2Fwww.facebook.com%2FHALTRescue%2Fvideos%2F1139799935760199%2F&show_text=false&width=560&t=0';

function pluginUrl(videoId) {
  const href = encodeURIComponent(
    'https://www.facebook.com/HALTRescue/videos/' + videoId + '/',
  );
  return (
    'https://www.facebook.com/plugins/video.php?height=315&href=' +
    href +
    '&show_text=false&width=560&t=0'
  );
}

// Alternative ways to give, same logo buttons as the /donate page.
const ALT_LINKS = [
  {
    label: 'PayPal',
    icon: '/img/logos/paypal.svg',
    bg: '#003087',
    href: 'https://www.paypal.com/ncp/payment/8SJFNZQVMQ452',
  },
  {
    label: 'CashApp',
    icon: '/img/logos/cashapp.svg',
    bg: '#00D632',
    href: 'https://cash.app/$Haltrescue',
  },
  {
    label: 'Venmo',
    icon: '/img/logos/venmo.svg',
    bg: '#008CFF',
    href: 'https://account.venmo.com/u/haltrescue',
  },
  {
    label: 'Patreon',
    icon: '/img/logos/patreon.svg',
    bg: '#FF424D',
    href: 'https://www.patreon.com/cw/helpingalllittlethingsrescue',
  },
  {
    label: 'Subscribe via FB',
    icon: '/img/logos/facebook.svg',
    bg: '#1877F2',
    href: 'https://www.facebook.com/HALTRescue/',
  },
];

function LinkButtons({links}) {
  return (
    <div className={styles.logoGrid}>
      {links.map(({label, icon, bg, href}) => (
        <a
          key={href}
          className={styles.logoBtn}
          href={href}
          aria-label={label}
          title={label}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackMetaEvent('Donate', {content_name: label})}>
          <span className={styles.logoBtnIcon} style={{background: bg}}>
            <img
              src={icon}
              alt=""
              className={styles.logoBtnImg}
              aria-hidden="true"
            />
          </span>
          <span className={styles.logoBtnLabel}>{label}</span>
        </a>
      ))}
    </div>
  );
}

export default function Live() {
  const [embedUrl, setEmbedUrl] = useState(FALLBACK_EMBED_URL);

  useEffect(() => {
    if (!CHECKER_URL) return undefined;
    let cancelled = false;

    async function check() {
      try {
        const resp = await fetch(CHECKER_URL, {cache: 'no-store'});
        const data = await resp.json();
        if (!cancelled && data && data.live && data.videoId) {
          setEmbedUrl(pluginUrl(data.videoId));
        }
      } catch (e) {
        // Checker unreachable: keep the fallback player as it is.
      }
    }

    check();
    const timer = setInterval(check, 60000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  return (
    <Layout
      title="Watch Live"
      description="Watch Helping All Little Things live on Hammy Cam, our livestream from the rescue."
    >
      <Head>
        <script
          async
          src="https://widgets.givebutter.com/latest.umd.cjs?acct=CMsaQJwAtduUNSQI&p=other"
        />
      </Head>
      <main className="container margin-vert--lg">
        <div className={styles.wrap}>
          <h1>Hammy Cam, Live</h1>
          <p>
            This player shows our Facebook Live stream. If we are
            streaming, it plays right here.
          </p>

          <div className={styles.player}>
            <iframe
              src={embedUrl}
              title="Helping All Little Things livestream on Facebook"
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>

          <p>
            If the player says the stream is offline, we are between
            shows. Hammy Cam runs on Sundays from 8 AM to 1 PM Eastern,
            with extra streams for special events like GivingTuesday. You
            can also watch and join the chat on{' '}
            <a
              href="https://www.facebook.com/HALTRescue"
              target="_blank"
              rel="noopener noreferrer"
            >
              our Facebook Page
            </a>
            .
          </p>

          {/* Giving section, mirroring /donate. The form below is the
              GivingTuesday Pepperthon campaign (ends Dec 2, 2026,
              4:30 PM ET). After it ends, swap the widget id to the
              evergreen campaign form used on /donate (pEZ2vX) and
              update the heading and intro. */}
          <h2>GivingTuesday Pepperthon: Feed 200+ Rescued Animals</h2>
          <p>
            Our guinea pigs go through over 6,000 pounds of bell peppers
            a year, and every gift toward our $6,500 goal is matched, up
            to $6,500. Give right here while you watch:
          </p>

          <div className={styles.giveGrid}>
            <div className={styles.formWrap}>
              <givebutter-widget id="LeZBdV"></givebutter-widget>
              <p className={styles.formFallback}>
                If the form does not load, you can also give on the{' '}
                <a
                  href="https://givebutter.com/givingtuesday-pepperthon-feed-200-rescued-animals-aq49aw"
                  target="_blank"
                  rel="noopener noreferrer">
                  Pepperthon campaign page
                </a>
                .
              </p>
            </div>

            <div>
              <div className={styles.box}>
                <h2>Give another way</h2>
                <LinkButtons links={ALT_LINKS} />
                <div className={styles.checkBlock}>
                  <h3>Mail a Check</h3>
                  <p>
                    Payable to <strong>Helping All Little Things</strong>:
                    PO Box 11, Deerfield, NH 03037
                  </p>
                </div>
              </div>

              <div className={`${styles.box} ${styles.secondBox}`}>
                <h2>Could your gift be matched?</h2>
                <div className={styles.matchWrap}>
                  <AmplyMatchWidget />
                </div>
                <p>
                  Many employers match donations made by their employees,
                  which can double your gift to the animals at no extra
                  cost to you. Search for your employer above to see if
                  your gift qualifies and how to submit it for a match.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}

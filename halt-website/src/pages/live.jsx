import React, {useEffect, useState} from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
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
// CHECKER_URL: paste the deployed checker's /exec URL here. While it
// is empty (or if the checker cannot be reached), the player falls
// back to FALLBACK_EMBED_URL below, the last hand-set stream, so the
// page never breaks.
const CHECKER_URL =
  'https://script.google.com/macros/s/AKfycbzVuRf3PIQfl__kb3tdQcxSWffYmgqRkCoYymytCnDxYfD-f72O6amrkjkA_lY0grWxrA/exec';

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

          <p>
            Enjoying the show? Every gift feeds, houses, and heals the
            200+ little animals in our care.{' '}
            <Link to="/donate">Donate here</Link>.
          </p>
        </div>
      </main>
    </Layout>
  );
}

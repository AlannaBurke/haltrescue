import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './live.module.css';

// Watch page for the rescue's livestreams.
//
// NOTE (Nov 29, 2026): switched from the YouTube embed to Facebook
// Live at the user's request (YouTube issues). The Facebook video
// plugin embeds ONE video, so this id has to be swapped whenever a
// new Facebook Live starts. Current stream: "Early Giving Tuesday:
// Guinea Pig Pepperthon!" (Facebook video 1139799935760199, live from
// Nov 29, 2026, 1:10 PM ET; the 10:59 AM broadcast, 4668773856689526,
// ended and was replaced by this restart).
const EMBED_URL =
  'https://www.facebook.com/plugins/video.php?height=315&href=https%3A%2F%2Fwww.facebook.com%2FHALTRescue%2Fvideos%2F1139799935760199%2F&show_text=false&width=560&t=0';

export default function Live() {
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
              src={EMBED_URL}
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

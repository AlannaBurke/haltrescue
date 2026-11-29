import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './live.module.css';

// Watch page for the rescue's YouTube livestreams.
//
// NOTE (Nov 28, 2026): YouTube's channel-wide live embed
// (youtube.com/embed/live_stream?channel=...) shows "This video is
// unavailable" on real phones even while the channel is live, so this
// page embeds the current stream's own video id instead. Tonight's
// stream: "Early Giving Tuesday: Guinea Pig Pepperthon!" (EU73yTDUl7A).
// The id has to be swapped per stream until the page can look the live
// video up itself.
const EMBED_URL = 'https://www.youtube.com/embed/EU73yTDUl7A';

export default function Live() {
  return (
    <Layout
      title="Watch Live"
      description="Watch Helping All Little Things live on Hammy Cam, our YouTube livestream from the rescue."
    >
      <main className="container margin-vert--lg">
        <div className={styles.wrap}>
          <h1>Hammy Cam, Live</h1>
          <p>
            This player shows our YouTube livestream whenever we are live.
            No new link to hunt down each time, if we are streaming, it
            plays right here.
          </p>

          <div className={styles.player}>
            <iframe
              src={EMBED_URL}
              title="Helping All Little Things livestream on YouTube"
              allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>

          <p>
            If the player says the stream is offline, we are between
            shows. Hammy Cam runs on Sundays from 8 AM to 1 PM Eastern,
            with extra streams for special events like GivingTuesday. You
            can also watch and join the chat on{' '}
            <a
              href="https://www.youtube.com/@HelpingAllLittleThings"
              target="_blank"
              rel="noopener noreferrer"
            >
              our YouTube channel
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

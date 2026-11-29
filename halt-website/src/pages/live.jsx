import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './live.module.css';

// Watch page for the rescue's YouTube livestreams. The player uses
// YouTube's channel live embed, which always shows whatever stream is
// live on the channel right now. There is nothing to update per show:
// no new video id, no new link. When nothing is live, YouTube's player
// says the stream is offline, and the words below cover that case.
const CHANNEL_ID = 'UCUBOyzd2ELLvXzB_vtUVrPQ';
const EMBED_URL = `https://www.youtube.com/embed/live_stream?channel=${CHANNEL_ID}`;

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

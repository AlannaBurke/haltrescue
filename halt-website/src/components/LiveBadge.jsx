import React, {useEffect, useState} from 'react';
import Link from '@docusaurus/Link';
import {LIVE_CHECKER_URL} from '@site/src/data/live-checker';
import styles from './LiveBadge.module.css';

// Little "we are live" pill in the bottom left corner, on every page.
// It polls the HALT Live Checker once a minute and only renders while
// a Facebook Live broadcast is actually live; the rest of the time it
// renders nothing at all. Clicking it goes to /live.
export default function LiveBadge() {
  const [live, setLive] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function check() {
      try {
        const resp = await fetch(LIVE_CHECKER_URL, {cache: 'no-store'});
        const data = await resp.json();
        if (!cancelled && data) {
          setLive(Boolean(data.live && data.videoId));
        }
      } catch (e) {
        // Checker unreachable: leave the badge as it is.
      }
    }

    check();
    const timer = setInterval(check, 60000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, []);

  if (!live) return null;

  return (
    <Link to="/live" className={styles.badge} aria-label="Watch Hammy Cam live">
      <span className={styles.dot} aria-hidden="true" />
      <span className={styles.liveText}>LIVE</span>
      <span className={styles.camText}>on Hammy Cam</span>
    </Link>
  );
}

import React, { useEffect, useRef } from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './cage-builder.module.css';

// 3D C&C cage designer. The interactive tool itself is a standalone page
// (static/cage-designer.html, Three.js, no backend) embedded here in an
// iframe so it stays independent of the site theme and build.
export default function CageBuilder() {
  const toolUrl = useBaseUrl('/cage-designer.html?v=20261220-1832');
  const frameRef = useRef(null);

  // While the builder is on screen, hide the site's floating corner
  // buttons (Giving Tree, cart, live badge) so they do not cover the
  // tool. They come back when the visitor scrolls away from it.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || typeof IntersectionObserver === 'undefined') return undefined;
    const selector = '[class*="treeButton"], [class*="floatingCart"], a[href="/live"]';
    const setHidden = (hidden) => {
      document.querySelectorAll(selector).forEach((el) => {
        el.style.visibility = hidden ? 'hidden' : '';
        el.style.pointerEvents = hidden ? 'none' : '';
      });
    };
    const observer = new IntersectionObserver(
      ([entry]) => setHidden(entry.intersectionRatio > 0.35),
      { threshold: [0, 0.35, 0.6] },
    );
    observer.observe(frame);
    return () => {
      observer.disconnect();
      setHidden(false);
    };
  }, []);
  return (
    <Layout
      title="3D C&C Cage Builder"
      description="Design a C&C guinea pig cage in 3D. Pick a size, add a loft, ramp, stand or lid, and see the floor space and materials you need.">
      <Head>
        <meta
          name="description"
          content="Design a C&C guinea pig cage in 3D. Pick a size, add a loft, ramp, stand or lid, and see the floor space and materials you need."
        />
      </Head>
      <main className={styles.wrap}>
        <h1>3D C&amp;C Cage Builder</h1>
        <p className={styles.intro}>
          Most pet store cages are far too small for guinea pigs. A C&amp;C
          cage, made from wire storage grids and a coroplast base, gives them
          the room they need to run, explore, and live comfortably with a
          friend. Use the builder below to plan yours: change the size, add a
          loft, stand, or lid, and it will tell you the floor space and what
          to buy.
        </p>
        <div className={styles.frameWrap}>
          <iframe
            ref={frameRef}
            src={toolUrl}
            title="3D Guinea Pig C&C Cage Designer"
            className={styles.frame}
            allowFullScreen
          />
        </div>
        <div className={styles.notes}>
          <h2>How much space do guinea pigs need?</h2>
          <ul>
            <li>
              <strong>One guinea pig:</strong> at least 7.5 square feet, a
              2×3 grid cage. Guinea pigs are social animals, so a pair is
              almost always better.
            </li>
            <li>
              <strong>Two guinea pigs:</strong> at least 10.5 square feet, a
              2×4 grid cage. This is the size we recommend for most pairs.
            </li>
            <li>
              <strong>Three or four:</strong> a 2×5 or 2×6 gives everyone
              room to spread out and keeps squabbles down.
            </li>
          </ul>
          <p>
            A loft is a fun bonus, but it does not count toward the minimum.
            The base floor is what matters. When you buy grids, make sure the
            openings are no bigger than 1.5 inches so nobody can get a head
            stuck.
          </p>
          <p>
            For bedding, hides, hay, and everything else that goes inside,
            see our{' '}
            <Link to="/docs/guinea-pigs/care-and-husbandry/habitat">
              guinea pig habitat guide
            </Link>
            . And if you are building a cage because a new friend is coming
            home, take a look at{' '}
            <Link to="/adoptables">who is looking for a home</Link>.
          </p>
        </div>
      </main>
    </Layout>
  );
}

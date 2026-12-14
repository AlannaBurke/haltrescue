import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

// Gentle support box shown at the end of every care guide.
// Most guide readers arrive from search and leave without meeting the
// rescue, so this introduces HALT and offers three easy ways to help.
export default function GuideSupportBox() {
  return (
    <aside className={styles.box}>
      <span className={styles.heading}>This guide is free thanks to people like you</span>
      <p className={styles.text}>
        Helping All Little Things is an all-volunteer 501(c)(3) rescue,
        sanctuary and educator caring for 200+ guinea pigs, hamsters, rats,
        rabbits, cats and other small animals. If this guide helped you,
        here are a few easy ways to help them back.
      </p>
      <div className={styles.buttons}>
        <Link className={styles.primary} to="/donate">
          Donate
        </Link>
        <Link className={styles.secondary} to="/shop">
          Shop prints, stickers &amp; our coloring book
        </Link>
        <Link className={styles.secondary} to="/signup">
          Join our mailing list
        </Link>
      </div>
    </aside>
  );
}

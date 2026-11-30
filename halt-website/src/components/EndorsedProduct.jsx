import React from 'react';
import {ENDORSED, CHEWY_STOREFRONT} from '../data/endorsed';
import {amazonUrlForProduct} from '../data/amazon-links';
import styles from './EndorsedProduct.module.css';

// <EP name="Exact endorsed product name">Display text</EP>
//
// Renders a product name in the care guides so it looks like a link. When a
// reader hovers over it (or tabs to it), a small popup appears with the same
// Chewy and Amazon store buttons used on the /affiliate-products page, so
// they can buy the product through HALT's affiliate links.
//
// The URLs come from the same data files as the affiliate page:
// src/data/endorsed.js (Chewy) and src/data/amazon-links.js (Amazon).
// Optional props: chewy="" hides the Chewy button; amazon="..." overrides
// the Amazon URL (used for products that have an Amazon link prepared but
// are not on the endorsed list, e.g. Oxbow Critical Care Omnivore).
export default function EndorsedProduct({name, chewy, amazon, children}) {
  const product = ENDORSED.find((p) => p.name === name);
  const chewyUrl =
    chewy !== undefined
      ? chewy
      : product
        ? product.chewyUrl || (product.chewy ? CHEWY_STOREFRONT : '')
        : '';
  const amazonUrl =
    amazon !== undefined ? amazon : amazonUrlForProduct(name || '');

  if (!chewyUrl && !amazonUrl) {
    return <>{children}</>;
  }

  return (
    <span className={styles.wrap}>
      <span className={styles.label} tabIndex={0}>
        {children}
      </span>
      <span
        className={styles.popup}
        role="group"
        aria-label="Buy this product through Helping All Little Things">
        {chewyUrl && (
          <a
            className={styles.storeBtn}
            href={chewyUrl}
            target="_blank"
            rel="noopener noreferrer">
            <img
              className={styles.logoWord}
              src="/img/logos/chewy-logo.svg"
              alt="Chewy"
            />
          </a>
        )}
        {amazonUrl && (
          <a
            className={styles.storeBtn}
            href={amazonUrl}
            target="_blank"
            rel="noopener noreferrer">
            <img
              className={styles.logoWord}
              src="/img/logos/amazon-logo.png"
              alt="Amazon"
            />
          </a>
        )}
      </span>
    </span>
  );
}

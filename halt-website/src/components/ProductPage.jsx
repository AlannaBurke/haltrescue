import React, {useEffect, useState} from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import {PRODUCTS} from '../data/products';
import {trackMetaEvent} from '../lib/meta-pixel';
import styles from './ProductPage.module.css';

const SITE_URL = 'https://helpingalllittlethings.org';

// Product pages are cart-only (user decision 2026-11-08): the buy
// action is Add to Cart, which takes the buyer to /checkout, plus
// a small Buy on Patreon link underneath. All PayPal checkout
// happens on the cart page.

function productDescription(product) {
  const format = product.digital
    ? 'A digital PDF booklet, emailed to you within 3 days of ' +
      'purchase; no physical item ships. '
    : 'A physical item, mailed to you after purchase. ' +
      'Shipping is free within the United States; US addresses only. ';
  return (
    `${product.name}. Sold by Helping All Little Things, an ` +
    'all-volunteer 501(c)(3) rescue, sanctuary and education ' +
    'organization for small animals. ' +
    format +
    "All proceeds support the rescue's 200+ animals " +
    'and its education and prevention work.'
  );
}

export default function ProductPage({productId}) {
  const product = PRODUCTS.find((p) => p.id === String(productId));
  const photos =
    product && product.images && product.images.length
      ? product.images
      : product
        ? [product.image]
        : [];
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    if (!product) {
      return;
    }
    trackMetaEvent('ViewContent', {
      content_ids: [product.id],
      content_type: 'product',
      content_name: product.name,
      value: product.price,
      currency: 'USD',
    });
  }, [product]);

  if (!product) {
    return (
      <Layout title="Product not found">
        <main className="container margin-vert--lg">
          <div className={styles.wrap}>
            <h1>Product not found</h1>
            <p>
              <Link to="/shop">Back to the HALT Shop</Link>
            </p>
          </div>
        </main>
      </Layout>
    );
  }

  const description = productDescription(product);
  const pageUrl = `${SITE_URL}/shop/${product.id}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    // Meta's catalog tools read the product id from the JSON-LD; without it
    // they refuse to auto-add or match products from the website.
    productID: product.id,
    sku: product.id,
    name: product.name,
    image: `${SITE_URL}${product.image}`,
    url: pageUrl,
    description: description,
    category: product.category,
    offers: {
      '@type': 'Offer',
      url: pageUrl,
      price: product.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
  };

  return (
    <Layout title={product.name} description={description}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <meta property="og:type" content="product" />
        <meta property="og:title" content={product.name} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={`${SITE_URL}${product.image}`} />
        <meta property="product:price:amount" content={String(product.price)} />
        <meta property="product:price:currency" content="USD" />
        <meta property="product:availability" content="in stock" />
      </Head>
      <main className="container margin-vert--lg">
        <div className={styles.wrap}>
          <h1>{product.name}</h1>
          <img
            className={styles.photo}
            src={photos[photoIndex]}
            alt={product.name}
          />
          {photos.length > 1 ? (
            <div className={styles.thumbs}>
              {photos.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  className={
                    i === photoIndex
                      ? `${styles.thumb} ${styles.thumbActive}`
                      : styles.thumb
                  }
                  onClick={() => setPhotoIndex(i)}
                  aria-label={`Photo ${i + 1} of ${product.name}`}>
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          ) : null}
          <p className={styles.price}>${product.price}</p>
          <p className={styles.category}>{product.category}</p>
          {product.description
            .split('\n\n')
            .map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          <p>
            <button
              type="button"
              className={styles.buyButton}
              onClick={() => {
                try {
                  const raw = window.localStorage.getItem('haltCartV1');
                  const stored = raw ? JSON.parse(raw) : {};
                  stored[product.id] =
                    (parseInt(stored[product.id], 10) || 0) + 1;
                  window.localStorage.setItem(
                    'haltCartV1',
                    JSON.stringify(stored),
                  );
                } catch (e) {}
                trackMetaEvent('AddToCart', {
                  content_ids: [product.id],
                  content_type: 'product',
                  content_name: product.name,
                  contents: [{id: product.id, quantity: 1, item_price: product.price}],
                  value: product.price,
                  currency: 'USD',
                });
                window.location.href = '/checkout';
              }}>
              Add to Cart
            </button>
          </p>
          <p className={styles.buyNote}>
            {product.digital
              ? 'Checkout with PayPal or a debit or credit card on the ' +
                'next page. You will enter the email address the PDF ' +
                'should be sent to, and it will be emailed within 3 ' +
                'days of purchase.'
              : 'Checkout with PayPal or a debit or credit card on the ' +
                'next page. Shipping is free within the United ' +
                'States; US addresses only.'}
          </p>
          <p className={styles.buyNote}>
            <a
              href={product.buyUrl}
              target="_blank"
              rel="noopener noreferrer">
              Buy on Patreon
            </a>
          </p>
          <p className={styles.backLink}>
            <Link to="/shop">Back to the HALT Shop</Link>
          </p>
        </div>
      </main>
    </Layout>
  );
}

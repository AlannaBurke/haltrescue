import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import AmplyMatchWidget from '../components/AmplyMatchWidget';
import {trackMetaEvent} from '../lib/meta-pixel';
import styles from './donate.module.css';

// Alternative ways to give, shown with the same logo buttons the site
// footer uses (same icon files, brand colors, and destinations, from
// halt-website/src/theme/Footer/Layout). Note: the real Venmo account
// is @haltrescue; haltrescue_ is an imposter, which is why the button
// links to the account directly. Facebook fundraising tools are still
// in review, so the Facebook button points at the Page for now and can
// be swapped to a Donate link once Meta approves the application.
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
          onClick={() =>
            trackMetaEvent('Donate', {content_name: label})
          }>
          <span className={styles.logoBtnIcon} style={{background: bg}}>
            <img
              src={icon}
              alt=""
              className={styles.logoBtnImg}
              aria-hidden="true"
            />
          </span>
          <span
            className={styles.logoBtnLabel}
            style={{color: 'var(--ifm-font-color-base)'}}>
            {label}
          </span>
        </a>
      ))}
    </div>
  );
}

export default function Donate() {
  return (
    <Layout
      title="Donate"
      description="Donate to Helping All Little Things, an all-volunteer 501(c)(3) rescue, education, and sanctuary for small animals.">
      <Head>
        <script
          async
          src="https://widgets.givebutter.com/latest.umd.cjs?acct=CMsaQJwAtduUNSQI&p=other"
        />
      </Head>
      <main className="container margin-vert--lg">
        <div className={styles.wrapWide}>
          {/* GivingTuesday PayPal match hero. PayPal's match only
              applies to gifts made on its GivingTuesday campaign page
              (or in the PayPal app) while signed in, so this sends
              people there rather than to the regular PayPal button
              below. The pool is $1 million across all charities, first
              come first served; the campaign runs to Dec 31, 2026 or
              until the pool is gone. Tone this down or remove it once
              the pool is exhausted. */}
          <div className={styles.paypalHero}>
            <div className={styles.paypalHeroBadge}>
              <span
                className={styles.paypalHeroIcon}
                style={{background: '#ffffff'}}>
                <img
                  src="/img/logos/paypal.svg"
                  alt=""
                  className={styles.paypalHeroImg}
                  aria-hidden="true"
                />
              </span>
              <span>GivingTuesday on PayPal</span>
            </div>
            <h2 className={styles.paypalHeroTitle}>
              Today, PayPal doubles your gift
            </h2>
            <p className={styles.paypalHeroText}>
              PayPal is matching gifts dollar for dollar, up to $250 per
              donor, until its $1 million matching pool runs out. Give
              through PayPal's GivingTuesday page and search for{' '}
              <strong>Helping All Little Things</strong>. Your gift also
              counts toward our own $6,500 Pepperthon match, so a $100
              gift can become $300: $100 from PayPal and $100 from our
              matchers, while both last.
            </p>
            <a
              className={styles.paypalHeroBtn}
              href="https://www.paypal.com/fundraiser/128347937940251433"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackMetaEvent('Donate', {
                  content_name: 'PayPal GivingTuesday match',
                })
              }>
              Get your gift doubled on PayPal
            </a>
            <p className={styles.paypalHeroFine}>
              You will need to sign in to a PayPal account and choose
              Helping All Little Things on PayPal's page. Only gifts made
              there (or in the PayPal app) get PayPal's match; the
              regular buttons below still help, they just are not
              doubled by PayPal.
            </p>
          </div>

          <h1>Donate</h1>
          <p>
            Helping All Little Things is an all-volunteer 501(c)(3) rescue,
            sanctuary and educator on small animals, caring for 200+ guinea
            pigs, hamsters, cats, rabbits, and other small animals. Your gift
            buys food and bedding, covers veterinary care, and supports the
            education and prevention work that keeps small animals out of
            crisis. Thank you for helping all little things.
          </p>

          <div className={styles.giveGrid}>
            <div className={styles.formWrap}>
              <givebutter-widget id="pEZ2vX"></givebutter-widget>
              <p className={styles.formFallback}>
                If the form does not load, you can also give on our{' '}
                <a
                  href="https://givebutter.com/help-rescue-200-small-animals-this-year-tbw2xo"
                  target="_blank"
                  rel="noopener noreferrer">
                  Givebutter campaign page
                </a>
                .
              </p>
            </div>

            <div className={styles.sideCol}>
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
                  which can double your gift to the animals at no extra cost
                  to you. Search for your employer above to see if your gift
                  qualifies and how to submit it for a match.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}

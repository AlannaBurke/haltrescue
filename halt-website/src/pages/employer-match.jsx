import React from 'react';
import Layout from '@theme/Layout';
import Head from '@docusaurus/Head';
import AmplyMatchWidget from '../components/AmplyMatchWidget';
import styles from './donate.module.css';

// Standalone employer matching-gifts page, so posts, messages, and
// automations can link straight to the match search instead of the
// full donate page. Uses the same DonateDouble (Amply) widget as
// /donate (Organization ID 11113, policy-only variant).
export default function EmployerMatch() {
  return (
    <Layout
      title="Employer Matching Gifts"
      description="See if your employer will match your donation to Helping All Little Things and double your gift to the animals at no extra cost to you.">
      <Head>
        <meta property="og:title" content="Employer Matching Gifts | Helping All Little Things" />
        <meta
          property="og:description"
          content="Many employers match donations made by their employees. Search for yours and double your gift to 200+ rescued small animals."
        />
      </Head>
      <main className="container margin-vert--lg">
        <div className={styles.wrap}>
          <h1>Could your gift be matched?</h1>
          <p>
            Many employers match donations made by their employees, which
            can double your gift to the animals at no extra cost to you.
            Search for your employer below to see if your gift qualifies
            and how to submit it for a match.
          </p>
          <div className={styles.box}>
            <h2>Search for your employer</h2>
            <div className={styles.matchWrap}>
              <AmplyMatchWidget />
            </div>
          </div>
          <h2>How it works</h2>
          <ol>
            <li>
              Make your donation to Helping All Little Things, if you have
              not already. You can give on our{' '}
              <a href="/donate">donate page</a>.
            </li>
            <li>
              Search for your employer above and follow their submission
              instructions. Most take just a few minutes.
            </li>
            <li>
              Your employer sends their matching gift to us directly.
              That is it, your gift just went twice as far.
            </li>
          </ol>
          <p>
            Helping All Little Things is a 501(c)(3) nonprofit, EIN
            99-4325677. If your employer's form asks for our mailing
            address, it is PO Box 11, Deerfield, NH 03037.
          </p>
          <p>
            Thank you for helping all little things. Questions? Email us
            at{' '}
            <a href="mailto:donations@helpingalllittlethings.org">
              donations@helpingalllittlethings.org
            </a>
            .
          </p>
        </div>
      </main>
    </Layout>
  );
}

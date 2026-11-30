import {NextPage} from 'next';
import Head from 'next/head';
import {useRouter} from 'next/router';
import {memo, PropsWithChildren} from 'react';

import {siteUrl, withBasePath} from '../../config';
import {HomepageMeta} from '../../data/dataDef';

const Page: NextPage<PropsWithChildren<HomepageMeta>> = memo(({children, title, description}) => {
  const {asPath: pathname} = useRouter();

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta content={description} name="description" />

        <link href={`${siteUrl}${pathname}`} key="canonical" rel="canonical" />

        <link href={withBasePath('/icon.svg')} rel="icon" type="image/svg+xml" />
        <link href={withBasePath('/icon-192.png')} rel="icon" sizes="192x192" type="image/png" />
        <link href={withBasePath('/apple-touch-icon.png')} rel="apple-touch-icon" />
        <link href={withBasePath('/site.webmanifest')} rel="manifest" />

        {/* Open Graph : https://ogp.me/ */}
        <meta content={title} property="og:title" />
        <meta content={description} property="og:description" />
        <meta content={`${siteUrl}${pathname}`} property="og:url" />

        {/* Twitter: https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/markup */}
        <meta content={title} name="twitter:title" />
        <meta content={description} name="twitter:description" />
      </Head>
      {children}
    </>
  );
});

Page.displayName = 'Page';
export default Page;

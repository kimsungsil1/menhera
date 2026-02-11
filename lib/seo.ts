import type { Metadata } from 'next';

export const siteConfig = {
  name: '멘헤라 가이드',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://example.com',
  description:
    '멘헤라 뜻, 멘헤라 테스트, 연애 가이드, 야미카와이 스타일 정보를 안전하고 실용적으로 정리한 가이드.'
};

export function buildMetadata({
  title,
  description,
  path
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${siteConfig.siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: 'ko_KR',
      type: 'website'
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description
    }
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteConfig.siteUrl}/test?query={search_term_string}`,
      'query-input': 'required name=search_term_string'
    }
  };
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.siteUrl
  };
}

import Link from 'next/link';
import products from '@/data/products.json';
import Breadcrumbs from '@/components/Breadcrumbs';
import TOC from '@/components/TOC';
import { buildMetadata, siteConfig } from '@/lib/seo';

export const metadata = buildMetadata({
  title: '야미카와이/멘헤라 스타일 가이드',
  description:
    '야미카와이 무드의 패션·메이크업 레퍼런스를 안전하게 소개합니다. 자해 이미지 없이 스타일 중심으로 구성했습니다.',
  path: '/style'
});

export default function StylePage() {
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: '야미카와이/멘헤라 스타일 가이드',
    description: '패션, 메이크업, 아이템 큐레이션',
    author: { '@type': 'Organization', name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.siteUrl}/style`
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_260px]">
      <div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
        <Breadcrumbs items={[{ label: '스타일' }]} />
        <h1 className="text-3xl font-bold">야미카와이/멘헤라 스타일</h1>
        <p className="mt-3 text-slate-700">
          감정 표현을 패션으로 풀어내는 레퍼런스 페이지입니다. 유해 이미지 없이 컬러·실루엣·텍스처 중심으로 제안합니다.
        </p>

        <section id="reference" className="mt-8 rounded-2xl border bg-white p-6">
          <h2 className="text-xl font-semibold">스타일 레퍼런스</h2>
          <p className="mt-2 text-slate-700">파스텔, 리본, 레이어드 실루엣을 기본으로 과한 연출보다 일상 적용 가능한 요소를 우선합니다.</p>
        </section>

        <section id="products" className="mt-8">
          <h2 className="text-xl font-semibold">추천 아이템 (제휴 준비)</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {products.map((p) => (
              <article key={p.id} className="rounded-xl border bg-white p-4">
                <p className="text-xs text-slate-500">{p.category}</p>
                <h3 className="mt-1 font-semibold">{p.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{p.description}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-semibold">{p.price}</span>
                  <a href={p.link} className="rounded border px-3 py-1 text-sm">보러가기</a>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-3 text-sm text-slate-600">Shop은 곧 오픈됩니다. Coming soon.</p>
        </section>

        <p className="mt-8 text-slate-700">
          의미가 궁금하면 <Link href="/meaning" className="prose-link">멘헤라 뜻</Link>, 감정 체크는 <Link href="/test" className="prose-link">테스트</Link>, 관계 팁은 <Link href="/love" className="prose-link">연애 가이드</Link>를 참고하세요.
        </p>
      </div>
      <div className="lg:sticky lg:top-24 lg:h-fit">
        <TOC items={[{ id: 'reference', label: '스타일 레퍼런스' }, { id: 'products', label: '추천 아이템' }]} />
      </div>
    </div>
  );
}

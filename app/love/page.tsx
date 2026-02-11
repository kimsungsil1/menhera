import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import TOC from '@/components/TOC';
import { buildMetadata, siteConfig } from '@/lib/seo';

export const metadata = buildMetadata({
  title: '멘헤라 연애 가이드 | 경계·소통 스크립트',
  description:
    '관계에서 감정이 흔들릴 때 바로 적용할 수 있는 경계 설정, 소통 스크립트, 레드 플래그 체크리스트를 제공합니다.',
  path: '/love'
});

export default function LovePage() {
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: '멘헤라 연애/관계 가이드',
    description: '경계와 소통을 중심으로 감정 소모를 줄이는 실전 가이드',
    author: { '@type': 'Organization', name: siteConfig.name },
    mainEntityOfPage: `${siteConfig.siteUrl}/love`
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_260px]">
      <div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
        <Breadcrumbs items={[{ label: '연애 가이드' }]} />
        <h1 className="text-3xl font-bold">멘헤라 연애/관계 가이드</h1>

        <article className="mt-6 space-y-8 rounded-2xl border bg-white p-6">
          <section id="boundaries">
            <h2 className="text-xl font-semibold">1) 경계 설정</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-700">
              <li>답장 속도 기준을 합의한다. (예: 업무 시간엔 2~4시간)</li>
              <li>감정이 과열되면 20분 타임아웃 후 재대화한다.</li>
              <li>무리한 요구에는 "지금은 어렵다"를 분명히 말한다.</li>
            </ul>
          </section>

          <section id="scripts">
            <h2 className="text-xl font-semibold">2) 대화 스크립트</h2>
            <p className="mt-2 text-slate-700">"네가 늦게 답해서 서운해" 대신 "답이 늦을 때 나는 불안해져. 다음엔 예상 시간을 알려줄 수 있을까?"처럼 요청형 문장으로 전환하세요.</p>
            <a href="/result-download?type=대화%20스크립트&secondary=관계" className="mt-3 inline-block rounded-lg border px-4 py-2 font-medium">
              대화 스크립트 다운로드
            </a>
          </section>

          <section id="redflags">
            <h2 className="text-xl font-semibold">3) Do / Don’t / Red Flags</h2>
            <p className="mt-2 text-slate-700">Do: 감정을 사실과 분리해 말하기. Don’t: 확인 강박 반복. Red Flags: 모욕, 통제, 고립 강요.</p>
            <p className="mt-3 text-slate-700">
              필요하면 <Link href="/test" className="prose-link">테스트</Link>로 상태를 다시 점검하고, <Link href="/resources" className="prose-link">리소스 페이지</Link>에서 도움 경로를 확인하세요.
            </p>
          </section>
        </article>

        <div className="sticky bottom-4 mt-6 rounded-xl bg-ink p-4 text-white shadow-lg">
          <p className="text-sm">지금 바로 적용할 체크리스트가 필요하다면?</p>
          <div className="mt-2 flex gap-2">
            <Link href="/test" className="rounded bg-white px-3 py-2 text-sm font-semibold text-ink">무료 테스트</Link>
            <Link href="/meaning" className="rounded border border-white px-3 py-2 text-sm">용어 다시 보기</Link>
          </div>
        </div>
      </div>

      <div className="lg:sticky lg:top-24 lg:h-fit">
        <TOC
          items={[
            { id: 'boundaries', label: '경계 설정' },
            { id: 'scripts', label: '대화 스크립트' },
            { id: 'redflags', label: 'Do/Don’t/Red Flags' }
          ]}
        />
      </div>
    </div>
  );
}

import Link from 'next/link';
import FAQ from '@/components/FAQ';
import { buildMetadata, organizationJsonLd, websiteJsonLd } from '@/lib/seo';

export const metadata = buildMetadata({
  title: '멘헤라 뜻·테스트·연애 가이드',
  description:
    '멘헤라 키워드로 들어왔다면, 이제 감정을 관리하는 실전 방법까지 확인하세요. 무료 테스트와 관계 가이드를 제공합니다.',
  path: '/'
});

const faqs = [
  {
    question: '이 사이트의 테스트는 진단인가요?',
    answer: '아니요. 자기이해를 돕는 참고 도구이며 의료적 진단을 대체하지 않습니다.'
  },
  {
    question: '결과는 어떻게 활용하면 좋나요?',
    answer: '주의 신호와 다음 행동을 중심으로 1~2주 루틴을 실험해 보세요.'
  },
  {
    question: '감정이 매우 힘들면 어떻게 해야 하나요?',
    answer: '즉시 안전이 우선입니다. /resources의 즉시 도움 섹션을 확인하세요.'
  }
];

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd()) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
      />
      <section className="rounded-2xl bg-white p-8 shadow-sm">
        <p className="text-sm font-medium text-primary">감정 관리 MVP</p>
        <h1 className="mt-3 text-3xl font-bold md:text-4xl">
          멘헤라 키워드로 들어왔지만, 여기서는 감정을 관리하는 법을 알려준다.
        </h1>
        <p className="mt-4 max-w-2xl text-slate-600">
          단어 설명에서 끝나지 않고, 테스트·관계 가이드·안전 리소스까지 한 번에 제공합니다.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/test" className="rounded-xl bg-primary px-5 py-3 font-semibold text-white">
            무료 테스트 시작
          </Link>
          <Link href="/test#email" className="rounded-xl border px-5 py-3 font-semibold">
            이메일로 결과 받기
          </Link>
        </div>
      </section>

      <section className="mt-10 grid gap-4 md:grid-cols-2">
        {[
          ['/meaning', '멘헤라 뜻 안전하게 이해하기'],
          ['/love', '관계에서 경계 세우는 실전 스크립트'],
          ['/style', '야미카와이 스타일 레퍼런스'],
          ['/resources', '즉시 도움·정신건강 리소스']
        ].map(([href, label]) => (
          <Link key={href} href={href} className="rounded-xl border bg-white p-5 font-medium hover:border-primary">
            {label}
          </Link>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-bold">자주 묻는 질문</h2>
        <FAQ items={faqs} />
      </section>
    </>
  );
}

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import FAQ from '@/components/FAQ';
import TOC from '@/components/TOC';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: '멘헤라 뜻 | 기원과 현재 의미',
  description:
    '멘헤라 뜻을 기원·현재 용례·주의점까지 안전하게 설명합니다. 자극적 표현 없이 감정 관리 관점으로 정리했습니다.',
  path: '/meaning'
});

const faqs = [
  {
    question: '멘헤라는 의료 용어인가요?',
    answer: '아니요. 온라인 문화에서 생긴 표현이며 진단명으로 사용하면 오해를 만들 수 있습니다.'
  },
  {
    question: '이 표현을 써도 괜찮을까요?',
    answer: '타인을 낙인찍는 방식은 피하고, 구체적 행동과 감정 상태를 존중해서 말하는 것이 좋습니다.'
  }
];

export default function MeaningPage() {
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer }
    }))
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_260px]">
      <div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
        <Breadcrumbs items={[{ label: '멘헤라 뜻' }]} />
        <h1 className="text-3xl font-bold">멘헤라 뜻, 정확하고 안전하게 이해하기</h1>
        <article className="mt-6 space-y-8 rounded-2xl border bg-white p-6">
          <section id="origin">
            <h2 className="text-xl font-semibold">기원</h2>
            <p className="mt-2 text-slate-700">
              멘헤라는 일본 인터넷 문화에서 파생된 표현으로 알려져 있습니다. 현재는 다양한 맥락에서 사용되며,
              개인의 고통을 가볍게 소비하는 방식으로 쓰일 때 문제가 됩니다.
            </p>
          </section>
          <section id="usage">
            <h2 className="text-xl font-semibold">현대적 용례</h2>
            <p className="mt-2 text-slate-700">
              온라인에서는 감정 기복, 관계 불안 등을 묘사하는 밈처럼 쓰이지만, 실제 사람을 단정하는 라벨로 사용하면
              낙인을 강화할 수 있습니다.
            </p>
          </section>
          <section id="safety">
            <h2 className="text-xl font-semibold">안전하게 다루는 방법</h2>
            <p className="mt-2 text-slate-700">
              자극적 해석보다 감정 관리와 관계 기술에 집중하세요. <Link href="/test" className="prose-link">멘헤라 테스트</Link>로
              현재 상태를 점검하고, <Link href="/love" className="prose-link">연애 가이드</Link>, <Link href="/style" className="prose-link">스타일 페이지</Link>처럼
              목적이 다른 정보를 구분해 보는 것이 좋습니다.
            </p>
          </section>
        </article>
        <section className="mt-8">
          <h2 className="mb-4 text-2xl font-bold">FAQ</h2>
          <FAQ items={faqs} />
        </section>
      </div>
      <div className="lg:sticky lg:top-24 lg:h-fit">
        <TOC
          items={[
            { id: 'origin', label: '기원' },
            { id: 'usage', label: '현대적 용례' },
            { id: 'safety', label: '안전하게 다루는 방법' }
          ]}
        />
      </div>
    </div>
  );
}

import Breadcrumbs from '@/components/Breadcrumbs';
import TestForm from '@/components/TestForm';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: '멘헤라 테스트 | 20문항 자기이해 체크',
  description:
    '20문항 리커트 척도로 불안-애착형, 과사고형, 인정추구형, 정서소진형 경향을 확인하세요. 진단이 아닌 자기이해 도구입니다.',
  path: '/test'
});

export default function TestPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: '멘헤라 테스트' }]} />
      <h1 className="text-3xl font-bold">멘헤라 테스트 (20문항)</h1>
      <p className="mt-3 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 text-sm text-amber-900">
        본 테스트는 의료적 진단이 아닙니다. 감정 상태를 돌아보는 참고 도구이며, 고통이 심하거나 위험이 느껴진다면
        전문가 상담 및 <a href="/resources" className="underline">즉시 도움 리소스</a>를 먼저 확인해 주세요.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_280px]">
        <TestForm />
        <aside className="h-fit rounded-xl border bg-white p-4 lg:sticky lg:top-24">
          <p className="font-semibold">빠른 이동</p>
          <ul className="mt-2 space-y-1 text-sm text-slate-600">
            <li>• 1~5점: 전혀 아니다 → 매우 그렇다</li>
            <li>• 결과 후 PDF 요약 신청 가능</li>
            <li>
              • 추가 읽기: <a href="/meaning" className="underline">멘헤라 뜻</a>,{' '}
              <a href="/love" className="underline">연애 가이드</a>
            </li>
          </ul>
        </aside>
      </div>
    </>
  );
}

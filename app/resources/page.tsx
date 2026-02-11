import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: '정신건강/위기 대응 리소스',
  description: '위기 상황에서 즉시 확인할 수 있는 도움 경로를 제공합니다. 실제 번호는 공식 기관 정보를 확인해 주세요.',
  path: '/resources'
});

export default function ResourcesPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: '리소스' }]} />
      <h1 className="text-3xl font-bold">정신건강/위기 대응 리소스</h1>
      <section className="mt-6 rounded-2xl border-l-4 border-red-500 bg-red-50 p-5">
        <h2 className="text-xl font-semibold text-red-900">즉시 도움</h2>
        <p className="mt-2 text-sm text-red-800">
          자신 또는 타인의 안전이 걱정된다면 즉시 지역 응급실, 119, 경찰, 공식 위기상담 창구로 연락하세요.
          아래 번호는 예시가 아닌 자리표시자입니다.
        </p>
        <ul className="mt-3 list-disc pl-5 text-sm text-red-800">
          <li>자살·위기상담: [공식 번호 입력]</li>
          <li>정신건강상담: [공식 번호 입력]</li>
          <li>청소년상담: [공식 번호 입력]</li>
        </ul>
      </section>

      <section className="mt-8 rounded-2xl border bg-white p-6">
        <h2 className="text-xl font-semibold">일상 지원 루트</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-700">
          <li>지역 정신건강복지센터 홈페이지 확인</li>
          <li>학교/직장 EAP 상담 제도 확인</li>
          <li>신뢰 가능한 지인에게 현재 상태 공유</li>
        </ul>
        <p className="mt-4 text-slate-700">
          먼저 용어를 정리하려면 <Link href="/meaning" className="prose-link">멘헤라 뜻</Link>, 자기 점검은{' '}
          <Link href="/test" className="prose-link">멘헤라 테스트</Link>, 관계 실천은 <Link href="/love" className="prose-link">연애 가이드</Link>에서 확인하세요.
        </p>
      </section>
    </div>
  );
}

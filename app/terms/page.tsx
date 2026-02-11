import Breadcrumbs from '@/components/Breadcrumbs';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: '이용약관',
  description: '멘헤라 가이드 이용약관',
  path: '/terms'
});

export default function TermsPage() {
  return (
    <div className="space-y-4">
      <Breadcrumbs items={[{ label: '이용약관' }]} />
      <h1 className="text-3xl font-bold">이용약관</h1>
      <p className="rounded-xl border bg-white p-5 text-slate-700">
        본 서비스는 정보 제공 목적이며 의료적 진단·치료를 대체하지 않습니다. 사용자는 정보를 자기 책임 하에 활용하며,
        긴급 상황 시 즉시 공공 응급 체계를 이용해야 합니다.
      </p>
    </div>
  );
}

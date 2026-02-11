import Breadcrumbs from '@/components/Breadcrumbs';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: '개인정보처리방침',
  description: '멘헤라 가이드 개인정보처리방침',
  path: '/privacy'
});

export default function PrivacyPage() {
  return (
    <div className="space-y-4">
      <Breadcrumbs items={[{ label: '개인정보처리방침' }]} />
      <h1 className="text-3xl font-bold">개인정보처리방침</h1>
      <p className="rounded-xl border bg-white p-5 text-slate-700">
        MVP 단계에서는 테스트 결과 전달을 위한 이메일만 수집할 수 있으며, 운영 목적 외 사용하지 않습니다. 보관 기간,
        파기 절차, 제3자 제공 여부는 정식 서비스 전 고지합니다.
      </p>
    </div>
  );
}

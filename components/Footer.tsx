import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-16 border-t bg-white">
      <div className="container-base grid gap-6 py-10 md:grid-cols-3">
        <div>
          <p className="font-semibold">멘헤라 가이드</p>
          <p className="mt-2 text-sm text-slate-600">
            감정을 안전하게 이해하고 관리하는 실전 가이드를 제공합니다.
          </p>
        </div>
        <div className="text-sm">
          <p className="font-semibold">바로가기</p>
          <ul className="mt-2 space-y-1 text-slate-600">
            <li>
              <Link href="/test">멘헤라 테스트</Link>
            </li>
            <li>
              <Link href="/love">연애 가이드</Link>
            </li>
            <li>
              <Link href="/resources">리소스</Link>
            </li>
          </ul>
        </div>
        <div className="text-sm text-slate-600">
          <p className="font-semibold text-slate-900">정책</p>
          <div className="mt-2 space-x-3">
            <Link href="/privacy">개인정보처리방침</Link>
            <Link href="/terms">이용약관</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

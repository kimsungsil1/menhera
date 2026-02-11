'use client';
import Link from 'next/link';

export default function ResultDownloadPage({ searchParams }: { searchParams: { type?: string; secondary?: string } }) {
  const type = searchParams.type || '결과';
  const secondary = searchParams.secondary || '보조 유형';

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border bg-white p-8">
      <h1 className="text-2xl font-bold">결과 요약서</h1>
      <p className="mt-3">주 유형: {type}</p>
      <p>보조 유형: {secondary}</p>
      <p className="mt-5 text-sm text-slate-600">
        이 문서는 의료 진단서가 아니며 자기이해를 위한 요약입니다. 브라우저 인쇄 기능으로 PDF 저장이 가능합니다.
      </p>
      <div className="mt-5 flex gap-3">
        <button onClick={() => window.print()} className="rounded-lg bg-primary px-4 py-2 font-semibold text-white">인쇄/저장</button>
        <Link href="/resources" className="rounded-lg border px-4 py-2">도움 리소스</Link>
      </div>
    </div>
  );
}

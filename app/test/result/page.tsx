'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import ResultCard from '@/components/ResultCard';
import type { Scores } from '@/lib/test';

type ResultType = {
  key: string;
  title: string;
  summary: string;
  riskSignals: string[];
  nextSteps: string[];
};

export default function ResultPage() {
  const params = useSearchParams();
  const raw = params.get('data');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const parsed = useMemo(() => {
    if (!raw) return null;
    try {
      return JSON.parse(decodeURIComponent(raw)) as {
        scores: Scores;
        top: ResultType;
        second: ResultType;
      };
    } catch {
      return null;
    }
  }, [raw]);

  const submitEmail = async () => {
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!ok) {
      setStatus('유효한 이메일을 입력해 주세요.');
      return;
    }
    const res = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, resultType: parsed?.top?.title || 'unknown' })
    });

    if (res.ok) {
      setStatus('저장되었습니다. 결과 요약 페이지를 다운로드해 보세요.');
      setEmail('');
      return;
    }
    setStatus('저장은 실패했지만 화면에서 결과는 확인 가능합니다.');
  };

  if (!parsed) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">결과를 불러오지 못했습니다.</h1>
        <p>
          <Link className="prose-link" href="/test">
            테스트 페이지로 돌아가 다시 진행해 주세요.
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Breadcrumbs items={[{ label: '멘헤라 테스트', href: '/test' }, { label: '결과' }]} />
      <h1 className="text-3xl font-bold">테스트 결과</h1>
      <ResultCard
        title={parsed.top.title}
        secondary={parsed.second.title}
        summary={parsed.top.summary}
        scores={parsed.scores}
        riskSignals={parsed.top.riskSignals}
        nextSteps={parsed.top.nextSteps}
      />

      <section id="email" className="rounded-2xl border bg-white p-6">
        <h2 className="text-xl font-semibold">결과 PDF 받기 (MVP: 요약 페이지 다운로드)</h2>
        <p className="mt-2 text-sm text-slate-600">
          이메일을 남기면 추후 상세 가이드 업데이트를 보내드립니다. 진단이 아닌 자기이해 자료입니다.
        </p>
        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-lg border px-3 py-2"
          />
          <button onClick={submitEmail} className="rounded-lg bg-primary px-4 py-2 font-semibold text-white">
            이메일 저장
          </button>
          <Link
            href={`/result-download?type=${encodeURIComponent(parsed.top.title)}&secondary=${encodeURIComponent(parsed.second.title)}`}
            className="rounded-lg border px-4 py-2 font-semibold"
          >
            요약 다운로드
          </Link>
        </div>
        {status ? <p className="mt-2 text-sm text-slate-600">{status}</p> : null}
      </section>

      <p className="text-sm text-slate-500">
        어려움이 크게 느껴진다면 <Link href="/resources" className="prose-link">즉시 도움 리소스</Link>를 확인하세요.
      </p>
    </div>
  );
}

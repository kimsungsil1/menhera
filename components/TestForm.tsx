'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import questions from '@/data/questions.json';
import { calculateScores, rankTypes } from '@/lib/test';

const choices = [1, 2, 3, 4, 5];

export default function TestForm() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const router = useRouter();

  const completed = useMemo(() => Object.keys(answers).length, [answers]);

  const onSubmit = () => {
    if (completed < questions.length) {
      alert('모든 문항에 답변해 주세요.');
      return;
    }
    const scores = calculateScores(answers);
    const ranked = rankTypes(scores);
    const payload = encodeURIComponent(JSON.stringify({ scores, top: ranked[0], second: ranked[1] }));
    router.push(`/test/result?data=${payload}`);
  };

  return (
    <div className="space-y-5">
      <p className="text-sm text-slate-500">
        진행률: {completed}/{questions.length}
      </p>
      {questions.map((q) => (
        <fieldset key={q.id} className="rounded-xl border bg-white p-4">
          <legend className="font-medium">{q.id}. {q.text}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {choices.map((c) => (
              <label key={c} className="cursor-pointer rounded border px-3 py-1 text-sm">
                <input
                  className="mr-2"
                  type="radio"
                  name={`q-${q.id}`}
                  value={c}
                  checked={answers[q.id] === c}
                  onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: c }))}
                />
                {c}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <button
        type="button"
        onClick={onSubmit}
        className="w-full rounded-xl bg-primary px-4 py-3 font-semibold text-white"
      >
        결과 보기
      </button>
    </div>
  );
}

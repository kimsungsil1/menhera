import type { Scores } from '@/lib/test';

export default function ResultCard({
  title,
  secondary,
  summary,
  scores,
  riskSignals,
  nextSteps
}: {
  title: string;
  secondary: string;
  summary: string;
  scores: Scores;
  riskSignals: string[];
  nextSteps: string[];
}) {
  const max = Math.max(...Object.values(scores), 1);

  return (
    <article className="space-y-6 rounded-2xl border bg-white p-6 shadow-sm">
      <div>
        <p className="text-sm text-slate-500">주 유형: {title}</p>
        <p className="text-sm text-slate-500">보조 유형: {secondary}</p>
        <p className="mt-2 text-slate-700">{summary}</p>
      </div>

      <section>
        <h3 className="font-semibold">감정 프로필 요약</h3>
        <div className="mt-3 space-y-2">
          {Object.entries(scores).map(([key, value]) => (
            <div key={key}>
              <div className="mb-1 flex justify-between text-sm">
                <span>{key}</span>
                <span>{value}</span>
              </div>
              <div className="h-2 rounded bg-slate-100">
                <div
                  className="h-2 rounded bg-primary"
                  style={{ width: `${Math.round((value / max) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h3 className="font-semibold">주의 신호</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
          {riskSignals.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="font-semibold">지금 할 수 있는 다음 행동</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
          {nextSteps.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </article>
  );
}

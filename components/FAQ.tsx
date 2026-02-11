export type FAQItem = { question: string; answer: string };

export default function FAQ({ items }: { items: FAQItem[] }) {
  return (
    <section className="space-y-4">
      {items.map((item) => (
        <details key={item.question} className="rounded-xl border bg-white p-4">
          <summary className="cursor-pointer font-semibold">{item.question}</summary>
          <p className="mt-2 text-sm text-slate-600">{item.answer}</p>
        </details>
      ))}
    </section>
  );
}

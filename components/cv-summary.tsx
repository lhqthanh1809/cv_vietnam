interface CVSummaryProps {
  summary: string
}

export function CVSummary({ summary }: CVSummaryProps) {
  return (
    <section className="mb-8">
      {/* SUMMARY */}
      <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b-2 border-slate-200 pb-2">TỔNG QUAN</h2>
      <p className="text-gray-700 leading-relaxed text-justify">{summary}</p>
    </section>
  )
}

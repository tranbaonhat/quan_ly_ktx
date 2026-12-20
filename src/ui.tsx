export const vnd = (n: number) => n.toLocaleString('vi-VN') + ' ₫'
export const Card = ({ title, right, children }: any) => (
  <section className="rounded-md border border-neutral-200 bg-white">
    <header className="flex items-center justify-between gap-3 border-b border-neutral-100 px-4 py-3">
      <h3 className="font-semibold">{title}</h3>{right}
    </header>
    <div className="p-4">{children}</div>
  </section>
)
export const Btn = ({ kind = 'primary', className = '', ...p }: any) => (
  <button {...p} className={`rounded px-3 py-1.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hust disabled:opacity-40 ${
    kind === 'primary' ? 'bg-hust text-white hover:bg-hust-dark' : kind === 'danger' ? 'border border-hust text-hust hover:bg-red-50' : 'border border-neutral-300 hover:bg-neutral-50'} ${className}`} />
)
const tones: any = { green: 'bg-emerald-100 text-emerald-800', amber: 'bg-amber-100 text-amber-800', red: 'bg-red-100 text-red-800', gray: 'bg-neutral-100 text-neutral-700' }
export const Badge = ({ tone = 'gray', children }: any) => <span className={`rounded px-2 py-0.5 text-xs font-medium ${tones[tone]}`}>{children}</span>
export const Table = ({ head, rows }: { head: string[]; rows: any[][] }) => (
  <div className="overflow-x-auto"><table className="w-full text-left text-sm">
    <thead><tr className="border-b border-neutral-200 text-neutral-500">{head.map(h => <th key={h} className="px-2 py-2 font-medium">{h}</th>)}</tr></thead>
    <tbody>{rows.length ? rows.map((r, i) => <tr key={i} className="border-b border-neutral-100">{r.map((c, j) => <td key={j} className="px-2 py-2">{c}</td>)}</tr>)
      : <tr><td colSpan={head.length} className="px-2 py-6 text-center text-neutral-500">Chưa có dữ liệu.</td></tr>}</tbody></table></div>
)
export const Field = ({ label, children }: any) => <label className="block text-sm"><span className="mb-1 block text-neutral-600">{label}</span>{children}</label>
export const inputCls = 'w-full rounded border border-neutral-300 px-2 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-hust'

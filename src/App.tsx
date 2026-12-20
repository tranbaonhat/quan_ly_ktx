import { useState } from 'react'
import { ROLES, seed, State } from './data'
import { Btn, Field, inputCls } from './ui'
import * as P from './pages'

const MENU: Record<string, [string, string, any][]> = {
  sv: [['Tổng quan', 'a', P.MyRoom], ['Đăng ký phòng', 'b', P.Register], ['Hóa đơn', 'c', P.Bills], ['Báo hỏng', 'd', P.Repairs], ['Thông báo', 'e', P.Notices]],
  admin: [['Tổng quan', 'a', P.Dashboard], ['Quản lý phòng', 'b', P.Rooms], ['Duyệt đơn', 'c', P.Requests], ['Hóa đơn', 'd', P.Bills], ['Vi phạm', 'e', P.Violations], ['Thông báo', 'f', P.Notices]],
  ketoan: [['Hóa đơn', 'a', P.Bills], ['Tổng quan', 'b', P.Dashboard]],
  kythuat: [['Yêu cầu bảo trì', 'a', P.Repairs]],
  baove: [['Ghi nhận vi phạm', 'a', P.Violations]],
}
const load = (): State => { try { return JSON.parse(localStorage.getItem('ktx') || '') } catch { return seed() } }

export default function App() {
  const [s, setS] = useState<State>(load)
  const [role, setRole] = useState<string | null>(null)
  const [tab, setTab] = useState(0)
  const set = (fn: (d: State) => void) => setS(prev => { const d = structuredClone(prev); fn(d); try { localStorage.setItem('ktx', JSON.stringify(d)) } catch {} return d })

  if (!role) return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-hust-dark to-neutral-900 p-4">
      <form className="w-full max-w-sm space-y-4 rounded-md bg-white p-6" onSubmit={e => { e.preventDefault(); setRole((e.currentTarget.elements.namedItem('role') as HTMLSelectElement).value); setTab(0) }}>
        <h1 className="text-xl font-semibold">Ký túc xá sinh viên</h1>
        <Field label="Vai trò"><select name="role" className={inputCls}>{Object.entries(ROLES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></Field>
        <Field label="Mật khẩu (tài khoản mẫu, nhập tùy ý)"><input type="password" className={inputCls} /></Field>
        <Btn className="w-full">Đăng nhập</Btn>
        <button type="button" className="text-sm text-neutral-500 underline" onClick={() => { try { localStorage.removeItem('ktx') } catch {} setS(seed()) }}>Khôi phục dữ liệu mẫu</button>
      </form>
    </main>
  )
  const menu = MENU[role]; const Page = menu[Math.min(tab, menu.length - 1)][2]
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="w-full border-b border-neutral-200 bg-white md:w-56 md:border-r md:border-b-0">
        <div className="bg-hust px-4 py-4 font-semibold text-white">Ký túc xá sinh viên</div>
        <nav className="flex gap-1 overflow-x-auto p-2 md:flex-col">{menu.map(([label], i) => <button key={label} onClick={() => setTab(i)} aria-current={i === tab}
          className={`rounded px-3 py-2 text-left text-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-hust ${i === tab ? 'bg-red-50 font-medium text-hust' : 'hover:bg-neutral-50'}`}>{label}</button>)}</nav>
      </aside>
      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-neutral-200 bg-white px-5 py-3">
          <h2 className="font-semibold">{menu[Math.min(tab, menu.length - 1)][0]}</h2>
          <div className="flex items-center gap-3 text-sm"><span className="text-neutral-500">{ROLES[role]}</span><Btn kind="ghost" onClick={() => setRole(null)}>Đăng xuất</Btn></div>
        </header>
        <main className="p-5"><Page s={s} set={set} role={role} /></main>
      </div>
    </div>
  )
}

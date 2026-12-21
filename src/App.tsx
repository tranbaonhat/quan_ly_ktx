import { useState } from 'react'
import { ROLES, seed, State } from './data'
import { Btn, Field, inputCls } from './ui'
import * as P from './pages'
import * as X from './extra'

const MENU: Record<string, [string, any][]> = {
  sv: [['Tổng quan', X.Overview], ['Đăng ký nội trú', X.ContractX], ['Phòng của tôi', X.MyRoomX], ['Hóa đơn', X.BillsX], ['Gửi yêu cầu bảo trì', X.RepairsX], ['Thông báo', P.Notices]],
  admin: [['Tổng quan', P.Dashboard], ['Phòng ở', X.RoomsX], ['Đơn đăng ký', P.Requests], ['Hóa đơn', X.BillsX], ['Vi phạm', P.Violations], ['Kỷ luật và chế tài', X.DisciplineX], ['Thông báo', P.Notices], ['Quản lý tài khoản', X.AccountsX]],
  ketoan: [['Tổng quan', P.Dashboard], ['Ghi chỉ số', X.MetersX], ['Hóa đơn', X.BillsX], ['Tiền cọc', X.DepositsX]],
  kythuat: [['Bảng yêu cầu bảo trì', X.RepairsX]],
  baove: [['Ghi nhận vi phạm', P.Violations], ['Danh sách đen', X.BlacklistX]],
}
const load = (): State => { try { const d = JSON.parse(localStorage.getItem('ktx2') || ''); return d.accounts ? d : seed() } catch { return seed() } }

export default function App() {
  const [s, setS] = useState<State>(load)
  const [role, setRole] = useState<string | null>(null)
  const [tab, setTab] = useState(0)
  const [modal, setModal] = useState<string | null>(null)
  const set = (fn: (d: State) => void) => setS(prev => { const d = structuredClone(prev); fn(d); try { localStorage.setItem('ktx2', JSON.stringify(d)) } catch {} return d })

  if (!role) return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-hust-dark to-neutral-900 p-4">
      <form className="w-full max-w-sm space-y-4 rounded-md bg-white p-6" onSubmit={e => { e.preventDefault(); const r = (e.currentTarget.elements.namedItem('role') as HTMLSelectElement).value; setRole(r); setTab(0); if (r === 'sv' && !s.pwSet) setModal('pw') }}>
        <h1 className="text-xl font-semibold">Ký túc xá sinh viên</h1>
        <Field label="Vai trò"><select name="role" className={inputCls}>{Object.entries(ROLES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></Field>
        <Field label="Mật khẩu (tài khoản mẫu, nhập tùy ý)"><input type="password" className={inputCls} /></Field>
        <Btn className="w-full">Đăng nhập</Btn>
        <div className="flex justify-between text-sm text-neutral-500">
          <button type="button" className="underline" onClick={() => setModal('forgot')}>Quên mật khẩu?</button>
          <button type="button" className="underline" onClick={() => { try { localStorage.removeItem('ktx2') } catch {} setS(seed()) }}>Khôi phục dữ liệu mẫu</button>
        </div>
      </form>
      {modal === 'forgot' && <X.ForgotModal onClose={() => setModal(null)} />}
    </main>
  )
  const menu = MENU[role]; const i = Math.min(tab, menu.length - 1); const Page = menu[i][1]
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="w-full border-b border-neutral-200 bg-white md:w-56 md:border-r md:border-b-0">
        <div className="bg-hust px-4 py-4 font-semibold text-white">Ký túc xá sinh viên</div>
        <nav className="flex gap-1 overflow-x-auto p-2 md:flex-col">{menu.map(([label], k) => <button key={label} onClick={() => setTab(k)} aria-current={k === i}
          className={`rounded px-3 py-2 text-left text-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-hust ${k === i ? 'bg-red-50 font-medium text-hust' : 'hover:bg-neutral-50'}`}>{label}</button>)}</nav>
      </aside>
      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-neutral-200 bg-white px-5 py-3">
          <h2 className="font-semibold">{menu[i][0]}</h2>
          <div className="flex items-center gap-2 text-sm"><span className="text-neutral-500">{ROLES[role]}</span><Btn kind="ghost" onClick={() => setModal('profile')}>Hồ sơ cá nhân</Btn><Btn kind="ghost" onClick={() => setRole(null)}>Đăng xuất</Btn></div>
        </header>
        <main className="p-5"><Page s={s} set={set} role={role} go={setTab} /></main>
      </div>
      {modal === 'pw' && <X.PwModal set={set} onClose={() => setModal(null)} />}
      {modal === 'profile' && <X.ProfileModal s={s} set={set} role={role} onClose={() => setModal(null)} />}
    </div>
  )
}

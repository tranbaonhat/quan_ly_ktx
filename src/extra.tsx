import { useState } from 'react'
import { Badge, Btn, Card, Field, Table, inputCls, vnd } from './ui'
import { CURRENT_SV, DEVICES, PRICE, ROLES, billTotal } from './data'

const today = () => new Date().toLocaleDateString('vi-VN')
const nameOf = (s: any, m: string) => s.students.find((x: any) => x.mssv === m)?.name ?? m
const meOf = (s: any) => s.students.find((x: any) => x.mssv === CURRENT_SV)
export const Modal = ({ title, onClose, side, children }: any) => (
  <div className={`fixed inset-0 z-10 flex bg-black/50 p-4 ${side ? 'justify-end' : 'items-center justify-center'}`} onClick={onClose}>
    <div role="dialog" aria-label={title} onClick={e => e.stopPropagation()} className={`overflow-y-auto bg-white p-5 shadow-xl ${side ? 'w-full max-w-sm' : 'w-full max-w-md rounded-md'}`}>
      <div className="mb-3 flex items-center justify-between"><h3 className="font-semibold">{title}</h3><button aria-label="Đóng" onClick={onClose}>✕</button></div>{children}
    </div>
  </div>
)
const Stat = ({ k, v, sub }: any) => <div className="rounded-md border border-neutral-200 bg-white p-4"><div className="text-xs uppercase text-neutral-500">{k}</div><div className="mt-1 text-2xl font-semibold">{v}</div>{sub}</div>
const Row = ({ k, v }: any) => <div className="flex justify-between border-b border-neutral-100 py-2 text-sm"><span className="text-neutral-500">{k}</span><b>{v}</b></div>

/* MH2, MH3, MH4 */
export const PwModal = ({ set, onClose }: any) => {
  const [a, setA] = useState(''); const [b, setB] = useState('')
  const save = () => { if (a.length < 6 || a !== b) return alert('Mật khẩu tối thiểu 6 ký tự và phải trùng khớp.'); set((d: any) => { d.pwSet = true }); onClose() }
  return <Modal title="Đổi mật khẩu lần đầu" onClose={onClose}><p className="mb-3 text-sm text-neutral-500">Vui lòng tạo mật khẩu mới để bảo mật tài khoản.</p>
    <div className="space-y-3"><Field label="Mật khẩu mới"><input type="password" className={inputCls} value={a} onChange={e => setA(e.target.value)} /></Field>
      <Field label="Xác nhận mật khẩu"><input type="password" className={inputCls} value={b} onChange={e => setB(e.target.value)} /></Field></div>
    <div className="mt-4 text-right"><Btn onClick={save}>Lưu và tiếp tục</Btn></div></Modal>
}
export const ForgotModal = ({ onClose }: any) => {
  const [m, setM] = useState('')
  return <Modal title="Quên mật khẩu" onClose={onClose}><p className="mb-3 text-sm text-neutral-500">Nhập email để nhận hướng dẫn đặt lại mật khẩu.</p>
    <input className={inputCls} placeholder="email@university.edu.vn" value={m} onChange={e => setM(e.target.value)} />
    <div className="mt-4 text-right"><Btn onClick={() => { if (!m.includes('@')) return alert('Email không hợp lệ.'); alert('Đã gửi hướng dẫn tới ' + m); onClose() }}>Gửi</Btn></div></Modal>
}
export const ProfileModal = ({ s, set, role, onClose }: any) => {
  const [f, setF] = useState(s.profiles[role])
  return <Modal title="Thông tin cá nhân" onClose={onClose}><div className="space-y-3">
    {[['name', 'Họ và tên'], ['email', 'Email liên hệ'], ['phone', 'Số điện thoại']].map(([k, l]) => <Field key={k} label={l}><input className={inputCls} value={f[k]} onChange={e => setF({ ...f, [k]: e.target.value })} /></Field>)}</div>
    <div className="mt-4 flex justify-end gap-2"><Btn kind="ghost" onClick={onClose}>Hủy</Btn><Btn onClick={() => { set((d: any) => { d.profiles[role] = f }); onClose() }}>Lưu thay đổi</Btn></div></Modal>
}

/* MH6, MH7, MH8 */
export function RoomsX({ s, set }: any) {
  const [sel, setSel] = useState<string | null>(null); const [tab, setTab] = useState(0); const [edit, setEdit] = useState<any>(null); const [add, setAdd] = useState('')
  const room = s.rooms.find((r: any) => r.id === sel); const list = (id: string) => s.students.filter((x: any) => x.room === id)
  const free = s.students.filter((x: any) => !x.room && !x.cancelled)
  return (<>
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{s.rooms.map((r: any) => { const n = list(r.id).length
      return <button key={r.id} onClick={() => { setSel(r.id); setTab(0) }} className="rounded-md border border-neutral-200 bg-white p-4 text-left hover:border-hust">
        <div className="flex justify-between"><b>Phòng {r.id}</b><Badge tone={n >= r.cap ? 'red' : n ? 'amber' : 'green'}>{r.status}</Badge></div>
        <p className="mt-1 text-sm text-neutral-500">Tòa {r.building} · Tầng {r.floor} · {n}/{r.cap} người</p>
        <div className="mt-2 h-2 rounded bg-neutral-100"><div className="h-2 rounded bg-hust" style={{ width: `${(n / r.cap) * 100}%` }} /></div></button> })}</div>
    {room && <Modal side title={`Phòng ${room.id}`} onClose={() => setSel(null)}>
      <p className="mb-3 text-sm text-neutral-500">Tòa {room.building} · {list(room.id).length}/{room.cap} người <Btn kind="ghost" className="ml-2" onClick={() => setEdit({ ...room })}>Sửa</Btn></p>
      <div className="mb-3 grid grid-cols-2 gap-1 rounded bg-neutral-100 p-1 text-sm">{['Sinh viên', 'Thiết bị phòng'].map((t, i) => <button key={t} onClick={() => setTab(i)} className={`rounded py-1 ${tab === i ? 'bg-white font-medium' : ''}`}>{t}</button>)}</div>
      {tab === 0 ? <>
        <ul className="space-y-2">{list(room.id).map((x: any) => <li key={x.mssv} className="flex items-center justify-between rounded border border-neutral-200 p-2 text-sm"><span>{x.name}<br /><span className="text-neutral-400">{x.mssv}</span></span>
          <Btn kind="danger" onClick={() => set((d: any) => { d.students.find((y: any) => y.mssv === x.mssv).room = '' })}>Chuyển ra</Btn></li>)}</ul>
        <div className="mt-4 flex gap-2"><select className={inputCls} value={add} onChange={e => setAdd(e.target.value)}><option value="">Chọn sinh viên…</option>{free.map((x: any) => <option key={x.mssv} value={x.mssv}>{x.name}</option>)}</select>
          <Btn disabled={!add || list(room.id).length >= room.cap} onClick={() => { set((d: any) => { d.students.find((y: any) => y.mssv === add).room = room.id }); setAdd('') }}>Thêm</Btn></div></>
        : <Table head={['Thiết bị', 'SL', 'Tình trạng']} rows={DEVICES.map(([n, q, t]: any) => [n, q, <Badge tone={t === 'Tốt' ? 'green' : 'amber'}>{t}</Badge>])} />}
    </Modal>}
    {edit && <Modal title="Chỉnh sửa thông tin phòng" onClose={() => setEdit(null)}><div className="space-y-3">
      <Field label="Tòa nhà"><input className={inputCls} value={edit.building} onChange={e => setEdit({ ...edit, building: e.target.value })} /></Field>
      <Field label="Sức chứa"><input type="number" className={inputCls} value={edit.cap} onChange={e => setEdit({ ...edit, cap: +e.target.value })} /></Field>
      <Field label="Đơn giá"><input type="number" className={inputCls} value={edit.price} onChange={e => setEdit({ ...edit, price: +e.target.value })} /></Field>
      <Field label="Trạng thái"><select className={inputCls} value={edit.status} onChange={e => setEdit({ ...edit, status: e.target.value })}><option>Đang ở</option><option>Bảo trì</option></select></Field></div>
      <div className="mt-4 flex justify-end gap-2"><Btn kind="ghost" onClick={() => setEdit(null)}>Hủy</Btn><Btn onClick={() => { if (edit.cap < list(edit.id).length) return alert('Sức chứa nhỏ hơn số người đang ở.'); set((d: any) => { Object.assign(d.rooms.find((r: any) => r.id === edit.id), edit) }); setEdit(null) }}>Lưu thay đổi</Btn></div></Modal>}
  </>)
}

/* MH11 */
export function MetersX({ s, set }: any) {
  const upd = (room: string, k: string, v: number) => set((d: any) => { d.meters.find((m: any) => m.room === room)[k] = v })
  const bad = (m: any) => m.eNew < m.eOld || m.wNew < m.wOld
  const create = () => { let n = 0; set((d: any) => { d.meters.forEach((m: any) => { if (bad(m) || m.eNew === m.eOld || d.bills.some((b: any) => b.room === m.room && b.month === '12/2026')) return
      d.bills.push({ id: Date.now() + n++, room: m.room, month: '12/2026', kwh: m.eNew - m.eOld, m3: m.wNew - m.wOld, amount: billTotal(m.eNew - m.eOld, m.wNew - m.wOld), paid: false }) }) }); alert('Đã tạo hóa đơn tháng 12/2026 cho các phòng có chỉ số hợp lệ.') }
  const num = (m: any, k: string) => <input type="number" aria-label={k} className={`w-24 rounded border px-2 py-1 text-right ${bad(m) ? 'border-hust bg-red-50' : 'border-amber-300 bg-amber-50'}`} value={m[k]} onChange={e => upd(m.room, k, +e.target.value)} />
  return <Card title="Ghi chỉ số điện và nước" right={<Btn onClick={create}>Tạo hóa đơn</Btn>}>
    <p className="mb-3 text-sm text-neutral-500">Đơn giá: {vnd(PRICE.e)}/kWh điện, {vnd(PRICE.w)}/m³ nước. Chỉ số mới phải lớn hơn hoặc bằng chỉ số cũ.</p>
    <Table head={['Phòng', 'Kỳ', 'Điện cũ', 'Điện mới', 'Tiêu thụ', 'Nước cũ', 'Nước mới', 'Tiêu thụ', 'Thành tiền']} rows={s.meters.map((m: any) => [m.room, '2026-12', m.eOld, num(m, 'eNew'), `${m.eNew - m.eOld} kWh`, m.wOld, num(m, 'wNew'), `${m.wNew - m.wOld} m³`, bad(m) ? <span className="text-hust">Chỉ số không hợp lệ</span> : vnd(billTotal(Math.max(0, m.eNew - m.eOld), Math.max(0, m.wNew - m.wOld)))])} /></Card>
}

/* MH12, MH25, MH26 */
export function BillsX({ s, set, role }: any) {
  const me = meOf(s); const [view, setView] = useState<any>(null); const [pay, setPay] = useState<any>(null)
  const list = role === 'sv' ? s.bills.filter((b: any) => b.room === me.room) : s.bills
  const paid = (id: number) => { set((d: any) => { d.bills.find((x: any) => x.id === id).paid = true }); setPay(null) }
  const who = (b: any) => s.students.find((x: any) => x.room === b.room)
  return (<>
    <Card title="Hóa đơn điện nước và phòng"><Table head={['Phòng', 'Kỳ', 'Tổng cộng', 'Trạng thái', '']} rows={list.map((b: any) => [b.room, b.month, vnd(b.amount), <Badge tone={b.paid ? 'green' : 'amber'}>{b.paid ? 'Đã thanh toán' : 'Chưa thanh toán'}</Badge>,
      <span className="flex gap-2"><Btn kind="ghost" onClick={() => setView(b)}>Chi tiết</Btn>{!b.paid && (role === 'sv' ? <Btn onClick={() => setPay(b)}>Thanh toán</Btn> : role !== 'kythuat' && <Btn onClick={() => paid(b.id)}>Ghi nhận đã thu</Btn>)}</span>])} /></Card>
    {view && <Modal title={`Hóa đơn tháng ${view.month}`} onClose={() => setView(null)}>
      <Row k="Sinh viên" v={who(view)?.name ?? '—'} /><Row k="Phòng" v={view.room} />
      <Table head={['Hạng mục', 'Tiêu thụ', 'Đơn giá', 'Thành tiền']} rows={[['Điện', `${view.kwh} kWh`, vnd(PRICE.e), vnd(view.kwh * PRICE.e)], ['Nước', `${view.m3} m³`, vnd(PRICE.w), vnd(view.m3 * PRICE.w)], ['Tiền phòng', '—', '—', vnd(PRICE.room)]]} />
      <p className="mt-3 flex justify-between text-lg font-semibold text-hust"><span>TỔNG CỘNG</span><span>{vnd(view.amount)}</span></p>
      <div className="mt-4 flex justify-end gap-2"><Btn kind="ghost" onClick={() => setView(null)}>Đóng</Btn><Btn kind="danger" onClick={() => window.print()}>In hóa đơn</Btn></div></Modal>}
    {pay && <Modal title="Thanh toán hóa đơn" onClose={() => setPay(null)}><div className="mx-auto grid h-40 w-40 place-items-center rounded border border-neutral-200 bg-neutral-50 text-neutral-400">QR Code</div>
      <p className="my-2 text-center text-xs text-neutral-500">Quét mã QR bằng app ngân hàng để thanh toán</p><Row k="Số tiền" v={vnd(pay.amount)} /><Row k="Nội dung CK" v={`INV-${pay.id}-${me.name}`} />
      <div className="mt-4 flex justify-end gap-2"><Btn kind="ghost" onClick={() => setPay(null)}>Đóng</Btn><Btn onClick={() => paid(pay.id)}>Tôi đã thanh toán</Btn></div></Modal>}
  </>)
}

/* MH13 */
export function DepositsX({ s, set }: any) {
  return <Card title="Quản lý tiền cọc"><p className="mb-3 text-sm text-neutral-500">Tiền cọc đặt phòng và hoàn trả khi sinh viên trả phòng.</p>
    <Table head={['Sinh viên', 'MSSV', 'Số tiền', 'Ngày thu', 'Trạng thái', '']} rows={s.deposits.map((x: any) => [nameOf(s, x.mssv), x.mssv, vnd(x.amount), x.date, <Badge tone={x.status === 'Đã thu' ? 'red' : 'green'}>{x.status}</Badge>,
      x.status === 'Đã thu' && <Btn kind="ghost" onClick={() => confirm(`Hoàn cọc cho ${nameOf(s, x.mssv)}?`) && set((d: any) => { d.deposits.find((y: any) => y.mssv === x.mssv).status = 'Đã hoàn' })}>Hoàn cọc</Btn>])} /></Card>
}

/* MH15, MH16 */
export function DisciplineX({ s, set }: any) {
  const list = s.students.filter((x: any) => x.points <= 70 && !x.cancelled).sort((a: any, b: any) => a.points - b.points)
  const warn = (x: any) => set((d: any) => { d.notices.unshift({ id: Date.now(), title: 'Cảnh báo kỷ luật', body: `${x.name} (${x.mssv}) còn ${x.points} điểm rèn luyện.`, date: today() }) })
  const cancel = (x: any) => confirm(`Hủy tư cách nội trú của ${x.name}?`) && set((d: any) => { const y = d.students.find((z: any) => z.mssv === x.mssv); y.oldRoom = y.room; y.room = ''; y.cancelled = true; y.reason = 'Vi phạm nghiêm trọng nhiều lần'; y.cancelDate = today() })
  return <div className="space-y-3"><p className="rounded bg-amber-50 p-3 text-sm text-amber-800">Sinh viên có điểm rèn luyện thấp sẽ bị cảnh báo. Dưới 65 điểm có thể bị hủy tư cách nội trú.</p>
    <Card title="Quản lý kỷ luật và chế tài"><Table head={['Sinh viên', 'MSSV', 'Phòng', 'Điểm rèn luyện', 'Mức độ', '']} rows={list.map((x: any) => [x.name, x.mssv, x.room || '—', `${x.points} điểm`, <Badge tone={x.points < 65 ? 'amber' : 'gray'}>{x.points < 65 ? 'Cảnh báo' : 'Theo dõi'}</Badge>,
      <span className="flex gap-2"><Btn kind="ghost" onClick={() => warn(x)}>Gửi cảnh báo</Btn>{x.points < 65 && <Btn kind="danger" onClick={() => cancel(x)}>Hủy nội trú</Btn>}</span>])} /></Card></div>
}
export function BlacklistX({ s }: any) {
  return <div className="space-y-3"><p className="rounded bg-red-50 p-3 text-sm text-red-800">Các sinh viên dưới đây đã bị Admin thu hồi tư cách nội trú. Bảo vệ không cho phép vào khu ký túc xá.</p>
    <Card title="Danh sách đen"><Table head={['Họ tên', 'MSSV', 'Phòng cũ', 'Lý do', 'Ngày hủy', 'Trạng thái']} rows={s.students.filter((x: any) => x.cancelled).map((x: any) => [x.name, x.mssv, x.oldRoom, x.reason, x.cancelDate, <Badge tone="red">Đã hủy</Badge>])} /></Card></div>
}

/* MH18 */
export function AccountsX({ s, set }: any) {
  const [m, setM] = useState<any>(null)
  const save = () => { if (!m.name.trim() || !m.email.includes('@')) return alert('Nhập họ tên và email hợp lệ.'); set((d: any) => { m.id ? Object.assign(d.accounts.find((a: any) => a.id === m.id), m) : d.accounts.push({ ...m, id: Date.now(), active: true, last: '—' }) }); setM(null) }
  return (<>
    <Card title="Quản lý tài khoản" right={<Btn onClick={() => setM({ name: '', email: '', role: 'kythuat' })}>+ Thêm tài khoản</Btn>}>
      <Table head={['Họ tên', 'Email', 'Vai trò', 'Trạng thái', 'Đăng nhập cuối', '']} rows={s.accounts.map((a: any) => [a.name, a.email, ROLES[a.role],
        <button role="switch" aria-checked={a.active} aria-label={`Kích hoạt ${a.name}`} onClick={() => set((d: any) => { const x = d.accounts.find((y: any) => y.id === a.id); x.active = !x.active })} className={`h-5 w-9 rounded-full p-0.5 ${a.active ? 'bg-emerald-500' : 'bg-neutral-300'}`}><span className={`block h-4 w-4 rounded-full bg-white transition ${a.active ? 'translate-x-4' : ''}`} /></button>,
        a.last, <Btn kind="ghost" onClick={() => setM({ ...a })}>Chỉnh sửa</Btn>])} /></Card>
    {m && <Modal title={m.id ? 'Chỉnh sửa tài khoản' : 'Thêm tài khoản'} onClose={() => setM(null)}><div className="space-y-3">
      <Field label="Họ tên"><input className={inputCls} value={m.name} onChange={e => setM({ ...m, name: e.target.value })} /></Field>
      <Field label="Email"><input className={inputCls} value={m.email} onChange={e => setM({ ...m, email: e.target.value })} /></Field>
      <Field label="Vai trò"><select className={inputCls} value={m.role} onChange={e => setM({ ...m, role: e.target.value })}>{['admin', 'ketoan', 'kythuat', 'baove'].map(r => <option key={r} value={r}>{ROLES[r]}</option>)}</select></Field></div>
      <div className="mt-4 flex justify-end gap-2"><Btn kind="ghost" onClick={() => setM(null)}>Hủy</Btn><Btn onClick={save}>Lưu</Btn></div></Modal>}
  </>)
}

/* MH19, MH20, MH27 */
const cols = [['new', 'Chờ tiếp nhận'], ['doing', 'Đang xử lý'], ['done', 'Hoàn thành']]
export function RepairsX({ s, set, role }: any) {
  const me = meOf(s); const [t, setT] = useState(''); const [m, setM] = useState<any>(null)
  const vis = s.repairs.filter((r: any) => role !== 'sv' || r.room === me.room)
  return (<div className="space-y-4">
    {role === 'sv' && <Card title="Gửi yêu cầu bảo trì"><div className="flex gap-2"><input className={inputCls} placeholder={`Mô tả sự cố ở phòng ${me.room}`} value={t} onChange={e => setT(e.target.value)} />
      <Btn onClick={() => { if (!t.trim()) return; set((d: any) => { d.repairs.push({ id: Date.now(), room: me.room, title: t, status: 'new', priority: 'Trung bình', date: today(), by: me.mssv, tech: '', note: '' }) }); setT('') }}>Gửi yêu cầu</Btn></div></Card>}
    <div className="grid gap-3 md:grid-cols-3">{cols.map(([k, label]) => <Card key={k} title={label}><div className="space-y-2">{vis.filter((r: any) => r.status === k).map((r: any) =>
      <button key={r.id} disabled={role !== 'kythuat'} onClick={() => setM({ ...r })} className="block w-full rounded border border-neutral-200 p-2 text-left text-sm enabled:hover:border-hust"><b>{r.title}</b><br /><span className="text-neutral-500">Phòng {r.room} · {r.date}</span><br /><Badge tone={r.priority === 'Cao' ? 'red' : 'amber'}>{r.priority}</Badge></button>)}</div></Card>)}</div>
    {m && <Modal title={m.title} onClose={() => setM(null)}><div className="mb-3 flex gap-2"><Badge tone={m.priority === 'Cao' ? 'red' : 'amber'}>{m.priority}</Badge></div>
      <Row k="Phòng" v={m.room} /><Row k="Ngày gửi" v={m.date} /><Row k="Sinh viên gửi" v={nameOf(s, m.by)} />
      <div className="mt-3 space-y-3"><Field label="Trạng thái"><select className={inputCls} value={m.status} onChange={e => setM({ ...m, status: e.target.value })}>{cols.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></Field>
        <Field label="Kỹ thuật viên phụ trách"><input className={inputCls} value={m.tech} onChange={e => setM({ ...m, tech: e.target.value })} placeholder="Nhập tên kỹ thuật viên…" /></Field>
        <Field label="Ghi chú xử lý"><textarea rows={3} className={inputCls} value={m.note} onChange={e => setM({ ...m, note: e.target.value })} /></Field></div>
      <div className="mt-4 flex justify-end gap-2"><Btn kind="ghost" onClick={() => setM(null)}>Hủy</Btn><Btn onClick={() => { set((d: any) => { Object.assign(d.repairs.find((r: any) => r.id === m.id), m) }); setM(null) }}>Lưu cập nhật</Btn></div></Modal>}
  </div>)
}

/* MH21, MH22, MH23 */
export function Overview({ s }: any) {
  const me = meOf(s); const mine = s.bills.filter((b: any) => b.room === me.room); const due = mine.filter((b: any) => !b.paid)
  return (<div className="space-y-4">
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"><Stat k="Phòng hiện tại" v={me.room || '—'} /><Stat k="Hóa đơn chưa thanh toán" v={due.length} /><Stat k="Tổng nợ" v={vnd(due.reduce((a: number, b: any) => a + b.amount, 0))} /><Stat k="Điểm rèn luyện" v={me.points} /></div>
    <div className="grid gap-4 lg:grid-cols-3"><Card title="Điểm rèn luyện"><p className="text-3xl font-semibold">{me.points}/100</p><div className="mt-2 h-2 rounded bg-neutral-100"><div className="h-2 rounded bg-hust" style={{ width: `${me.points}%` }} /></div></Card>
      <div className="lg:col-span-2"><Card title="Thông báo gần đây"><ul className="space-y-2 text-sm">{s.notices.slice(0, 4).map((n: any) => <li key={n.id}><b>{n.title}</b><br /><span className="text-neutral-500">{n.body}</span></li>)}</ul></Card></div></div>
    <Card title="Lịch sử thanh toán gần đây"><Table head={['Mô tả', 'Số tiền', 'Trạng thái']} rows={mine.map((b: any) => [`Hóa đơn tháng ${b.month} · Phòng ${b.room}`, vnd(b.amount), <Badge tone={b.paid ? 'green' : 'amber'}>{b.paid ? 'Đã thanh toán' : 'Chưa thanh toán'}</Badge>])} /></Card></div>)
}
export function MyRoomX({ s, go }: any) {
  const me = meOf(s); const r = s.rooms.find((x: any) => x.id === me.room); const mates = s.students.filter((x: any) => x.room === me.room && x.mssv !== me.mssv)
  if (!r) return <Card title="Phòng của tôi"><p className="text-sm">Bạn chưa có phòng. Hãy gửi đơn ở mục Đăng ký nội trú.</p></Card>
  return <div className="grid gap-4 lg:grid-cols-3"><Card title="Thông tin phòng và hợp đồng"><Row k="Phòng" v={r.id} /><Row k="Tòa" v={r.building} /><Row k="Sức chứa" v={`${r.cap} người`} /><Row k="Phí phòng" v={`${vnd(r.price)}/tháng`} /><Row k="Mã hợp đồng" v={`HD-${me.mssv}-2026`} /><Row k="Ngày nhận phòng" v="01/09/2026" /><Row k="Hết hạn hợp đồng" v="31/08/2027" />
    <Btn className="mt-3 w-full" onClick={() => go(1)}>Đăng ký chuyển phòng</Btn></Card>
    <Card title="Bạn cùng phòng"><ul className="space-y-2 text-sm">{mates.map((x: any) => <li key={x.mssv}><b>{x.name}</b><br /><span className="text-neutral-500">MSSV: {x.mssv}</span></li>)}</ul></Card>
    <Card title="Thiết bị trong phòng"><ul className="space-y-2 text-sm">{DEVICES.map(([n, q, t]: any) => <li key={n} className="flex justify-between"><span>{n} ×{q}</span><Badge tone={t === 'Tốt' ? 'green' : 'amber'}>{t}</Badge></li>)}</ul></Card></div>
}
export function ContractX({ s, set }: any) {
  const me = meOf(s); const [tab, setTab] = useState(0); const [term, setTerm] = useState('Học kỳ 1 (2026-2027)'); const [room, setRoom] = useState(s.rooms[3].id); const [why, setWhy] = useState('')
  const debt = s.bills.filter((b: any) => b.room === me.room && !b.paid).length; const mine = s.requests.filter((q: any) => q.mssv === me.mssv)
  const send = (type: string, r: string) => set((d: any) => { d.requests.push({ id: Date.now(), mssv: me.mssv, room: r, type, status: 'pending' }) })
  const label: any = { new: 'Chuyển phòng', renew: 'Gia hạn', return: 'Trả phòng' }
  return (<div className="space-y-3">
    {debt > 0 && <p className="rounded bg-red-50 p-3 text-sm text-red-800"><b>Cảnh báo công nợ.</b> Bạn đang có {debt} hóa đơn chưa thanh toán. Vui lòng hoàn tất nghĩa vụ tài chính trước khi thực hiện các thủ tục nội trú mới.</p>}
    <div className="grid gap-4 lg:grid-cols-3"><div className="lg:col-span-2"><Card title="Đăng ký và quản lý hợp đồng">
      <div className="mb-4 grid grid-cols-3 gap-1 rounded bg-neutral-100 p-1 text-sm">{['Gia hạn', 'Chuyển phòng', 'Trả phòng'].map((t, i) => <button key={t} onClick={() => setTab(i)} className={`rounded py-1 ${tab === i ? 'bg-white font-medium' : ''}`}>{t}</button>)}</div>
      {tab === 0 && <div className="space-y-3"><Field label="Chọn kỳ gia hạn"><select className={inputCls} value={term} onChange={e => setTerm(e.target.value)}><option>Học kỳ 1 (2026-2027)</option><option>Học kỳ 2 (2026-2027)</option></select></Field><Btn disabled={debt > 0} className="w-full" onClick={() => send('renew', me.room)}>Nộp đơn gia hạn</Btn></div>}
      {tab === 1 && <div className="space-y-3"><Field label="Phòng muốn chuyển đến"><select className={inputCls} value={room} onChange={e => setRoom(e.target.value)}>{s.rooms.map((r: any) => { const n = s.students.filter((x: any) => x.room === r.id).length; return <option key={r.id} value={r.id} disabled={n >= r.cap || r.id === me.room}>{r.id} ({n}/{r.cap}) · {vnd(r.price)}</option> })}</select></Field><Btn disabled={debt > 0} className="w-full" onClick={() => send('new', room)}>Nộp đơn chuyển phòng</Btn></div>}
      {tab === 2 && <div className="space-y-3"><Field label="Lý do trả phòng"><textarea rows={3} className={inputCls} value={why} onChange={e => setWhy(e.target.value)} /></Field><Btn disabled={debt > 0 || !why.trim()} className="w-full" onClick={() => { send('return', me.room); setWhy('') }}>Nộp đơn trả phòng</Btn></div>}
    </Card></div><Card title="Lịch sử đơn của tôi">{mine.length ? <Table head={['Loại đơn', 'Phòng', 'Trạng thái']} rows={mine.map((q: any) => [label[q.type], q.room, <Badge tone={q.status === 'approved' ? 'green' : q.status === 'rejected' ? 'red' : 'amber'}>{q.status === 'approved' ? 'Đã duyệt' : q.status === 'rejected' ? 'Từ chối' : 'Chờ duyệt'}</Badge>])} /> : <p className="text-center text-sm text-neutral-500">Bạn chưa có đơn nào trong hệ thống.</p>}</Card></div></div>)
}

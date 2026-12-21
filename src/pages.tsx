import { useState } from 'react'
import { Badge, Btn, Card, Field, Table, inputCls, vnd } from './ui'
import { CURRENT_SV } from './data'

const nameOf = (s: any, m: string) => s.students.find((x: any) => x.mssv === m)?.name ?? m
const today = () => new Date().toLocaleDateString('vi-VN')

export function Dashboard({ s }: any) {
  const cap = s.rooms.reduce((a: number, r: any) => a + r.cap, 0)
  const occ = s.students.filter((x: any) => x.room).length
  const stats = [
    ['Tỷ lệ lấp đầy', Math.round((occ / cap) * 100) + '%'],
    ['Đơn chờ duyệt', s.requests.filter((r: any) => r.status === 'pending').length],
    ['Công nợ chưa thu', vnd(s.bills.filter((b: any) => !b.paid).reduce((a: number, b: any) => a + b.amount, 0))],
    ['Yêu cầu sửa chữa mở', s.repairs.filter((r: any) => r.status !== 'done').length],
  ]
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(([k, v]) => <div key={k as string} className="rounded-md border border-neutral-200 bg-white p-4"><div className="text-sm text-neutral-500">{k}</div><div className="mt-1 text-2xl font-semibold">{v}</div></div>)}
      </div>
      <Card title="Lấp đầy theo phòng">
        <div className="space-y-2">{s.rooms.map((r: any) => { const n = s.students.filter((x: any) => x.room === r.id).length
          return <div key={r.id} className="flex items-center gap-3 text-sm"><span className="w-14">{r.id}</span>
            <div className="h-3 flex-1 rounded bg-neutral-100"><div className="h-3 rounded bg-hust" style={{ width: `${(n / r.cap) * 100}%` }} /></div><span className="w-10 text-right">{n}/{r.cap}</span></div> })}</div>
      </Card>
    </div>
  )
}

export function Rooms({ s }: any) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {s.rooms.map((r: any) => { const list = s.students.filter((x: any) => x.room === r.id)
        return <Card key={r.id} title={`Phòng ${r.id}`} right={<Badge tone={list.length >= r.cap ? 'red' : list.length ? 'amber' : 'green'}>{list.length >= r.cap ? 'Đã đầy' : list.length ? 'Còn chỗ' : 'Trống'}</Badge>}>
          <p className="mb-2 text-sm text-neutral-500">Tầng {r.floor} · {vnd(r.price)}/tháng</p>
          <ul className="space-y-1 text-sm">{list.map((x: any) => <li key={x.mssv}>{x.name} <span className="text-neutral-400">{x.mssv}</span></li>)}</ul></Card> })}
    </div>
  )
}

export function Requests({ s, set }: any) {
  const decide = (id: number, ok: boolean) => set((d: any) => {
    const q = d.requests.find((r: any) => r.id === id)
    if (ok && q.type === 'return') { d.students.find((x: any) => x.mssv === q.mssv).room = ''; q.status = 'approved'; return }
    const full = d.students.filter((x: any) => x.room === q.room).length >= d.rooms.find((r: any) => r.id === q.room).cap
    if (ok && full) { alert('Phòng đã đủ chỗ, không thể duyệt.'); return }
    q.status = ok ? 'approved' : 'rejected'
    if (ok) d.students.find((x: any) => x.mssv === q.mssv).room = q.room
  })
  return <Card title="Đơn đăng ký phòng"><Table head={['Sinh viên', 'Phòng', 'Trạng thái', '']} rows={s.requests.map((q: any) => [
    nameOf(s, q.mssv), (q.type === 'renew' ? 'Gia hạn · ' : q.type === 'return' ? 'Trả phòng · ' : '') + q.room, <Badge tone={q.status === 'approved' ? 'green' : q.status === 'rejected' ? 'red' : 'amber'}>{q.status === 'approved' ? 'Đã duyệt' : q.status === 'rejected' ? 'Từ chối' : 'Chờ duyệt'}</Badge>,
    q.status === 'pending' && <span className="flex gap-2"><Btn onClick={() => decide(q.id, true)}>Duyệt</Btn><Btn kind="danger" onClick={() => decide(q.id, false)}>Từ chối</Btn></span>])} /></Card>
}

export function Bills({ s, set, role }: any) {
  const me = s.students.find((x: any) => x.mssv === CURRENT_SV)
  const list = role === 'sv' ? s.bills.filter((b: any) => b.room === me.room) : s.bills
  return <Card title="Hóa đơn điện nước và phòng"><Table head={['Phòng', 'Kỳ', 'Số tiền', 'Trạng thái', '']} rows={list.map((b: any) => [
    b.room, b.month, vnd(b.amount), <Badge tone={b.paid ? 'green' : 'amber'}>{b.paid ? 'Đã thanh toán' : 'Chưa thanh toán'}</Badge>,
    !b.paid && <Btn onClick={() => set((d: any) => { d.bills.find((x: any) => x.id === b.id).paid = true })}>{role === 'sv' ? 'Thanh toán' : 'Ghi nhận đã thu'}</Btn>])} /></Card>
}

export function Violations({ s, set }: any) {
  const [f, setF] = useState({ mssv: s.students[0].mssv, content: '', points: 5 })
  const add = () => { if (!f.content.trim()) return alert('Nhập nội dung vi phạm.')
    set((d: any) => { d.violations.unshift({ id: Date.now(), ...f, date: today() }); const st = d.students.find((x: any) => x.mssv === f.mssv); st.points -= f.points
      if (st.points < 70) d.notices.unshift({ id: Date.now() + 1, title: 'Cảnh báo kỷ luật', body: `${st.name} còn ${st.points} điểm rèn luyện.`, date: today() }) })
    setF({ ...f, content: '' }) }
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card title="Ghi nhận vi phạm"><div className="space-y-3">
        <Field label="Sinh viên"><select className={inputCls} value={f.mssv} onChange={e => setF({ ...f, mssv: e.target.value })}>{s.students.map((x: any) => <option key={x.mssv} value={x.mssv}>{x.name} ({x.mssv})</option>)}</select></Field>
        <Field label="Nội dung"><input className={inputCls} value={f.content} onChange={e => setF({ ...f, content: e.target.value })} /></Field>
        <Field label="Điểm trừ"><input type="number" min={1} max={30} className={inputCls} value={f.points} onChange={e => setF({ ...f, points: +e.target.value })} /></Field>
        <Btn onClick={add}>Lưu biên bản</Btn></div></Card>
      <div className="lg:col-span-2"><Card title="Biên bản đã lập"><Table head={['Ngày', 'Sinh viên', 'Nội dung', 'Điểm trừ', 'Điểm còn lại']} rows={s.violations.map((v: any) => [v.date, nameOf(s, v.mssv), v.content, `-${v.points}`, s.students.find((x: any) => x.mssv === v.mssv).points])} /></Card></div>
    </div>
  )
}

export function Notices({ s, set, role }: any) {
  const [f, setF] = useState({ title: '', body: '' })
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {role === 'admin' && <Card title="Soạn thông báo"><div className="space-y-3">
        <Field label="Tiêu đề"><input className={inputCls} value={f.title} onChange={e => setF({ ...f, title: e.target.value })} /></Field>
        <Field label="Nội dung"><textarea rows={4} className={inputCls} value={f.body} onChange={e => setF({ ...f, body: e.target.value })} /></Field>
        <Btn onClick={() => { if (!f.title.trim()) return; set((d: any) => { d.notices.unshift({ id: Date.now(), ...f, date: today() }) }); setF({ title: '', body: '' }) }}>Gửi thông báo</Btn></div></Card>}
      <div className={role === 'admin' ? 'lg:col-span-2' : 'lg:col-span-3'}><Card title="Thông báo">
        <ul className="divide-y divide-neutral-100">{s.notices.map((n: any) => <li key={n.id} className="flex justify-between gap-3 py-3"><div><p className="font-medium">{n.title}</p><p className="text-sm text-neutral-600">{n.body}</p><p className="text-xs text-neutral-400">{n.date}</p></div>
          {role === 'admin' && <Btn kind="danger" onClick={() => set((d: any) => { d.notices = d.notices.filter((x: any) => x.id !== n.id) })}>Xóa</Btn>}</li>)}</ul></Card></div>
    </div>
  )
}

const cols = [['new', 'Mới tiếp nhận'], ['doing', 'Đang xử lý'], ['done', 'Hoàn thành']]
export function Repairs({ s, set, role }: any) {
  const me = s.students.find((x: any) => x.mssv === CURRENT_SV)
  const [t, setT] = useState('')
  const move = (id: number, st: string) => set((d: any) => { d.repairs.find((r: any) => r.id === id).status = st })
  return (
    <div className="space-y-4">
      {role === 'sv' && <Card title="Báo hỏng thiết bị"><div className="flex gap-2"><input className={inputCls} placeholder={`Mô tả sự cố ở phòng ${me.room}`} value={t} onChange={e => setT(e.target.value)} />
        <Btn onClick={() => { if (!t.trim()) return; set((d: any) => { d.repairs.push({ id: Date.now(), room: me.room, title: t, status: 'new' }) }); setT('') }}>Gửi yêu cầu</Btn></div></Card>}
      <div className="grid gap-3 md:grid-cols-3">{cols.map(([k, label], ci) => <Card key={k} title={label}>
        <div className="space-y-2">{s.repairs.filter((r: any) => r.status === k && (role !== 'sv' || r.room === me.room)).map((r: any) => <div key={r.id} className="rounded border border-neutral-200 p-2 text-sm">
          <p className="font-medium">{r.title}</p><p className="text-neutral-500">Phòng {r.room}</p>
          {role === 'kythuat' && ci < 2 && <Btn kind="ghost" className="mt-2" onClick={() => move(r.id, cols[ci + 1][0])}>Chuyển sang “{cols[ci + 1][1]}”</Btn>}</div>)}</div></Card>)}</div>
    </div>
  )
}

export function Register({ s, set }: any) {
  const me = s.students.find((x: any) => x.mssv === CURRENT_SV)
  const [room, setRoom] = useState(s.rooms[3].id)
  const mine = s.requests.filter((q: any) => q.mssv === me.mssv)
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card title="Đăng ký hoặc chuyển phòng"><div className="space-y-3">
        <p className="text-sm text-neutral-600">Phòng hiện tại: <b>{me.room || 'chưa có'}</b></p>
        <Field label="Phòng muốn ở"><select className={inputCls} value={room} onChange={e => setRoom(e.target.value)}>{s.rooms.map((r: any) => { const n = s.students.filter((x: any) => x.room === r.id).length
          return <option key={r.id} value={r.id} disabled={n >= r.cap}>{r.id} ({n}/{r.cap}) · {vnd(r.price)}</option> })}</select></Field>
        <Btn onClick={() => set((d: any) => { d.requests.push({ id: Date.now(), mssv: me.mssv, room, status: 'pending' }) })}>Gửi đơn</Btn></div></Card>
      <Card title="Đơn của bạn"><Table head={['Phòng', 'Trạng thái']} rows={mine.map((q: any) => [q.room, <Badge tone={q.status === 'approved' ? 'green' : q.status === 'rejected' ? 'red' : 'amber'}>{q.status === 'approved' ? 'Đã duyệt' : q.status === 'rejected' ? 'Từ chối' : 'Chờ duyệt'}</Badge>])} /></Card>
    </div>
  )
}

export function MyRoom({ s }: any) {
  const me = s.students.find((x: any) => x.mssv === CURRENT_SV)
  const due = s.bills.filter((b: any) => b.room === me.room && !b.paid)
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        {[['Phòng', me.room || '—'], ['Điểm rèn luyện', me.points], ['Hóa đơn chưa thanh toán', due.length]].map(([k, v]) => <div key={k as string} className="rounded-md border border-neutral-200 bg-white p-4"><div className="text-sm text-neutral-500">{k}</div><div className="mt-1 text-2xl font-semibold">{v}</div></div>)}
      </div>
      <Notices s={s} set={() => {}} role="sv" />
    </div>
  )
}

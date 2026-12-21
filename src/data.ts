export const ROLES = { sv: 'Sinh viên', admin: 'Ban quản lý', ketoan: 'Kế toán', kythuat: 'Nhân viên kỹ thuật', baove: 'Bảo vệ' }
export const CURRENT_SV = '20231000'
export const DEVICES = [['Giường tầng', 3, 'Tốt'], ['Tủ cá nhân', 6, 'Tốt'], ['Bàn học', 6, 'Tốt'], ['Quạt trần', 2, 'Cần kiểm tra'], ['Đèn chiếu sáng', 4, 'Tốt']]
export const PRICE = { e: 3500, w: 5873, room: 550000 }
export const billTotal = (kwh: number, m3: number) => PRICE.room + kwh * PRICE.e + m3 * PRICE.w
const names = ['Nguyễn Văn An', 'Trần Minh Khôi', 'Lê Thu Hà', 'Phạm Quốc Bảo', 'Đỗ Hải Yến', 'Vũ Đức Anh', 'Hoàng Mai Linh', 'Bùi Gia Huy']
const pts = [92, 100, 57, 62, 70, 70, 100, 100]
const bill = (id: number, room: string, kwh: number, m3: number, paid: boolean) => ({ id, room, month: '11/2026', kwh, m3, amount: billTotal(kwh, m3), paid })
export const seed = () => ({
  pwSet: false,
  students: [
    ...names.map((name, i) => ({ mssv: `2023${1000 + i}`, name, room: i < 6 ? `A${101 + (i >> 1)}` : '', points: pts[i], cancelled: false, oldRoom: '', reason: '', cancelDate: '' })),
    { mssv: '20200045', name: 'Nguyễn Văn Toàn', room: '', points: 20, cancelled: true, oldRoom: 'A103', reason: 'Vi phạm nghiêm trọng nhiều lần', cancelDate: '01/06/2026' },
  ],
  rooms: ['A101', 'A102', 'A103', 'A201', 'A202', 'A203'].map((id, i) => ({ id, building: 'A', floor: i < 3 ? 1 : 2, cap: 4, price: PRICE.room, status: 'Đang ở' })),
  requests: [
    { id: 1, mssv: '20231006', room: 'A201', type: 'new', status: 'pending' },
    { id: 2, mssv: '20231007', room: 'A202', type: 'new', status: 'pending' },
  ],
  bills: [bill(1, 'A101', 118, 22, false), bill(2, 'A102', 120, 20, true), bill(3, 'A103', 130, 25, false)],
  meters: ['A101', 'A102', 'A103', 'A201', 'A202', 'A203'].map((room, i) => ({ room, eOld: 1200 + i * 30, eNew: 1200 + i * 30, wOld: 80 + i * 5, wNew: 80 + i * 5 })),
  deposits: [0, 1, 2, 3, 4, 5].map(i => ({ mssv: `2023${1000 + i}`, amount: 1000000, date: '15/01/2026', status: 'Đã thu' })),
  repairs: [
    { id: 1, room: 'A101', title: 'Quạt trần không hoạt động', status: 'new', priority: 'Cao', date: '13/12/2026', by: '20231000', tech: '', note: '' },
    { id: 2, room: 'A103', title: 'Vòi nước rò rỉ', status: 'doing', priority: 'Trung bình', date: '15/12/2026', by: '20231004', tech: 'Lê Kỹ Thuật', note: 'Đã thay gioăng.' },
  ],
  violations: [{ id: 1, mssv: '20231002', content: 'Về muộn sau 23h', points: 5, date: '12/12/2026' }],
  notices: [{ id: 1, title: 'Lịch cắt điện bảo trì', body: 'Khu A mất điện 8h–10h ngày 25/12.', date: '18/12/2026' }],
  accounts: [
    { id: 1, name: 'Nguyễn Quản Lý', email: 'admin@ktx.edu.vn', role: 'admin', active: true, last: '18/12/2026' },
    { id: 2, name: 'Trần Kế Toán', email: 'ketoan@ktx.edu.vn', role: 'ketoan', active: true, last: '17/12/2026' },
    { id: 3, name: 'Lê Kỹ Thuật', email: 'kythuat@ktx.edu.vn', role: 'kythuat', active: true, last: '16/12/2026' },
    { id: 4, name: 'Phạm Bảo Vệ', email: 'baove@ktx.edu.vn', role: 'baove', active: false, last: '10/12/2026' },
  ],
  profiles: Object.fromEntries(Object.keys(ROLES).map(r => [r, { name: r === 'sv' ? 'Nguyễn Văn An' : 'Nguyễn Quản Lý', email: `${r}@ktx.edu.vn`, phone: '0987654321' }])),
})
export type State = ReturnType<typeof seed>

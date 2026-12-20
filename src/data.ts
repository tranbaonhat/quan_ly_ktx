export const ROLES = { sv: 'Sinh viên', admin: 'Ban quản lý', ketoan: 'Kế toán', kythuat: 'Nhân viên kỹ thuật', baove: 'Bảo vệ' }
const names = ['Nguyễn Văn An', 'Trần Minh Khôi', 'Lê Thu Hà', 'Phạm Quốc Bảo', 'Đỗ Hải Yến', 'Vũ Đức Anh', 'Hoàng Mai Linh', 'Bùi Gia Huy']
export const CURRENT_SV = '20231000'
export const seed = () => ({
  students: names.map((name, i) => ({ mssv: `2023${1000 + i}`, name, room: i < 6 ? `A${101 + (i >> 1)}` : '', points: 100 })),
  rooms: ['A101', 'A102', 'A103', 'A201', 'A202', 'A203'].map((id, i) => ({ id, floor: i < 3 ? 1 : 2, cap: 4, price: 850000 })),
  requests: [
    { id: 1, mssv: '20231006', room: 'A201', status: 'pending' },
    { id: 2, mssv: '20231007', room: 'A202', status: 'pending' },
  ],
  bills: [
    { id: 1, room: 'A101', month: '11/2026', amount: 785000, paid: false },
    { id: 2, room: 'A102', month: '11/2026', amount: 640000, paid: true },
    { id: 3, room: 'A103', month: '11/2026', amount: 912000, paid: false },
  ],
  repairs: [
    { id: 1, room: 'A101', title: 'Quạt trần kêu to', status: 'new' },
    { id: 2, room: 'A103', title: 'Vòi nước rò rỉ', status: 'doing' },
  ],
  violations: [{ id: 1, mssv: '20231002', content: 'Về muộn sau 23h', points: 5, date: '12/12/2026' }],
  notices: [{ id: 1, title: 'Lịch cắt điện bảo trì', body: 'Khu A mất điện 8h–10h ngày 25/12.', date: '18/12/2026' }],
})
export type State = ReturnType<typeof seed>

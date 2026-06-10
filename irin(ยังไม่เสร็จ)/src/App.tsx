import { useState } from 'react'  // [1] นำเข้า useState

export default function App() {
  // [2] ประกาศ state — ได้ค่า 2 ตัวจาก array
  //     status    = ค่าปัจจุบัน (อ่านได้)
  //     setStatus = ฟังก์ชันสำหรับเปลี่ยนค่า (เขียนได้)
  //     'available' = ค่าเริ่มต้น
  const [status, setStatus] = useState('available')

  return (
    <div>
      <p>สถานะ: {status}</p>  {/* [3] แสดงค่า */}

      {/* [4] กดปุ่มแล้วเรียก setter */}
      <button onClick={() => setStatus('borrowed')}>
        ยืมอุปกรณ์
      </button>
      <button onClick={() => setStatus('available')}>
        คืนอุปกรณ์
      </button>
    </div>
  )
}
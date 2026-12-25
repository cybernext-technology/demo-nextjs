import { Suspense } from 'react';
import { connection } from 'next/server';

/** Waits for a visit, so the time is the server's at that moment and not the build's. */
async function RenderedAt() {
  await connection();
  return new Date().toLocaleString('th-TH', { timeZone: 'Asia/Bangkok', dateStyle: 'long', timeStyle: 'medium' });
}

export default function Home() {
  return (
    <main>
      <h1>เว็บ Next.js นี้ Deploy จาก Git</h1>
      <p>หน้านี้เรนเดอร์บนเซิร์ฟเวอร์ (SSR) ด้วย Node.js ก่อนส่งมาถึงเบราว์เซอร์ของคุณ</p>
      <dl>
        <dt>เฟรมเวิร์ก</dt>
        <dd>Next.js</dd>
        <dt>เรนเดอร์เมื่อ</dt>
        <dd>
          <Suspense fallback="…">
            <RenderedAt />
          </Suspense>
        </dd>
      </dl>
    </main>
  );
}

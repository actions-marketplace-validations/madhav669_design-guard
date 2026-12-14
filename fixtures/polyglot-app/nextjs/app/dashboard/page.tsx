import Image from 'next/legacy/image';
import { cookies } from 'next/headers';

export default async function DashboardPage() {
  const cookieStore = cookies();
  const w = window.innerWidth;
  return (
    <main style={{ background: '#3b82f6' }}>
      <Image src="/hero.png" alt="Hero" width={400} height={200} />
      <p>Width: {w}, cookies: {String(Boolean(cookieStore))}</p>
    </main>
  );
}

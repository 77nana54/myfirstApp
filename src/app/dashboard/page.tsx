'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const router = useRouter();

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (!storedUser) {
      router.push('/login');
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    router.push('/login');
  };

  if (!user) return null;

  return (
    <div className="container hero-content">
      <h1>대시보드</h1>
      <p className="subtitle">반갑습니다, <span id="userName" style={{ color: 'var(--primary-color)', fontWeight: 700 }}>{user.name}</span>님!</p>
      
      <div style={{ marginTop: '2rem', padding: '1.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', textAlign: 'left' }}>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>계정 정보</p>
        <p style={{ marginTop: '0.5rem' }}><strong>이메일:</strong> {user.email}</p>
      </div>

      <button onClick={handleLogout} className="btn btn-secondary" style={{ marginTop: '2rem' }}>
        로그아웃
      </button>
    </div>
  );
}

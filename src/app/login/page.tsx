'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // For simplicity in this demo, we'll just save the user name to localStorage
        // In a real app, you'd use cookies/JWT/NextAuth.js
        localStorage.setItem('currentUser', JSON.stringify(data.user));
        router.push('/dashboard');
      } else {
        setError(data.error || '로그인 중 오류가 발생했습니다.');
      }
    } catch (err) {
      setError('서버와 통신 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>다시 오신 것을 환영합니다</h1>
      <p className="subtitle">계정에 로그인하여 대시보드에 접속하세요.</p>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email">이메일 주소</label>
          <input
            id="email"
            type="email"
            placeholder="example@mail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">비밀번호</label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {error && <p className="error-message">{error}</p>}

        <button type="submit" className="btn" disabled={loading}>
          {loading ? '로그인 중...' : '계속하기'}
        </button>
      </form>

      <div className="footer-link">
        계정이 없으신가요?
        <Link href="/signup">회원가입</Link>
      </div>
    </div>
  );
}

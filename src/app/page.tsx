import Link from 'next/link';

export default function Home() {
  return (
    <div className="container hero-content">
      <h1>환영합니다</h1>
      <p className="subtitle">Prisma와 Next.js로 새롭게 태어난 모던 인증 시스템입니다.</p>
      
      <div className="btn-group">
        <Link href="/login" className="btn">
          로그인
        </Link>
        <Link href="/signup" className="btn btn-secondary">
          회원가입
        </Link>
      </div>
    </div>
  );
}

import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(request: Request) {
  try {
    const { name, email, password, agreedToTerms } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: '이메일과 비밀번호는 필수입니다.' }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json({ error: '이미 존재하는 이메일입니다.' }, { status: 400 });
    }

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password, // In a real app, hash the password!
        agreedToTerms,
      },
    });

    return NextResponse.json({ message: '회원가입 성공', user: { id: user.id, name: user.name, email: user.email } });
  } catch (error) {
    console.error('Signup error:', error);
    return NextResponse.json({ error: '회원가입 중 서버 오류가 발생했습니다.' }, { status: 500 });
  }
}

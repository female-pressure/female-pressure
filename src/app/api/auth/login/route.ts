'use server';

import { NextResponse, NextRequest } from 'next/server';
import { login } from '@/db/models/authModel';

export async function POST(req: NextRequest) {
  try {
    const data: { email: string; password: string } = await req.json();
    const result = await login(data.email, data.password);

    if (result && result.length === 1) {
      const user = result[0];
      return Response.json({ user });
    } else {
      return NextResponse.json(
        { error: 'user / password combo does not exist' },
        { status: 401 }
      );
    }
  } catch (error) {
    throw error;
  }
}

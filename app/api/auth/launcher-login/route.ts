import { NextResponse } from 'next/server';
import { launcherAuth, launcherProfile, validHardwareId } from '@/lib/launcher-access';

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === 'string' ? body.email.trim() : '';
  const password = body?.password;
  if (!email || email.length > 320 || typeof password !== 'string' || !password
      || password.length > 1024 || !validHardwareId(body?.hwid)) {
    return NextResponse.json({ error: 'Проверьте email, пароль и идентификатор устройства' }, { status: 400 });
  }

  try {
    const { data, error } = await launcherAuth().auth.signInWithPassword({ email, password });
    if (error || !data.user || !data.session) {
      return NextResponse.json({ error: 'Вход не выполнен. Проверьте данные или повторите позже.' },
        { status: error?.status === 429 ? 429 : 401 });
    }
    const access = await launcherProfile(data.user.id, body.hwid, true);
    if ('error' in access) return NextResponse.json({ error: access.error }, { status: access.status });
    return NextResponse.json({ success: true, ...access, accessToken: data.session.access_token }, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch {
    return NextResponse.json({ error: 'Ошибка проверки доступа' }, { status: 503 });
  }
}

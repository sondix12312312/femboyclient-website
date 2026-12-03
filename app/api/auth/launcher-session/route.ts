import { NextResponse } from 'next/server';
import { launcherAuth, launcherProfile, validHardwareId } from '@/lib/launcher-access';

export async function POST(request: Request) {
  const token = request.headers.get('authorization')?.match(/^Bearer (\S+)$/i)?.[1];
  if (!token || token.length > 8192) {
    return NextResponse.json({ error: 'Войдите в аккаунт снова' }, { status: 401 });
  }
  const body = await request.json().catch(() => null);
  if (!validHardwareId(body?.hwid)) {
    return NextResponse.json({ error: 'Неверный идентификатор устройства' }, { status: 400 });
  }
  try {
    const { data: { user }, error } = await launcherAuth().auth.getUser(token);
    if (error || !user) return NextResponse.json({ error: 'Войдите в аккаунт снова' }, { status: 401 });
    const access = await launcherProfile(user.id, body.hwid, false);
    if ('error' in access) return NextResponse.json({ error: access.error }, { status: access.status });
    return NextResponse.json({ success: true, ...access }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json({ error: 'Ошибка проверки доступа' }, { status: 503 });
  }
}

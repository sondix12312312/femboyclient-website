import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import path from 'node:path';
import { Readable } from 'node:stream';
import { launcherSubscription } from '@/lib/launcher-access';
import { createClient } from '@/lib/supabase/server';

export const runtime = 'nodejs';

const privateHeaders = { 'Cache-Control': 'private, no-store' };
const productionRelease = 'https://github.com/sondix12312312/femboyclient-website/releases/download/launcher-v1.0.4/FemboyClient.exe';

function error(message: string, status: number) {
  return Response.json({ error: message }, { status, headers: privateHeaders });
}

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return error('Сначала войдите в аккаунт', 401);
    const { data: profile, error: profileError } = await supabase.from('profiles').select('premium_until')
      .eq('id', user.id).maybeSingle();
    if (profileError) throw profileError;
    if (!profile || !(await launcherSubscription(user.id, profile.premium_until)).active) {
      return error('Нужна активная подписка', 403);
    }

    const configuredFile = process.env.LAUNCHER_DOWNLOAD_FILE;
    const releaseUrl = process.env.LAUNCHER_DOWNLOAD_URL
      || (!configuredFile && process.env.NODE_ENV === 'production' ? productionRelease : '');
    if (releaseUrl) {
      const url = new URL(releaseUrl);
      if (url.protocol !== 'https:' || url.username || url.password) {
        return error('Неверный HTTPS-адрес релиза', 503);
      }
      return new Response(null, { status: 302, headers: { ...privateHeaders, Location: url.href } });
    }

    const file = configuredFile || (process.env.NODE_ENV === 'development'
      ? path.resolve(process.cwd(), '..', 'launcher', 'release', 'FemboyClient.exe') : '');
    if (!file) return error('Релиз лаунчера ещё не опубликован', 503);
    const info = await stat(/* turbopackIgnore: true */ file).catch(() => null);
    const maxBytes = Number(process.env.LAUNCHER_MAX_BYTES || 100_000_000);
    if (!Number.isSafeInteger(maxBytes) || maxBytes <= 0 || !info?.isFile()
        || info.size < 1 || info.size > maxBytes) {
      return error('Релиз лаунчера недоступен или превышает лимит', 503);
    }
    const stream = Readable.toWeb(createReadStream(/* turbopackIgnore: true */ file)) as ReadableStream<Uint8Array>;
    return new Response(stream, { headers: {
      ...privateHeaders,
      'Content-Type': 'application/octet-stream',
      'Content-Disposition': 'attachment; filename="FemboyClient.exe"',
      'Content-Length': String(info.size),
      'X-Content-Type-Options': 'nosniff',
    } });
  } catch {
    return error('Не удалось проверить доступ к релизу', 503);
  }
}

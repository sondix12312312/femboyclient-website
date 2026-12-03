import { createClient } from '@supabase/supabase-js';

function supabase(key: string) {
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function launcherAuth() {
  return supabase(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
}

export function validHardwareId(value: unknown): value is string {
  return typeof value === 'string' && /^[a-f0-9]{64}$/i.test(value);
}

export async function launcherSubscription(userId: string, premiumUntil: string | null) {
  const database = supabase(process.env.SUPABASE_SERVICE_ROLE_KEY!);
  const { data, error } = await database.from('licenses').select('duration_days')
    .eq('used_by', userId).eq('is_used', true);
  if (error) throw error;
  const isLifetime = data.some(({ duration_days }) => duration_days === -1);
  const expires = premiumUntil === null ? NaN : Date.parse(premiumUntil);
  return {
    isLifetime,
    active: isLifetime || (data.length > 0 && Number.isFinite(expires) && expires > Date.now()),
  };
}

export async function launcherProfile(userId: string, hwid: string, bind: boolean) {
  const database = supabase(process.env.SUPABASE_SERVICE_ROLE_KEY!);
  const { data: profile, error } = await database.from('profiles').select('uid, username, premium_until, hwid')
    .eq('id', userId).maybeSingle();
  if (error) throw error;
  if (!profile) return { error: 'Профиль не найден', status: 404 } as const;
  const subscription = await launcherSubscription(userId, profile.premium_until);
  if (!subscription.active) return { error: 'Нужна активная подписка', status: 403 } as const;
  if (!profile.hwid && bind) {
    const update = database.from('profiles').update({ hwid, hwid_updated_at: new Date().toISOString() }).eq('id', userId);
    const { data: bound, error: bindError } = await (profile.hwid === null ? update.is('hwid', null) : update.eq('hwid', ''))
      .select('hwid').maybeSingle();
    if (bindError) throw bindError;
    if (!bound) return { error: 'Привязка устройства изменилась. Войдите снова.', status: 409 } as const;
  } else if (profile.hwid !== hwid) {
    return { error: 'Аккаунт привязан к другому ПК', status: 403 } as const;
  }
  return {
    user: {
      uid: profile.uid,
      username: profile.username,
      premium_until: profile.premium_until,
      is_lifetime: subscription.isLifetime,
    },
  };
}

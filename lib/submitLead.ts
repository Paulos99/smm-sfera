import leadMail from '@/data/lead-mail.json';

/** Yandex Cloud API Gateway → Cloud Function smmsfera-form → Yandex Cloud Postbox (РФ). */
export const LEAD_ENDPOINT = 'https://d5d4c4eoph141fpvt9ds.sive1a5y.apigw.yandexcloud.net/lead';

export function officialContactEmail(): string {
  return String(leadMail.official || 'smmsfera2026@mail.ru').trim();
}

/** Leads are sent to Yandex Cloud (РФ) via LEAD_ENDPOINT; recipient is set on the backend. */
export async function submitLead(payload: {
  name: string;
  phone: string;
  company?: string;
  username?: string;
  message?: string;
  honey?: string;
}): Promise<{ ok: boolean; error?: string }> {
  // Honeypot filled → bot: pretend success, send nothing.
  if (payload.honey && payload.honey.trim()) return { ok: true };

  try {
    const res = await fetch(LEAD_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name,
        phone: payload.phone,
        company: payload.company || '',
        username: payload.username || '',
        message: payload.message || '',
        consent: true,
        _honey: '',
      }),
    });
    const data = (await res.json().catch(() => ({}))) as { ok?: boolean | string };
    if (res.ok && (data.ok === true || data.ok === 'true')) return { ok: true };
    if (res.status === 429) {
      return { ok: false, error: 'Слишком много попыток. Подождите 10–15 минут и отправьте ещё раз.' };
    }
    return { ok: false, error: 'Не удалось отправить заявку' };
  } catch {
    return { ok: false, error: 'Не удалось отправить заявку. Проверьте интернет и попробуйте снова.' };
  }
}

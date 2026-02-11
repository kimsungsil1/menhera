export type LeadPayload = {
  email: string;
  resultType: string;
  createdAt: string;
};

export async function saveLeadToSupabase(_payload: LeadPayload) {
  // TODO: Supabase 연동 시 구현
  return { ok: false, reason: 'not_implemented' as const };
}

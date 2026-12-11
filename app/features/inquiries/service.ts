export type InquiryInput = {
  name: string;
  email: string;
  phone?: string;
  message: string;
  propertySlug?: string;
  intent?: string;
};

/** Preview only. Connect this adapter to a protected server action / Supabase Edge Function. */
export async function submitInquiry(
  _input: InquiryInput,
): Promise<{ ok: true }> {
  return { ok: true };
}

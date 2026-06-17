import { supabase } from "@/lib/supabase";

const LEAD_FILES_BUCKET = "lead-files";

export function isProbablyPublicUrl(value: string) {
  return /^https?:\/\//i.test(value);
}

export async function createSignedFileUrl(
  path: string,
  expiresInSeconds = 3600,
): Promise<string | null> {
  if (!supabase || !path || isProbablyPublicUrl(path)) {
    return null;
  }

  const { data, error } = await supabase.storage
    .from(LEAD_FILES_BUCKET)
    .createSignedUrl(path, expiresInSeconds);

  if (error) {
    return null;
  }

  return data.signedUrl;
}

export async function getDisplayFileHref(value: string) {
  if (!value) return null;
  if (isProbablyPublicUrl(value)) return value;
  return createSignedFileUrl(value);
}

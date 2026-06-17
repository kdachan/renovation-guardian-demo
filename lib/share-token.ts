export function generateShareToken() {
  const bytes = new Uint8Array(32);

  if (globalThis.crypto?.getRandomValues) {
    globalThis.crypto.getRandomValues(bytes);
    return Array.from(bytes)
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }

  const fallbackSeed = `${globalThis.crypto?.randomUUID?.() ?? ""}-${Date.now()}-${Math.random()}`;
  return fallbackSeed.replace(/[^a-zA-Z0-9]/g, "");
}

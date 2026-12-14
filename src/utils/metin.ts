// API yapılışı tek parça metin verir; adımlara böleriz
export function adimlaraBol(yapilis: string): string[] {
  const satirlar = yapilis
    .split(/\r?\n/)
    .map((satir) => satir.trim())
    .filter((satir) => satir.length > 0 && !/^(step\s*)?\d+\.?$/i.test(satir));

  if (satirlar.length > 1) return satirlar.map((s) => s.replace(/^(step\s*)?\d+[.)]\s*/i, ''));

  // Tek satırsa cümlelere böl
  return yapilis
    .split(/(?<=[.!?])\s+/)
    .map((cumle) => cumle.trim())
    .filter((cumle) => cumle.length > 0);
}

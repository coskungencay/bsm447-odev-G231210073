// Konu K17 · Ücretsiz Oyunlar · varyant b: MMORPG
const KATEGORI = 'mmorpg';
export const API_ADRESI = `https://www.freetogame.com/api/games?category=${KATEGORI}`;

// "PC (Windows)", "Web Browser" ya da ikisi birden → rozet adları
export function platformlar(platform) {
  const liste = [];
  if (platform.includes('PC')) liste.push('PC');
  if (platform.includes('Browser')) liste.push('Tarayıcı');
  return liste;
}

// "2026-04-29" → "2026"
export function yil(tarih) {
  return tarih.slice(0, 4);
}

// "2026-04-29" → "29.04.2026"
export function tarihYaz(tarih) {
  return tarih.split('-').reverse().join('.');
}

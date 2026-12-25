// Ganti placeholder dengan aset final: simpan PNG transparan di
// public/assets/characters/ lalu isi path-nya di sini. null = placeholder.
export type CharacterId = 'sherloco' | 'holmes' | 'A' | 'B' | 'C';

export const characterImages: Record<CharacterId, string | null> = {
  sherloco: null, // contoh: 'assets/characters/sherloco.png'
  holmes: null,
  A: null,
  B: null,
  C: null,
};

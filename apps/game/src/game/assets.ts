// Ganti placeholder cukup dengan menaruh PNG transparan di src/assets/characters/:
// sherloco.png, holmes.png, a.png, b.png, c.png. Tidak perlu ubah kode.
export type CharacterId = 'sherloco' | 'holmes' | 'A' | 'B' | 'C';

const files = import.meta.glob<string>('../assets/characters/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
});

const find = (id: CharacterId) => files[`../assets/characters/${id.toLowerCase()}.png`] ?? null;

export const characterImages: Record<CharacterId, string | null> = {
  sherloco: find('sherloco'),
  holmes: find('holmes'),
  A: find('A'),
  B: find('B'),
  C: find('C'),
};

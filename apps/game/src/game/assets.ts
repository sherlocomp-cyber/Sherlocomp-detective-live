// Ganti placeholder cukup dengan menaruh PNG transparan di src/assets/characters/:
// sherloco.png, holmes.png, a.png, b.png, c.png. Tidak perlu ubah kode.
export type CharacterId = 'sherloco' | 'holmes' | 'A' | 'B' | 'C';

const files = import.meta.glob<string>('../assets/characters/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
});

const find = (id: CharacterId) => files[`../assets/characters/${id.toLowerCase()}.png`] ?? null;

// Pose saat bicara (opsional): <nama>-talk.png
export const talkImages = {
  sherloco: files['../assets/characters/sherloco-talk.png'] ?? null,
  holmes: files['../assets/characters/holmes-talk.png'] ?? null,
};

export const characterImages: Record<CharacterId, string | null> = {
  sherloco: find('sherloco'),
  holmes: find('holmes'),
  A: find('A'),
  B: find('B'),
  C: find('C'),
};

// Gambar pendukung; bila file tidak ada, gambar vektor lama yang dipakai.
const scene = import.meta.glob<string>('../assets/scene/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
});

export const sceneImages = {
  logo: scene['../assets/scene/logo.png'] ?? null,
  cat: scene['../assets/scene/cat.png'] ?? null,
  hq: scene['../assets/scene/hq.png'] ?? null,
};

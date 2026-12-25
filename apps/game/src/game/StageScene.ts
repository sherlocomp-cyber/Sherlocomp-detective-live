import Phaser from 'phaser';
import { caseData } from '../case';
import type { Speaker, View } from '../../../../server/session';
import { store } from '../state/store';
import { Actor } from './Actor';
import { characterImages, sceneImages, talkImages, type CharacterId } from './assets';
import { areas, HEIGHT, WIDTH } from './layout';

const BODY = 'Fredoka';
const TYPE = '"Special Elite"';
const PHASE_LABEL: Record<View['phase'], string> = {
  lobby: 'Lobi', registration: 'Pendaftaran', introduction: 'Pengenalan', investigation: 'Cari bukti',
  interrogation: 'Interogasi', analysis: 'Analisis', deduction: 'Deduksi', voting: 'Voting',
  reveal: 'Pengungkapan', ranking: 'Peringkat', end: 'Selesai',
};
const CREAM = '#fff4dc';
const AMBER = '#ffbf47';
const INK = '#1b1420';

// Posisi kartu bukti pada papan (relatif terhadap area evidence).
const CARDS = [
  { x: 210, y: 180, angle: -3 },
  { x: 540, y: 165, angle: 2 },
  { x: 870, y: 185, angle: -2 },
  { x: 375, y: 355, angle: 3 },
  { x: 705, y: 360, angle: -3 },
];

export class StageScene extends Phaser.Scene {
  private actors = {} as Record<Speaker, Actor>;
  private cards: Phaser.GameObjects.Container[] = [];
  private cardOpen: boolean[] = [];
  private strings!: Phaser.GameObjects.Graphics;
  private highlight!: Phaser.GameObjects.Graphics;
  private bubble!: Phaser.GameObjects.Text;
  private tail!: Phaser.GameObjects.Graphics;
  private chat!: Phaser.GameObjects.Container;
  private board!: Phaser.GameObjects.Container;
  private progress!: Phaser.GameObjects.Text;
  private countdown!: Phaser.GameObjects.Text;
  private votes: Phaser.GameObjects.Text[] = [];
  // Tween fokus dikelola terpisah agar animasi idle Actor tidak ikut dihentikan.
  private focusTweens: Partial<Record<CharacterId, Phaser.Tweens.Tween>> = {};
  private focusScaleTargets: Partial<Record<CharacterId, number>> = {};
  private cat!: Phaser.GameObjects.Container;
  private shown = { evidence: 0, speech: 0, cat: 0 };

  constructor() {
    super('stage');
  }

  preload() {
    for (const [id, url] of Object.entries(characterImages)) {
      if (url) this.load.image(id, url);
    }
    for (const [id, url] of Object.entries(talkImages)) {
      if (url) this.load.image(`${id}-talk`, url);
    }
    for (const [key, url] of Object.entries(sceneImages)) {
      if (url) this.load.image(key, url);
    }
  }

  create() {
    this.shown = { evidence: 0, speech: 0, cat: store.get().catSeq };
    this.cardOpen = [];
    this.drawBackground();
    this.buildHeader();
    this.buildEvidence();
    this.buildStage();
    this.buildPanels();
    this.buildCat();
    const unsubscribe = store.subscribe(() => this.sync(store.get()));
    this.events.once(Phaser.Scenes.Events.DESTROY, unsubscribe);
    this.sync(store.get());
  }

  private text(x: number, y: number, value: string, size: number, color = CREAM, font = BODY) {
    return this.add.text(x, y, value, {
      fontFamily: font,
      fontSize: `${size}px`,
      color,
      fontStyle: font === BODY ? '600' : 'normal',
    });
  }

  private drawBackground() {
    const g = this.add.graphics();
    g.fillStyle(0x161a33).fillRect(0, 0, WIDTH, HEIGHT);
    const { y, h } = areas.stage;
    if (this.textures.exists('hq')) {
      // cover: isi penuh area panggung, sisanya dipotong oleh mask ukuran frame
      const source = this.textures.get('hq').getSourceImage();
      const cropH = Math.min(source.height, (source.width * h) / WIDTH);
      const cropY = (source.height - cropH) / 2;
      const scale = WIDTH / source.width;
      this.add.image(0, y - cropY * scale, 'hq').setOrigin(0).setScale(scale).setCrop(0, cropY, source.width, cropH);
      g.destroy();
      this.add.rectangle(0, y, WIDTH, h, 0x0b0d22, 0.25).setOrigin(0);
      return;
    }
    // Detective HQ: dinding bergaris, jendela malam, rak buku, meja, lampu
    g.fillStyle(0x3b2a3f).fillRect(0, y, WIDTH, h);
    g.fillStyle(0x45304a);
    for (let x = 0; x < WIDTH; x += 90) g.fillRect(x, y, 40, h);
    g.fillStyle(0x0d1b3d).fillRoundedRect(390, y + 150, 300, 220, { tl: 140, tr: 140, bl: 0, br: 0 });
    g.fillStyle(0xfff1b8).fillCircle(610, y + 215, 30);
    g.lineStyle(10, 0x7a4b2a).strokeRoundedRect(390, y + 150, 300, 220, { tl: 140, tr: 140, bl: 0, br: 0 });
    g.lineBetween(540, y + 150, 540, y + 370);
    const books = [0xb5483b, 0x3f7f6b, 0xd69b3c, 0x4b5fa0];
    for (const shelfX of [20, 900]) {
      for (const shelfY of [y + 190, y + 290]) {
        for (let i = 0; i < 6; i++) g.fillStyle(books[(i + shelfY) % 4]).fillRect(shelfX + i * 27, shelfY - 62 + (i % 2) * 8, 22, 62 - (i % 2) * 8);
        g.fillStyle(0x7a4b2a).fillRect(shelfX - 8, shelfY, 178, 12);
      }
    }
    g.fillStyle(0x6b3f24).fillRect(0, y + h - 62, WIDTH, 62);
    g.fillStyle(0x8a5432).fillRect(0, y + h - 62, WIDTH, 14);
  }

  private buildHeader() {
    const { h } = areas.header;
    this.add.rectangle(0, 0, WIDTH, h, 0x0e1026).setOrigin(0);
    const hasLogo = this.textures.exists('logo');
    if (hasLogo) {
      const logo = this.add.image(100, h / 2, 'logo');
      logo.setScale((h - 10) / logo.height);
    }
    this.text(hasLogo ? 200 : 40, 22, 'SHERLOCOMP', 58, AMBER);
    this.text(hasLogo ? 200 : 40, 102, `KASUS #${String(caseData.episode).padStart(3, '0')}  ${caseData.title}`, 36, CREAM, TYPE);
    this.add.rectangle(920, 58, 230, 64, 0xc62f3a).setStrokeStyle(5, 0xfff4dc);
    const dot = this.add.circle(840, 58, 13, 0xfff4dc);
    this.tweens.add({ targets: dot, alpha: 0.2, duration: 600, yoyo: true, repeat: -1 });
    this.text(938, 58, 'LIVE', 40).setOrigin(0.5);
  }

  private buildEvidence() {
    const { y, h } = areas.evidence;
    const g = this.add.graphics();
    g.fillStyle(0x7a4b2a).fillRect(0, y, WIDTH, h);
    g.fillStyle(0xc89b63).fillRoundedRect(20, y + 18, WIDTH - 40, h - 36, 18);
    this.text(WIDTH / 2, y + 52, 'PAPAN BUKTI', 40, INK, TYPE).setOrigin(0.5);
    this.progress = this.text(WIDTH - 50, y + 52, '', 28, INK).setOrigin(1, 0.5);
    this.countdown = this.text(50, y + 52, '', 32, '#7a2630').setOrigin(0, 0.5);
    this.strings = this.add.graphics().setDepth(2);
    this.cards = CARDS.map((card) => this.add.container(card.x, y + card.y).setAngle(card.angle).setDepth(1));
  }

  private fillCard(index: number, open: boolean) {
    const card = this.cards[index];
    card.removeAll(true);
    const paper = this.add.rectangle(0, 0, 270, 140, open ? 0xfff4dc : 0x9a7347).setStrokeStyle(5, 0x1b1420);
    const pin = this.add.circle(0, -68, 12, open ? 0xc62f3a : 0x4a3526).setStrokeStyle(3, 0x1b1420);
    const title = open ? caseData.evidence[index].title : '?';
    const label = this.text(0, open ? -20 : 8, title, open ? 28 : 76, open ? INK : CREAM, TYPE)
      .setOrigin(0.5)
      .setAlign('center')
      .setWordWrapWidth(240);
    card.add([paper, pin, label]);
    if (!open) return;
    const note = this.text(0, 38, caseData.evidence[index].short, 22, '#7a2630')
      .setOrigin(0.5)
      .setAlign('center')
      .setWordWrapWidth(250);
    card.add(note);
  }

  private buildStage() {
    const floor = areas.stage.y + areas.stage.h - 8;
    this.highlight = this.add.graphics();
    this.actors.sherloco = new Actor(this, 142, floor, 'sherloco', 1.05);
    this.actors.holmes = new Actor(this, 938, floor, 'holmes', 1.05);
    caseData.suspects.forEach((suspect, i) => {
      const x = 362 + i * 178;
      this.actors[suspect.id] = new Actor(this, x, floor - 48, suspect.id as CharacterId, 0.62);
      this.text(x, floor - 24, `${suspect.id} · ${suspect.name}`, 28)
        .setOrigin(0.5)
        .setBackgroundColor(INK)
        .setPadding(12, 3, 12, 5);
      this.votes.push(this.text(x, floor - 290, '', 28, INK).setOrigin(0.5).setBackgroundColor(AMBER).setPadding(10, 2));
    });
    this.bubble = this.text(WIDTH / 2, areas.stage.y + 14, '', 32, INK)
      .setOrigin(0.5, 0)
      .setAlign('center')
      .setWordWrapWidth(820)
      .setBackgroundColor(CREAM)
      .setPadding(24, 10, 24, 14)
      .setDepth(3);
    this.tail = this.add.graphics().setDepth(3);
  }

  private buildPanels() {
    const { chat, leaderboard, commands } = areas;
    const g = this.add.graphics();
    g.fillStyle(0x1f2447).fillRect(0, chat.y, WIDTH, chat.h);
    g.fillStyle(0x161a33).fillRect(0, leaderboard.y, WIDTH, leaderboard.h);
    g.fillStyle(0xffbf47).fillRect(0, commands.y, WIDTH, commands.h);
    this.text(40, chat.y + 14, 'AKTIVITAS PENYELIDIKAN', 32, AMBER);
    this.text(40, leaderboard.y + 12, 'TOP DETECTIVES', 32, AMBER);
    this.chat = this.add.container(0, chat.y + 70);
    this.board = this.add.container(0, leaderboard.y + 62);
    this.text(WIDTH / 2, commands.y + 46, 'Ketik MULAI untuk bergabung', 44, INK).setOrigin(0.5);
    this.text(WIDTH / 2, commands.y + 108, '1 TKP · 2-4 Interogasi · 5 Analisis · A/B/C Pilih · BANTU', 32, INK).setOrigin(0.5);
  }

  private buildCat() {
    const label = this.text(0, 90, 'Petunjuk baru!', 30, INK).setOrigin(0.5).setBackgroundColor(CREAM).setPadding(12, 4);
    this.cat = this.add.container(WIDTH + 160, areas.evidence.y + 340, [label]).setDepth(5);
    if (this.textures.exists('cat')) {
      const image = this.add.image(0, -30, 'cat');
      image.setScale(210 / image.height);
      this.cat.addAt(image, 0);
      return;
    }
    const g = this.add.graphics();
    g.fillStyle(0xf39c3d).lineStyle(6, 0x1b1420);
    g.fillTriangle(-58, -20, -50, -78, -12, -46).strokeTriangle(-58, -20, -50, -78, -12, -46);
    g.fillTriangle(58, -20, 50, -78, 12, -46).strokeTriangle(58, -20, 50, -78, 12, -46);
    g.fillCircle(0, 0, 60).strokeCircle(0, 0, 60);
    g.fillStyle(0x1b1420).fillCircle(-22, -8, 9).fillCircle(22, -8, 9).fillTriangle(-9, 10, 9, 10, 0, 20);
    this.cat.addAt(g, 0);
  }

  update() {
    const { endsAt } = store.get();
    const value = endsAt === null ? '' : `Sisa ${clock(endsAt - Date.now())}`;
    if (this.countdown.text !== value) this.countdown.setText(value);
  }

  private sync(state: View) {
    // papan bukti
    CARDS.forEach((_, i) => {
      const open = i < state.evidenceOpen;
      const isNew = open && i >= this.shown.evidence;
      // gambar ulang kartu hanya bila statusnya berubah (hemat beban render)
      if (this.cardOpen[i] !== open) this.fillCard(i, open);
      this.cardOpen[i] = open;
      if (isNew) this.tweens.add({ targets: this.cards[i], scale: { from: 1.45, to: 1 }, duration: 420, ease: 'Back.easeOut' });
    });
    this.shown.evidence = state.evidenceOpen;
    this.progress.setText(`${PHASE_LABEL[state.phase]} · Bukti ${state.evidenceOpen}/${caseData.evidence.length}`);

    this.strings.clear().lineStyle(6, 0xc62f3a);
    if (state.linked) {
      for (let i = 1; i < state.evidenceOpen; i++) {
        this.strings.lineBetween(this.cards[i - 1].x, this.cards[i - 1].y - 68, this.cards[i].x, this.cards[i].y - 68);
      }
    }

    // bicara
    if (state.speech.seq !== this.shown.speech) {
      this.shown.speech = state.speech.seq;
      const { who, text } = state.speech;
      const suspect = caseData.suspects.find((s) => s.id === who);
      const name = suspect?.name ?? (who === 'sherloco' ? 'Sherloco' : 'Holmes Assistant');
      this.bubble.setText(`${name}: ${text}`);
      Object.values(this.actors).forEach((actor) => actor.hush());
      this.actors[who].talk(Math.min(4500, 900 + text.length * 40));

      // ekor balon menunjuk ke pembicara
      const half = this.bubble.width / 2 - 45;
      const x = Phaser.Math.Clamp(this.actors[who].x, WIDTH / 2 - half, WIDTH / 2 + half);
      const bottom = this.bubble.y + this.bubble.height - 1;
      this.tail.clear().fillStyle(0xfff4dc).fillTriangle(x - 22, bottom, x + 22, bottom, x, bottom + 30);
    }

    // tersangka yang diinterogasi maju sedikit; hindari membuat tween baru pada setiap sync.
    caseData.suspects.forEach((s) => {
      const scale = state.focus === s.id ? 0.72 : 0.62;
      if (this.focusScaleTargets[s.id] !== scale) {
        this.focusTweens[s.id]?.stop();
        this.focusScaleTargets[s.id] = scale;
        this.focusTweens[s.id] = this.tweens.add({
          targets: this.actors[s.id], scale, duration: 250, ease: 'Back.easeOut',
        });
      }
    });

    this.highlight.clear();
    if (state.focus) {
      const actor = this.actors[state.focus];
      this.highlight.fillStyle(0xffbf47, 0.35).fillEllipse(actor.x, areas.stage.y + areas.stage.h - 150, 170, 260);
    }

    const counts = state.votes;
    caseData.suspects.forEach((s, i) => this.votes[i].setText(`${counts[s.id]} suara`).setVisible(counts[s.id] > 0));

    // aktivitas chat
    this.chat.removeAll(true);
    state.feed.forEach((item, i) => {
      const y = i * 62;
      const message = `${clip(item.name, 16)}: ${clip(item.text, 26)}`;
      this.chat.add(this.text(40, y, message, 34, item.ok ? CREAM : '#8b90b5'));
      this.chat.add(this.text(1040, y, item.note, 30, item.ok ? AMBER : '#8b90b5').setOrigin(1, 0));
    });
    if (state.feed.length === 0) this.chat.add(this.text(40, 0, 'Menunggu komentar detektif...', 32, '#8b90b5'));

    // leaderboard
    this.board.removeAll(true);
    state.top.forEach((player, i) => {
      const y = i * 52;
      this.board.add(this.text(40, y, `${i + 1}. ${clip(player.name, 22)}`, 34, i === 0 ? AMBER : CREAM));
      this.board.add(this.text(1040, y, `${player.xp} XP`, 34).setOrigin(1, 0));
    });
    if (state.players === 0) this.board.add(this.text(40, 0, 'Belum ada detektif terdaftar.', 32, '#8b90b5'));

    // SherloCat
    if (state.catSeq > this.shown.cat) {
      this.tweens.killTweensOf(this.cat);
      this.cat.x = WIDTH + 160;
      this.tweens.add({ targets: this.cat, x: WIDTH - 140, duration: 400, ease: 'Back.easeOut', yoyo: true, hold: 1200 });
    }
    this.shown.cat = state.catSeq;
  }
}

const clock = (ms: number) => {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
};

const clip = (value: string, max: number) => (value.length > max ? `${value.slice(0, max - 1)}…` : value);

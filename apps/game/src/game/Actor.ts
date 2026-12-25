import Phaser from 'phaser';
import type { CharacterId } from './assets';

const INK = 0x1b1420;
interface Look { skin: number; coat: number; hair: number; hat?: 'deerstalker' | 'cap'; longHair?: boolean; glasses?: boolean; }
const LOOKS: Record<CharacterId, Look> = {
  sherloco: { skin: 0xf2c29b, coat: 0xa8753f, hair: 0x4a2f1d, hat: 'deerstalker' },
  holmes: { skin: 0xf0bd98, coat: 0x2f6f73, hair: 0x6b2737, longHair: true },
  A: { skin: 0xc98d65, coat: 0x34495e, hair: 0x1f1a17, hat: 'cap' },
  B: { skin: 0xf4cba8, coat: 0x8e5a9e, hair: 0x2b2230, longHair: true, glasses: true },
  C: { skin: 0xdca27a, coat: 0x5d7a3a, hair: 0x8b8580, glasses: true },
};

export class Actor extends Phaser.GameObjects.Container {
  private eyes: Phaser.GameObjects.Ellipse[] = [];
  private mouth?: Phaser.GameObjects.Graphics;
  private talkTimer?: Phaser.Time.TimerEvent;
  private image?: Phaser.GameObjects.Image;
  private bounce?: Phaser.Tweens.Tween;
  private rest?: Phaser.Time.TimerEvent;
  private blinkTimer?: Phaser.Time.TimerEvent;
  private idleTween?: Phaser.Tweens.Tween;
  private talkIndex = 0;
  private readonly id: CharacterId;

  constructor(scene: Phaser.Scene, x: number, y: number, id: CharacterId, scale: number) {
    super(scene, x, y);
    this.id = id;
    if (scene.textures.exists(id)) {
      const image = scene.add.image(0, 0, id).setOrigin(0.5, 1);
      image.setScale(360 / image.height);
      this.image = image;
      this.add(image);
    } else {
      this.drawPlaceholder(LOOKS[id]);
      this.blink();
    }
    this.setScale(scale);
    scene.add.existing(this);
    this.idleTween = scene.tweens.add({
      targets: this, y: y - 7, duration: 1450, yoyo: true, repeat: -1, ease: 'Sine.easeInOut',
    });
    this.once(Phaser.GameObjects.Events.DESTROY, this.dispose, this);
  }

  private drawPlaceholder(look: Look) {
    const g = this.scene.add.graphics();
    g.lineStyle(7, INK);
    if (look.longHair) {
      g.fillStyle(look.hair).fillRoundedRect(-92, -330, 184, 190, 70);
      g.strokeRoundedRect(-92, -330, 184, 190, 70);
    }
    g.fillStyle(look.coat).fillRoundedRect(-105, -170, 210, 170, { tl: 70, tr: 70, bl: 8, br: 8 });
    g.strokeRoundedRect(-105, -170, 210, 170, { tl: 70, tr: 70, bl: 8, br: 8 });
    g.fillStyle(0xfff4dc).fillTriangle(-32, -166, 32, -166, 0, -100);
    g.lineBetween(0, -100, 0, 0);
    g.fillStyle(look.skin).fillCircle(0, -235, 76).strokeCircle(0, -235, 76);
    g.fillStyle(look.hair);
    g.slice(0, -243, 76, Math.PI, 0).fillPath();
    if (look.hat) {
      const color = look.hat === 'deerstalker' ? 0x8a5a2b : 0x22324a;
      g.fillStyle(color);
      g.slice(0, -276, 70, Math.PI, 0).fillPath();
      g.slice(0, -276, 70, Math.PI, 0).strokePath();
      g.fillRoundedRect(-92, -286, 184, 22, 11).strokeRoundedRect(-92, -286, 184, 22, 11);
      if (look.hat === 'deerstalker') g.fillCircle(0, -348, 11).strokeCircle(0, -348, 11);
    }
    g.lineStyle(8, INK).lineBetween(-45, -255, -15, -260).lineBetween(15, -260, 45, -255);
    this.add(g);
    this.eyes = [-30, 30].map((x) => this.scene.add.ellipse(x, -228, 18, 24, INK));
    this.add(this.eyes);
    if (look.glasses) {
      const glasses = this.scene.add.graphics().lineStyle(5, INK);
      glasses.strokeCircle(-30, -228, 23).strokeCircle(30, -228, 23).lineBetween(-7, -228, 7, -228);
      this.add(glasses);
    }
    this.mouth = this.scene.add.graphics();
    this.add(this.mouth);
    this.drawMouth(0);
  }

  private drawMouth(shape: number) {
    if (!this.mouth) return;
    this.mouth.clear();
    if (shape === 0) {
      this.mouth.lineStyle(6, INK).beginPath().arc(0, -205, 24, 0.5, Math.PI - 0.5).strokePath();
      return;
    }
    const [w, h] = [[26, 12], [32, 28], [18, 22]][shape - 1];
    this.mouth.fillStyle(0x6e1f2a).fillEllipse(0, -188, w, h).lineStyle(4, INK).strokeEllipse(0, -188, w, h);
  }

  private blink() {
    this.blinkTimer?.remove();
    this.blinkTimer = this.scene.time.delayedCall(2200, () => {
      if (!this.active) return;
      this.scene.tweens.add({ targets: this.eyes, scaleY: 0.1, duration: 80, yoyo: true });
      this.blink();
    });
  }

  talk(duration: number) {
    this.hush();
    if (this.image) {
      this.pose(`${this.id}-talk`);
      this.rest = this.scene.time.delayedCall(duration, () => this.pose(this.id));
      this.bounce = this.scene.tweens.add({
        targets: this.image, y: -14, duration: 140, yoyo: true, repeat: Math.floor(duration / 280),
      });
      return;
    }
    const visemes = [1, 2, 3, 2, 1, 3, 0, 2, 1, 0];
    this.talkIndex = 0;
    this.talkTimer = this.scene.time.addEvent({
      delay: 110,
      repeat: Math.max(0, Math.ceil(duration / 110) - 1),
      callback: () => {
        this.drawMouth(visemes[this.talkIndex % visemes.length]);
        this.talkIndex += 1;
      },
    });
  }

  private pose(key: string) {
    if (!this.image || !this.scene.textures.exists(key)) return;
    this.image.setTexture(key).setScale(360 / this.image.height);
  }

  hush() {
    this.talkTimer?.remove();
    this.bounce?.remove();
    this.rest?.remove();
    this.image?.setY(0);
    this.pose(this.id);
    this.drawMouth(0);
  }

  private dispose() {
    this.hush();
    this.blinkTimer?.remove();
    this.idleTween?.stop();
    this.scene.tweens.killTweensOf(this.eyes);
  }
}

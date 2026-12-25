import Phaser from 'phaser';
import { useEffect, useRef } from 'react';
import { HEIGHT, WIDTH } from '../game/layout';
import { StageScene } from '../game/StageScene';

export function Stage() {
  const parent = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let game: Phaser.Game | undefined;
    let cancelled = false;
    // Font harus siap sebelum Phaser menggambar teks ke canvas.
    Promise.all([
      document.fonts.load('600 32px Fredoka'),
      document.fonts.load('32px "Special Elite"'),
    ]).finally(() => {
      if (cancelled) return;
      game = new Phaser.Game({
        type: Phaser.AUTO,
        parent: parent.current!,
        width: WIDTH,
        height: HEIGHT,
        backgroundColor: '#161a33',
        scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
        fps: { target: 30, forceSetTimeOut: true },
        scene: StageScene,
      });
    });
    return () => {
      cancelled = true;
      game?.destroy(true);
    };
  }, []);

  return <div className="stage" ref={parent} />;
}

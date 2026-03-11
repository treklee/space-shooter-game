export default class LevelCompleteScene extends Phaser.Scene {
    constructor() { super('LevelCompleteScene'); }

    init(data) {
        this.levelNum = data.level    ?? 1;
        this.score    = data.score    ?? 0;
        this.lives    = data.lives    ?? 3;
        this.shipData = {
            shipKey:  data.shipKey  ?? 'ship',
            shipAnim: data.shipAnim ?? 'ship-idle',
            speedMod: data.speedMod ?? 1.0,
            fireMod:  data.fireMod  ?? 1.0,
        };
    }

    create() {
        const W = this.scale.width;
        const H = this.scale.height;
        const BONUS = 1000;

        this.add.image(0, 0, 'bg-back').setOrigin(0, 0).setDisplaySize(W, H);

        this.add.text(W / 2, H / 2 - 140, `LEVEL ${this.levelNum}`, {
            fontSize: '28px', fill: '#ffcc44', fontFamily: 'monospace'
        }).setOrigin(0.5);

        this.add.text(W / 2, H / 2 - 100, 'COMPLETE!', {
            fontSize: '52px', fill: '#44ff88', fontFamily: 'monospace',
            fontStyle: 'bold', stroke: '#006622', strokeThickness: 4
        }).setOrigin(0.5);

        this.add.text(W / 2, H / 2 - 20, `SCORE:  ${this.score}`, {
            fontSize: '22px', fill: '#ffffff', fontFamily: 'monospace'
        }).setOrigin(0.5);

        this.add.text(W / 2, H / 2 + 20, `BONUS:  +${BONUS}`, {
            fontSize: '22px', fill: '#ffcc44', fontFamily: 'monospace'
        }).setOrigin(0.5);

        this.add.text(W / 2, H / 2 + 60, `TOTAL:  ${this.score + BONUS}`, {
            fontSize: '26px', fill: '#44ffff', fontFamily: 'monospace', fontStyle: 'bold'
        }).setOrigin(0.5);

        const prompt = this.add.text(W / 2, H / 2 + 140, 'PRESS SPACE TO CONTINUE', {
            fontSize: '18px', fill: '#ffffff', fontFamily: 'monospace'
        }).setOrigin(0.5);
        this.tweens.add({ targets: prompt, alpha: 0, duration: 500, yoyo: true, repeat: -1 });

        this.score += BONUS;

        this.input.keyboard.once('keydown-SPACE', () => this.next());
        this.input.on('pointerdown', () => this.next());
    }

    next() {
        this.scene.start('GameScene', {
            level:    this.levelNum + 1,
            score:    this.score,
            lives:    this.lives,
            ...this.shipData,
        });
    }
}

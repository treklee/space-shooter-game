export default class TitleScene extends Phaser.Scene {
    constructor() { super('TitleScene'); }

    create() {
        const W = this.scale.width;
        const H = this.scale.height;

        // Background
        this.add.image(0, 0, 'bg-back').setOrigin(0, 0).setDisplaySize(W, H);
        const sc = W / 272;
        this.bgStars = this.add.tileSprite(0, 0, W, H, 'bg-stars').setOrigin(0, 0).setTileScale(sc, sc);

        // Title
        this.add.text(W / 2, H / 2 - 130, 'SPACE', {
            fontSize: '64px', fill: '#ffffff', fontFamily: 'monospace',
            fontStyle: 'bold', stroke: '#0044ff', strokeThickness: 6
        }).setOrigin(0.5);
        this.add.text(W / 2, H / 2 - 60, 'SHOOTER', {
            fontSize: '64px', fill: '#ff4400', fontFamily: 'monospace',
            fontStyle: 'bold', stroke: '#880000', strokeThickness: 6
        }).setOrigin(0.5);

        // Subtitle
        this.add.text(W / 2, H / 2 + 20, '— GALACTIC ASSAULT —', {
            fontSize: '16px', fill: '#aaaaff', fontFamily: 'monospace'
        }).setOrigin(0.5);

        // Blinking prompt
        const prompt = this.add.text(W / 2, H / 2 + 100, 'PRESS SPACE TO START', {
            fontSize: '20px', fill: '#ffffff', fontFamily: 'monospace'
        }).setOrigin(0.5);
        this.tweens.add({ targets: prompt, alpha: 0, duration: 500, yoyo: true, repeat: -1 });

        // Controls hint
        this.add.text(W / 2, H - 40, 'ARROWS/WASD: MOVE   SPACE: FIRE', {
            fontSize: '12px', fill: '#666688', fontFamily: 'monospace'
        }).setOrigin(0.5);

        this.input.keyboard.once('keydown-SPACE', () => this.scene.start('ShipSelectScene'));
        this.input.on('pointerdown', () => this.scene.start('ShipSelectScene'));
    }

    update() {
        this.bgStars.tilePositionY -= 0.8;
    }
}

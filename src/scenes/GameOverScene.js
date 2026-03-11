export default class GameOverScene extends Phaser.Scene {
    constructor() { super('GameOverScene'); }

    init(data) {
        this.finalScore = data.score ?? 0;
    }

    create() {
        const W = this.scale.width;
        const H = this.scale.height;

        this.add.image(0, 0, 'bg-back').setOrigin(0, 0).setDisplaySize(W, H);
        this.add.rectangle(W / 2, H / 2, W, H, 0x000000, 0.7);

        this.add.text(W / 2, H / 2 - 80, 'GAME OVER', {
            fontSize: '52px', fill: '#ff3333', fontFamily: 'monospace',
            fontStyle: 'bold', stroke: '#880000', strokeThickness: 4
        }).setOrigin(0.5);

        this.add.text(W / 2, H / 2, `SCORE: ${this.finalScore}`, {
            fontSize: '28px', fill: '#ffffff', fontFamily: 'monospace'
        }).setOrigin(0.5);

        const prompt = this.add.text(W / 2, H / 2 + 80, 'PRESS SPACE TO CONTINUE', {
            fontSize: '17px', fill: '#aaaaff', fontFamily: 'monospace'
        }).setOrigin(0.5);
        this.tweens.add({ targets: prompt, alpha: 0, duration: 500, yoyo: true, repeat: -1 });

        this.input.keyboard.once('keydown-SPACE', () => this.toLeaderboard());
        this.input.once('pointerdown', () => this.toLeaderboard());
    }

    toLeaderboard() {
        this.scene.start('LeaderboardScene', { score: this.finalScore });
    }
}

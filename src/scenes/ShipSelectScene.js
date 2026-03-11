const SHIPS = [
    { key: 'ship',    anim: 'ship-idle',    label: 'FIGHTER',  desc: 'Balanced stats',         speedMod: 1.0,  fireMod: 1.0  },
    { key: 'ship-03', anim: 'ship-03-idle', label: 'SPEEDER',  desc: 'Fast, precise shots',    speedMod: 1.45, fireMod: 1.0  },
    { key: 'ship-04', anim: 'ship-04-idle', label: 'GUNSHIP',  desc: 'Heavy rapid-fire cannon', speedMod: 0.85, fireMod: 0.6  },
];

export default class ShipSelectScene extends Phaser.Scene {
    constructor() { super('ShipSelectScene'); }

    create() {
        const W = this.scale.width;
        const H = this.scale.height;

        this.add.image(0, 0, 'bg-back').setOrigin(0, 0).setDisplaySize(W, H);

        this.add.text(W / 2, 60, 'SELECT YOUR SHIP', {
            fontSize: '28px', fill: '#ffffff', fontFamily: 'monospace', fontStyle: 'bold'
        }).setOrigin(0.5);

        this.selectedIdx = 1; // start on middle
        this.sprites = [];
        this.selBox  = this.add.rectangle(0, 0, 80, 80, 0x0044ff, 0).setStrokeStyle(2, 0x44aaff);

        // Build ship cards
        const startX = W / 2 - ((SHIPS.length - 1) * 110 / 2);
        SHIPS.forEach((cfg, i) => {
            const x = startX + i * 110;
            const y = H / 2 - 30;

            const sp = this.add.sprite(x, y, cfg.key).setScale(2).play(cfg.anim);
            this.sprites.push(sp);

            this.add.text(x, y + 60, cfg.label, {
                fontSize: '14px', fill: '#ffcc44', fontFamily: 'monospace'
            }).setOrigin(0.5);
        });

        // Stat bars & desc (updated on selection change)
        this.descText = this.add.text(W / 2, H / 2 + 100, '', {
            fontSize: '14px', fill: '#aaaaff', fontFamily: 'monospace'
        }).setOrigin(0.5);

        this.speedBar = this.createStatBar(W / 2 - 80, H / 2 + 135, 'SPEED  ', 0x44ff88);
        this.fireBar  = this.createStatBar(W / 2 - 80, H / 2 + 160, 'FIRE   ', 0xff8844);

        const prompt = this.add.text(W / 2, H - 80, 'PRESS SPACE TO LAUNCH', {
            fontSize: '18px', fill: '#ffffff', fontFamily: 'monospace'
        }).setOrigin(0.5);
        this.tweens.add({ targets: prompt, alpha: 0, duration: 500, yoyo: true, repeat: -1 });

        this.add.text(W / 2, H - 50, '◄  ►  to change ship', {
            fontSize: '13px', fill: '#666688', fontFamily: 'monospace'
        }).setOrigin(0.5);

        // Input
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd    = this.input.keyboard.addKeys({ left: 'A', right: 'D' });

        this.input.keyboard.once('keydown-SPACE', () => this.launch());
        this.input.on('pointerdown', () => this.launch());

        this.updateSelection();
        this.prevLeft  = false;
        this.prevRight = false;
    }

    createStatBar(x, y, label, color) {
        this.add.text(x, y, label, { fontSize: '13px', fill: '#aaaaaa', fontFamily: 'monospace' });
        const bg  = this.add.rectangle(x + 80, y + 6, 120, 8, 0x333333).setOrigin(0, 0.5);
        const bar = this.add.rectangle(x + 80, y + 6, 0,   8, color).setOrigin(0, 0.5);
        return bar;
    }

    updateSelection() {
        const W = this.scale.width;
        const H = this.scale.height;
        const cfg = SHIPS[this.selectedIdx];
        const sp  = this.sprites[this.selectedIdx];

        this.selBox.setPosition(sp.x, sp.y - 10);

        this.descText.setText(cfg.desc);
        this.speedBar.setSize(120 * cfg.speedMod / 1.5, 8);
        this.fireBar.setSize(120 * (2 - cfg.fireMod) / 1.5, 8);

        // Scale selected ship bigger, others normal
        this.sprites.forEach((s, i) => s.setScale(i === this.selectedIdx ? 2.8 : 1.8));
    }

    update() {
        const left  = this.cursors.left.isDown  || this.wasd.left.isDown;
        const right = this.cursors.right.isDown || this.wasd.right.isDown;

        if (left && !this.prevLeft) {
            this.selectedIdx = (this.selectedIdx - 1 + SHIPS.length) % SHIPS.length;
            this.updateSelection();
        }
        if (right && !this.prevRight) {
            this.selectedIdx = (this.selectedIdx + 1) % SHIPS.length;
            this.updateSelection();
        }

        this.prevLeft  = left;
        this.prevRight = right;
    }

    launch() {
        const cfg = SHIPS[this.selectedIdx];
        this.scene.start('GameScene', {
            level:    1,
            score:    0,
            lives:    3,
            shipKey:  cfg.key,
            shipAnim: cfg.anim,
            speedMod: cfg.speedMod,
            fireMod:  cfg.fireMod,
        });
    }
}

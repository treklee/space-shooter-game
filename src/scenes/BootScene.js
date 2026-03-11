const ASSETS = 'Legacy Collection/Assets';

export default class BootScene extends Phaser.Scene {
    constructor() { super('BootScene'); }

    preload() {
        const W = this.scale.width;
        const H = this.scale.height;

        this.add.text(W / 2, H / 2 - 40, 'LOADING...', {
            fontSize: '24px', fill: '#ffffff', fontFamily: 'monospace'
        }).setOrigin(0.5);
        const bar = this.add.rectangle(W / 2 - 150, H / 2, 0, 20, 0x00ccff).setOrigin(0, 0.5);
        this.add.rectangle(W / 2, H / 2, 300, 20, 0x333333).setOrigin(0.5);
        this.load.on('progress', v => bar.setSize(300 * v, 20));

        // --- Level 1 Backgrounds ---
        this.load.image('bg-back',   `${ASSETS}/Packs/SpaceShooter/Space Shooter files/background/layered/bg-back.png`);
        this.load.image('bg-stars',  `${ASSETS}/Packs/SpaceShooter/Space Shooter files/background/layered/bg-stars.png`);
        this.load.image('bg-planet', `${ASSETS}/Packs/SpaceShooter/Space Shooter files/background/layered/bg-planet.png`);

        // --- Level 2 Backgrounds ---
        this.load.image('blue-back',  `${ASSETS}/Environments/space_background_pack/Blue Version/layered/blue-back.png`);
        this.load.image('blue-stars', `${ASSETS}/Environments/space_background_pack/Blue Version/layered/blue-stars.png`);

        // --- Level 3 Backgrounds ---
        this.load.image('para-bg',      `${ASSETS}/Environments/space_background_pack/Old Version/layers/parallax-space-backgound.png`);
        this.load.image('para-stars',   `${ASSETS}/Environments/space_background_pack/Old Version/layers/parallax-space-stars.png`);
        this.load.image('far-planets',  `${ASSETS}/Environments/space_background_pack/Old Version/layers/parallax-space-far-planets.png`);
        this.load.image('ring-planet',  `${ASSETS}/Environments/space_background_pack/Old Version/layers/parallax-space-ring-planet.png`);

        // --- Player ships ---
        // ship-01: 240x48, 5 frames at 48x48
        this.load.spritesheet('ship',    `${ASSETS}/Characters/top-down-shooter-ship/spritesheets/red/ship-01.png`, { frameWidth: 48, frameHeight: 48 });
        // ship-03: 240x48, 5 frames at 48x48
        this.load.spritesheet('ship-03', `${ASSETS}/Characters/top-down-shooter-ship/spritesheets/red/ship-03.png`, { frameWidth: 48, frameHeight: 48 });
        // ship-04: 240x48, 5 frames at 48x48
        this.load.spritesheet('ship-04', `${ASSETS}/Characters/top-down-shooter-ship/spritesheets/red/ship-04.png`, { frameWidth: 48, frameHeight: 48 });

        // --- Enemies ---
        this.load.spritesheet('enemy',    `${ASSETS}/Characters/top-down-shooter-enemies/spritesheets/enemy-01.png`,  { frameWidth: 48, frameHeight: 48 });
        this.load.spritesheet('enemy-02', `${ASSETS}/Characters/top-down-shooter-enemies/spritesheets/enemy-02.png`, { frameWidth: 48, frameHeight: 48 });
        this.load.spritesheet('enemy-03', `${ASSETS}/Characters/top-down-shooter-enemies/spritesheets/enemy-03.png`, { frameWidth: 48, frameHeight: 48 });
        // enemy-big: 64x32, 2 frames at 32x32
        this.load.spritesheet('enemy-big', `${ASSETS}/Packs/SpaceShipShooter/spritesheets/enemy-big.png`, { frameWidth: 32, frameHeight: 32 });
        // Enemy death: 560x80, 7 frames at 80x80
        this.load.spritesheet('enemy-explosion', `${ASSETS}/Characters/top-down-shooter-enemies/spritesheets/enemy-explosion.png`, { frameWidth: 80, frameHeight: 80 });

        // --- Boss: 960x144, 5 frames at 192x144 ---
        this.load.spritesheet('boss', `${ASSETS}/Misc/top-down-boss/PNG/spritesheets/boss.png`, { frameWidth: 192, frameHeight: 144 });
        this.load.image('cannon-left',  `${ASSETS}/Misc/top-down-boss/PNG/spritesheets/cannon-left.png`);
        this.load.image('cannon-right', `${ASSETS}/Misc/top-down-boss/PNG/spritesheets/cannon-right.png`);
        this.load.image('bolt',         `${ASSETS}/Misc/top-down-boss/PNG/spritesheets/bolt.png`);

        // --- Bullets ---
        this.load.image('bullet',     `${ASSETS}/Packs/SpaceShooter/Space Shooter files/shoot/shoot1.png`);
        this.load.image('laser-bolt', `${ASSETS}/Packs/SpaceShipShooter/spritesheets/laser-bolts.png`);

        // --- Asteroids ---
        this.load.image('asteroid',       `${ASSETS}/Packs/SpaceShooter/Space Shooter files/asteroids/asteroid.png`);
        this.load.image('asteroid-small', `${ASSETS}/Packs/SpaceShooter/Space Shooter files/asteroids/asteroid-small.png`);

        // --- Power-ups ---
        this.load.image('powerup-double', `${ASSETS}/Packs/SpaceShipShooter/Sprites/PowerUps/power-up1.png`);
        this.load.image('powerup-shield', `${ASSETS}/Packs/SpaceShipShooter/Sprites/PowerUps/power-up2.png`);
        this.load.image('powerup-speed',  `${ASSETS}/Packs/SpaceShipShooter/Sprites/PowerUps/power-up3.png`);
        this.load.image('powerup-rapid',  `${ASSETS}/Packs/SpaceShipShooter/Sprites/PowerUps/power-up4.png`);

        // --- Sound FX ---
        this.load.audio('snd-shoot',   `${ASSETS}/Packs/SpaceShooter/Space Shooter files/Sound FX/shot 1.wav`);
        this.load.audio('snd-explode', `${ASSETS}/Packs/SpaceShooter/Space Shooter files/Sound FX/explosion.wav`);
        this.load.audio('snd-hit',     `${ASSETS}/Packs/SpaceShooter/Space Shooter files/Sound FX/hit.wav`);
        this.load.audio('snd-shoot2',  `${ASSETS}/Packs/SpaceShooter/Space Shooter files/Sound FX/shot 2.wav`);
    }

    create() {
        // Player ships
        this.anims.create({ key: 'ship-idle',    frames: this.anims.generateFrameNumbers('ship',    { start: 0, end: 4 }), frameRate: 8, repeat: -1 });
        this.anims.create({ key: 'ship-03-idle', frames: this.anims.generateFrameNumbers('ship-03', { start: 0, end: 4 }), frameRate: 8, repeat: -1 });
        this.anims.create({ key: 'ship-04-idle', frames: this.anims.generateFrameNumbers('ship-04', { start: 0, end: 4 }), frameRate: 8, repeat: -1 });

        // Enemies
        this.anims.create({ key: 'enemy-fly',    frames: this.anims.generateFrameNumbers('enemy',    { start: 0, end: 4 }), frameRate: 8, repeat: -1 });
        this.anims.create({ key: 'enemy-02-fly', frames: this.anims.generateFrameNumbers('enemy-02', { start: 0, end: 3 }), frameRate: 8, repeat: -1 });
        this.anims.create({ key: 'enemy-03-fly', frames: this.anims.generateFrameNumbers('enemy-03', { start: 0, end: 3 }), frameRate: 8, repeat: -1 });
        this.anims.create({ key: 'enemy-big-fly',frames: this.anims.generateFrameNumbers('enemy-big',{ start: 0, end: 1 }), frameRate: 6, repeat: -1 });
        this.anims.create({ key: 'enemy-die',    frames: this.anims.generateFrameNumbers('enemy-explosion', { start: 0, end: 6 }), frameRate: 14, repeat: 0 });

        // Boss
        this.anims.create({ key: 'boss-idle', frames: this.anims.generateFrameNumbers('boss', { start: 0, end: 4 }), frameRate: 6, repeat: -1 });

        this.scene.start('TitleScene');
    }
}

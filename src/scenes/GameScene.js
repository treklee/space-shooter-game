// ── Constants ──────────────────────────────────────────────────────────────
const PLAYER_SPEED     = 220;
const BULLET_SPEED     = 520;
const FIRE_RATE_NORMAL = 250;
const FIRE_RATE_RAPID  = 100;
const WAVE_DELAY       = 2200;
const ENEMY_BASE_SPEED = 110;
const WAVES_PER_LEVEL  = { 1: 5, 2: 6, 3: 7 };
const BOSS_MAX_HP      = { 1: 20, 2: 30, 3: 40 };

const LEVEL_BG = {
    1: { back: 'bg-back',   mid: 'bg-planet',   stars: 'bg-stars'    },
    2: { back: 'blue-back', mid: 'bg-planet',   stars: 'blue-stars'  },
    3: { back: 'para-bg',   mid: 'far-planets', stars: 'para-stars'  },
};

const ENEMY_CONFIGS = [
    { key: 'enemy',    anim: 'enemy-fly',    move: 'straight', minWave: 1 },
    { key: 'enemy-02', anim: 'enemy-02-fly', move: 'sine',     minWave: 3 },
    { key: 'enemy-03', anim: 'enemy-03-fly', move: 'divebomb', minWave: 5 },
];

const POWERUP_TYPES    = ['double', 'shield', 'speed', 'rapid'];
const POWERUP_KEYS     = { double: 'powerup-double', shield: 'powerup-shield', speed: 'powerup-speed', rapid: 'powerup-rapid' };
const POWERUP_LABELS   = { double: 'DOUBLE SHOT', shield: 'SHIELD ACTIVE', speed: 'SPEED BOOST', rapid: 'RAPID FIRE' };
const POWERUP_DURATION = { double: 10000, shield: 0, speed: 8000, rapid: 8000 };

// ── Scene ──────────────────────────────────────────────────────────────────
export default class GameScene extends Phaser.Scene {
    constructor() { super('GameScene'); }

    init(data) {
        this.levelNum  = data.level    ?? 1;
        this.score     = data.score    ?? 0;
        this.lives     = data.lives    ?? 3;
        this.shipKey   = data.shipKey  ?? 'ship';
        this.shipAnim  = data.shipAnim ?? 'ship-idle';
        this.speedMod  = data.speedMod ?? 1.0;
        this.fireMod   = data.fireMod  ?? 1.0;
    }

    create() {
        const W = this.scale.width;
        const H = this.scale.height;
        const bg = LEVEL_BG[this.levelNum];

        // ── Parallax backgrounds ──
        this.add.image(0, 0, bg.back).setOrigin(0, 0).setDisplaySize(W, H).setDepth(0);
        const sc = W / 272;
        this.bgMid   = this.add.tileSprite(0, 0, W, H, bg.mid  ).setOrigin(0, 0).setTileScale(sc, sc).setAlpha(0.3).setDepth(1);
        this.bgStars = this.add.tileSprite(0, 0, W, H, bg.stars).setOrigin(0, 0).setTileScale(sc, sc).setDepth(2);

        // Level 3: drifting ring-planet prop
        if (this.levelNum === 3) {
            this.ringPlanet = this.add.image(Phaser.Math.Between(60, W - 60), -80, 'ring-planet')
                .setScale(1.5).setAlpha(0.5).setDepth(1);
        }

        // ── Physics groups ──
        this.bullets   = this.physics.add.group();
        this.enemies   = this.physics.add.group();
        this.asteroids = this.physics.add.group();
        this.powerups  = this.physics.add.group();

        // ── Player ──
        this.player = this.physics.add.sprite(W / 2, H - 80, this.shipKey)
            .setCollideWorldBounds(true).setDepth(5).play(this.shipAnim);
        this.player.body.setSize(32, 32);

        // ── Shield graphic ──
        this.shieldGfx = this.add.graphics().setDepth(6);

        // ── Boss graphics (created on demand, null until boss fight) ──
        this.bossSprite   = null;
        this.bossCannonL  = null;
        this.bossCannonR  = null;
        this.bossBody     = null;
        this.bossBolts    = null;
        this.bossHpGfx    = null;
        this.beamGfx      = null;
        this.bossState    = null;
        this.bossHp       = 0;
        this.bossAttackEvent = null;
        this.beamX        = 0;
        this.beamActive   = false;
        this.beamWarning  = false;

        // ── Input ──
        this.cursors  = this.input.keyboard.createCursorKeys();
        this.wasd     = this.input.keyboard.addKeys({ up: 'W', left: 'A', down: 'S', right: 'D' });
        this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);

        // ── Sound ──
        this.sndShoot   = this.sound.add('snd-shoot',   { volume: 0.45 });
        this.sndExplode = this.sound.add('snd-explode',  { volume: 0.6  });
        this.sndHit     = this.sound.add('snd-hit',      { volume: 0.7  });
        this.sndShoot2  = this.sound.add('snd-shoot2',   { volume: 0.5  });

        // ── Game state ──
        this.lastFired   = 0;
        this.waveNum     = 0;
        this.wavesCleared = 0;
        this.waveActive  = false;
        this.invincible  = false;
        this.maxWaves    = WAVES_PER_LEVEL[this.levelNum];

        // Power-up state
        this.isShielded   = false;
        this.isDoubleShot = false;
        this.fireRate     = FIRE_RATE_NORMAL * this.fireMod;
        this.playerSpeed  = PLAYER_SPEED * this.speedMod;
        this.powerupTimer = null;

        // ── HUD ──
        this.scoreText = this.add.text(16, 16, `SCORE: ${this.score}`, {
            fontSize: '18px', fill: '#ffffff', fontFamily: 'monospace'
        }).setDepth(10);

        this.livesText = this.add.text(W - 16, 16, '♥ ♥ ♥', {
            fontSize: '18px', fill: '#ff6666', fontFamily: 'monospace'
        }).setDepth(10).setOrigin(1, 0);
        this.updateLivesHUD();

        this.levelText = this.add.text(W / 2, 16, `LEVEL ${this.levelNum}`, {
            fontSize: '14px', fill: '#ffcc44', fontFamily: 'monospace'
        }).setDepth(10).setOrigin(0.5, 0);

        this.waveLabel = this.add.text(W / 2, 42, '', {
            fontSize: '16px', fill: '#88ffaa', fontFamily: 'monospace'
        }).setDepth(10).setOrigin(0.5, 0);

        this.powerupLabel = this.add.text(16, H - 32, '', {
            fontSize: '14px', fill: '#ffff44', fontFamily: 'monospace'
        }).setDepth(10).setAlpha(0);

        // ── Collisions ──
        this.physics.add.overlap(this.bullets,   this.enemies,   this.onBulletHitEnemy,   null, this);
        this.physics.add.overlap(this.bullets,   this.asteroids, this.onBulletHitAsteroid, null, this);
        this.physics.add.overlap(this.player,    this.enemies,   this.onEnemyHitPlayer,   null, this);
        this.physics.add.overlap(this.player,    this.asteroids, this.onAsteroidHitPlayer, null, this);
        this.physics.add.overlap(this.player,    this.powerups,  this.onPickupPowerup,     null, this);

        // ── Asteroid timer ──
        this.asteroidTimer = this.time.addEvent({
            delay: 3800, callback: this.spawnAsteroid, callbackScope: this, loop: true
        });

        // ── Start ──
        this.time.delayedCall(600, this.spawnWave, [], this);
    }

    // ── Update ────────────────────────────────────────────────────────────
    update(time) {
        const W = this.scale.width;
        const H = this.scale.height;

        // Parallax
        this.bgMid.tilePositionY   -= 0.25;
        this.bgStars.tilePositionY -= 1.4;

        // Level 3 ring planet drift
        if (this.ringPlanet) {
            this.ringPlanet.y += 0.2;
            if (this.ringPlanet.y > H + 100) {
                this.ringPlanet.y = -100;
                this.ringPlanet.x = Phaser.Math.Between(60, W - 60);
            }
        }

        if (!this.player.active) return;

        // Player movement
        const left  = this.cursors.left.isDown  || this.wasd.left.isDown;
        const right = this.cursors.right.isDown || this.wasd.right.isDown;
        const up    = this.cursors.up.isDown    || this.wasd.up.isDown;
        const down  = this.cursors.down.isDown  || this.wasd.down.isDown;
        this.player.setVelocity(
            left ? -this.playerSpeed : right ? this.playerSpeed : 0,
            up   ? -this.playerSpeed : down  ? this.playerSpeed : 0
        );

        // Fire
        if (this.spaceKey.isDown && time > this.lastFired + this.fireRate) {
            this.fireBullet();
            this.lastFired = time;
        }

        // Enemy movement patterns
        this.enemies.getChildren().forEach(enemy => {
            if (!enemy.active) return;
            const move = enemy.getData('move');
            if (move === 'sine') {
                enemy.x = Phaser.Math.Clamp(
                    enemy.getData('baseX') + Math.sin(time * enemy.getData('sineFreq') + enemy.getData('sinePhase')) * enemy.getData('sineAmp'),
                    24, W - 24
                );
            } else if (move === 'divebomb' && !enemy.getData('diving') && time > enemy.getData('diveAt')) {
                enemy.setData('diving', true);
                const dx = this.player.x - enemy.x, dy = this.player.y - enemy.y;
                const len = Math.sqrt(dx * dx + dy * dy) || 1;
                const s   = enemy.getData('speed') * 2.8;
                enemy.setVelocity((dx / len) * s, (dy / len) * s);
            }
        });

        // Rotate asteroids
        this.asteroids.getChildren().forEach(a => { if (a.active) a.angle += a.getData('rotSpeed'); });

        // Shield visual
        this.shieldGfx.clear();
        if (this.isShielded) {
            this.shieldGfx.lineStyle(2, 0x44aaff, 0.9).strokeCircle(this.player.x, this.player.y, 30);
        }

        // Boss update
        if (this.bossState) this.updateBoss(time);

        // Cull off-screen
        const cull = g => g.getChildren().forEach(o => { if (o.active && (o.y < -80 || o.y > H + 80)) o.destroy(); });
        cull(this.bullets); cull(this.enemies); cull(this.asteroids); cull(this.powerups);
        if (this.bossBolts) cull(this.bossBolts);

        // Bullet vs boss manual check
        if (this.bossBody && this.bossBody.active && this.bossState !== 'dying') {
            this.bullets.getChildren().forEach(b => {
                if (!b.active) return;
                const dx = b.x - this.bossBody.x, dy = b.y - this.bossBody.y;
                if (Math.abs(dx) < 55 && Math.abs(dy) < 50) {
                    b.destroy();
                    this.damageBoss(1);
                }
            });
        }

        // Wave cleared → next wave or boss
        if (this.waveActive && this.enemies.countActive(true) === 0) {
            this.waveActive = false;
            this.wavesCleared++;
            if (this.wavesCleared >= this.maxWaves) {
                this.asteroidTimer.remove();
                this.time.delayedCall(WAVE_DELAY, this.triggerBoss, [], this);
            } else {
                this.time.delayedCall(WAVE_DELAY, this.spawnWave, [], this);
            }
        }
    }

    // ── Waves ─────────────────────────────────────────────────────────────
    spawnWave() {
        this.waveNum++;
        const count = Math.min(4 + Math.floor(this.waveNum * 0.75), 9);
        const speed = ENEMY_BASE_SPEED + (this.waveNum - 1) * 12;
        const W     = this.scale.width;
        const gap   = W / (count + 1);

        const available = ENEMY_CONFIGS.filter(c => c.minWave <= this.waveNum);

        for (let i = 0; i < count; i++) {
            // Mini-boss slot: every 4th wave, first enemy is enemy-big
            const isMini = (this.waveNum % 4 === 0) && i === Math.floor(count / 2);
            const x = gap * (i + 1);

            if (isMini) {
                const e = this.enemies.create(x, -50, 'enemy-big');
                e.play('enemy-big-fly').setScale(2).setDepth(4);
                e.body.setSize(28, 28);
                e.setData('move', 'straight').setData('speed', speed * 0.6).setData('hp', 3);
                e.setVelocityY(speed * 0.6);
            } else {
                const cfg = available[Math.floor(Math.random() * available.length)];
                const e   = this.enemies.create(x, -50, cfg.key);
                e.play(cfg.anim).setDepth(4);
                e.body.setSize(36, 36);
                e.setData('move', cfg.move).setData('speed', speed).setData('hp', 1);

                if (cfg.move === 'sine') {
                    e.setVelocityY(speed * 0.7);
                    e.setData('baseX', x).setData('sineAmp', Phaser.Math.Between(45, 85))
                     .setData('sineFreq', 0.001 + Math.random() * 0.001).setData('sinePhase', Math.random() * Math.PI * 2);
                } else if (cfg.move === 'divebomb') {
                    e.setVelocityY(speed * 0.45);
                    e.setData('diving', false).setData('diveAt', this.time.now + 1000 + Math.random() * 800);
                } else {
                    e.setVelocityY(speed);
                }
            }
        }

        this.waveActive = true;
        this.showWaveLabel(`WAVE ${this.waveNum}`);
    }

    showWaveLabel(text) {
        this.waveLabel.setText(text).setAlpha(1);
        this.tweens.add({ targets: this.waveLabel, alpha: 0, duration: 800, delay: 1200 });
    }

    // ── Asteroids ─────────────────────────────────────────────────────────
    spawnAsteroid() {
        const W = this.scale.width, big = Math.random() < 0.5;
        const a = this.asteroids.create(Phaser.Math.Between(30, W - 30), -40, big ? 'asteroid' : 'asteroid-small');
        a.setDepth(3).setVelocityY(Phaser.Math.Between(60, 130));
        a.setData('rotSpeed', (Math.random() - 0.5) * 4).setData('hp', big ? 2 : 1);
        if (big) { a.setScale(2); a.body.setSize(28, 28); }
    }

    // ── Boss ──────────────────────────────────────────────────────────────
    triggerBoss() {
        const W = this.scale.width;
        const H = this.scale.height;

        // Clear any remaining enemies/asteroids
        this.enemies.clear(true, true);
        this.asteroids.clear(true, true);

        this.bossHp    = BOSS_MAX_HP[this.levelNum];
        this.bossMaxHp = this.bossHp;
        this.bossState = 'entering';

        // Visual sprites
        this.bossSprite  = this.add.sprite(W / 2, -150, 'boss').play('boss-idle').setScale(0.6).setDepth(5);
        this.bossCannonL = this.add.image(W / 2 - 38, -120, 'cannon-left').setScale(0.6).setDepth(5);
        this.bossCannonR = this.add.image(W / 2 + 38, -120, 'cannon-right').setScale(0.6).setDepth(5);

        // Invisible physics body for collision
        this.bossBody = this.physics.add.image(W / 2, -150, 'bullet').setAlpha(0.001).setDisplaySize(110, 80).setDepth(5);

        // Boss bolt group + player overlap
        this.bossBolts = this.physics.add.group();
        this.physics.add.overlap(this.player, this.bossBolts, this.onBossBoltHitPlayer, null, this);

        // HP bar graphics
        this.bossHpGfx = this.add.graphics().setDepth(10);

        // Beam graphics
        this.beamGfx = this.add.graphics().setDepth(8);

        // Entry tween
        this.showWaveLabel('⚠ BOSS ⚠');
        this.tweens.add({
            targets: this.bossBody,
            y: 170,
            duration: 2000,
            ease: 'Cubic.easeOut',
            onComplete: () => {
                this.bossState = 'phase1';
                this.startBossMovement();
                this.startBossAttacks();
            }
        });
    }

    syncBossVisuals() {
        if (!this.bossBody) return;
        const bx = this.bossBody.x, by = this.bossBody.y;
        this.bossSprite.setPosition(bx, by);
        this.bossCannonL.setPosition(bx - 38, by + 20);
        this.bossCannonR.setPosition(bx + 38, by + 20);
    }

    startBossMovement() {
        const W = this.scale.width;
        this.tweens.add({
            targets: this.bossBody,
            x: { from: 100, to: W - 100 },
            duration: 3500,
            ease: 'Sine.easeInOut',
            yoyo: true,
            repeat: -1
        });
    }

    startBossAttacks() {
        const delay = this.bossState === 'phase2' ? 1600 : 2200;
        this.bossAttackEvent = this.time.addEvent({
            delay,
            callback: this.bossAttack,
            callbackScope: this,
            loop: true
        });
    }

    bossAttack() {
        if (!this.bossBody || this.bossState === 'dying' || this.bossState === 'beam') return;

        if (this.bossState === 'phase2' && Math.random() < 0.35) {
            this.triggerBeam();
        } else {
            this.bossFireBolts();
        }
    }

    bossFireBolts() {
        if (!this.bossBody || !this.player.active) return;
        const bx = this.bossBody.x, by = this.bossBody.y + 45;
        const px = this.player.x,   py = this.player.y;
        const baseAngle = Math.atan2(py - by, px - bx);
        const spread = this.bossState === 'phase2' ? 5 : 3;

        for (let i = -(spread - 1) / 2; i <= (spread - 1) / 2; i++) {
            const angle = baseAngle + i * 0.28;
            const bolt  = this.bossBolts.create(bx, by, 'bolt');
            bolt.setScale(2).setDepth(4);
            bolt.setAngle(angle * 180 / Math.PI + 90);
            bolt.setVelocity(Math.cos(angle) * 190, Math.sin(angle) * 190);
        }
    }

    triggerBeam() {
        if (this.bossState === 'dying') return;
        this.bossState = 'beam';
        this.beamX     = this.bossBody.x;
        this.beamWarning = true;
        this.beamActive  = false;

        // 1s warning flash, then sweep
        this.time.delayedCall(1000, () => {
            this.beamWarning = false;
            this.beamActive  = true;
            const W = this.scale.width;
            this.tweens.add({
                targets: this,
                beamX: W - 20,
                duration: 2200,
                ease: 'Linear',
                onComplete: () => {
                    this.beamActive  = false;
                    this.beamGfx.clear();
                    this.bossState = 'phase2';
                }
            });
        });
    }

    updateBoss(time) {
        const H = this.scale.height;

        this.syncBossVisuals();

        // Draw HP bar
        if (this.bossHpGfx && this.bossBody) {
            const W   = this.scale.width;
            const pct = this.bossHp / this.bossMaxHp;
            this.bossHpGfx.clear();
            this.bossHpGfx.fillStyle(0x330000).fillRect(20, H - 28, W - 40, 14);
            const barColor = pct > 0.5 ? 0xff4400 : 0xff0000;
            this.bossHpGfx.fillStyle(barColor).fillRect(20, H - 28, (W - 40) * pct, 14);
            this.bossHpGfx.lineStyle(1, 0xff8800).strokeRect(20, H - 28, W - 40, 14);
            // Phase divider at 50%
            this.bossHpGfx.lineStyle(2, 0xffff00, 0.6).lineBetween(W / 2, H - 28, W / 2, H - 14);

            if (!this._bossBarLabel) {
                this._bossBarLabel = this.add.text(W / 2, H - 46, 'BOSS', {
                    fontSize: '12px', fill: '#ff8800', fontFamily: 'monospace'
                }).setOrigin(0.5, 0).setDepth(11);
            }
        }

        // Draw beam
        if (this.beamGfx && (this.beamWarning || this.beamActive)) {
            const bossY = this.bossBody.y + 50;
            this.beamGfx.clear();
            if (this.beamWarning) {
                if (Math.floor(time / 100) % 2 === 0) {
                    this.beamGfx.lineStyle(3, 0xff0000, 0.7).lineBetween(this.beamX, bossY, this.beamX, H);
                }
            } else if (this.beamActive) {
                this.beamGfx.lineStyle(10, 0xff6600, 0.85).lineBetween(this.beamX, bossY, this.beamX, H);
                this.beamGfx.lineStyle(4,  0xffffff, 0.6 ).lineBetween(this.beamX, bossY, this.beamX, H);
                // Beam vs player collision
                if (!this.invincible && Math.abs(this.player.x - this.beamX) < 16) {
                    this.takeDamage();
                }
            }
        }
    }

    damageBoss(amount) {
        if (!this.bossBody || this.bossState === 'dying') return;
        this.bossHp -= amount;

        // Flash boss red
        this.tweens.add({ targets: this.bossSprite, tint: 0xff0000, duration: 60, yoyo: true });

        if (this.bossHp <= this.bossMaxHp / 2 && this.bossState === 'phase1') {
            this.bossState = 'phase2';
            this.bossAttackEvent?.remove();
            this.startBossAttacks();
            this.showWaveLabel('⚠ PHASE 2 ⚠');
            this.cameras.main.shake(300, 0.012);
        }

        if (this.bossHp <= 0) {
            this.bossDeathSequence();
        }

        this.score += 10;
        this.scoreText.setText(`SCORE: ${this.score}`);
    }

    bossDeathSequence() {
        this.bossState = 'dying';
        this.bossAttackEvent?.remove();
        this.beamActive  = false;
        this.beamWarning = false;
        this.beamGfx?.clear();
        this.bossBolts?.clear(true, true);
        this.bossBody.setActive(false).setVisible(false);

        this.cameras.main.shake(500, 0.02);

        // Chain explosions
        let count = 0;
        const explTimer = this.time.addEvent({
            delay: 180,
            repeat: 10,
            callback: () => {
                const bx = this.bossSprite.x + Phaser.Math.Between(-50, 50);
                const by = this.bossSprite.y + Phaser.Math.Between(-40, 40);
                this.spawnExplosion(bx, by, 1.2);
                this.sndExplode.play();
                this.score += 200;
                this.scoreText.setText(`SCORE: ${this.score}`);
                if (++count >= 11) {
                    this.bossSprite.destroy();
                    this.bossCannonL.destroy();
                    this.bossCannonR.destroy();
                    this.bossHpGfx.destroy();
                    this._bossBarLabel?.destroy();
                    this.score += 2000;
                    this.scoreText.setText(`SCORE: ${this.score}`);
                    this.time.delayedCall(800, this.levelComplete, [], this);
                }
            }
        });
    }

    levelComplete() {
        const nextLevel = this.levelNum + 1;
        if (nextLevel > 3) {
            this.scene.start('LeaderboardScene', { score: this.score });
        } else {
            this.scene.start('LevelCompleteScene', {
                level:    this.levelNum,
                score:    this.score,
                lives:    this.lives,
                shipKey:  this.shipKey,
                shipAnim: this.shipAnim,
                speedMod: this.speedMod,
                fireMod:  this.fireMod,
            });
        }
    }

    // ── Bullets ───────────────────────────────────────────────────────────
    fireBullet() {
        if (this.isDoubleShot) {
            const b1 = this.bullets.create(this.player.x - 12, this.player.y - 28, 'laser-bolt');
            const b2 = this.bullets.create(this.player.x + 12, this.player.y - 28, 'laser-bolt');
            [b1, b2].forEach(b => b.setVelocityY(-BULLET_SPEED).setDepth(3));
        } else {
            this.bullets.create(this.player.x, this.player.y - 28, 'bullet')
                .setVelocityY(-BULLET_SPEED).setAngle(-90).setDepth(3);
        }
        this.sndShoot.play();
    }

    // ── Collision handlers ────────────────────────────────────────────────
    onBulletHitEnemy(bullet, enemy) {
        bullet.destroy();
        const hp = (enemy.getData('hp') || 1) - 1;
        if (hp > 0) {
            enemy.setData('hp', hp);
            this.cameras.main.shake(50, 0.003);
            return;
        }
        const { x, y } = enemy;
        enemy.destroy();
        this.spawnExplosion(x, y);
        this.sndExplode.play();
        const isMini = enemy.texture?.key === 'enemy-big';
        this.score += isMini ? 500 : 100;
        this.scoreText.setText(`SCORE: ${this.score}`);
        if (Math.random() < 0.22) this.dropPowerup(x, y);
    }

    onBulletHitAsteroid(bullet, asteroid) {
        bullet.destroy();
        const hp = asteroid.getData('hp') - 1;
        if (hp <= 0) {
            this.spawnExplosion(asteroid.x, asteroid.y, 0.5);
            asteroid.destroy();
            this.score += 50;
            this.scoreText.setText(`SCORE: ${this.score}`);
        } else {
            asteroid.setData('hp', hp);
            this.cameras.main.shake(70, 0.004);
        }
    }

    onEnemyHitPlayer(player, enemy) {
        if (this.invincible) return;
        const { x, y } = enemy; enemy.destroy();
        this.spawnExplosion(x, y, 0.6);
        this.takeDamage();
    }

    onAsteroidHitPlayer(player, asteroid) {
        if (this.invincible) return;
        asteroid.destroy();
        this.takeDamage();
    }

    onBossBoltHitPlayer(player, bolt) {
        if (this.invincible) return;
        bolt.destroy();
        this.takeDamage();
    }

    // ── Damage ────────────────────────────────────────────────────────────
    takeDamage() {
        if (this.isShielded) {
            this.isShielded = false;
            this.cameras.main.shake(120, 0.008);
            this.showPowerupLabel('SHIELD BROKEN!', '#ff8888', 1500);
            this.sndHit.play();
            return;
        }
        this.sndHit.play();
        this.lives--;
        this.updateLivesHUD();

        if (this.lives <= 0) {
            this.time.delayedCall(400, () => this.scene.start('GameOverScene', { score: this.score }));
            this.player.setActive(false).setVisible(false);
            return;
        }

        this.invincible = true;
        this.cameras.main.shake(150, 0.01);
        this.tweens.add({
            targets: this.player, alpha: 0.2,
            duration: 80, yoyo: true, repeat: 7,
            onComplete: () => { this.player.setAlpha(1); this.invincible = false; }
        });
    }

    // ── Power-ups ─────────────────────────────────────────────────────────
    dropPowerup(x, y) {
        const type = POWERUP_TYPES[Math.floor(Math.random() * POWERUP_TYPES.length)];
        const p    = this.powerups.create(x, y, POWERUP_KEYS[type]);
        p.setVelocityY(65).setDepth(4).setScale(2).setData('type', type);
        this.tweens.add({ targets: p, y: y + 8, duration: 420, yoyo: true, repeat: -1 });
    }

    onPickupPowerup(player, powerup) {
        const type = powerup.getData('type'); powerup.destroy();
        if (this.powerupTimer) { this.powerupTimer.remove(); this.powerupTimer = null; }
        this.isDoubleShot = false;
        this.playerSpeed  = PLAYER_SPEED * this.speedMod;
        this.fireRate     = FIRE_RATE_NORMAL * this.fireMod;

        switch (type) {
            case 'double': this.isDoubleShot = true;                             break;
            case 'shield': this.isShielded   = true;                             break;
            case 'speed':  this.playerSpeed  = PLAYER_SPEED * this.speedMod * 1.6; break;
            case 'rapid':  this.fireRate     = FIRE_RATE_RAPID * this.fireMod;  break;
        }
        const dur = POWERUP_DURATION[type];
        if (dur > 0) {
            this.powerupTimer = this.time.delayedCall(dur, () => {
                this.isDoubleShot = false;
                this.playerSpeed  = PLAYER_SPEED * this.speedMod;
                this.fireRate     = FIRE_RATE_NORMAL * this.fireMod;
                this.powerupLabel.setAlpha(0);
            });
        }
        this.showPowerupLabel(POWERUP_LABELS[type]);
    }

    // ── Helpers ───────────────────────────────────────────────────────────
    spawnExplosion(x, y, scale = 1) {
        const exp = this.add.sprite(x, y, 'enemy-explosion').setDepth(6).setScale(scale);
        exp.play('enemy-die');
        exp.once('animationcomplete', () => exp.destroy());
    }

    showPowerupLabel(text, color = '#ffff44', autoHide = 0) {
        this.powerupLabel.setText(text).setStyle({ fill: color }).setAlpha(1);
        if (autoHide > 0) this.time.delayedCall(autoHide, () => this.powerupLabel.setAlpha(0));
    }

    updateLivesHUD() {
        const h = ['', '♥', '♥ ♥', '♥ ♥ ♥'];
        this.livesText.setText(h[Math.max(this.lives, 0)] || '');
    }
}

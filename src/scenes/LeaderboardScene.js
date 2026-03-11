const LS_KEY  = 'spaceShooter_scores';
const MAX_ENTRIES = 5;

function loadScores() {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || []; }
    catch { return []; }
}
function saveScores(scores) {
    localStorage.setItem(LS_KEY, JSON.stringify(scores));
}
function qualifies(score) {
    const scores = loadScores();
    return scores.length < MAX_ENTRIES || score > scores[scores.length - 1]?.score;
}
function insertScore(initials, score) {
    const scores = loadScores();
    scores.push({ initials: initials.toUpperCase().padEnd(3, '-'), score });
    scores.sort((a, b) => b.score - a.score);
    scores.splice(MAX_ENTRIES);
    saveScores(scores);
    return scores;
}

export default class LeaderboardScene extends Phaser.Scene {
    constructor() { super('LeaderboardScene'); }

    init(data) {
        this.finalScore = data.score ?? 0;
        this.initials   = '';
        this.saved      = false;
        this.scores     = loadScores();
    }

    create() {
        const W = this.scale.width;
        const H = this.scale.height;

        this.add.image(0, 0, 'bg-back').setOrigin(0, 0).setDisplaySize(W, H);
        this.add.rectangle(W / 2, H / 2, W, H, 0x000011, 0.8);

        this.add.text(W / 2, 40, 'HIGH SCORES', {
            fontSize: '32px', fill: '#ffcc44', fontFamily: 'monospace', fontStyle: 'bold'
        }).setOrigin(0.5);

        // Leaderboard table
        this.tableGroup = this.add.group();
        this.renderTable();

        // Initials entry (if score qualifies)
        if (qualifies(this.finalScore)) {
            this.createInitialsUI(W, H);
        } else {
            this.createPlayAgainPrompt(W, H);
        }
    }

    renderTable() {
        this.tableGroup.clear(true, true);
        const W = this.scale.width;
        const scores = loadScores();

        for (let i = 0; i < MAX_ENTRIES; i++) {
            const y    = 140 + i * 44;
            const rank = `${i + 1}.`;
            const entry = scores[i];
            const name  = entry ? entry.initials : '---';
            const pts   = entry ? String(entry.score).padStart(6, '0') : '------';
            const color = i === 0 ? '#ffcc44' : i === 1 ? '#cccccc' : i === 2 ? '#cc8844' : '#aaaaaa';

            this.tableGroup.add(this.add.text(W / 2 - 110, y, rank,  { fontSize: '22px', fill: color, fontFamily: 'monospace' }));
            this.tableGroup.add(this.add.text(W / 2 - 80,  y, name,  { fontSize: '22px', fill: color, fontFamily: 'monospace' }));
            this.tableGroup.add(this.add.text(W / 2 + 30,  y, pts,   { fontSize: '22px', fill: color, fontFamily: 'monospace' }));
        }
    }

    createInitialsUI(W, H) {
        const entryY = H - 200;

        this.add.text(W / 2, entryY - 40, `YOUR SCORE: ${this.finalScore}`, {
            fontSize: '20px', fill: '#44ffff', fontFamily: 'monospace'
        }).setOrigin(0.5);

        this.add.text(W / 2, entryY, 'ENTER YOUR INITIALS:', {
            fontSize: '18px', fill: '#ffffff', fontFamily: 'monospace'
        }).setOrigin(0.5);

        this.initialsDisplay = this.add.text(W / 2, entryY + 40, '___', {
            fontSize: '36px', fill: '#ffcc44', fontFamily: 'monospace',
            fontStyle: 'bold', stroke: '#886600', strokeThickness: 2
        }).setOrigin(0.5);

        this.add.text(W / 2, entryY + 90, 'TYPE UP TO 3 LETTERS  •  ENTER TO SAVE', {
            fontSize: '12px', fill: '#666688', fontFamily: 'monospace'
        }).setOrigin(0.5);

        // Cursor blink on initials display
        this.tweens.add({ targets: this.initialsDisplay, alpha: 0.5, duration: 400, yoyo: true, repeat: -1 });

        this.input.keyboard.on('keydown', this.handleInitialsKey, this);
    }

    handleInitialsKey(event) {
        if (this.saved) return;

        if (event.key.match(/^[A-Za-z]$/) && this.initials.length < 3) {
            this.initials += event.key.toUpperCase();
        } else if (event.code === 'Backspace') {
            this.initials = this.initials.slice(0, -1);
        } else if ((event.code === 'Enter' || event.code === 'Space') && this.initials.length > 0) {
            this.saveAndShow();
            return;
        }

        // Update display: show typed chars + underscores for remaining
        const display = this.initials.padEnd(3, '_');
        this.initialsDisplay.setText(display);
    }

    saveAndShow() {
        this.saved = true;
        this.input.keyboard.off('keydown', this.handleInitialsKey, this);
        insertScore(this.initials, this.finalScore);
        this.tableGroup.clear(true, true);
        this.renderTable();
        this.initialsDisplay.setText('SAVED!').setStyle({ fill: '#44ff88' });
        this.tweens.killTweensOf(this.initialsDisplay);
        this.initialsDisplay.setAlpha(1);
        this.time.delayedCall(1200, () => this.createPlayAgainPrompt(this.scale.width, this.scale.height));
    }

    createPlayAgainPrompt(W, H) {
        const prompt = this.add.text(W / 2, H - 60, 'PRESS SPACE TO PLAY AGAIN', {
            fontSize: '17px', fill: '#ffffff', fontFamily: 'monospace'
        }).setOrigin(0.5);
        this.tweens.add({ targets: prompt, alpha: 0, duration: 500, yoyo: true, repeat: -1 });

        this.input.keyboard.once('keydown-SPACE', () => this.scene.start('TitleScene'));
        this.input.once('pointerdown', () => this.scene.start('TitleScene'));
    }
}

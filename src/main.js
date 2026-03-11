import BootScene         from './scenes/BootScene.js';
import TitleScene        from './scenes/TitleScene.js';
import ShipSelectScene   from './scenes/ShipSelectScene.js';
import GameScene         from './scenes/GameScene.js';
import LevelCompleteScene from './scenes/LevelCompleteScene.js';
import GameOverScene     from './scenes/GameOverScene.js';
import LeaderboardScene  from './scenes/LeaderboardScene.js';

const config = {
    type: Phaser.AUTO,
    width: 480,
    height: 640,
    backgroundColor: '#000011',
    physics: {
        default: 'arcade',
        arcade: { gravity: { y: 0 }, debug: false }
    },
    scene: [BootScene, TitleScene, ShipSelectScene, GameScene, LevelCompleteScene, GameOverScene, LeaderboardScene]
};

new Phaser.Game(config);

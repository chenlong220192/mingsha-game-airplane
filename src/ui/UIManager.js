import { GAME_CONFIG } from '../config/gameConfig.js';

export class UIManager {
    constructor() {
        this.gameUI = null;
        this.gameOverScreen = null;
        this.instructions = null;
        this.scoreElement = null;
        this.livesElement = null;
        this.levelElement = null;
        this.finalScoreElement = null;
        this.finalLevelElement = null;
    }
    
    init() {
        this.createGameUI();
        this.createGameOverScreen();
        this.createInstructions();
    }
    
    createGameUI() {
        // Create game UI container
        this.gameUI = document.createElement('div');
        this.gameUI.className = 'game-ui';
        this.gameUI.style.cssText = `
            position: absolute;
            top: 20px;
            left: 20px;
            color: ${GAME_CONFIG.ui.colors.text};
            font-size: ${GAME_CONFIG.ui.fontSize.medium};
            font-weight: bold;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
            z-index: 10;
        `;
        
        // Create score display
        this.scoreElement = document.createElement('div');
        this.scoreElement.innerHTML = '得分: <span id="score">0</span>';
        this.gameUI.appendChild(this.scoreElement);
        
        // Create lives display
        this.livesElement = document.createElement('div');
        this.livesElement.innerHTML = '生命: <span id="lives">3</span>';
        this.gameUI.appendChild(this.livesElement);
        
        // Create level display
        this.levelElement = document.createElement('div');
        this.levelElement.innerHTML = '等级: <span id="level">1</span>';
        this.gameUI.appendChild(this.levelElement);
    }
    
    createGameOverScreen() {
        // Create game over screen
        this.gameOverScreen = document.createElement('div');
        this.gameOverScreen.id = 'gameOver';
        this.gameOverScreen.className = 'game-over';
        this.gameOverScreen.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: ${GAME_CONFIG.ui.colors.background};
            color: ${GAME_CONFIG.ui.colors.text};
            padding: 30px;
            border-radius: 15px;
            text-align: center;
            display: none;
            z-index: 20;
        `;
        
        // Create game over title
        const title = document.createElement('h2');
        title.textContent = '游戏结束';
        title.style.cssText = `
            font-size: ${GAME_CONFIG.ui.fontSize.large};
            margin-bottom: 20px;
            color: #ff6b6b;
        `;
        this.gameOverScreen.appendChild(title);
        
        // Create final score display
        this.finalScoreElement = document.createElement('p');
        this.finalScoreElement.innerHTML = '最终得分: <span id="finalScore">0</span>';
        this.finalScoreElement.style.fontSize = GAME_CONFIG.ui.fontSize.medium;
        this.gameOverScreen.appendChild(this.finalScoreElement);
        
        // Create final level display
        this.finalLevelElement = document.createElement('p');
        this.finalLevelElement.innerHTML = '最高等级: <span id="finalLevel">1</span>';
        this.finalLevelElement.style.fontSize = GAME_CONFIG.ui.fontSize.medium;
        this.gameOverScreen.appendChild(this.finalLevelElement);
        
        // Create restart button
        const restartBtn = document.createElement('button');
        restartBtn.className = 'restart-btn';
        restartBtn.textContent = '重新开始';
        restartBtn.style.cssText = `
            background: ${GAME_CONFIG.ui.colors.button};
            color: ${GAME_CONFIG.ui.colors.text};
            border: none;
            padding: 12px 24px;
            font-size: 16px;
            border-radius: 25px;
            cursor: pointer;
            transition: all 0.3s ease;
        `;
        
        restartBtn.addEventListener('mouseenter', () => {
            restartBtn.style.transform = 'translateY(-2px)';
            restartBtn.style.boxShadow = `0 5px 15px ${GAME_CONFIG.ui.colors.buttonHover}`;
        });
        
        restartBtn.addEventListener('mouseleave', () => {
            restartBtn.style.transform = 'translateY(0)';
            restartBtn.style.boxShadow = 'none';
        });
        
        this.gameOverScreen.appendChild(restartBtn);
    }
    
    createInstructions() {
        // Create instructions
        this.instructions = document.createElement('div');
        this.instructions.className = 'instructions';
        this.instructions.style.cssText = `
            position: absolute;
            bottom: 20px;
            left: 20px;
            color: ${GAME_CONFIG.ui.colors.text};
            font-size: ${GAME_CONFIG.ui.fontSize.small};
            text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.7);
            z-index: 10;
        `;
        
        const controls = document.createElement('div');
        controls.innerHTML = 'WASD 或 方向键: 移动飞机';
        this.instructions.appendChild(controls);
        
        const shooting = document.createElement('div');
        shooting.innerHTML = '移动方向决定射击方向';
        this.instructions.appendChild(shooting);
    }
    
    appendToContainer(container) {
        container.appendChild(this.gameUI);
        container.appendChild(this.gameOverScreen);
        container.appendChild(this.instructions);
    }
    
    updateGameState(gameState) {
        document.getElementById('score').textContent = gameState.score;
        document.getElementById('lives').textContent = gameState.lives;
        document.getElementById('level').textContent = gameState.level;
    }
    
    showGameOver(finalScore, finalLevel) {
        document.getElementById('finalScore').textContent = finalScore;
        document.getElementById('finalLevel').textContent = finalLevel;
        this.gameOverScreen.style.display = 'block';
    }
    
    hideGameOver() {
        this.gameOverScreen.style.display = 'none';
    }
    
    setRestartCallback(callback) {
        const restartBtn = this.gameOverScreen.querySelector('.restart-btn');
        restartBtn.onclick = callback;
    }
} 
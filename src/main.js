import { GameManager } from './game/GameManager.js';
import { UIManager } from './ui/UIManager.js';
import { InputManager } from './utils/InputManager.js';

class Game {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.gameManager = null;
        this.uiManager = null;
        this.inputManager = null;
        this.gameLoop = null;
        this.isRunning = false;
    }
    
    async init() {
        this.setupCanvas();
        await this.setupManagers();
        this.setupEventListeners();
        this.start();
    }
    
    setupCanvas() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        // Set canvas size
        this.canvas.width = 800;
        this.canvas.height = 600;
    }
    
    async setupManagers() {
        // Initialize input manager first
        this.inputManager = new InputManager();
        this.inputManager.init();
        
        // Initialize game manager
        this.gameManager = new GameManager();
        await this.gameManager.init(this.canvas, this.inputManager);
        
        // Initialize UI manager
        this.uiManager = new UIManager();
        this.uiManager.init();
        this.uiManager.appendToContainer(document.querySelector('.game-container'));
        
        // Set restart callback
        this.uiManager.setRestartCallback(() => {
            this.restart();
        });
    }
    
    setupEventListeners() {
        // Handle window resize
        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }
    
    start() {
        this.isRunning = true;
        this.gameLoop = requestAnimationFrame(() => this.update());
    }
    
    update() {
        if (!this.isRunning) return;
        
        // Update game state
        this.gameManager.update();
        
        // Update UI
        const gameState = this.gameManager.getGameState();
        this.uiManager.updateGameState(gameState);
        
        // Check if game is over
        if (!gameState.gameRunning) {
            this.uiManager.showGameOver(gameState.score, gameState.level);
            this.isRunning = false;
            return;
        }
        
        // Draw game
        this.gameManager.draw();
        
        // Continue game loop
        this.gameLoop = requestAnimationFrame(() => this.update());
    }
    
    async restart() {
        // Stop current game loop
        if (this.gameLoop) {
            cancelAnimationFrame(this.gameLoop);
        }
        
        // Reset managers
        await this.gameManager.restart();
        this.uiManager.hideGameOver();
        this.inputManager.clear();
        
        // Start new game
        this.start();
    }
    
    handleResize() {
        // Handle canvas resize if needed
        // For now, keep fixed size
    }
    
    pause() {
        this.isRunning = false;
        if (this.gameLoop) {
            cancelAnimationFrame(this.gameLoop);
        }
    }
    
    resume() {
        if (!this.isRunning) {
            this.start();
        }
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const game = new Game();
    game.init();
    
    // Make game globally accessible for debugging
    window.game = game;
}); 
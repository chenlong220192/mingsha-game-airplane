import { GAME_CONFIG } from '../config/gameConfig.js';
import { Player } from './Player.js';
import { Bullet } from './Bullet.js';
import { Enemy } from './Enemy.js';
import { ParticleSystem } from './Particle.js';
import { ImageManager } from '../utils/ImageManager.js';
import { LoadingScreen } from '../ui/LoadingScreen.js';

export class GameManager {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.gameRunning = true;
        this.inputManager = null;
        
        // Game state
        this.score = 0;
        this.lives = GAME_CONFIG.mechanics.lives;
        this.level = GAME_CONFIG.mechanics.initialLevel;
        
        // Game objects
        this.player = null;
        this.bullets = [];
        this.enemies = [];
        this.particleSystem = new ParticleSystem();
        
        // Image manager
        this.imageManager = new ImageManager();
        
        // Loading screen
        this.loadingScreen = new LoadingScreen();
        
        // Game timing
        this.lastEnemySpawn = 0;
        this.enemySpawnInterval = 1000; // 1 second
    }
    
    async init(canvas, inputManager) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.inputManager = inputManager;
        
        // Show loading screen
        this.loadingScreen.show();
        
        // Load images with progress updates
        this.imageManager.setLoadCompleteCallback(() => {
            this.loadingScreen.hide();
        });
        
        // Update loading progress
        const progressInterval = setInterval(() => {
            const progress = this.imageManager.getLoadProgress();
            this.loadingScreen.updateProgress(progress);
        }, 100);
        
        await this.imageManager.loadAll();
        clearInterval(progressInterval);
        
        // Initialize game objects
        this.player = new Player();
        this.bullets = [];
        this.enemies = [];
        this.particleSystem.clear();
        
        // Reset game state
        this.score = 0;
        this.lives = GAME_CONFIG.mechanics.lives;
        this.level = GAME_CONFIG.mechanics.initialLevel;
        this.gameRunning = true;
    }
    
    update() {
        if (!this.gameRunning) return;
        
        // Update player
        this.player.update(this.inputManager);
        
        // Handle player shooting
        const bulletData = this.player.shoot();
        if (bulletData) {
            this.bullets.push(new Bullet(
                bulletData.x,
                bulletData.y,
                bulletData.vx,
                bulletData.vy
            ));
        }
        
        // Update bullets
        this.bullets = this.bullets.filter(bullet => {
            bullet.update();
            return bullet.active;
        });
        
        // Update enemies
        this.enemies = this.enemies.filter(enemy => {
            const result = enemy.update();
            if (result === 'loseLife') {
                this.lives--;
            }
            return enemy.active;
        });
        
        // Update particles
        this.particleSystem.update();
        
        // Spawn enemies
        this.spawnEnemies();
        
        // Check collisions
        this.checkCollisions();
        
        // Update level
        this.updateLevel();
        
        // Check game over
        this.checkGameOver();
    }
    
    spawnEnemies() {
        const now = Date.now();
        if (now - this.lastEnemySpawn > this.enemySpawnInterval) {
            if (Math.random() < GAME_CONFIG.mechanics.enemySpawnRate + this.level * 0.005) {
                this.enemies.push(new Enemy());
            }
            this.lastEnemySpawn = now;
            
            // Increase spawn rate with level
            this.enemySpawnInterval = Math.max(200, 1000 - this.level * 50);
        }
    }
    
    checkCollisions() {
        // Bullet vs Enemy
        this.bullets.forEach(bullet => {
            this.enemies.forEach(enemy => {
                if (bullet.active && enemy.active && bullet.checkCollision(enemy)) {
                    bullet.active = false;
                    
                    if (enemy.takeDamage(bullet.damage)) {
                        enemy.active = false;
                        this.score += 10;
                        
                        // Create explosion particles
                        this.particleSystem.createEnemyExplosionParticles(
                            enemy.x + enemy.width / 2,
                            enemy.y + enemy.height / 2
                        );
                    } else {
                        // Create hit particles
                        this.particleSystem.createBulletHitParticles(bullet.x, bullet.y);
                    }
                }
            });
        });
        
        // Player vs Enemy
        this.enemies.forEach(enemy => {
            if (enemy.active && enemy.checkCollision(this.player)) {
                enemy.active = false;
                this.lives--;
                
                if (this.player.takeDamage(20)) {
                    this.gameRunning = false;
                }
                
                // Create damage particles
                this.particleSystem.createPlayerDamageParticles(
                    this.player.x + this.player.width / 2,
                    this.player.y + this.player.height / 2
                );
            }
        });
    }
    
    updateLevel() {
        if (this.score > this.level * GAME_CONFIG.mechanics.levelScoreMultiplier) {
            this.level++;
        }
    }
    
    checkGameOver() {
        if (this.lives <= 0 || this.player.health <= 0) {
            this.gameRunning = false;
        }
    }
    
    draw() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw background
        this.ctx.fillStyle = GAME_CONFIG.canvas.backgroundColor;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw game objects with image manager
        this.player.draw(this.ctx, this.imageManager);
        
        this.bullets.forEach(bullet => bullet.draw(this.ctx, this.imageManager));
        this.enemies.forEach(enemy => enemy.draw(this.ctx, this.imageManager));
        this.particleSystem.draw(this.ctx);
    }
    
    // Input handling is now managed by InputManager
    
    async restart() {
        await this.init(this.canvas, this.inputManager);
    }
    
    getGameState() {
        return {
            score: this.score,
            lives: this.lives,
            level: this.level,
            playerHealth: this.player.health,
            gameRunning: this.gameRunning
        };
    }
} 
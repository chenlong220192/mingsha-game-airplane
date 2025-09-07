import { GAME_CONFIG } from '../config/gameConfig.js';

export class Player {
    constructor() {
        const config = GAME_CONFIG.player;
        this.x = GAME_CONFIG.canvas.width / 2 - config.width / 2;
        this.y = GAME_CONFIG.canvas.height - config.height - 20;
        this.width = config.width;
        this.height = config.height;
        this.speed = config.speed;
        this.health = config.health;
        this.maxHealth = config.health;
        this.lastShot = 0;
        this.shootDelay = config.shootDelay;
        this.bulletSpeed = config.bulletSpeed;
        this.bulletRadius = config.bulletRadius;
        this.colors = config.colors;
        
        // Shooting direction (default: upward)
        this.shootDirection = { x: 0, y: -1 };
    }
    
    update(inputManager) {
        // Get movement vector from input manager
        const movement = inputManager.getMovementVector();
        const shootDirection = inputManager.getShootDirection();
        
        // Update position
        this.x += movement.x * this.speed;
        this.y += movement.y * this.speed;
        
        // Update shoot direction
        this.shootDirection = shootDirection;
        
        // Boundaries
        this.x = Math.max(0, Math.min(GAME_CONFIG.canvas.width - this.width, this.x));
        this.y = Math.max(0, Math.min(GAME_CONFIG.canvas.height - this.height, this.y));
        
        // Auto-shoot
        if (Date.now() - this.lastShot > this.shootDelay) {
            this.shoot();
            this.lastShot = Date.now();
        }
    }
    
    shoot() {
        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;
        
        const vx = this.shootDirection.x * this.bulletSpeed;
        const vy = this.shootDirection.y * this.bulletSpeed;
        
        return {
            x: centerX,
            y: centerY,
            vx: vx,
            vy: vy,
            radius: this.bulletRadius
        };
    }
    
    takeDamage(damage) {
        this.health = Math.max(0, this.health - damage);
        return this.health <= 0;
    }
    
    draw(ctx, imageManager = null) {
        if (imageManager && imageManager.getImage('player')) {
            // 使用SVG图片
            const img = imageManager.getImage('player');
            ctx.drawImage(img, this.x, this.y, this.width, this.height);
        } else {
            // 回退到原始绘制方式
            ctx.fillStyle = this.colors.primary;
            ctx.fillRect(this.x, this.y, this.width, this.height);
            
            ctx.fillStyle = this.colors.secondary;
            ctx.fillRect(this.x + 5, this.y + 5, 30, 30);
            ctx.fillStyle = this.colors.accent;
            ctx.fillRect(this.x + 10, this.y + 10, 20, 20);
        }
        
        // Draw health bar
        this.drawHealthBar(ctx);
    }
    
    drawHealthBar(ctx) {
        const barWidth = this.width;
        const barHeight = 6;
        const barX = this.x;
        const barY = this.y - 10;
        
        // Background
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(barX, barY, barWidth, barHeight);
        
        // Health
        const healthPercent = this.health / this.maxHealth;
        ctx.fillStyle = healthPercent > 0.5 ? '#4CAF50' : healthPercent > 0.25 ? '#FF9800' : '#F44336';
        ctx.fillRect(barX, barY, barWidth * healthPercent, barHeight);
        
        // Border
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 1;
        ctx.strokeRect(barX, barY, barWidth, barHeight);
    }
} 
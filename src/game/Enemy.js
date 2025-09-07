import { GAME_CONFIG } from '../config/gameConfig.js';

export class Enemy {
    constructor() {
        const config = GAME_CONFIG.enemy;
        
        this.width = config.minWidth + Math.random() * (config.maxWidth - config.minWidth);
        this.height = config.minHeight + Math.random() * (config.maxHeight - config.minHeight);
        this.x = Math.random() * (GAME_CONFIG.canvas.width - this.width);
        this.y = -this.height;
        this.speed = config.minSpeed + Math.random() * (config.maxSpeed - config.minSpeed);
        this.health = config.minHealth + Math.random() * (config.maxHealth - config.minHealth);
        this.maxHealth = this.health;
        this.active = true;
        this.colors = config.colors;
        
        // Determine enemy type
        this.type = Math.random() < config.fastEnemyChance ? 'fast' : 'normal';
        
        if (this.type === 'fast') {
            this.speed *= config.fastEnemySpeedMultiplier;
            this.health *= config.fastEnemyHealthMultiplier;
            this.maxHealth = this.health;
        }
    }
    
    update() {
        this.y += this.speed;
        
        // Remove enemy if it goes off screen
        if (this.y > GAME_CONFIG.canvas.height) {
            this.active = false;
            return 'loseLife';
        }
        
        return null;
    }
    
    takeDamage(damage) {
        this.health = Math.max(0, this.health - damage);
        return this.health <= 0;
    }
    
    draw(ctx, imageManager = null) {
        const healthPercent = this.health / this.maxHealth;
        
        if (imageManager) {
            // 使用SVG图片
            const imageKey = this.type === 'fast' ? 'enemyFast' : 'enemy';
            const img = imageManager.getImage(imageKey);
            
            if (img) {
                ctx.drawImage(img, this.x, this.y, this.width, this.height);
            } else {
                // 回退到原始绘制方式
                this.drawFallback(ctx);
            }
        } else {
            // 回退到原始绘制方式
            this.drawFallback(ctx);
        }
        
        // Health bar
        this.drawHealthBar(ctx, healthPercent);
    }
    
    drawFallback(ctx) {
        // Draw enemy body
        if (this.type === 'fast') {
            ctx.fillStyle = this.colors.fast;
        } else {
            ctx.fillStyle = this.colors.normal;
        }
        ctx.fillRect(this.x, this.y, this.width, this.height);
        
        // Draw enemy details
        ctx.fillStyle = this.colors.details;
        ctx.fillRect(this.x + 3, this.y + 3, this.width - 6, this.height - 6);
        
        // Draw enemy type indicator
        if (this.type === 'fast') {
            ctx.fillStyle = '#FFD700';
            ctx.fillRect(this.x + this.width - 8, this.y + 2, 6, 6);
        }
    }
    
    drawHealthBar(ctx, healthPercent) {
        const barWidth = this.width;
        const barHeight = 5;
        const barX = this.x;
        const barY = this.y - 10;
        
        // Background
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(barX, barY, barWidth, barHeight);
        
        // Health
        ctx.fillStyle = this.colors.healthBar;
        ctx.fillRect(barX, barY, barWidth * healthPercent, barHeight);
        
        // Border
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 1;
        ctx.strokeRect(barX, barY, barWidth, barHeight);
    }
    
    checkCollision(player) {
        return player.x < this.x + this.width &&
               player.x + player.width > this.x &&
               player.y < this.y + this.height &&
               player.y + player.height > this.y;
    }
} 
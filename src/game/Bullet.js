import { GAME_CONFIG } from '../config/gameConfig.js';

export class Bullet {
    constructor(x, y, vx, vy) {
        const config = GAME_CONFIG.bullet;
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.radius = config.radius;
        this.damage = config.damage;
        this.colors = config.colors;
        this.active = true;
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        
        // Remove bullets that are off screen
        if (this.x < 0 || this.x > GAME_CONFIG.canvas.width || 
            this.y < 0 || this.y > GAME_CONFIG.canvas.height) {
            this.active = false;
        }
    }
    
    draw(ctx, imageManager = null) {
        if (imageManager && imageManager.getImage('bullet')) {
            // 使用SVG图片
            const img = imageManager.getImage('bullet');
            const size = this.radius * 2;
            ctx.drawImage(img, this.x - this.radius, this.y - this.radius, size, size);
        } else {
            // 回退到原始绘制方式
            // Add glow effect
            ctx.shadowColor = this.colors.glow;
            ctx.shadowBlur = 10;
            
            // Draw bullet
            ctx.fillStyle = this.colors.primary;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
            
            // Reset shadow
            ctx.shadowBlur = 0;
        }
    }
    
    checkCollision(enemy) {
        // 使用矩形碰撞检测，更准确
        return this.x + this.radius > enemy.x &&
               this.x - this.radius < enemy.x + enemy.width &&
               this.y + this.radius > enemy.y &&
               this.y - this.radius < enemy.y + enemy.height;
    }
} 
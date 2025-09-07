import { GAME_CONFIG } from '../config/gameConfig.js';

export class Particle {
    constructor(x, y, vx, vy, color, life) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.color = color;
        this.life = life;
        this.maxLife = life;
        this.active = true;
        this.size = 3;
    }
    
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life--;
        
        // Fade out effect
        this.vx *= 0.98;
        this.vy *= 0.98;
        
        if (this.life <= 0) {
            this.active = false;
        }
    }
    
    draw(ctx) {
        const alpha = this.life / this.maxLife;
        ctx.globalAlpha = alpha;
        
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.size, this.size);
        
        ctx.globalAlpha = 1;
    }
}

export class ParticleSystem {
    constructor() {
        this.particles = [];
        this.config = GAME_CONFIG.particle;
    }
    
    createBulletHitParticles(x, y) {
        for (let i = 0; i < this.config.bulletHitCount; i++) {
            this.particles.push(new Particle(
                x,
                y,
                (Math.random() - 0.5) * 4,
                (Math.random() - 0.5) * 4,
                this.config.colors.bulletHit,
                this.config.bulletHitLife
            ));
        }
    }
    
    createEnemyExplosionParticles(x, y) {
        for (let i = 0; i < this.config.enemyExplosionCount; i++) {
            this.particles.push(new Particle(
                x,
                y,
                (Math.random() - 0.5) * 6,
                (Math.random() - 0.5) * 6,
                this.config.colors.enemyExplosion,
                this.config.enemyExplosionLife
            ));
        }
    }
    
    createPlayerDamageParticles(x, y) {
        for (let i = 0; i < this.config.playerDamageCount; i++) {
            this.particles.push(new Particle(
                x,
                y,
                (Math.random() - 0.5) * 8,
                (Math.random() - 0.5) * 8,
                this.config.colors.playerDamage,
                this.config.playerDamageLife
            ));
        }
    }
    
    update() {
        this.particles = this.particles.filter(particle => {
            particle.update();
            return particle.active;
        });
    }
    
    draw(ctx) {
        this.particles.forEach(particle => particle.draw(ctx));
    }
    
    clear() {
        this.particles = [];
    }
} 
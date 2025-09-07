// Game Configuration
export const GAME_CONFIG = {
    // Canvas settings
    canvas: {
        width: 800,
        height: 600,
        backgroundColor: 'rgba(135, 206, 235, 0.1)'
    },

    // Player settings
    player: {
        width: 40,
        height: 40,
        speed: 5,
        health: 100,
        shootDelay: 200,
        bulletSpeed: 8,
        bulletRadius: 3,
        colors: {
            primary: '#4CAF50',
            secondary: '#2E7D32',
            accent: '#81C784'
        }
    },

    // Enemy settings
    enemy: {
        minWidth: 30,
        maxWidth: 50,
        minHeight: 30,
        maxHeight: 50,
        minSpeed: 2,
        maxSpeed: 5,
        minHealth: 20,
        maxHealth: 50,
        fastEnemyChance: 0.3,
        fastEnemySpeedMultiplier: 1.5,
        fastEnemyHealthMultiplier: 0.7,
        colors: {
            normal: '#F44336',
            fast: '#FF5722',
            healthBar: '#4CAF50',
            details: '#D32F2F'
        }
    },

    // Bullet settings
    bullet: {
        radius: 3,
        speed: 8,
        damage: 25,
        colors: {
            primary: '#FFD700',
            glow: '#FFD700'
        }
    },

    // Particle settings
    particle: {
        bulletHitCount: 5,
        bulletHitLife: 20,
        enemyExplosionCount: 15,
        enemyExplosionLife: 30,
        playerDamageCount: 10,
        playerDamageLife: 25,
        colors: {
            bulletHit: '#FFD700',
            enemyExplosion: '#FF5722',
            playerDamage: '#FF0000'
        }
    },

    // Game mechanics
    mechanics: {
        enemySpawnRate: 0.02,
        levelScoreMultiplier: 100,
        lives: 10,
        initialLevel: 1
    },

    // UI settings
    ui: {
        colors: {
            text: 'white',
            background: 'rgba(0, 0, 0, 0.8)',
            button: 'linear-gradient(45deg, #ff6b6b, #ee5a24)',
            buttonHover: 'rgba(255, 107, 107, 0.4)'
        },
        fontSize: {
            small: '14px',
            medium: '18px',
            large: '32px'
        }
    },

    // Controls
    controls: {
        keys: {
            up: ['w', 'arrowup'],
            down: ['s', 'arrowdown'],
            left: ['a', 'arrowleft'],
            right: ['d', 'arrowright'],
            shoot: [' ']
        }
    }
};

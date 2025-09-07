# 🎮 游戏机制配置指南

## 📋 概述

本文档详细说明如何修改和自定义鸣沙打飞机游戏的各项机制，包括游戏难度、玩家属性、敌机行为、粒子效果等。通过调整这些参数，你可以创建完全不同的游戏体验。

## ⚙️ 配置文件结构

游戏的所有配置都集中在 `src/config/gameConfig.js` 文件中，采用分层结构设计：

```javascript
export const GAME_CONFIG = {
    canvas: { ... },        // 画布和渲染配置
    player: { ... },        // 玩家相关配置
    enemy: { ... },         // 敌机相关配置
    bullet: { ... },        // 子弹相关配置
    particle: { ... },      // 粒子效果配置
    mechanics: { ... },     // 游戏机制配置
    ui: { ... },            // 界面配置
    controls: { ... }       // 控制配置
}
```

## 🎯 游戏难度配置

### 基础难度参数

```javascript
mechanics: {
    // 敌机生成率 (0.01-0.06)
    // 数值越大，敌机出现越频繁
    enemySpawnRate: 0.02,
    
    // 升级所需分数 (30-300)
    // 数值越小，升级越快
    levelScoreMultiplier: 100,
    
    // 初始生命值 (1-10)
    lives: 3,
    
    // 玩家受伤值 (10-50)
    playerDamage: 20,
    
    // 敌机受伤值 (15-40)
    enemyDamage: 25,
    
    // 击落敌机得分 (5-25)
    scorePerEnemy: 10
}
```

### 预设难度模式

#### 🟢 新手模式
```javascript
mechanics: {
    enemySpawnRate: 0.01,        // 低生成率
    levelScoreMultiplier: 200,   // 慢速升级
    lives: 5,                    // 多生命
    playerDamage: 15,            // 低伤害
    enemyDamage: 20,             // 低伤害
    scorePerEnemy: 15            // 高得分
}
```

#### 🟡 标准模式
```javascript
mechanics: {
    enemySpawnRate: 0.02,        // 标准生成率
    levelScoreMultiplier: 100,   // 标准升级速度
    lives: 3,                    // 标准生命值
    playerDamage: 20,            // 标准伤害
    enemyDamage: 25,             // 标准伤害
    scorePerEnemy: 10            // 标准得分
}
```

#### 🔴 困难模式
```javascript
mechanics: {
    enemySpawnRate: 0.04,        // 高生成率
    levelScoreMultiplier: 50,    // 快速升级
    lives: 2,                    // 少生命
    playerDamage: 30,            // 高伤害
    enemyDamage: 35,             // 高伤害
    scorePerEnemy: 8             // 低得分
}
```

#### ⚫ 地狱模式
```javascript
mechanics: {
    enemySpawnRate: 0.06,        // 极高生成率
    levelScoreMultiplier: 30,    // 极快升级
    lives: 1,                    // 单生命
    playerDamage: 40,            // 极高伤害
    enemyDamage: 40,             // 极高伤害
    scorePerEnemy: 5             // 极低得分
}
```

## 🚀 玩家属性配置

### 基础属性

```javascript
player: {
    // 移动速度 (2-15)
    // 数值越大，移动越快
    speed: 5,
    
    // 生命值 (50-500)
    health: 100,
    
    // 射击延迟毫秒 (50-1000)
    // 数值越小，射击越快
    shootDelay: 200,
    
    // 子弹速度 (4-20)
    bulletSpeed: 8,
    
    // 子弹伤害 (15-80)
    bulletDamage: 25,
    
    // 子弹半径 (2-8)
    bulletRadius: 3
}
```

### 玩家类型预设

#### 🛡️ 坦克型玩家
```javascript
player: {
    speed: 3,              // 慢速移动
    health: 200,           // 高生命值
    shootDelay: 300,       // 慢速射击
    bulletSpeed: 6,        // 慢速子弹
    bulletDamage: 40,      // 高伤害
    bulletRadius: 5        // 大子弹
}
```

#### ⚡ 敏捷型玩家
```javascript
player: {
    speed: 8,              // 快速移动
    health: 80,            // 低生命值
    shootDelay: 150,       // 快速射击
    bulletSpeed: 12,       // 快速子弹
    bulletDamage: 20,      // 低伤害
    bulletRadius: 2        // 小子弹
}
```

#### 🎯 狙击型玩家
```javascript
player: {
    speed: 4,              // 中等移动
    health: 120,           // 中等生命值
    shootDelay: 100,       // 极快射击
    bulletSpeed: 15,       // 极快子弹
    bulletDamage: 50,      // 极高伤害
    bulletRadius: 3        // 标准子弹
}
```

## 👾 敌机配置

### 基础属性

```javascript
enemy: {
    // 尺寸范围
    minWidth: 30,          // 最小宽度 (20-50)
    maxWidth: 50,          // 最大宽度 (40-80)
    minHeight: 30,         // 最小高度 (20-50)
    maxHeight: 50,         // 最大高度 (40-80)
    
    // 移动速度
    minSpeed: 2,           // 最小速度 (0.5-5)
    maxSpeed: 5,           // 最大速度 (3-12)
    
    // 生命值
    minHealth: 20,         // 最小生命值 (5-50)
    maxHealth: 50,         // 最大生命值 (30-150)
    
    // 特殊属性
    fastEnemyChance: 0.3,  // 快速敌机概率 (0.05-0.6)
    fastEnemySpeedMultiplier: 1.5,    // 快速敌机速度倍数
    fastEnemyHealthMultiplier: 0.7    // 快速敌机生命值倍数
}
```

### 敌机类型预设

#### 🟢 新手敌机
```javascript
enemy: {
    minWidth: 40,          // 大尺寸，易击中
    maxWidth: 60,
    minSpeed: 1,           // 慢速，易躲避
    maxSpeed: 3,
    minHealth: 15,         // 低生命值，易击毁
    maxHealth: 30,
    fastEnemyChance: 0.1   // 少量快速敌机
}
```

#### 🟡 标准敌机
```javascript
enemy: {
    minWidth: 30,          // 标准尺寸
    maxWidth: 50,
    minSpeed: 2,           // 标准速度
    maxSpeed: 5,
    minHealth: 20,         // 标准生命值
    maxHealth: 50,
    fastEnemyChance: 0.3   // 标准快速敌机比例
}
```

#### 🔴 精英敌机
```javascript
enemy: {
    minWidth: 25,          // 小尺寸，难击中
    maxWidth: 40,
    minSpeed: 4,           // 快速，难躲避
    maxSpeed: 8,
    minHealth: 40,         // 高生命值，难击毁
    maxHealth: 80,
    fastEnemyChance: 0.5   // 大量快速敌机
}
```

## 💥 粒子效果配置

### 基础参数

```javascript
particle: {
    // 子弹命中效果
    bulletHitCount: 5,           // 粒子数量 (2-15)
    bulletHitLife: 20,           // 粒子寿命 (10-40)
    
    // 敌机爆炸效果
    enemyExplosionCount: 15,     // 粒子数量 (8-30)
    enemyExplosionLife: 30,      // 粒子寿命 (20-50)
    
    // 玩家受伤效果
    playerDamageCount: 10,       // 粒子数量 (5-20)
    playerDamageLife: 25         // 粒子寿命 (15-40)
}
```

### 视觉效果预设

#### 🎨 华丽效果
```javascript
particle: {
    bulletHitCount: 12,          // 大量命中粒子
    bulletHitLife: 35,           // 长寿命
    enemyExplosionCount: 25,     // 大量爆炸粒子
    enemyExplosionLife: 45,      // 长寿命
    playerDamageCount: 18,       // 大量伤害粒子
    playerDamageLife: 35         // 长寿命
}
```

#### ⚡ 性能优化
```javascript
particle: {
    bulletHitCount: 3,           // 少量命中粒子
    bulletHitLife: 15,           // 短寿命
    enemyExplosionCount: 10,     // 少量爆炸粒子
    enemyExplosionLife: 25,      // 短寿命
    playerDamageCount: 6,        // 少量伤害粒子
    playerDamageLife: 20         // 短寿命
}
```

## 🎮 游戏模式配置

### 经典模式
```javascript
mechanics: {
    enemySpawnRate: 0.02,
    levelScoreMultiplier: 100,
    lives: 3,
    scorePerEnemy: 10
}
```

### 生存模式
```javascript
mechanics: {
    enemySpawnRate: 0.015,       // 低生成率
    levelScoreMultiplier: 150,   // 慢速升级
    lives: 5,                    // 多生命
    scorePerEnemy: 8             // 低得分
}
```

### 挑战模式
```javascript
mechanics: {
    enemySpawnRate: 0.05,        // 高生成率
    levelScoreMultiplier: 30,    // 快速升级
    lives: 1,                    // 单生命
    scorePerEnemy: 20            // 高得分
}
```

### 练习模式
```javascript
mechanics: {
    enemySpawnRate: 0.008,       // 极低生成率
    levelScoreMultiplier: 300,   // 极慢升级
    lives: 10,                   // 极多生命
    scorePerEnemy: 25            // 极高得分
}
```

## 🔧 高级配置技巧

### 动态难度调整
```javascript
// 根据玩家表现动态调整难度
class DynamicDifficulty {
    adjustDifficulty(playerScore, playerLives) {
        if (playerScore > 1000 && playerLives > 2) {
            // 玩家表现好，增加难度
            GAME_CONFIG.mechanics.enemySpawnRate *= 1.2;
            GAME_CONFIG.enemy.minSpeed *= 1.1;
        } else if (playerScore < 200 && playerLives < 2) {
            // 玩家表现差，降低难度
            GAME_CONFIG.mechanics.enemySpawnRate *= 0.8;
            GAME_CONFIG.enemy.maxSpeed *= 0.9;
        }
    }
}
```

### 配置热重载
```javascript
// 支持运行时重新加载配置
class ConfigReloader {
    async reloadConfig() {
        try {
            // 重新导入配置文件
            const newConfig = await import('./gameConfig.js');
            Object.assign(GAME_CONFIG, newConfig.GAME_CONFIG);
            
            // 通知游戏系统配置变更
            this.notifyConfigChange();
        } catch (error) {
            console.error('配置重载失败:', error);
        }
    }
}
```

### 配置验证
```javascript
// 验证配置值的有效性
class ConfigValidator {
    validateConfig(config) {
        const errors = [];
        
        // 验证数值范围
        if (config.player.speed < 1 || config.player.speed > 15) {
            errors.push('玩家速度必须在1-15之间');
        }
        
        if (config.mechanics.lives < 1 || config.mechanics.lives > 10) {
            errors.push('生命值必须在1-10之间');
        }
        
        return errors;
    }
}
```

## 📊 配置效果预览

### 难度曲线图
```
难度等级: 1    2    3    4    5    6    7    8    9    10
敌机数量: █   ██  ███ ████ █████ ██████ ███████ ████████ █████████ ██████████
敌机速度: █   ██  ███ ████ █████ ██████ ███████ ████████ █████████ ██████████
敌机生命: █   ██  ███ ████ █████ ██████ ███████ ████████ █████████ ██████████
```

### 平衡性建议
- **新手玩家**: 使用新手模式配置
- **普通玩家**: 使用标准模式配置
- **高级玩家**: 使用困难模式配置
- **挑战玩家**: 使用地狱模式配置

## 🚨 注意事项

### 性能考虑
- 粒子数量过多会影响游戏性能
- 敌机生成率过高可能导致卡顿
- 建议在低端设备上使用性能优化配置

### 平衡性建议
- 修改一个参数时，考虑对其他参数的影响
- 测试配置变更后的游戏体验
- 保持游戏的挑战性和趣味性

### 兼容性
- 确保配置值在合理范围内
- 避免使用极端值
- 测试不同浏览器的兼容性

## 📝 配置示例文件

完整的配置示例请参考 `src/config/gameConfig.js` 文件，该文件包含了所有可配置参数的详细说明和默认值。

---

**通过合理配置这些参数，你可以创建出完全不同的游戏体验！** 🎉 
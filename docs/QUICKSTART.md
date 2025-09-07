# 🚀 快速开始指南

## ⚡ 5分钟快速体验

### 1. 启动游戏
```bash
# 方法1: 使用启动脚本
./start.sh

# 方法2: 使用Makefile
make dev

# 方法3: 直接使用Python
python3 -m http.server 8000
```

### 2. 打开浏览器
访问: `http://localhost:8000`

### 3. 开始游戏
- 使用 **WASD** 或 **方向键** 移动飞机
- 移动方向决定射击方向
- 击落敌机获得分数
- 避免与敌机碰撞

## 🎮 游戏控制

| 按键 | 功能 |
|------|------|
| W / ↑ | 向上移动 |
| S / ↓ | 向下移动 |
| A / ← | 向左移动 |
| D / → | 向右移动 |
| 移动方向 | 决定射击方向 |

## 🔧 开发环境设置

### 环境要求
- Node.js 14+ (可选)
- Python 3.x 或 2.x
- 现代浏览器 (Chrome 80+, Firefox 75+, Safari 13+)

### 安装依赖
```bash
# 安装npm依赖 (可选)
npm install

# 或使用yarn
yarn install
```

### 开发命令
```bash
# 启动开发服务器
make dev

# 构建项目
make build

# 清理构建文件
make clean

# 查看所有可用命令
make help
```

## 📁 项目结构概览

```
mingsha-game-airplane/
├── src/                    # 源代码
│   ├── config/            # 游戏配置
│   ├── game/              # 游戏逻辑
│   ├── ui/                # 用户界面
│   ├── utils/             # 工具函数
│   └── main.js            # 主文件
├── assets/images/          # 图片资源
├── dist/                   # 构建输出
└── index.html              # 主页面
```

## ⚙️ 快速配置

### 🎯 游戏机制快速调整

#### 1. 修改游戏难度
编辑 `src/config/gameConfig.js`:

```javascript
// 降低难度 - 适合新手
mechanics: {
    enemySpawnRate: 0.01,        // 减少敌机生成率 (0.01-0.05)
    levelScoreMultiplier: 200,   // 降低升级速度 (100-300)
    lives: 5,                    // 增加生命值 (3-10)
    scorePerEnemy: 15            // 增加得分 (10-25)
}

// 提高难度 - 适合高手
mechanics: {
    enemySpawnRate: 0.04,        // 增加敌机生成率 (0.02-0.06)
    levelScoreMultiplier: 50,    // 加快升级速度 (30-100)
    lives: 2,                    // 减少生命值 (1-3)
    scorePerEnemy: 5             // 减少得分 (5-15)
}

// 平衡难度 - 适合大多数玩家
mechanics: {
    enemySpawnRate: 0.02,        // 标准生成率
    levelScoreMultiplier: 100,   // 标准升级速度
    lives: 3,                    // 标准生命值
    scorePerEnemy: 10            // 标准得分
}
```

#### 2. 修改玩家属性
```javascript
// 增强玩家能力
player: {
    speed: 8,              // 增加移动速度 (5-12)
    health: 150,           // 增加生命值 (100-300)
    shootDelay: 100,       // 减少射击延迟 (100-300)
    bulletSpeed: 12,       // 增加子弹速度 (8-18)
    bulletDamage: 35,      // 增加子弹伤害 (25-60)
    bulletRadius: 4        // 增加子弹半径 (3-6)
}

// 削弱玩家能力
player: {
    speed: 3,              // 降低移动速度 (2-6)
    health: 80,            // 减少生命值 (50-120)
    shootDelay: 300,       // 增加射击延迟 (200-500)
    bulletSpeed: 6,        // 降低子弹速度 (4-10)
    bulletDamage: 20,      // 降低子弹伤害 (15-30)
    bulletRadius: 2        // 降低子弹半径 (2-4)
}
```

#### 3. 修改敌机属性
```javascript
// 降低敌机难度
enemy: {
    minSpeed: 1,           // 降低最小速度 (0.5-3)
    maxSpeed: 3,           // 降低最大速度 (2-6)
    minHealth: 10,         // 减少最小生命值 (5-20)
    maxHealth: 30,         // 减少最大生命值 (20-50)
    fastEnemyChance: 0.1   // 减少快速敌机概率 (0.05-0.3)
}

// 提高敌机难度
enemy: {
    minSpeed: 3,           // 提高最小速度 (2-5)
    maxSpeed: 7,           // 提高最大速度 (5-10)
    minHealth: 30,         // 增加最小生命值 (20-50)
    maxHealth: 80,         // 增加最大生命值 (50-120)
    fastEnemyChance: 0.5   // 增加快速敌机概率 (0.2-0.6)
}
```

#### 4. 自定义粒子效果
```javascript
// 增强视觉效果
particle: {
    bulletHitCount: 8,           // 增加命中粒子数 (5-12)
    bulletHitLife: 25,           // 延长命中粒子寿命 (20-35)
    enemyExplosionCount: 20,     // 增加爆炸粒子数 (15-30)
    enemyExplosionLife: 35,      // 延长爆炸粒子寿命 (25-45)
    playerDamageCount: 15,       // 增加伤害粒子数 (10-20)
    playerDamageLife: 30         // 延长伤害粒子寿命 (25-40)
}

// 减少视觉效果 (提升性能)
particle: {
    bulletHitCount: 3,           // 减少命中粒子数 (2-5)
    bulletHitLife: 15,           // 缩短命中粒子寿命 (10-20)
    enemyExplosionCount: 10,     // 减少爆炸粒子数 (8-15)
    enemyExplosionLife: 25,      // 缩短爆炸粒子寿命 (20-30)
    playerDamageCount: 5,        // 减少伤害粒子数 (3-8)
    playerDamageLife: 20         // 缩短伤害粒子寿命 (15-25)
}
```

#### 5. 调整游戏平衡
```javascript
// 快速游戏模式
mechanics: {
    enemySpawnRate: 0.05,        // 高生成率
    levelScoreMultiplier: 30,    // 快速升级
    lives: 1,                    // 单生命挑战
    scorePerEnemy: 20            // 高得分
}

// 生存模式
mechanics: {
    enemySpawnRate: 0.015,       // 低生成率
    levelScoreMultiplier: 150,   // 慢速升级
    lives: 5,                    // 多生命
    scorePerEnemy: 8             // 标准得分
}
```

## 🐛 常见问题

### Q: 游戏无法启动
**A:** 检查浏览器控制台错误信息，确保：
- 使用现代浏览器
- 通过HTTP服务器访问 (不是直接打开HTML文件)
- 所有文件路径正确

### Q: 图片无法显示
**A:** 检查：
- 图片文件是否存在
- 文件路径是否正确
- 浏览器是否支持SVG

### Q: 游戏运行缓慢
**A:** 尝试：
- 关闭其他占用资源的程序
- 使用Chrome或Firefox最新版本
- 检查浏览器硬件加速设置

### Q: 碰撞检测不准确
**A:** 已修复碰撞检测问题，如果仍有问题：
- 检查游戏配置参数
- 查看控制台错误信息
- 重新构建项目

## 🔍 调试技巧

### 浏览器开发者工具
1. 按 `F12` 打开开发者工具
2. 查看 `Console` 标签页的错误信息
3. 使用 `Network` 标签页检查资源加载
4. 使用 `Performance` 标签页分析性能

### 游戏调试
```javascript
// 在浏览器控制台中
// 查看游戏状态
console.log(game.gameManager.getGameState());

// 暂停游戏
game.pause();

// 恢复游戏
game.resume();
```

### 日志输出
游戏会在控制台输出有用的信息：
- 图片加载进度
- 游戏状态变化
- 错误和警告信息

## 📚 下一步

### 学习代码结构
- 阅读 `src/main.js` 了解游戏初始化流程
- 查看 `src/game/GameManager.js` 了解游戏逻辑
- 研究 `src/config/gameConfig.js` 了解配置系统

### 尝试修改
- 修改游戏配置参数
- 添加新的敌机类型
- 调整游戏平衡性
- 自定义UI样式

### 扩展功能
- 添加音效系统
- 实现存档功能
- 创建新关卡
- 添加特殊武器

## 🆘 获取帮助

- **问题反馈**: 创建GitHub Issue
- **功能建议**: 参与项目讨论
- **代码贡献**: 提交Pull Request
- **文档改进**: 帮助完善文档

---

**现在就开始你的游戏开发之旅吧！** 🎉 
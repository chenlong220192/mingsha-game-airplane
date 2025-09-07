# 🎮 鸣沙打飞机小游戏

一个现代化的HTML5打飞机小游戏，使用原生JavaScript和Canvas技术构建，具有精美的SVG图片和流畅的游戏体验。

## ✨ 功能特性

- 🚀 **流畅游戏体验**: 60FPS游戏循环，响应式控制
- 🎯 **智能射击系统**: 移动方向决定射击方向，无需鼠标
- 🎨 **精美图片资源**: 使用SVG矢量图，清晰美观
- 💥 **粒子特效系统**: 爆炸、命中、伤害等视觉效果
- 📊 **实时游戏状态**: 分数、生命值、等级显示
- ⚙️ **可配置参数**: 所有游戏参数集中管理
- 🔄 **模块化架构**: 清晰的代码结构，易于维护扩展

## 🛠️ 技术栈

- **前端技术**: HTML5 Canvas, ES6+ JavaScript, CSS3
- **架构模式**: 模块化设计，面向对象编程
- **图片格式**: SVG矢量图，支持高分辨率显示
- **构建工具**: Makefile, npm脚本
- **开发环境**: 原生ES模块，无需打包工具

## 🚀 快速开始

### 环境要求

- 现代浏览器（支持ES6模块）
- Python 3.x 或 Python 2.x（用于开发服务器）

### 安装和运行

1. **克隆项目**
```bash
git clone https://github.com/mingsha/mingsha-game-airplane.git
cd mingsha-game-airplane
```

2. **启动开发服务器**
```bash
# 使用Makefile
make dev

# 或直接使用Python
python3 -m http.server 8000
```

3. **在浏览器中打开**
```
http://localhost:8000
```

### 构建项目

```bash
# 构建项目
make build

# 清理构建文件
make clean

# 构建并启动
make start
```

## 🎮 游戏操作

### 控制方式

- **WASD** 或 **方向键**: 移动飞机
- **移动方向**: 决定射击方向
- **自动射击**: 无需手动射击，提升流畅性

### 游戏规则

- 击落敌机获得分数
- 避免与敌机碰撞
- 生命值耗尽游戏结束
- 分数越高等级越高，敌机越强

## 📁 项目结构

```
mingsha-game-airplane/
├── src/                    # 源代码目录
│   ├── config/            # 配置文件
│   │   └── gameConfig.js  # 游戏主配置
│   ├── game/              # 游戏核心逻辑
│   │   ├── Player.js      # 玩家类
│   │   ├── Enemy.js       # 敌机类
│   │   ├── Bullet.js      # 子弹类
│   │   ├── Particle.js    # 粒子效果类
│   │   └── GameManager.js # 游戏管理器
│   ├── ui/                # 用户界面
│   │   ├── UIManager.js   # UI管理器
│   │   └── LoadingScreen.js # 加载画面
│   ├── utils/             # 工具函数
│   │   ├── InputManager.js # 输入管理器
│   │   └── ImageManager.js # 图片管理器
│   └── main.js            # 主游戏文件
├── assets/                 # 资源文件目录
│   └── images/            # 图片资源
│       ├── player.svg     # 玩家飞机
│       ├── enemy.svg      # 普通敌机
│       ├── enemy-fast.svg # 快速敌机
│       └── bullet.svg     # 子弹
├── dist/                   # 构建输出目录
├── index.html              # 主页面
├── package.json            # 项目配置
├── Makefile                # 构建脚本
└── README.md               # 项目说明
```

## ⚙️ 配置说明

游戏配置位于 `src/config/gameConfig.js` 文件中，包括：

### 画布设置
- 尺寸: 800x600像素
- 背景色: 天空蓝渐变

### 玩家设置
- 移动速度: 5像素/帧
- 生命值: 100点
- 射击延迟: 200毫秒
- 子弹速度: 8像素/帧

### 敌机设置
- 尺寸范围: 30-50像素
- 移动速度: 2-5像素/帧
- 生命值: 20-50点
- 快速敌机概率: 30%

### 游戏机制
- 敌机生成率: 基础2% + 等级0.5%
- 升级分数: 每100分升一级
- 初始生命: 3条

## 🔧 开发指南

### 修改游戏机制

#### 1. 调整游戏难度
```javascript
// src/config/gameConfig.js
mechanics: {
    enemySpawnRate: 0.02,        // 敌机生成率 (0.01-0.05)
    levelScoreMultiplier: 100,   // 升级所需分数 (50-200)
    lives: 3,                    // 初始生命值 (1-10)
    playerDamage: 20,            // 玩家受伤值 (10-50)
    enemyDamage: 25,             // 敌机受伤值 (15-40)
    scorePerEnemy: 10            // 击落敌机得分 (5-20)
}
```

#### 2. 修改玩家属性
```javascript
player: {
    speed: 5,                    // 移动速度 (3-10)
    health: 100,                 // 生命值 (50-200)
    shootDelay: 200,             // 射击延迟毫秒 (100-500)
    bulletSpeed: 8,              // 子弹速度 (5-15)
    bulletDamage: 25,            // 子弹伤害 (15-50)
    bulletRadius: 3              // 子弹半径 (2-6)
}
```

#### 3. 调整敌机属性
```javascript
enemy: {
    minWidth: 30,                // 最小宽度 (20-40)
    maxWidth: 50,                // 最大宽度 (40-60)
    minSpeed: 2,                 // 最小速度 (1-4)
    maxSpeed: 5,                 // 最大速度 (4-8)
    minHealth: 20,               // 最小生命值 (10-30)
    maxHealth: 50,               // 最大生命值 (30-80)
    fastEnemyChance: 0.3         // 快速敌机概率 (0.1-0.5)
}
```

#### 4. 自定义粒子效果
```javascript
particle: {
    bulletHitCount: 5,           // 子弹命中粒子数 (3-10)
    bulletHitLife: 20,           // 命中粒子寿命 (15-30)
    enemyExplosionCount: 15,     // 爆炸粒子数 (10-25)
    enemyExplosionLife: 30,      // 爆炸粒子寿命 (20-40)
    playerDamageCount: 10,       // 伤害粒子数 (5-15)
    playerDamageLife: 25         // 伤害粒子寿命 (20-35)
}
```

### 添加新功能

1. **创建新的游戏对象**
```javascript
// src/game/NewObject.js
export class NewObject {
    constructor() {
        // 初始化代码
    }
    
    update() {
        // 更新逻辑
    }
    
    draw(ctx, imageManager) {
        // 绘制代码
    }
}
```

2. **在GameManager中集成**
```javascript
// src/game/GameManager.js
import { NewObject } from './NewObject.js';

// 添加到游戏对象列表
this.newObjects = [];

// 在update()中更新
this.newObjects.forEach(obj => obj.update());

// 在draw()中绘制
this.newObjects.forEach(obj => obj.draw(ctx, this.imageManager));
```

### 添加新图片

1. **创建SVG文件**
```bash
# 放在 assets/images/ 目录下
assets/images/newImage.svg
```

2. **在ImageManager中注册**
```javascript
// src/utils/ImageManager.js
const imageList = [
    // ... 现有图片
    { key: 'newImage', path: 'assets/images/newImage.svg' }
];
```

3. **在游戏对象中使用**
```javascript
draw(ctx, imageManager) {
    if (imageManager && imageManager.getImage('newImage')) {
        const img = imageManager.getImage('newImage');
        ctx.drawImage(img, this.x, this.y, this.width, this.height);
    }
}
```

## 📊 性能优化

### 渲染优化
- 对象池管理，减少内存分配
- 视口裁剪，只渲染可见对象
- 批量绘制，减少Canvas状态切换

### 内存优化
- 及时清理无效对象
- 减少DOM操作
- 优化事件监听器

## 🧪 测试

### 功能测试
- 游戏启动和初始化
- 玩家移动和射击
- 敌机生成和碰撞
- 分数系统和升级

### 兼容性测试
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

### 性能测试
- 帧率稳定性
- 内存使用情况
- 响应时间

## 🚀 部署

### 开发环境
```bash
make dev          # 启动开发服务器
make test-server  # 启动测试服务器
```

### 生产环境
```bash
make build        # 构建项目
make deploy       # 部署项目
```

### 部署到Web服务器
1. 运行 `make build` 生成dist目录
2. 将dist目录内容上传到Web服务器
3. 确保服务器支持ES6模块

## 🔮 未来规划

### 短期目标
- [ ] 添加音效系统
- [ ] 实现存档功能
- [ ] 添加更多敌机类型
- [ ] 优化粒子效果

### 长期目标
- [ ] 支持移动设备
- [ ] 添加多人模式
- [ ] 实现成就系统
- [ ] 支持自定义关卡

## 🤝 贡献指南

欢迎提交Issue和Pull Request！

### 开发流程
1. Fork项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建Pull Request

### 代码规范
- 使用ES6+语法
- 遵循模块化设计原则
- 添加适当的注释
- 保持代码简洁清晰

## 📝 更新日志

### v2.0.0 (当前版本)
- ✨ 重构游戏架构，移除鼠标依赖
- 🎨 添加精美SVG图片资源
- 🔧 实现模块化设计
- 📱 添加加载画面和进度显示
- 🐛 修复碰撞检测问题
- 📚 完善项目文档

### v1.0.0
- 🎮 基础打飞机游戏功能
- 🖱️ 鼠标瞄准系统
- 💥 基础粒子效果
- 📊 分数和等级系统

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

## 👥 团队

- **鸣沙团队** - 游戏开发
- **贡献者** - 代码贡献和反馈

## 📞 联系方式

- 项目地址: [https://github.com/mingsha/mingsha-game-airplane](https://github.com/mingsha/mingsha-game-airplane)
- 问题反馈: [Issues](https://github.com/mingsha/mingsha-game-airplane/issues)
- 功能建议: [Discussions](https://github.com/mingsha/mingsha-game-airplane/discussions)

---

**享受游戏，快乐编程！** 🎉 
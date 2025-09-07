export class LoadingScreen {
    constructor() {
        this.element = null;
        this.progressBar = null;
        this.progressText = null;
        this.isVisible = false;
    }
    
    create() {
        this.element = document.createElement('div');
        this.element.id = 'loadingScreen';
        this.element.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            z-index: 1000;
            color: white;
            font-family: Arial, sans-serif;
        `;
        
        // 标题
        const title = document.createElement('h1');
        title.textContent = '🎮 鸣沙打飞机游戏';
        title.style.cssText = `
            font-size: 2.5em;
            margin-bottom: 0.5em;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
            animation: pulse 2s infinite;
        `;
        
        // 副标题
        const subtitle = document.createElement('p');
        subtitle.textContent = '正在加载游戏资源...';
        subtitle.style.cssText = `
            font-size: 1.2em;
            margin-bottom: 2em;
            opacity: 0.8;
        `;
        
        // 进度条容器
        const progressContainer = document.createElement('div');
        progressContainer.style.cssText = `
            width: 300px;
            height: 20px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 10px;
            overflow: hidden;
            margin-bottom: 1em;
        `;
        
        // 进度条
        this.progressBar = document.createElement('div');
        this.progressBar.style.cssText = `
            width: 0%;
            height: 100%;
            background: linear-gradient(90deg, #4CAF50, #81C784);
            border-radius: 10px;
            transition: width 0.3s ease;
        `;
        
        // 进度文本
        this.progressText = document.createElement('div');
        this.progressText.textContent = '0%';
        this.progressText.style.cssText = `
            font-size: 1em;
            font-weight: bold;
        `;
        
        // 组装
        progressContainer.appendChild(this.progressBar);
        this.element.appendChild(title);
        this.element.appendChild(subtitle);
        this.element.appendChild(progressContainer);
        this.element.appendChild(this.progressText);
        
        // 添加CSS动画
        this.addCSSAnimation();
    }
    
    addCSSAnimation() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.05); }
                100% { transform: scale(1); }
            }
        `;
        document.head.appendChild(style);
    }
    
    show() {
        if (!this.element) {
            this.create();
        }
        
        this.isVisible = true;
        this.element.style.display = 'flex';
        
        // 添加到游戏容器
        const gameContainer = document.querySelector('.game-container');
        if (gameContainer) {
            gameContainer.appendChild(this.element);
        }
    }
    
    hide() {
        if (this.element) {
            this.isVisible = false;
            this.element.style.display = 'none';
        }
    }
    
    updateProgress(progress) {
        if (this.progressBar && this.progressText) {
            const percentage = Math.round(progress * 100);
            this.progressBar.style.width = `${percentage}%`;
            this.progressText.textContent = `${percentage}%`;
        }
    }
    
    setMessage(message) {
        if (this.element) {
            const subtitle = this.element.querySelector('p');
            if (subtitle) {
                subtitle.textContent = message;
            }
        }
    }
} 
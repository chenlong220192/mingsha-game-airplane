export class ImageManager {
    constructor() {
        this.images = new Map();
        this.loadedCount = 0;
        this.totalCount = 0;
        this.onLoadComplete = null;
    }
    
    // 加载所有图片
    async loadAll() {
        const imageList = [
            { key: 'player', path: 'assets/images/player.svg' },
            { key: 'enemy', path: 'assets/images/enemy.svg' },
            { key: 'enemyFast', path: 'assets/images/enemy-fast.svg' },
            { key: 'bullet', path: 'assets/images/bullet.svg' }
        ];
        
        this.totalCount = imageList.length;
        this.loadedCount = 0;
        
        const loadPromises = imageList.map(img => this.loadImage(img.key, img.path));
        
        try {
            await Promise.all(loadPromises);
            if (this.onLoadComplete) {
                this.onLoadComplete();
            }
            console.log('所有图片加载完成');
        } catch (error) {
            console.error('图片加载失败:', error);
        }
    }
    
    // 加载单个图片
    loadImage(key, path) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            
            img.onload = () => {
                this.images.set(key, img);
                this.loadedCount++;
                console.log(`图片加载成功: ${key} (${this.loadedCount}/${this.totalCount})`);
                resolve(img);
            };
            
            img.onerror = () => {
                console.error(`图片加载失败: ${key} - ${path}`);
                reject(new Error(`Failed to load image: ${path}`));
            };
            
            img.src = path;
        });
    }
    
    // 获取图片
    getImage(key) {
        return this.images.get(key);
    }
    
    // 检查是否所有图片都已加载
    isAllLoaded() {
        return this.loadedCount === this.totalCount;
    }
    
    // 获取加载进度
    getLoadProgress() {
        return this.totalCount > 0 ? this.loadedCount / this.totalCount : 1;
    }
    
    // 设置加载完成回调
    setLoadCompleteCallback(callback) {
        this.onLoadComplete = callback;
    }
} 
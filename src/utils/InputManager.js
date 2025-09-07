export class InputManager {
    constructor() {
        this.keys = {};
        this.controls = {
            up: ['w', 'arrowup'],
            down: ['s', 'arrowdown'],
            left: ['a', 'arrowleft'],
            right: ['d', 'arrowright'],
            shoot: [' ']
        };
    }
    
    init() {
        // Keyboard events
        document.addEventListener('keydown', (e) => {
            this.keys[e.key.toLowerCase()] = true;
            
            // Prevent space bar from scrolling
            if (e.code === 'Space') {
                e.preventDefault();
            }
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.key.toLowerCase()] = false;
        });
    }
    
    isKeyPressed(key) {
        return this.keys[key.toLowerCase()] || false;
    }
    
    isDirectionPressed(direction) {
        return this.controls[direction].some(key => this.keys[key]);
    }
    
    getMovementVector() {
        let x = 0;
        let y = 0;
        
        if (this.isDirectionPressed('up')) y -= 1;
        if (this.isDirectionPressed('down')) y += 1;
        if (this.isDirectionPressed('left')) x -= 1;
        if (this.isDirectionPressed('right')) x += 1;
        
        // Normalize diagonal movement
        if (x !== 0 && y !== 0) {
            x *= 0.707; // 1/√2
            y *= 0.707;
        }
        
        return { x, y };
    }
    
    getShootDirection() {
        const movement = this.getMovementVector();
        
        // If no movement, shoot upward
        if (movement.x === 0 && movement.y === 0) {
            return { x: 0, y: -1 };
        }
        
        return movement;
    }
    
    isShooting() {
        return this.controls.shoot.some(key => this.keys[key]);
    }
    
    clear() {
        this.keys = {};
    }
} 
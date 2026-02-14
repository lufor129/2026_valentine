/* ===========================
   粒子特效系統
   =========================== */

class ParticleSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.animationId = null;
        this.mode = 'ambient'; // ambient, hearts, fireworks, snow
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    // 環境粒子（預設）
    createAmbientParticle() {
        return {
            x: Math.random() * this.canvas.width,
            y: Math.random() * this.canvas.height,
            size: Math.random() * 2 + 0.5,
            speedX: (Math.random() - 0.5) * 0.3,
            speedY: (Math.random() - 0.5) * 0.3,
            opacity: Math.random() * 0.5 + 0.1,
            color: ['#e84393', '#fd79a8', '#f9ca24', '#a29bfe', '#6c5ce7'][Math.floor(Math.random() * 5)],
            pulse: Math.random() * Math.PI * 2,
            pulseSpeed: Math.random() * 0.02 + 0.01
        };
    }

    // 愛心粒子
    createHeartParticle(x, y) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 3 + 1;
        return {
            x: x || this.canvas.width / 2,
            y: y || this.canvas.height / 2,
            size: Math.random() * 15 + 8,
            speedX: Math.cos(angle) * speed,
            speedY: Math.sin(angle) * speed - 2,
            opacity: 1,
            decay: 0.015 + Math.random() * 0.01,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.1,
            type: 'heart',
            color: ['#e84393', '#fd79a8', '#ff6b6b', '#ee5a24'][Math.floor(Math.random() * 4)]
        };
    }

    // 雪花粒子
    createSnowParticle() {
        return {
            x: Math.random() * this.canvas.width,
            y: -10,
            size: Math.random() * 4 + 2,
            speedX: (Math.random() - 0.5) * 1,
            speedY: Math.random() * 1.5 + 0.5,
            opacity: Math.random() * 0.7 + 0.3,
            type: 'snow',
            wobble: Math.random() * Math.PI * 2,
            wobbleSpeed: Math.random() * 0.03 + 0.01
        };
    }

    // 煙火粒子
    createFireworkBurst(x, y) {
        const colors = ['#e84393', '#f9ca24', '#fd79a8', '#a29bfe', '#ff6b6b', '#ffeaa7'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        const particles = [];
        for (let i = 0; i < 60; i++) {
            const angle = (Math.PI * 2 * i) / 60;
            const speed = Math.random() * 5 + 2;
            particles.push({
                x, y,
                speedX: Math.cos(angle) * speed,
                speedY: Math.sin(angle) * speed,
                size: Math.random() * 3 + 1,
                opacity: 1,
                decay: 0.01 + Math.random() * 0.015,
                color: color,
                type: 'firework',
                gravity: 0.05
            });
        }
        return particles;
    }

    // 繪製愛心形狀
    drawHeart(x, y, size, color, opacity, rotation) {
        this.ctx.save();
        this.ctx.translate(x, y);
        this.ctx.rotate(rotation || 0);
        this.ctx.globalAlpha = opacity;
        this.ctx.fillStyle = color;
        this.ctx.beginPath();
        const s = size / 2;
        this.ctx.moveTo(0, s * 0.3);
        this.ctx.bezierCurveTo(-s, -s * 0.3, -s, -s, 0, -s * 0.6);
        this.ctx.bezierCurveTo(s, -s, s, -s * 0.3, 0, s * 0.3);
        this.ctx.fill();
        this.ctx.restore();
    }

    // 初始化環境粒子
    initAmbient(count = 40) {
        this.particles = [];
        for (let i = 0; i < count; i++) {
            this.particles.push(this.createAmbientParticle());
        }
        this.mode = 'ambient';
    }

    // 觸發愛心爆發
    burstHearts(x, y, count = 20) {
        for (let i = 0; i < count; i++) {
            this.particles.push(this.createHeartParticle(x, y));
        }
    }

    // 觸發煙火
    launchFireworks() {
        const launch = () => {
            const x = Math.random() * this.canvas.width * 0.6 + this.canvas.width * 0.2;
            const y = Math.random() * this.canvas.height * 0.4 + this.canvas.height * 0.1;
            this.particles.push(...this.createFireworkBurst(x, y));
        };
        // 連續發射多次煙火
        launch();
        setTimeout(launch, 300);
        setTimeout(launch, 700);
        setTimeout(launch, 1200);
        setTimeout(launch, 1800);
        setTimeout(launch, 2500);
    }

    // 切換到雪景模式
    setSnowMode() {
        this.mode = 'snow';
        this._snowInterval = setInterval(() => {
            if (this.mode === 'snow' && this.particles.length < 100) {
                this.particles.push(this.createSnowParticle());
            }
        }, 150);
    }

    // 停止雪景
    stopSnow() {
        this.mode = 'ambient';
        if (this._snowInterval) {
            clearInterval(this._snowInterval);
            this._snowInterval = null;
        }
    }

    // 主動畫迴圈
    update() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];

            if (p.type === 'heart') {
                p.x += p.speedX;
                p.y += p.speedY;
                p.speedY += 0.02;
                p.opacity -= p.decay;
                p.rotation += p.rotationSpeed;
                this.drawHeart(p.x, p.y, p.size, p.color, p.opacity, p.rotation);
                if (p.opacity <= 0) this.particles.splice(i, 1);
            } else if (p.type === 'snow') {
                p.wobble += p.wobbleSpeed;
                p.x += p.speedX + Math.sin(p.wobble) * 0.5;
                p.y += p.speedY;
                this.ctx.globalAlpha = p.opacity;
                this.ctx.fillStyle = '#ffffff';
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                this.ctx.fill();
                if (p.y > this.canvas.height + 10) this.particles.splice(i, 1);
            } else if (p.type === 'firework') {
                p.x += p.speedX;
                p.y += p.speedY;
                p.speedY += p.gravity;
                p.speedX *= 0.98;
                p.speedY *= 0.98;
                p.opacity -= p.decay;
                this.ctx.globalAlpha = p.opacity;
                this.ctx.fillStyle = p.color;
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                this.ctx.fill();
                // trail
                this.ctx.globalAlpha = p.opacity * 0.3;
                this.ctx.beginPath();
                this.ctx.arc(p.x - p.speedX, p.y - p.speedY, p.size * 0.7, 0, Math.PI * 2);
                this.ctx.fill();
                if (p.opacity <= 0) this.particles.splice(i, 1);
            } else {
                // Ambient
                p.pulse += p.pulseSpeed;
                p.x += p.speedX;
                p.y += p.speedY;
                const currentOpacity = p.opacity * (0.5 + 0.5 * Math.sin(p.pulse));
                // Wrap around
                if (p.x < 0) p.x = this.canvas.width;
                if (p.x > this.canvas.width) p.x = 0;
                if (p.y < 0) p.y = this.canvas.height;
                if (p.y > this.canvas.height) p.y = 0;

                this.ctx.globalAlpha = currentOpacity;
                this.ctx.fillStyle = p.color;
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                this.ctx.fill();

                // Glow
                this.ctx.globalAlpha = currentOpacity * 0.3;
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
                this.ctx.fill();
            }
        }

        this.ctx.globalAlpha = 1;
        this.animationId = requestAnimationFrame(() => this.update());
    }

    start() {
        this.initAmbient();
        this.update();
    }

    stop() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }
}

// Emoji rain for ending
function startEmojiRain(duration = 5000) {
    const emojis = ['💗', '💝', '💕', '✨', '🌸', '💖', '🎆', '❤️'];
    const interval = setInterval(() => {
        const emoji = document.createElement('div');
        emoji.className = 'ending-emoji-rain';
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.left = Math.random() * 100 + 'vw';
        emoji.style.animationDuration = (Math.random() * 2 + 3) + 's';
        emoji.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
        document.body.appendChild(emoji);
        setTimeout(() => emoji.remove(), 5000);
    }, 100);
    setTimeout(() => clearInterval(interval), duration);
}

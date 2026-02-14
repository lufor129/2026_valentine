/* ===========================
   遊戲引擎 — game.js
   =========================== */

class Game {
    constructor() {
        // DOM 元素
        this.titleScreen = document.getElementById('title-screen');
        this.gameScreen = document.getElementById('game-screen');
        this.endingScreen = document.getElementById('ending-screen');
        this.startBtn = document.getElementById('start-btn');
        this.chapterBanner = document.getElementById('chapter-banner');
        this.chapterNumber = this.chapterBanner.querySelector('.chapter-number');
        this.chapterTitle = this.chapterBanner.querySelector('.chapter-title');
        this.companion = document.getElementById('companion');
        this.speakerName = document.getElementById('speaker-name');
        this.textBox = document.getElementById('text-box');
        this.dialogueText = document.getElementById('dialogue-text');
        this.textCursor = document.getElementById('text-cursor');
        this.choicesArea = document.getElementById('choices-area');
        this.sceneImageContainer = document.getElementById('scene-image-container');
        this.sceneImage = document.getElementById('scene-image');
        this.endingContent = document.getElementById('ending-content');
        this.endingMessage = document.getElementById('ending-message');

        // 照片畫廊
        this.galleryOverlay = document.getElementById('photo-gallery-overlay');
        this.galleryTrack = this.galleryOverlay.querySelector('.photo-gallery-track');
        this.galleryDots = this.galleryOverlay.querySelector('.photo-gallery-dots');
        this.galleryCounter = this.galleryOverlay.querySelector('.photo-gallery-counter');
        this.galleryCloseBtn = this.galleryOverlay.querySelector('.photo-gallery-close');
        this.galleryCurrentIndex = 0;
        this.galleryTotal = 0;

        // 狀態
        this.currentNode = null;
        this.heartsCollected = 0;
        this.isTyping = false;
        this.typewriterTimeout = null;
        this.fullText = '';
        this.currentCharIndex = 0;
        this.companionVisible = false;
        this.pendingGalleryPhotos = null;

        // 粒子系統
        this.particles = new ParticleSystem('particles-canvas');
        this.particles.start();

        // 綁定事件
        this.startBtn.addEventListener('click', () => this.startGame());
        this.textBox.addEventListener('click', () => this.onTextBoxClick());

        // 鍵盤快捷鍵
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                if (this.gameScreen.classList.contains('active')) {
                    e.preventDefault();
                    this.onTextBoxClick();
                }
            }
        });
    }

    // 開始遊戲
    startGame() {
        this.switchScreen(this.titleScreen, this.gameScreen);
        setTimeout(() => {
            this.showNode('prologue_1');
        }, 500);
    }

    // 切換畫面
    switchScreen(from, to) {
        from.classList.remove('active');
        to.classList.add('active');
    }

    // 顯示節點
    showNode(nodeId) {
        const node = STORY[nodeId];
        if (!node) return;
        this.currentNode = { id: nodeId, ...node };
        this.pendingGalleryPhotos = null;

        // 處理特殊節點類型
        if (node.type === 'ending') {
            this.showEnding(node);
            return;
        }
        if (node.type === 'true_ending') {
            this.showTrueEnding();
            return;
        }

        // 章節標題
        if (node.chapter) {
            this.showChapterBanner(node.chapter.number, node.chapter.title);
        }

        // 場景氛圍
        if (node.mood) {
            document.body.className = `mood-${node.mood}`;
        }

        // 雪景效果
        if (node.startSnow) {
            this.particles.setSnowMode();
        }
        if (node.stopSnow) {
            this.particles.stopSnow();
        }

        // 螢幕震動
        if (node.screenShake) {
            this.shakeScreen();
        }

        // 雪怪顯示
        if (node.showCompanion !== undefined) {
            this.companionVisible = node.showCompanion;
        }
        if (this.companionVisible) {
            this.companion.classList.remove('hidden');
        } else {
            this.companion.classList.add('hidden');
        }

        // 說話者
        if (node.speaker) {
            this.speakerName.textContent = node.speaker;
            this.speakerName.className = node.speakerClass || '';
            this.speakerName.classList.remove('hidden');
        } else {
            this.speakerName.classList.add('hidden');
        }

        // 隱藏選項
        this.choicesArea.classList.add('hidden');
        this.choicesArea.innerHTML = '';

        // 隱藏文字游標
        this.textCursor.classList.add('hidden');

        // 打字機效果
        this.typewriteText(node.text, () => {
            // 打字完成後
            if (node.choices) {
                this.showChoices(node.choices);
            } else if (node.next) {
                // 顯示繼續游標
                this.textCursor.classList.remove('hidden');
            }

            // 收集愛心
            if (node.collectHeart) {
                this.collectHeart(node.collectHeart);
            }

            // 愛心動畫
            if (node.heartAnimation) {
                const rect = this.textBox.getBoundingClientRect();
                this.particles.burstHearts(
                    rect.left + rect.width / 2,
                    rect.top + rect.height / 2,
                    30
                );
            }

            // 照片畫廊（在點擊下一步時才打開）
            if (node.photos && node.photos.length > 0) {
                this.pendingGalleryPhotos = node.photos;
            }
        });
    }

    // 照片畫廊
    showPhotoGallery(photos) {
        this.galleryCurrentIndex = 0;
        this.galleryTotal = photos.length;

        // 建立圖片（拍立得風格）
        this.galleryTrack.innerHTML = '';
        photos.forEach((src, i) => {
            const frame = document.createElement('div');
            frame.className = 'polaroid-frame';

            const inner = document.createElement('div');
            inner.className = 'polaroid-inner';
            const rotation = (Math.random() - 0.5) * 6; // -3° to 3°
            inner.style.setProperty('--rotation', `${rotation}deg`);

            const img = document.createElement('img');
            img.src = src;
            img.alt = '回憶照片';
            img.loading = 'eager';

            inner.appendChild(img);
            frame.appendChild(inner);
            this.galleryTrack.appendChild(frame);
        });

        // 建立導航點
        this.galleryDots.innerHTML = '';
        photos.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.className = 'photo-gallery-dot' + (i === 0 ? ' active' : '');
            dot.addEventListener('click', () => this.goToGallerySlide(i));
            this.galleryDots.appendChild(dot);
        });

        this.updateGalleryCounter();
        this.galleryTrack.style.transform = 'translateX(0)';

        // 顯示畫廊
        this.galleryOverlay.classList.remove('hidden');

        // 關閉按鈕
        this.galleryCloseBtn.onclick = () => {
            this.galleryOverlay.classList.add('hidden');
            this.pendingGalleryPhotos = null;
        };

        // 觸控滑動
        let startX = 0;
        let isDragging = false;
        const viewport = this.galleryOverlay.querySelector('.photo-gallery-viewport');

        viewport.ontouchstart = (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
        };
        viewport.ontouchend = (e) => {
            if (!isDragging) return;
            isDragging = false;
            const diff = startX - e.changedTouches[0].clientX;
            if (Math.abs(diff) > 50) {
                if (diff > 0 && this.galleryCurrentIndex < this.galleryTotal - 1) {
                    this.goToGallerySlide(this.galleryCurrentIndex + 1);
                } else if (diff < 0 && this.galleryCurrentIndex > 0) {
                    this.goToGallerySlide(this.galleryCurrentIndex - 1);
                }
            }
        };

        // 滑鼠點擊左右切換
        viewport.onclick = (e) => {
            const rect = viewport.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            if (clickX < rect.width * 0.3) {
                if (this.galleryCurrentIndex > 0) this.goToGallerySlide(this.galleryCurrentIndex - 1);
            } else if (clickX > rect.width * 0.7) {
                if (this.galleryCurrentIndex < this.galleryTotal - 1) this.goToGallerySlide(this.galleryCurrentIndex + 1);
            }
        };
    }

    goToGallerySlide(index) {
        this.galleryCurrentIndex = index;
        this.galleryTrack.style.transform = `translateX(-${index * 100}%)`;
        const dots = this.galleryDots.querySelectorAll('.photo-gallery-dot');
        dots.forEach((d, i) => d.classList.toggle('active', i === index));
        this.updateGalleryCounter();
    }

    updateGalleryCounter() {
        this.galleryCounter.textContent = `${this.galleryCurrentIndex + 1} / ${this.galleryTotal}`;
    }

    // 打字機效果
    typewriteText(text, onComplete) {
        this.isTyping = true;
        this.fullText = text;
        this.currentCharIndex = 0;
        this.dialogueText.textContent = '';

        const typeChar = () => {
            if (this.currentCharIndex < this.fullText.length) {
                this.dialogueText.textContent += this.fullText[this.currentCharIndex];
                this.currentCharIndex++;
                // 不同字元不同速度
                let delay = 35;
                const char = this.fullText[this.currentCharIndex - 1];
                if (char === '\n') delay = 200;
                else if ('，。！？…、～：；'.includes(char)) delay = 150;
                else if (char === '「' || char === '」') delay = 80;

                this.typewriterTimeout = setTimeout(typeChar, delay);
            } else {
                this.isTyping = false;
                if (onComplete) onComplete();
            }
        };
        typeChar();
    }

    // 跳過打字效果
    skipTypewriter() {
        if (this.typewriterTimeout) {
            clearTimeout(this.typewriterTimeout);
        }
        this.dialogueText.textContent = this.fullText;
        this.isTyping = false;

        const node = this.currentNode;
        if (node) {
            if (node.choices) {
                this.showChoices(node.choices);
            } else if (node.next) {
                this.textCursor.classList.remove('hidden');
            }
            if (node.collectHeart) {
                this.collectHeart(node.collectHeart);
            }
            if (node.heartAnimation) {
                const rect = this.textBox.getBoundingClientRect();
                this.particles.burstHearts(
                    rect.left + rect.width / 2,
                    rect.top + rect.height / 2,
                    30
                );
            }
        }
    }

    // 點擊文字框
    onTextBoxClick() {
        if (this.isTyping) {
            this.skipTypewriter();
            return;
        }
        // 如果有待顯示的照片畫廊，先打開畫廊
        if (this.pendingGalleryPhotos) {
            this.showPhotoGallery(this.pendingGalleryPhotos);
            return;
        }
        // 如果有下一個節點且沒有選項，前進
        if (this.currentNode && this.currentNode.next && !this.currentNode.choices) {
            this.textCursor.classList.add('hidden');
            this.showNode(this.currentNode.next);
        }
    }

    // 顯示選項
    showChoices(choices) {
        this.choicesArea.innerHTML = '';
        this.choicesArea.classList.remove('hidden');

        choices.forEach((choice, index) => {
            const btn = document.createElement('button');
            btn.className = 'choice-btn';
            btn.innerHTML = `<span>${choice.text}</span>`;
            btn.style.animationDelay = `${index * 0.1}s`;
            btn.style.opacity = '0';
            btn.style.animation = `fadeInUp 0.4s ease ${index * 0.1}s forwards`;

            btn.addEventListener('click', () => {
                this.choicesArea.classList.add('hidden');
                this.showNode(choice.next);
            });

            this.choicesArea.appendChild(btn);
        });
    }

    // 章節標題動畫
    showChapterBanner(number, title) {
        this.chapterNumber.textContent = number;
        this.chapterTitle.textContent = title;
        this.chapterBanner.classList.remove('hidden');
        this.chapterBanner.classList.add('showing');

        setTimeout(() => {
            this.chapterBanner.classList.remove('showing');
        }, 3000);
    }

    // 收集愛心
    collectHeart(index) {
        const heart = document.getElementById(`heart-${index}`);
        if (heart) {
            heart.textContent = '♥';
            heart.classList.add('collected');
            this.heartsCollected++;
        }
    }

    // 螢幕震動
    shakeScreen() {
        const container = document.getElementById('game-container');
        container.style.animation = 'none';
        container.offsetHeight; // reflow
        container.style.animation = 'shake 0.6s ease';
        setTimeout(() => {
            container.style.animation = '';
        }, 600);

        // 加入 shake keyframes
        if (!document.getElementById('shake-style')) {
            const style = document.createElement('style');
            style.id = 'shake-style';
            style.textContent = `
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    10% { transform: translateX(-8px) rotate(-1deg); }
                    20% { transform: translateX(8px) rotate(1deg); }
                    30% { transform: translateX(-6px); }
                    40% { transform: translateX(6px); }
                    50% { transform: translateX(-4px); }
                    60% { transform: translateX(4px); }
                    70% { transform: translateX(-2px); }
                    80% { transform: translateX(2px); }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // 顯示結局
    showEnding(node) {
        // 切換到結局畫面
        this.switchScreen(this.gameScreen, this.endingScreen);
        this.particles.stopSnow();

        // 先清空
        this.endingMessage.innerHTML = '';

        // 逐行顯示
        let delay = 500;
        node.lines.forEach((line, index) => {
            const lineEl = document.createElement('p');
            lineEl.className = 'ending-line';
            if (line === '') {
                lineEl.innerHTML = '&nbsp;';
            } else {
                lineEl.textContent = line;
            }
            lineEl.style.animationDelay = `${delay}ms`;
            this.endingMessage.appendChild(lineEl);
            delay += 600;
        });

        // 簽名
        const sig = document.createElement('p');
        sig.className = 'ending-signature ending-line';
        sig.textContent = node.signature;
        sig.style.animationDelay = `${delay + 400}ms`;
        this.endingMessage.appendChild(sig);

        // 最終按鈕
        const btnWrap = document.createElement('div');
        btnWrap.className = 'ending-final-btn ending-line';
        btnWrap.style.animationDelay = `${delay + 1200}ms`;
        const btn = document.createElement('button');
        btn.className = 'btn btn-gold pulse-glow';
        btn.innerHTML = `<span>${node.finalChoice.text}</span>`;
        btn.addEventListener('click', () => {
            this.showNode(node.finalChoice.next);
        });
        btnWrap.appendChild(btn);
        this.endingMessage.appendChild(btnWrap);

        // 延遲後放煙火
        setTimeout(() => {
            this.particles.launchFireworks();
        }, delay + 500);
    }

    // 真正的結局
    showTrueEnding() {
        // 煙火 + emoji rain
        this.particles.launchFireworks();
        startEmojiRain(6000);

        // 更新按鈕
        this.endingMessage.innerHTML = '';

        const msgLines = [
            '💗',
            '',
            '謝謝你玩完了這個遊戲。',
            '這是我為你準備的情人節小驚喜。',
            '',
            '往後的每一天，',
            '我們繼續一起冒險。',
            '',
            '情人節快樂，小茜。🐹💗',
        ];

        let delay = 300;
        msgLines.forEach((line) => {
            const lineEl = document.createElement('p');
            lineEl.className = 'ending-line';
            if (line === '') {
                lineEl.innerHTML = '&nbsp;';
            } else {
                lineEl.textContent = line;
            }
            lineEl.style.animationDelay = `${delay}ms`;
            this.endingMessage.appendChild(lineEl);
            delay += 500;
        });

        // 持續放煙火
        setTimeout(() => this.particles.launchFireworks(), 2000);
        setTimeout(() => this.particles.launchFireworks(), 4000);
        setTimeout(() => this.particles.launchFireworks(), 6000);
    }
}

// 遊戲啟動
document.addEventListener('DOMContentLoaded', () => {
    window.game = new Game();
});

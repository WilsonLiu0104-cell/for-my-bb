const quizData = [
    { q: "Wilson最喜欢的动漫人物是谁？", a: "蜡笔小新" },
    { q: "我们一起看的第一部电影是什么？", a: "桃色公寓" },
    { q: "第一次给小宝的花花是什么颜色的？", a: "蓝色" },
    { q: "Wilson经常把小宝比作什么小动物作为外号？", a: "袋熊" },
    { q: "Wilson最喜欢的小女孩是谁？", a: "我" }
];

let currentStep = 0;

function checkAnswer() {
    const input = document.getElementById('answer-input');
    const feedback = document.getElementById('feedback');
    const userAnswer = input.value.trim().toLowerCase();

    if (userAnswer === quizData[currentStep].a.toLowerCase()) {
        currentStep++;
        if (currentStep < quizData.length) {
            feedback.innerText = "✅ 答对啦，小宝真聪明！进入下一关...";
            feedback.style.color = "#28a745";
            setTimeout(updateQuestion, 800);
        } else {
            showReward();
        }
    } else {
        feedback.innerText = "❌ 大笨蛋，再好好想想？";
        feedback.style.color = "#ff4d6d";
    }
}

function updateQuestion() {
    document.getElementById('question-title').innerText = `第 ${currentStep + 1} 关`;
    document.getElementById('question-text').innerText = quizData[currentStep].q;
    document.getElementById('answer-input').value = "";
    document.getElementById('feedback').innerText = "";
}

function showReward() {
    const gameArea = document.getElementById('game-area');
    startHeartRain();
    
    gameArea.style.opacity = '0';
    setTimeout(() => {
        gameArea.innerHTML = `
            <div style="animation: fadeIn 1.5s;">
                <h2 style="color: #ff4d6d;">🎉 闯关成功！ 🎉</h2>
                <p>给darling小宝的礼物，刮开得到奖励：</p>
                <div class="scratch-card-container">
                    <div class="scratch-text-reward">
                        <h3>🎁 兑换券</h3>
                        <p>1. 下一次见面小宝会得到一个小礼物</p>
                        <p>2. 小宝跟我许一个愿望</p>
                        <p style="font-size: 0.7rem; margin-top: 10px; opacity: 0.6;">NO.20260520XXXX</p>
                    </div>
                    <canvas id="scratch-canvas"></canvas>
                </div>
                <p style="font-size: 0.8rem; color: #ff85a1; margin-top: 15px;">* 别忘了截图发给我兑换哦！ *</p>
            </div>
        `;
        gameArea.style.opacity = '1';
        setupScratchCard();
    }, 800);
}

// 爱心雨特效
function startHeartRain() {
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '❤️';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
            heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 5000);
        }, i * 100);
    }
}

// 刮刮乐 Canvas 逻辑
function setupScratchCard() {
    const canvas = document.getElementById('scratch-canvas');
    const ctx = canvas.getContext('2d');
    const container = canvas.parentElement;
    
    canvas.width = container.offsetWidth;
    canvas.height = container.offsetHeight;

    // 绘制灰色涂层
    ctx.fillStyle = '#c0c0c0';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // 提示文字
    ctx.font = 'bold 20px Arial';
    ctx.fillStyle = '#888';
    ctx.textAlign = 'center';
    ctx.fillText('用手指刮开惊喜', canvas.width / 2, canvas.height / 2 + 10);

    ctx.globalCompositeOperation = 'destination-out';
    
    let isDrawing = false;

    function scratch(e) {
        if (!isDrawing) return;
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const x = (e.clientX || e.touches[0].clientX) - rect.left;
        const y = (e.clientY || e.touches[0].clientY) - rect.top;

        ctx.beginPath();
        ctx.arc(x, y, 25, 0, Math.PI * 2);
        ctx.fill();
    }

    canvas.addEventListener('mousedown', () => isDrawing = true);
    canvas.addEventListener('mousemove', scratch);
    canvas.addEventListener('mouseup', () => isDrawing = false);
    canvas.addEventListener('touchstart', (e) => { isDrawing = true; scratch(e); });
    canvas.addEventListener('touchmove', scratch);
    canvas.addEventListener('touchend', () => isDrawing = false);
}

updateQuestion(); // 初始化第一题
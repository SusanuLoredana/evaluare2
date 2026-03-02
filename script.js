const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('scoreVal');

let score = 0;
let gameActive = false;

// Importarea graficii (crearea unui obiect Imagine)
const starImg = new Image();
starImg.src = 'https://cdn-icons-png.flaticon.com/512/1828/1828884.png'; 

// Obiectul Jucător
const player = {
    x: 300,
    y: 200,
    size: 40,
    color: '#3498db',
    draw() {
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        ctx.fillRect(this.x - this.size/2, this.y - this.size/2, this.size, this.size);
    }
};

// Obiectul Stea (Ținta)
const star = {
    x: Math.random() * (canvas.width - 30),
    y: Math.random() * (canvas.height - 30),
    size: 30,
    angle: 0,
    respawn() {
        this.x = Math.random() * (canvas.width - 30);
        this.y = Math.random() * (canvas.height - 30);
    },
    draw() {
        ctx.save();
        ctx.translate(this.x + this.size/2, this.y + this.size/2);
        ctx.rotate(this.angle); // Transformare prin rotație
        ctx.drawImage(starImg, -this.size/2, -this.size/2, this.size, this.size);
        ctx.restore();
        this.angle += 0.05; // Viteza de rotație
    }
};

// Urmărirea mouse-ului
canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    player.x = e.clientX - rect.left;
    player.y = e.clientY - rect.top;
});

function checkCollision() {
    let dx = player.x - (star.x + star.size/2);
    let dy = player.y - (star.y + star.size/2);
    let distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < player.size / 2 + star.size / 2) {
        score++;
        scoreEl.innerText = score;
        star.respawn();
    }
}

// Rata cadrelor animației (Game Loop)
function animate() {
    if (!gameActive) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height); // Resetare pânză
    
    star.draw();
    player.draw();
    checkCollision();

    requestAnimationFrame(animate); 
}

function startGame() {
    if (gameActive) return;
    
    score = 0;
    scoreEl.innerText = score;
    gameActive = true;
    animate();

    // Utilizarea setTimeout pentru a opri jocul după 30 secunde
    setTimeout(() => {
        gameActive = false;
        alert("Timpul a expirat! Scor final: " + score);
    }, 30000);
}
let isPaused = false;
const pauseBtn = document.getElementById('pauseBtn');

function togglePause() {
    if (!gameActive) return; // Nu putem pune pauză dacă jocul nu a început

    isPaused = !isPaused; // Inversăm starea (true -> false sau invers)

    if (isPaused) {
        pauseBtn.innerText = "Reluare";
        pauseBtn.style.background = "#27ae60";
    } else {
        pauseBtn.innerText = "Pauză";
        pauseBtn.style.background = "#f39c12";
        animate(); // Repornim animația dacă am ieșit din pauză
    }
}

// Modificăm funcția animate() pentru a verifica starea pauzei
function animate() {
    // Dacă jocul e oprit sau în pauză, ieșim din funcție (rata cadrelor se oprește)
    if (!gameActive || isPaused) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    star.draw();
    player.draw();
    checkCollision();

    requestAnimationFrame(animate); 
}

// În funcția startGame, asigură-te că resetezi și starea de pauză
function startGame() {
    score = 0;
    scoreEl.innerText = score;
    gameActive = true;
    isPaused = false; // Resetăm pauza la început nou
    pauseBtn.innerText = "Pauză";
    pauseBtn.style.background = "#f39c12";
    
    animate();

    setTimeout(() => {
        if(gameActive) {
            gameActive = false;
            alert("Timpul a expirat! Scor final: " + score);
        }
    }, 30000);
}
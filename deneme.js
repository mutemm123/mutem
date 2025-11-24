// --- MATRIX EFEKT KODU ---
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; initMatrix(); });
const alphabet = 'アァカサタナハマヤャラワガザダバパイィキシチニヒミリグズヅブプウゥクスツヌフムユュルグズブプエェケセテネヘメレゲゼデベペオォコソトノホモヨョロゴゾドボポヴッンABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const fontSize = 16;
let columns;
let drops = [];
function initMatrix() { columns = canvas.width / fontSize; drops = []; for(let x = 0; x < columns; x++) { drops[x] = 0; } }
function draw() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#0F0'; ctx.font = fontSize + 'px monospace';
    for(let i = 0; i < drops.length; i++) {
        const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if(drops[i] * fontSize > canvas.height && Math.random() > 0.975){ drops[i] = 0; }
        drops[i]++;
    }
}
initMatrix();
setInterval(draw, 33); 

// --- GİRİŞ KONTROL KODU ---
const CORRECT_USERNAME = 'hacker'; 
const CORRECT_PASSWORD = 'access_granted'; 

const loginScreen = document.getElementById('loginScreen');
const mainContent = document.getElementById('mainContent');
const errorMessage = document.getElementById('errorMessage');

function handleLogin(event) {
    event.preventDefault(); 
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === CORRECT_USERNAME && password === CORRECT_PASSWORD) {
        loginScreen.style.display = 'none';
        mainContent.style.display = 'flex'; 
        document.title = 'Kişisel Terminal | Erişim Verildi';
        mainContent.style.animation = 'none'; 
        void mainContent.offsetWidth; 
        mainContent.style.animation = 'fadeInGlitch 1.5s ease-out';
    } else {
        errorMessage.style.display = 'block';
        loginScreen.style.animation = 'none';
        void loginScreen.offsetWidth; 
        loginScreen.style.animation = 'shake 0.5s'; 
    }
}

// Shake animasyon keyframes'ini DOM'a ekleme (CSS'ten taşındı)
const styleSheet = document.createElement("style");
styleSheet.type = "text/css";
styleSheet.innerText = "@keyframes shake { 0%, 100% { transform: translateX(0); } 20%, 60% { transform: translateX(-10px); } 40%, 80% { transform: translateX(10px); } }";
document.head.appendChild(styleSheet);


// --- DOSYA SEÇME İŞLEVİ ---
function handleFileSelect() {
    const fileInput = document.getElementById('file-input');
    const statusArea = document.getElementById('transfer-status');
    
    if (fileInput.files.length > 0) {
        const fileName = fileInput.files[0].name;
        const fileSize = (fileInput.files[0].size / 1024).toFixed(2);
        
        statusArea.innerHTML = `
            <div class="status-line">$ root@user:~/upload > file-transfer -f ${fileName}</div>
            <div class="status-line" style="color:#ffcc00;">[WARN] Encryption Protocol Initiated...</div>
            <div class="status-line">[OK] ${fileName} (${fileSize} KB) Transfer Başlatıldı...</div>
            <div class="status-line">[DONE] Checksum Doğrulandı. İşlem Tamam.</div>
        `;
    } else {
        statusArea.innerHTML = `
            <div class="status-line">$ root@user:~/upload ></div>
            <div class="status-line" style="color: #ff0000;">[ERROR] Dosya Seçimi İptal Edildi.</div>
        `;
    }
}
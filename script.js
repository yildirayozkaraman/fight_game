// Savaşçıları oluştur
const savasci1 = {
    ad: "Savaşçı 1",
    can: Math.floor(Math.random() * 51) + 100, //100 ile 150 arasında rastgele değer
    guc: Math.floor(Math.random() * 21) + 10 //10 ile 30 arasında rastgele değer
}
const savasci2 = {
    ad: "Savaşçı 2",
    can: Math.floor(Math.random() * 51) + 100, //100 ile 150 arasında rastgele değer
    guc: Math.floor(Math.random() * 21) + 10 //10 ile 30 arasında rastgele değer
}
const savasci3 = {
    ad: "Savaşçı 3",
    can: Math.floor(Math.random() * 51) + 100, //100 ile 150 arasında rastgele değer
    guc: Math.floor(Math.random() * 21) + 10 //10 ile 30 arasında rastgele değer
}

const takim = [savasci1, savasci2, savasci3];

let dusman = {
    ad: "Ork",
    can: 120,
    guc: 20
};

let secilenSavasci = null;
let oyunAktif = false;

// DOM elementlerini seç
const fighterCards = document.querySelectorAll('.fighter-card');
const selectedFighterDisplay = document.getElementById('selected-fighter-display');
const startBattleBtn = document.getElementById('start-battle');
const resetGameBtn = document.getElementById('reset-game');
const battleLog = document.getElementById('log-content');

// Savaşçı kartlarına tıklama olayı ekle
fighterCards.forEach((card, index) => {
    card.addEventListener('click', () => {
        if (oyunAktif) return; // Oyun aktifken seçim yapılamaz
        
        // Önceki seçimi temizle
        fighterCards.forEach(c => c.classList.remove('selected'));
        
        // Yeni seçimi işaretle
        card.classList.add('selected');
        secilenSavasci = takim[index];
        
        // Seçilen savaşçıyı göster
        selectedFighterDisplay.innerHTML = `
            <h3>${secilenSavasci.ad} seçildi!</h3>
            <p>Can: ${secilenSavasci.can} | Güç: ${secilenSavasci.guc}</p>
        `;
        
        // Savaş butonunu aktif et
        startBattleBtn.disabled = false;
        
        // Log'a ekle
        addToLog(`${secilenSavasci.ad} seçildi!`, 'info');
    });
});

// Savaşı başlat
startBattleBtn.addEventListener('click', () => {
    if (!secilenSavasci) return;
    
    oyunAktif = true;
    startBattleBtn.disabled = true;
    
    // Savaş simülasyonu
    simulateBattle();
});

// Yeni oyun
resetGameBtn.addEventListener('click', () => {
    resetGame();
});

// Savaş simülasyonu
function simulateBattle() {
    addToLog('⚔️ Savaş başladı!', 'attack');
    
    let round = 1;
    
    const battleInterval = setInterval(() => {
        if (secilenSavasci.can <= 0 || dusman.can <= 0) {
            clearInterval(battleInterval);
            endBattle();
            return;
        }
        
        // Savaşçı saldırır
        dusman.can -= secilenSavasci.guc;
        updateEnemyHP();
        addToLog(`Round ${round}: ${secilenSavasci.ad} ${dusman.ad}'a ${secilenSavasci.guc} hasar verdi! (${dusman.can > 0 ? dusman.can : 0} HP kaldı)`, 'attack');
        
        if (dusman.can <= 0) {
            clearInterval(battleInterval);
            endBattle();
            return;
        }
        
        // Düşman saldırır
        secilenSavasci.can -= dusman.guc;
        updateFighterHP();
        addToLog(`Round ${round}: ${dusman.ad} ${secilenSavasci.ad}'a ${dusman.guc} hasar verdi! (${secilenSavasci.can > 0 ? secilenSavasci.can : 0} HP kaldı)`, 'attack');
        
        round++;
    }, 1000);
}

// Savaşı bitir
function endBattle() {
    if (secilenSavasci.can <= 0) {
        addToLog(`💀 ${secilenSavasci.ad} yenildi! ${dusman.ad} kazandı!`, 'defeat');
    } else {
        addToLog(`🏆 ${secilenSavasci.ad} kazandı! ${dusman.ad} yenildi!`, 'victory');
    }
    
    oyunAktif = false;
    startBattleBtn.disabled = true;
}

// Oyunu sıfırla
function resetGame() {
    // Savaşçıları yeniden oluştur
    takim.forEach(savasci => {
        savasci.can = Math.floor(Math.random() * 51) + 100;
        savasci.guc = Math.floor(Math.random() * 21) + 10;
    });
    
    // Düşmanı sıfırla
    dusman.can = 120;
    
    // UI'ı güncelle
    updateFighterStats();
    updateEnemyHP();
    
    // Seçimi temizle
    fighterCards.forEach(c => c.classList.remove('selected'));
    selectedFighterDisplay.innerHTML = '<p>Bir savaşçı seçin</p>';
    
    // Log'u temizle
    battleLog.innerHTML = '<p>Oyun başlamak için bir savaşçı seçin...</p>';
    
    // Durumu sıfırla
    secilenSavasci = null;
    oyunAktif = false;
    startBattleBtn.disabled = true;
    
    addToLog('🔄 Yeni oyun başlatıldı!', 'info');
}

// Savaşçı istatistiklerini güncelle
function updateFighterStats() {
    document.getElementById('fighter1-hp').textContent = savasci1.can;
    document.getElementById('fighter1-power').textContent = savasci1.guc;
    document.getElementById('fighter2-hp').textContent = savasci2.can;
    document.getElementById('fighter2-power').textContent = savasci2.guc;
    document.getElementById('fighter3-hp').textContent = savasci3.can;
    document.getElementById('fighter3-power').textContent = savasci3.guc;
}

// Düşman HP'sini güncelle
function updateEnemyHP() {
    document.getElementById('enemy-hp').textContent = Math.max(0, dusman.can);
}

// Log'a mesaj ekle
function addToLog(message, type = 'info') {
    const logEntry = document.createElement('p');
    logEntry.textContent = message;
    logEntry.className = type;
    
    battleLog.appendChild(logEntry);
    battleLog.scrollTop = battleLog.scrollHeight;
}

// Sayfa yüklendiğinde başlangıç durumunu ayarla
document.addEventListener('DOMContentLoaded', () => {
    updateFighterStats();
    updateEnemyHP();
    addToLog('🎮 Savaş oyunu başlatıldı!', 'info');
});
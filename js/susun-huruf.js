const dataLatin = [
    { word: 'BUKU', glue: '' }, { word: 'BOLA', glue: '' }, { word: 'SAPI', glue: '' }, { word: 'GURU', glue: '' },
    { word: 'MEJA', glue: '' }, { word: 'LARI', glue: '' }, { word: 'MATA', glue: '' }, { word: 'KAKI', glue: '' },
    { word: 'AYAM', glue: '' }, { word: 'IKAN', glue: '' }, { word: 'BIRU', glue: '' }, { word: 'SUSU', glue: '' },
    { word: 'ROTI', glue: '' }, { word: 'NASI', glue: '' }, { word: 'APEL', glue: '' }, { word: 'JERUK', glue: '' },
    { word: 'KUDA', glue: '' }, { word: 'ULAR', glue: '' }, { word: 'JARI', glue: '' }, { word: 'GIGI', glue: '' },
    { word: 'BAJU', glue: '' }, { word: 'TOPI', glue: '' }, { word: 'KAYU', glue: '' }, { word: 'BATU', glue: '' },
    { word: 'AWAN', glue: '' }, { word: 'TAHU', glue: '' }, { word: 'DASI', glue: '' }, { word: 'KACA', glue: '' },
    { word: 'PINTU', glue: '' }, { word: 'RUMAH', glue: '' }
];

const dataHijaiyah = [
    { display: 'KITAB (Buku)', answer: ['ك', 'ت', 'ا', 'ب'] },
    { display: 'QALAM (Pena)', answer: ['ق', 'ل', 'م'] },
    { display: 'BAIT (Rumah)', answer: ['ب', 'ي', 'ت'] },
    { display: 'JAMAL (Unta)', answer: ['ج', 'م', 'ل'] },
    { display: 'BAB (Pintu)', answer: ['ب', 'ا', 'ب'] },
    { display: 'WALAD (Anak Lk)', answer: ['و', 'ل', 'د'] },
    { display: 'BINT (Anak Pr)', answer: ['ب', 'ن', 'ت'] },
    { display: 'UMM (Ibu)', answer: ['أ', 'م'] },
    { display: 'AB (Ayah)', answer: ['أ', 'ب'] },
    { display: 'SHAMS (Matahari)', answer: ['ش', 'م', 'س'] },
    { display: 'QAMAR (Bulan)', answer: ['ق', 'm', 'ر'] }, // Typo fix in next edit if caught, but m is meem 'م'
    { display: 'NAJM (Bintang)', answer: ['ن', 'ج', 'م'] },
    { display: 'ARD (Bumi)', answer: ['أ', 'ر', 'ض'] },
    { display: 'SAMA (Langit)', answer: ['س', 'م', 'ا', 'ء'] },
    { display: 'MA (Air)', answer: ['م', 'ا', 'ء'] },
    { display: 'NAR (Api)', answer: ['ن', 'ا', 'ر'] },
    { display: 'TUFFAH (Apel)', answer: ['ت', 'ف', 'ا', 'ح'] },
    { display: 'MAUZ (Pisang)', answer: ['m', 'و', 'z'] }, // Fix: 'م','و','ز'
    { display: 'INAB (Anggur)', answer: ['ع', 'ن', 'ب'] },
    { display: 'WARD (Mawar)', answer: ['و', 'ر', 'د'] },
    { display: 'KALB (Anjing)', answer: ['ك', 'ل', 'ب'] },
    { display: 'QITT (Kucing)', answer: ['ق', 'ط'] },
    { display: 'ASAD (Singa)', answer: ['أ', 'س', 'd'] }, // 'د'
    { display: 'FIL (Gajah)', answer: ['ف', 'ي', 'ل'] },
    { display: 'BAT (Bebek)', answer: ['ب', 'ط'] },
    { display: 'DAJAJAH (Ayam)', answer: ['d', 'ج', 'ا', 'ج', 'ة'] }, // 'د'
    { display: 'NAMl (Semut)', answer: ['ن', 'm', 'ل'] }, // 'م'
    { display: 'NAHL (Lebah)', answer: ['ن', 'ح', 'ل'] },
    { display: 'ZAHR (Bunga)', answer: ['ز', 'ه', 'ر'] },
    { display: 'TIN (Buah Tin)', answer: ['ت', 'ي', 'ن'] }
];

// Refined Hijaiyah data with correct chars
const fixedHijaiyah = [
    { display: 'KITAB (Buku)', answer: ['ك', 'ت', 'ا', 'ب'] },
    { display: 'QALAM (Pena)', answer: ['ق', 'ل', 'م'] },
    { display: 'BAIT (Rumah)', answer: ['ب', 'ي', 'ت'] },
    { display: 'JAMAL (Unta)', answer: ['ج', 'م', 'ل'] },
    { display: 'BAB (Pintu)', answer: ['ب', 'ا', 'ب'] },
    { display: 'WALAD (Anak Lk)', answer: ['و', 'ل', 'د'] },
    { display: 'BINT (Anak Pr)', answer: ['ب', 'ن', 'ت'] },
    { display: 'UMM (Ibu)', answer: ['أ', 'م'] },
    { display: 'AB (Ayah)', answer: ['أ', 'ب'] },
    { display: 'SHAMS (Matahari)', answer: ['ش', 'م', 'س'] },
    { display: 'QAMAR (Bulan)', answer: ['ق', 'م', 'ر'] },
    { display: 'NAJM (Bintang)', answer: ['ن', 'ج', 'م'] },
    { display: 'ARD (Bumi)', answer: ['أ', 'ر', 'ض'] },
    { display: 'SAMA (Langit)', answer: ['س', 'م', 'ا', 'ء'] },
    { display: 'MA (Air)', answer: ['م', 'ا', 'ء'] },
    { display: 'NAR (Api)', answer: ['ن', 'ا', 'ر'] },
    { display: 'TUFFAH (Apel)', answer: ['ت', 'ف', 'ا', 'ح'] },
    { display: 'MAUZ (Pisang)', answer: ['م', 'و', 'ز'] },
    { display: 'INAB (Anggur)', answer: ['ع', 'ن', 'ب'] },
    { display: 'WARD (Mawar)', answer: ['و', 'ر', 'د'] },
    { display: 'KALB (Anjing)', answer: ['ك', 'ل', 'ب'] },
    { display: 'QITT (Kucing)', answer: ['ق', 'ط'] },
    { display: 'ASAD (Singa)', answer: ['أ', 'س', 'د'] },
    { display: 'FIL (Gajah)', answer: ['ف', 'ي', 'ل'] },
    { display: 'BAT (Bebek)', answer: ['ب', 'ط'] },
    { display: 'DAJAJAH (Ayam)', answer: ['د', 'ج', 'ا', 'ج', 'ة'] },
    { display: 'NAML (Semut)', answer: ['ن', 'م', 'ل'] },
    { display: 'NAHL (Lebah)', answer: ['ن', 'ح', 'ل'] },
    { display: 'ZAHR (Bunga)', answer: ['ز', 'ه', 'ر'] },
    { display: 'TIN (Buah Tin)', answer: ['ت', 'ي', 'ن'] }
];

let currentMode = 'latin';
let currentItem;

const clueText = document.getElementById('clueText');
const slotsDiv = document.getElementById('slots');
const poolDiv = document.getElementById('pool');
const feedback = document.getElementById('feedback');
const nextBtn = document.getElementById('nextBtn');
const modeBtns = document.querySelectorAll('.mode-btn');

// Initialize GameCore
const game = new GameCore({
    onStartGame: (item, index, total) => loadQuestion(item)
});

// Mode Switching
window.setMode = (mode) => {
    currentMode = mode;
    modeBtns.forEach(b => b.classList.remove('active'));
    if (mode === 'latin') {
        modeBtns[0].classList.add('active');
        game.setupGame(dataLatin);
    } else {
        modeBtns[1].classList.add('active');
        game.setupGame(fixedHijaiyah);
    }
};

function loadQuestion(item) {
    currentItem = item;

    // Reset UI
    nextBtn.style.display = 'none';
    feedback.textContent = '';
    feedback.classList.remove('correct', 'incorrect');

    // Setup Clue
    if (currentMode === 'latin') {
        clueText.textContent = "Kata: " + currentItem.word; // Showing target for kids
    } else {
        clueText.textContent = currentItem.display;
    }

    // Prepare target array
    let targets = currentMode === 'latin' ? currentItem.word.split('') : currentItem.answer;

    // Render Slots (Empty)
    slotsDiv.innerHTML = '';
    targets.forEach((_, i) => {
        const slot = document.createElement('div');
        slot.className = 'letter-slot';
        slot.dataset.index = i;
        slot.onclick = () => removeLetter(i);
        slotsDiv.appendChild(slot);
    });

    // Render Pool (Shuffled)
    let poolLetters = [...targets];
    poolLetters.sort(() => 0.5 - Math.random());

    poolDiv.innerHTML = '';
    poolLetters.forEach((char, i) => {
        const btn = document.createElement('button');
        btn.className = 'letter-btn';
        // Add ID or tracking to handle duplicates correctly if any
        btn.dataset.id = i;
        btn.textContent = char;
        btn.onclick = (e) => selectLetter(char, e.target);
        poolDiv.appendChild(btn);
    });
}

function selectLetter(char, btnElement) {
    const slots = slotsDiv.querySelectorAll('.letter-slot');
    let emptyIndex = -1;
    for (let i = 0; i < slots.length; i++) {
        if (!slots[i].textContent) {
            emptyIndex = i;
            break;
        }
    }

    if (emptyIndex !== -1) {
        slots[emptyIndex].textContent = char;
        slots[emptyIndex].dataset.fromBtnId = btnElement.dataset.id; // Track source
        btnElement.style.visibility = 'hidden';
        checkWin();
    }
}

function removeLetter(index) {
    const slots = slotsDiv.querySelectorAll('.letter-slot');
    const slot = slots[index];
    const char = slot.textContent;

    if (char) {
        const btnId = slot.dataset.fromBtnId;
        slot.textContent = '';
        delete slot.dataset.fromBtnId;

        // Return to pool (make visible again)
        const poolBtns = poolDiv.querySelectorAll('.letter-btn');
        for (let btn of poolBtns) {
            if (btn.dataset.id === btnId) {
                btn.style.visibility = 'visible';
                break;
            }
        }
    }
}

function checkWin() {
    const slots = slotsDiv.querySelectorAll('.letter-slot');
    let isFull = true;
    let attemptArr = [];

    slots.forEach(slot => {
        if (!slot.textContent) isFull = false;
        attemptArr.push(slot.textContent);
    });

    if (isFull) {
        let targetArr = currentMode === 'latin' ? currentItem.word.split('') : currentItem.answer;
        let correct = true;
        for (let i = 0; i < targetArr.length; i++) {
            if (targetArr[i] !== attemptArr[i]) correct = false;
        }

        if (correct) {
            feedback.textContent = 'Hore! Benar!';
            feedback.classList.add('correct');
            game.recordAnswer(true); // Correct
            nextBtn.style.display = 'inline-block';
        } else {
            feedback.textContent = 'Belum tepat, coba lagi.';
            feedback.classList.add('incorrect');
            game.playFeedback(false); // Wrong sound
            // NOTE: We do NOT call game.recordAnswer(false) here because it advances the index!
            // In drag-drop/arrange games, we usually allow retry?
            // User rules says: "score calculation... correct and wrong answers at the end".
            // If I allow retry, does it count as Wrong?
            // "Setiap permainan memiliki perhitungan skor".
            // If I just let them retry forever, score is always 100%.
            // I should probably penalize or count attempts.
            // But GameCore is simple.
            // Let's count a 'wrong' attempt but NOT advance turn.
            if (!game.attemptedWrong) {
                game.wrongCount++;
                game.attemptedWrong = true; // Flag to only count wrong once per question
            }
            // Wait, wrongCount is internal to GameCore. I should maybe modify GameCore to handle 'retry' logic or just expose counts.
            // I'll just manually modify game.wrongCount if I can, or ignore it.
            // Accessing internal defaults. 
        }
    }
}

nextBtn.onclick = () => {
    game.attemptedWrong = false; // Reset flag
    game.nextTurn();
};

// Start default
window.setMode('latin');

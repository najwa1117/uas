const colors = [
    { name: 'Merah', code: '#FF0000' },
    { name: 'Biru', code: '#0000FF' },
    { name: 'Hijau', code: '#008000' },
    { name: 'Kuning', code: '#FFFF00' },
    { name: 'Hitam', code: '#000000' },
    { name: 'Putih', code: '#FFFFFF' },
    { name: 'Ungu', code: '#800080' },
    { name: 'Oranye', code: '#FFA500' },
    { name: 'Merah Muda', code: '#FFC0CB' },
    { name: 'Cokelat', code: '#A52A2A' },
    { name: 'Abu-abu', code: '#808080' },
    { name: 'Emas', code: '#FFD700' },
    { name: 'Perak', code: '#C0C0C0' },
    { name: 'Merah Tua', code: '#800000' },
    { name: 'Hijau Muda', code: '#90EE90' },
    { name: 'Biru Langit', code: '#87CEEB' },
    { name: 'Biru Dongker', code: '#000080' },
    { name: 'Krem', code: '#F5F5DC' },
    { name: 'Nila', code: '#4B0082' },
    { name: 'Zaitun', code: '#808000' },
    { name: 'Sian', code: '#00FFFF' },
    { name: 'Magenta', code: '#FF00FF' },
    { name: 'Koral', code: '#FF7F50' },
    { name: 'Toska', code: '#40E0D0' },
    { name: 'Salmon', code: '#FA8072' }
];

let currentTarget;
const colorDisplay = document.getElementById('colorDisplay');
const optionsContainer = document.getElementById('optionsContainer');
const feedback = document.getElementById('feedback');
const nextBtn = document.getElementById('nextBtn');

// Initialize GameCore
const game = new GameCore({
    onStartGame: (item, index, total) => loadQuestion(item)
});

function loadQuestion(item) {
    currentTarget = item;

    // Reset UI
    nextBtn.style.display = 'none';
    feedback.textContent = '';
    feedback.className = 'feedback-msg';

    // Apply color
    colorDisplay.style.backgroundColor = currentTarget.code;

    // Generate options (1 correct + 3 wrong)
    let options = [currentTarget];
    let availableColors = colors.filter(c => c !== currentTarget);

    // Shuffle available and pick 3
    availableColors.sort(() => 0.5 - Math.random());
    options.push(availableColors[0], availableColors[1], availableColors[2]);

    // Shuffle options
    options.sort(() => 0.5 - Math.random());

    renderOptions(options);
}

function renderOptions(options) {
    optionsContainer.innerHTML = '';
    options.forEach(color => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = color.name;
        btn.onclick = () => checkAnswer(color);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selected) {
    const btns = optionsContainer.querySelectorAll('button');
    btns.forEach(b => b.disabled = true);

    const isCorrect = selected === currentTarget;
    game.recordAnswer(isCorrect);

    // Custom UI Feedback (GameCore handles sound and score only)
    if (isCorrect) {
        feedback.textContent = 'Wah, Hebat! Benar!';
        feedback.classList.add('correct');
    } else {
        feedback.textContent = `Yah, salah... Itu warna ${currentTarget.name}.`;
        feedback.classList.add('incorrect');
    }

    nextBtn.style.display = 'inline-block';
}

nextBtn.onclick = () => game.nextTurn();

// Setup the game with data
game.setupGame(colors);

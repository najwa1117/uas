// Shape Definitions
// Logic to render shapes using CSS or Text
const shapes = [
    { name: 'Lingkaran', type: 'css', style: 'border-radius:50%; background:currentColor;' },
    { name: 'Persegi', type: 'css', style: 'background:currentColor;' },
    { name: 'Segitiga', type: 'css', style: 'width:0; height:0; background:transparent !important; border-left: 30px solid transparent; border-right: 30px solid transparent; border-bottom: 50px solid currentColor;' },
    { name: 'Persegi Panjang', type: 'css', style: 'width:80px; height:50px; background:currentColor;' },
    { name: 'Oval', type: 'css', style: 'width:80px; height:50px; border-radius:50%; background:currentColor;' },
    { name: 'Bintang', type: 'text', char: '★' },
    { name: 'Hati', type: 'text', char: '♥' },
    { name: 'Belah Ketupat', type: 'text', char: '♦' },
    { name: 'Jajar Genjang', type: 'css', style: 'transform: skew(-20deg); background:currentColor;' },
    { name: 'Trapesium', type: 'css', style: 'border-bottom: 50px solid currentColor; border-left: 15px solid transparent; border-right: 15px solid transparent; height: 0; width: 50px; background: transparent !important;' },
    { name: 'Segilima', type: 'text', char: '⬟' },
    { name: 'Segienam', type: 'text', char: '⬢' },
    { name: 'Segidelapan', type: 'text', char: '🛑' }, // Stop sign emoji often renders red, but we can try text-shadow or just accept it
    { name: 'Bulan Sabit', type: 'text', char: '🌙' },
    { name: 'Tanda Tambah', type: 'text', char: '✚' },
    { name: 'Tanda Silang', type: 'text', char: '✖' },
    { name: 'Panah', type: 'text', char: '⬆' },
    { name: 'Segitiga Siku', type: 'css', style: 'width:0; height:0; background:transparent !important; border-bottom: 50px solid currentColor; border-right: 50px solid transparent;' },
    { name: 'Layang-layang', type: 'css', style: 'transform: rotate(45deg) scale(0.8); background:currentColor; border-radius: 0 50% 50% 50%;' }, // Approximation or just rotate square
    { name: 'Setengah Lingkaran', type: 'css', style: 'border-radius: 50px 50px 0 0; height: 30px; background:currentColor;' },
    { name: 'Cincin', type: 'css', style: 'background:transparent !important; border: 10px solid currentColor; border-radius: 50%; box-shadow:none;' },
    { name: 'Kubus', type: 'text', char: '📦' },
    { name: 'Bola', type: 'text', char: '⚽' },
    { name: 'Tabung', type: 'text', char: '🛢' },
    { name: 'Awan', type: 'text', char: '☁' },
    { name: 'Petir', type: 'text', char: '⚡' },
    { name: 'Matahari', type: 'text', char: '☀' },
    { name: 'Bunga', type: 'text', char: '✿' },
    { name: 'Daun', type: 'text', char: '🍂' },
    { name: 'Tetes Air', type: 'text', char: '💧' }
];

const colors = ['#FF6B6B', '#4ECDC4', '#2ecc71', '#FFD93D', '#9b59b6', '#e67e22'];

let currentTarget;
const questionText = document.getElementById('questionText');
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

    // Set Question
    questionText.textContent = currentTarget.name;

    // Generate options
    let options = [currentTarget];
    let available = shapes.filter(s => s !== currentTarget);
    available.sort(() => 0.5 - Math.random());
    options.push(available[0], available[1]);

    // Shuffle options
    options.sort(() => 0.5 - Math.random());

    renderOptions(options);
}

function renderOptions(options) {
    optionsContainer.innerHTML = '';
    options.forEach(shape => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';

        const randColor = colors[Math.floor(Math.random() * colors.length)];

        let iconHtml = '';
        if (shape.type === 'text') {
            iconHtml = `<span class="shape-icon" style="color:${randColor}">${shape.char}</span>`;
        } else {
            // CSS Shape
            // We use inline block div
            iconHtml = `<div style="display:inline-block; width:50px; height:50px; margin-bottom:0.5rem; ${shape.style} color:${randColor}; box-shadow:none;"></div>`;
        }

        btn.innerHTML = iconHtml;
        btn.onclick = () => checkAnswer(shape);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selected) {
    const btns = optionsContainer.querySelectorAll('button');
    btns.forEach(b => b.disabled = true);

    const isCorrect = selected === currentTarget;
    game.recordAnswer(isCorrect);

    if (isCorrect) {
        feedback.textContent = 'Hebat! Itu benar!';
        feedback.classList.add('correct');
    } else {
        feedback.textContent = `Itu salah. Yang ini adalah ${selected.name}.`;
        feedback.classList.add('incorrect');
    }
    nextBtn.style.display = 'inline-block';
}

nextBtn.onclick = () => game.nextTurn();

// Setup the game
game.setupGame(shapes);

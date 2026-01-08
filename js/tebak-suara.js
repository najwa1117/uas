const animals = [
    { name: 'Kucing', file: 'kucing.mp3', icon: '🐱', soundText: 'Meooong... Meooong...' },
    { name: 'Anjing', file: 'anjing.mp3', icon: '🐶', soundText: 'Guk! Guk! Guk!' },
    { name: 'Sapi', file: 'sapi.mp3', icon: '🐮', soundText: 'Moooo... Moooo...' },
    { name: 'Ayam', file: 'ayam.mp3', icon: '🐔', soundText: 'Kukuruyuuuk! Petok petok!' },
    { name: 'Bebek', file: 'bebek.mp3', icon: '🦆', soundText: 'Wek wek wek wek!' },
    { name: 'Domba', file: 'domba.mp3', icon: '🐑', soundText: 'Mbeeeek... Mbeeeek...' },
    { name: 'Kuda', file: 'kuda.mp3', icon: '🐴', soundText: 'Heee ha ha ha!' },
    { name: 'Gajah', file: 'gajah.mp3', icon: '🐘', soundText: 'Treet! Treet! (Suara Gajah)' },
    { name: 'Singa', file: 'singa.mp3', icon: '🦁', soundText: 'Aaauummm! (Suara Singa mengaum)' },
    { name: 'Harimau', file: 'harimau.mp3', icon: '🐅', soundText: 'Graaaummm! (Suara Harimau)' },
    { name: 'Monyet', file: 'monyet.mp3', icon: '🐒', soundText: 'Uu aa uu aa!' },
    { name: 'Burung', file: 'burung.mp3', icon: '🐦', soundText: 'Cuit cuit! Cicit cuit!' },
    { name: 'Ular', file: 'ular.mp3', icon: '🐍', soundText: 'Sssshhhhhh....' },
    { name: 'Katak', file: 'katak.mp3', icon: '🐸', soundText: 'Kwak kwak! Kung kong!' },
    { name: 'Lebah', file: 'lebah.mp3', icon: '🐝', soundText: 'Ngunggg... Ngunggg...' },
    { name: 'Nyamuk', file: 'nyamuk.mp3', icon: '🦟', soundText: 'Nguuung... Nguuung...' },
    { name: 'Serigala', file: 'serigala.mp3', icon: '🐺', soundText: 'Auuuuuuuu....' },
    { name: 'Beruang', file: 'beruang.mp3', icon: '🐻', soundText: 'Grrrhhhh! (Suara Beruang)' },
    { name: 'Kelinci', file: 'kelinci.mp3', icon: '🐰', soundText: 'Cit cit! (Suara Kelinci mengunyah)' },
    { name: 'Tikus', file: 'tikus.mp3', icon: '🐭', soundText: 'Cit cit cit cit!' },
    { name: 'Babi', file: 'babi.mp3', icon: '🐷', soundText: 'Ngok ngok! Ngok ngok!' },
    { name: 'Hamster', file: 'hamster.mp3', icon: '🐹', soundText: 'Cit cit! (Suara Hamster)' },
    { name: 'Panda', file: 'panda.mp3', icon: '🐼', soundText: 'Mbekkk (Mirip suara Domba)' },
    { name: 'Koala', file: 'koala.mp3', icon: '🐨', soundText: 'Grhh... (Suara Koala)' },
    { name: 'Zebra', file: 'zebra.mp3', icon: '🦓', soundText: 'Hah hah hah! (Suara Zebra)' },
    { name: 'Jerapah', file: 'jerapah.mp3', icon: '🦒', soundText: 'Hmmmm... (Suara dengkuran Jerapah)' },
    { name: 'Rusa', file: 'rusa.mp3', icon: '🦌', soundText: 'Beeeeek! (Suara Rusa)' },
    { name: 'Unta', file: 'unta.mp3', icon: '🐪', soundText: 'Grrrhhh... (Suara Unta)' },
    { name: 'Badak', file: 'badak.mp3', icon: '🦏', soundText: 'Nguik... (Suara Badak)' },
    { name: 'Kuda Nil', file: 'kudanil.mp3', icon: '🦛', soundText: 'Groook... Groook...' },
    { name: 'Kambing', file: 'kambing.mp3', icon: '🐐', soundText: 'Mbeeek! Mbeeek!' },
    { name: 'Kerbau', file: 'kerbau.mp3', icon: '🐃', soundText: 'Moaaah! (Suara Kerbau)' },
    { name: 'Angsa', file: 'angsa.mp3', icon: '🦢', soundText: 'Soos! Soos!' },
    { name: 'Elang', file: 'elang.mp3', icon: '🦅', soundText: 'Kakaaak! (Pekikan Elang)' },
    { name: 'Hantu', file: 'burunghantu.mp3', icon: '🦉', soundText: 'Kuk kukuuuuk! Kuk kukk!' },
    { name: 'Kalkun', file: 'kalkun.mp3', icon: '🦃', soundText: 'Gluglu gluglu!' },
    { name: 'Buaya', file: 'buaya.mp3', icon: '🐊', soundText: 'Grrrhhh... (Desis Buaya)' },
    { name: 'Penyu', file: 'penyu.mp3', icon: '🐢', soundText: 'Haah... (Suara napas Penyu)' },
    { name: 'Tokek', file: 'tokek.mp3', icon: '🦎', soundText: 'To-kek! To-kek!' },
    { name: 'Paus', file: 'paus.mp3', icon: '🐳', soundText: 'Wuuuoooo... (Nyanyian Paus)' },
    { name: 'Lumba-lumba', file: 'lumbalumba.mp3', icon: '🐬', soundText: 'Klik klik klik! (Suara Lumba-lumba)' },
    { name: 'Hiu', file: 'hiu.mp3', icon: '🦈', soundText: 'Swuuushu... (Suara air membelah)' },
    { name: 'Gurita', file: 'gurita.mp3', icon: '🐙', soundText: 'Blub blub... (Suara di air)' },
    { name: 'Udang', file: 'udang.mp3', icon: '🦐', soundText: 'Hening... (Udang tidak bersuara keras)' },
    { name: 'Cumi-cumi', file: 'cumi.mp3', icon: '🦑', soundText: 'Swooosh...' },
    { name: 'Siput', file: 'siput.mp3', icon: '🐌', soundText: '...' },
    { name: 'Kupu-kupu', file: 'kupu.mp3', icon: '🦋', soundText: 'Flap flap... (Kepakan sayap)' },
    { name: 'Semut', file: 'semut.mp3', icon: '🐜', soundText: 'Tik tik tik...' },
    { name: 'Laba-laba', file: 'laba.mp3', icon: '🕷', soundText: 'Hisisis...' },
    { name: 'Kalajengking', file: 'kala.mp3', icon: '🦂', soundText: 'Hisisis...' }
];

let currentAnimal;
const playBtn = document.getElementById('playBtn');
const audioPlayer = document.getElementById('audioPlayer');
const optionsContainer = document.getElementById('optionsContainer');
const feedback = document.getElementById('feedback');
const nextBtn = document.getElementById('nextBtn');

// TTS Helper
function speakFallback(text) {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'id-ID'; // Indonesian
        utterance.rate = 0.9; // Slightly slower for clarity
        utterance.pitch = 1.2; // Slightly higher pitch for fun
        window.speechSynthesis.speak(utterance);
    } else {
        alert("Browser tidak mendukung suara otomatis.");
    }
}

// Initialize GameCore
const game = new GameCore({
    onStartGame: (item, index, total) => loadQuestion(item)
});

function loadQuestion(item) {
    currentAnimal = item;

    // Reset UI
    nextBtn.style.display = 'none';
    feedback.textContent = '';
    feedback.className = 'feedback-msg';

    // Prepare audio (assume path)
    audioPlayer.src = `../assets/audio/${currentAnimal.file}`;
    // Reset audio player state
    audioPlayer.load();

    // Generate options
    let options = [currentAnimal];
    let available = animals.filter(a => a !== currentAnimal);
    available.sort(() => 0.5 - Math.random());
    options.push(available[0], available[1], available[2]);
    options.sort(() => 0.5 - Math.random());

    renderOptions(options);
}

function renderOptions(options) {
    optionsContainer.innerHTML = '';
    options.forEach(animal => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `<span style="display:block;font-size:2rem;">${animal.icon}</span> ${animal.name}`;
        btn.onclick = () => checkAnswer(animal);
        optionsContainer.appendChild(btn);
    });
}

playBtn.onclick = () => {
    // Try to play audio first
    const playPromise = audioPlayer.play();

    if (playPromise !== undefined) {
        playPromise.catch(error => {
            console.log("Audio file missing, using TTS fallback.");
            feedback.textContent = "🔊 Menggunakan suara simulasi...";
            feedback.style.color = '#555';
            feedback.style.fontSize = '1rem';

            // Fallback to Text-to-Speech
            // Read the 'soundText' which mimics the animal
            if (currentAnimal.soundText) {
                speakFallback(currentAnimal.soundText);
            } else {
                speakFallback("Suara " + currentAnimal.name);
            }
        });
    }
};

function checkAnswer(selected) {
    const btns = optionsContainer.querySelectorAll('button');
    btns.forEach(b => b.disabled = true);

    const isCorrect = selected === currentAnimal;
    game.recordAnswer(isCorrect);

    if (isCorrect) {
        feedback.textContent = 'Hebat! Itu benar!';
        feedback.classList.add('correct');
        feedback.style.fontSize = '1.5rem'; // Reset font size
    } else {
        feedback.textContent = `Ups, itu suara ${currentAnimal.name}.`;
        feedback.classList.add('incorrect');
        feedback.style.fontSize = '1.5rem';
    }
    nextBtn.style.display = 'inline-block';
}

nextBtn.onclick = () => game.nextTurn();

// Setup the game
game.setupGame(animals);

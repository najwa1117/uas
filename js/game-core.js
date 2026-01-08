/* Game Core Logic
 * Handles:
 * - Sound Feedback (Correct/Wrong)
 * - Game State (Start, Score, End)
 * - UI Overlays (Start Modal, End Modal)
 */

class GameCore {
    constructor(config) {
        this.totalQuestions = 0;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.correctCount = 0;
        this.wrongCount = 0;
        this.dataSet = [];
        this.onStartGame = config.onStartGame; // Function to call to start specific game logic
        this.containerId = config.containerId || 'game-ui'; // Main container to append modals

        this.initAudio();
        this.createModals();
    }

    initAudio() {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    playFeedback(isCorrect) {
        if (!this.audioCtx) this.initAudio();
        const ctx = this.audioCtx;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        if (isCorrect) {
            // Ding / Chime
            osc.type = 'sine';
            osc.frequency.setValueAtTime(500, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(1000, ctx.currentTime + 0.1);
            gain.gain.setValueAtTime(0.1, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
            osc.start();
            osc.stop(ctx.currentTime + 0.5);
        } else {
            // Buzz / Low thud
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(150, ctx.currentTime);
            osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.3);
            gain.gain.setValueAtTime(0.1, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
            osc.start();
            osc.stop(ctx.currentTime + 0.5);
        }
    }

    createModals() {
        // Create Start Modal
        this.startModal = document.createElement('div');
        this.startModal.className = 'modal-overlay';
        this.startModal.innerHTML = `
            <div class="modal-content bounceIn">
                <h2>Opsi Permainan</h2>
                <p>Mau main berapa soal?</p>
                <div class="input-group">
                    <input type="number" id="qCount" min="1" value="5" class="num-input">
                    <span id="maxLabel">/ Max</span>
                </div>
                <button id="btnStartGame" class="modal-btn">Mulai Bermain! 🚀</button>
            </div>
        `;
        document.body.appendChild(this.startModal);

        // Create End Modal
        this.endModal = document.createElement('div');
        this.endModal.className = 'modal-overlay';
        this.endModal.style.display = 'none';
        this.endModal.innerHTML = `
            <div class="modal-content fadeIn">
                <h2>Permainan Selesai! 🎉</h2>
                <div class="score-board">
                    <div class="score-item correct-color">
                        <span class="score-icon">✅</span>
                        <h3 id="endCorrect">0</h3>
                        <p>Benar</p>
                    </div>
                    <div class="score-item wrong-color">
                        <span class="score-icon">❌</span>
                        <h3 id="endWrong">0</h3>
                        <p>Salah</p>
                    </div>
                </div>
                <h3 id="finalScoreMsg">Nilai Kamu: 100</h3>
                <button id="btnRestart" class="modal-btn">Main Lagi 🔄</button>
                <a href="../index.html" class="modal-btn btn-secondary">Menu Utama 🏠</a>
            </div>
        `;
        document.body.appendChild(this.endModal);

        // Bind Events
        this.startModal.querySelector('#btnStartGame').onclick = () => this.startGame();
        this.endModal.querySelector('#btnRestart').onclick = () => this.resetGame();
    }

    setupGame(data) {
        this.dataSet = data;
        const input = this.startModal.querySelector('#qCount');
        const maxLabel = this.startModal.querySelector('#maxLabel');

        input.max = data.length;
        input.value = Math.min(10, data.length); // Default 10 or max
        maxLabel.textContent = `/ ${data.length}`;

        this.startModal.style.display = 'flex';
        this.endModal.style.display = 'none';
    }

    startGame() {
        const input = this.startModal.querySelector('#qCount');
        let count = parseInt(input.value);
        if (count < 1) count = 1;
        if (count > this.dataSet.length) count = this.dataSet.length;

        this.totalQuestions = count;
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.correctCount = 0;
        this.wrongCount = 0;

        // Shuffle dataset
        this.shuffledData = [...this.dataSet].sort(() => 0.5 - Math.random()).slice(0, count);

        this.startModal.style.display = 'none';
        this.endModal.style.display = 'none'; // Ensure hidden

        this.nextTurn();
    }

    nextTurn() {
        if (this.currentQuestionIndex >= this.totalQuestions) {
            this.finishGame();
            return;
        }

        const item = this.shuffledData[this.currentQuestionIndex];
        // Call the specific game logic to render this item
        // The game logic MUST call gameCore.recordAnswer(bool) when done
        this.onStartGame(item, this.currentQuestionIndex + 1, this.totalQuestions);
    }

    recordAnswer(isCorrect) {
        this.playFeedback(isCorrect);

        if (isCorrect) this.correctCount++;
        else this.wrongCount++;

        this.currentQuestionIndex++;

        // return true if game should continue/show next button
        // But usually games wait for user to click "Next"
        // We will expose a next method or let the game call nextTurn()
    }

    finishGame() {
        const score = Math.round((this.correctCount / this.totalQuestions) * 100);
        this.endModal.querySelector('#endCorrect').textContent = this.correctCount;
        this.endModal.querySelector('#endWrong').textContent = this.wrongCount;
        this.endModal.querySelector('#finalScoreMsg').textContent = `Nilai: ${score}`;

        this.endModal.style.display = 'flex';
    }

    resetGame() {
        this.startModal.style.display = 'flex';
        this.endModal.style.display = 'none';
    }
}

const movies = [
    // --- The All-Time Hard Classics ---
    { title: "VELLANAKKALUDE NAADU", hint: "A civil engineer struggles with local corruption.", director: "Lohithadas", clue: "Corruption" },
    { title: "THALAVATTOM", hint: "A tragic romance set in a mental asylum.", director: "Priyadarshan", clue: "Asylum" },
    { title: "VADAKKUNOKKIYANTHRAM", hint: "An insecure husband's psychological downfall.", director: "Sathyan Anthikad", clue: "Jealousy" },
    { title: "SADAYAM", hint: "A hauntingly dark exploration of a man on death row.", director: "Sibi Malayil", clue: "Execution" },
    { title: "KAALAPANI", hint: "A harrowing saga of prisoners in Andaman.", director: "Priyadarshan", clue: "Andaman" },
    { title: "THOOVANTHUMBIKAL", hint: "A lyrical, atmospheric romance cult favorite.", director: "Padmarajan", clue: "Romance" },
    { title: "ULLADAKKAM", hint: "An intense journey between a psychiatrist and patient.", director: "Sibi Malayil", clue: "Psychiatrist" },
    { title: "PADAYOTTAM", hint: "An epic tale inspired by Kayamkulam Kochunni.", director: "Jijo Punnoose", clue: "Bandit" },
    { title: "KALLAN PAVITHRAN", hint: "A story about a reformed thief and irony.", director: "P. Padmarajan", clue: "Thief" },
    { title: "THALAVATTOM", hint: "A romantic tragedy in a mental institution.", director: "Priyadarshan", clue: "Asylum" },

    // --- The Modern & Recent Hits ---
    { title: "KISHKINDHA KAANDAM", hint: "Mystery regarding a retired officer and a missing gun.", director: "Dinjith Ayyathan", clue: "Gun" },
    { title: "ARM", hint: "Generational legend set in the hills of North Kerala.", director: "Jithin Laal", clue: "Legend" },
    { title: "TURBO", hint: "A jeep driver gets entangled with a powerful gang.", director: "Vysakh", clue: "Gang" },
    { title: "VARSHANGALKKU SHESHAM", hint: "Two friends pursue cinematic dreams across eras.", director: "Vineeth Sreenivasan", clue: "Friendship" },
    { title: "MANJUMMEL BOYS", hint: "A group of friends faces a nightmare in Guna Caves.", director: "Chidambaram", clue: "Cave" },
    { title: "AADUJEEVITHAM", hint: "Najeeb is forced into slavery in Saudi deserts.", director: "Blessy", clue: "Desert" },
    { title: "AAVESHAM", hint: "College kids seek help from a quirky local gangster.", director: "Jithu Madhavan", clue: "Gangster" },
    { title: "PREMALU", hint: "Sachin falls in love with Reenu in Hyderabad.", director: "Girish A.D.", clue: "Love" },
    { title: "ROMANCHAM", hint: "Bachelors play with a Ouija board in Bangalore.", director: "Jithu Madhavan", clue: "Ouija" },
    { title: "BHEESHMA PARVAM", hint: "Michael leads his feared family in Kochi.", director: "Amal Neerad", clue: "Family" },

    // --- The Popular Favorites ---
    { title: "MANICHITRATHAZHU", hint: "Ganga and Nakulan buy an ancestral home.", director: "Fazil", clue: "Haunted" },
    { title: "DRISHYAM", hint: "Georgekutty and his family's secret.", director: "Jeethu Joseph", clue: "Secret" },
    { title: "SANDESHAM", hint: "Prabhakaran and Prakashan's political rivalry.", director: "Sathyan Anthikad", clue: "Politics" },
    { title: "KIREEDAM", hint: "Sethumadhavan's tragic turn of fate.", director: "Sibi Malayil", clue: "Tragedy" },
    { title: "NADODIKKATU", hint: "Dasan and Vijayan escape to Dubai.", director: "Sathyan Anthikad", clue: "Dubai" },
    { title: "SPADIKAM", hint: "Strict father and his rebellious son Aadu Thoma.", director: "Bhadran", clue: "Rebellion" },
    { title: "IN HARIHAR NAGAR", hint: "Four friends try to woo their neighbor.", director: "Sibi Malayil", clue: "Neighbor" },
    { title: "KILUKKAM", hint: "Tourist guide meets a woman in Ooty.", director: "Priyadarshan", clue: "Ooty" },
    { title: "GODFATHER", hint: "Anjooran and his family of sworn bachelors.", director: "Siddique-Lal", clue: "Bachelors" },
    { title: "CHITHRAM", hint: "A man hired to play a husband.", director: "Priyadarshan", clue: "Pretend" },
    { title: "PREMAM", hint: "George's journey through three stages of love.", director: "Alphonse Puthren", clue: "Love" },
    { title: "KUMBALANGI NIGHTS", hint: "Four brothers on a small island.", director: "Madhu C. Narayanan", clue: "Brothers" },
    { title: "BANGALORE DAYS", hint: "Three cousins move to a new city.", director: "Anjali Menon", clue: "Cousins" },
    { title: "USTAD HOTEL", hint: "Faizi learns life from his grandfather.", director: "Anwar Rasheed", clue: "Grandfather" },
    { title: "MAHESHINTE PRATHIKAARAM", hint: "A photographer's quest for revenge.", director: "Dileesh Pothan", clue: "Revenge" },
    { title: "THONDIMUTHALUM DRIKSAKSHIYUM", hint: "A thief swallows a gold chain.", director: "Dileesh Pothan", clue: "ChainTheft" },
    { title: "MEMORIES", hint: "A drunken cop investigates bizarre murders.", director: "Jeethu Joseph", clue: "Murders" },
    { title: "TRAFFIC", hint: "Race to transport a heart for transplant.", director: "Rajesh Pillai", clue: "Transplant" },
    { title: "MINNAL MURALI", hint: "Tailor gets powers after lightning strike.", director: "Basil Joseph", clue: "Lightning" },
    { title: "AYYAPPANUM KOSHIYUM", hint: "Clash between police and retired havildar.", director: "Sachy", clue: "EgoClash" },
    { title: "CHARLIE", hint: "Tessa searches for an elusive artist.", director: "Martin Prakkat", clue: "Wanderer" },
    { title: "ACTION HERO BIJU", hint: "Realistic look at a police officer's life.", director: "Abrid Shine", clue: "PoliceDuty" },
    { title: "SUDANI FROM NIGERIA", hint: "Manager cares for his injured African player.", director: "Zakariya Mohammed", clue: "Football" },
    { title: "ENNU NINTE MOIDEEN", hint: "Tragic love story of Moideen and Kanchanamala.", director: "R. S. Vimal", clue: "TrueLove" },
    { title: "OHM SHANTHI OSHAANA", hint: "Pooja's efforts to win Giri's heart.", director: "Jude Anthany Joseph", clue: "Crush" },
    { title: "AMAR AKBAR ANTHONY", hint: "Three friends seek justice for a girl.", director: "Vysakh", clue: "Justice" },
    { title: "KAMMATTIPAADAM", hint: "Krishnan finds his missing friend Ganga.", director: "Rajeev Ravi", clue: "Friendship" },
    { title: "THALLUMAALA", hint: "Wazim and friends get into constant fights.", director: "Khalid Rahman", clue: "Fights" },
    { title: "RAVANA PRABHU", hint: "Explosive sequel exploring Neelakandan's legacy.", director: "Ranjith", clue: "Legacy" },
    { title: "MELEPARAMBIL ANVEEDU", hint: "Hilarious drama centered on a secret marriage.", director: "Sibi Malayil", clue: "SecretWedding" }
];

let difficulty = "easy";

let remainingMovies = [];
let selectedMovie = "", hint = "", guessedLetters = [], mistakes = 0;
const maxMistakes = 6;
const wrongSounds = [new Audio('assets/sounds/wrong_comedy.mp3')];
const loseSounds = [new Audio('assets/sounds/lose_sad.mp3'), new Audio('assets/sounds/lose_sad_2.mp3')];
const soundWin = new Audio('assets/sounds/win_mass.mp3'); 
const soundStart = new Audio('assets/sounds/start_bgm.mp3');
const backgroundMusic = new Audio('assets/sounds/background-music.mp3'); backgroundMusic.loop = true;

const startScreen = document.getElementById("start-screen"), gameContainer = document.getElementById("game-container"), wordDisplay = document.getElementById("word-display"), keyboard = document.getElementById("keyboard"), mistakesCount = document.getElementById("mistakes-count"), hintText = document.getElementById("hint-text"), extraHints = document.getElementById("extra-hints"), statusImage = document.getElementById("status-image"), resetBtn = document.getElementById("reset-btn");

document.querySelectorAll(".difficulty-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".difficulty-btn").forEach(b => b.classList.remove("selected"));
        btn.classList.add("selected");
        difficulty = btn.dataset.difficulty;
    });
});

document.getElementById("start-game-btn").addEventListener("click", () => { startScreen.classList.add("hidden"); gameContainer.classList.remove("hidden"); initGame(); });

function initGame() {
    if (remainingMovies.length === 0) remainingMovies = [...movies];
    const randomIndex = Math.floor(Math.random() * remainingMovies.length);
    const randomObj = remainingMovies.splice(randomIndex, 1)[0];

    selectedMovie = randomObj.title; hint = randomObj.hint; guessedLetters = []; mistakes = 0;
    statusImage.src = "assets/images/start.jpg"; resetBtn.style.display = "none"; keyboard.style.display = "flex";

    if (difficulty === "hard") {
        hintText.innerText = "";
        hintText.classList.add("hidden");
        extraHints.innerHTML = `Director: ${randomObj.director}<br>One-word clue: ${randomObj.clue}`;
        extraHints.classList.remove("hidden");
    } else {
        hintText.innerText = hint;
        hintText.classList.remove("hidden");
        extraHints.innerHTML = "";
        extraHints.classList.add("hidden");
    }

    updateWordDisplay(); updateMistakes(); generateKeyboard();
    soundStart.currentTime = 0; soundStart.play();
    backgroundMusic.currentTime = 0; backgroundMusic.play();
}

function updateWordDisplay() { wordDisplay.innerText = selectedMovie.split("").map(l => (guessedLetters.includes(l) || l === " " ? l : "_")).join(""); }
function generateKeyboard() {
    keyboard.innerHTML = "";
    for (let i = 65; i <= 90; i++) {
        const letter = String.fromCharCode(i); const button = document.createElement("button"); button.innerText = letter; button.classList.add("key");
        button.addEventListener("click", () => handleGuess(letter, button)); keyboard.appendChild(button);
    }
}
function handleGuess(letter, button) {
    button.disabled = true; guessedLetters.push(letter);
    if (selectedMovie.includes(letter)) { updateWordDisplay(); checkWin(); } 
    else { mistakes++; updateMistakes(); playWrongSound(); updateMemeImage(); checkLose(); }
}
function playWrongSound() { wrongSounds[0].pause(); wrongSounds[0].currentTime = 0; wrongSounds[0].play(); }
function updateMemeImage() { statusImage.src = `assets/images/mistake_${mistakes}.jpg`; }
function updateMistakes() { mistakesCount.innerText = `Mistakes: ${mistakes} / ${maxMistakes}`; }
function checkWin() { if (!wordDisplay.innerText.includes("_")) { statusImage.src = "assets/images/win.jpg"; soundStart.pause(); backgroundMusic.pause(); soundWin.currentTime = 0; soundWin.play(); endGame(); } }
function checkLose() {
    if (mistakes >= maxMistakes) {
        wordDisplay.innerText = selectedMovie; statusImage.src = "assets/images/lose.jpg"; soundStart.pause(); backgroundMusic.pause();
        loseSounds[Math.floor(Math.random() * loseSounds.length)].play(); endGame();
    }
}
function endGame() { keyboard.style.display = "none"; resetBtn.style.display = "block"; }
resetBtn.addEventListener("click", initGame);
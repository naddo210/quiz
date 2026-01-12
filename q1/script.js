



const questions = [
  ["aasmaani kitabe kitni hai ", "1", "2", "3", "4", 4],
  ["duniya me sabse pehle konse nabi ke waqt me aazaab aaya thaa", "nuh_A.S", "Adam_A.S", "Yaqoob_A.S", "Ibrahim_A.S", 1],
  ["duniya me sabse pehle aane waale nabi ka naam", "nuh_A.S", "Adam_A.S", "Yaqoob_A.S", "Ibrahim_A.S", 2],
  ["konse nabi jinn ko control karte the or jaanwaro se baat se baat karte the ", "sulaiman_A.S", "Adam_A.S", "Yaqoob_A.S", "Ibrahim_A.S", 1],
  ["zam zam ka matlab kya hota hai", "kuwa", "saaf paani", "pine waala paani", "rukna/therna", 4],
  ["wo konsi aisi 2 cheeze hai jo uss insaan se cheen li jaayegi jisne asr ki namaz jaan bujh kar nhi padha ho", "Friends", "Family/Property", "Time", "nothing", 2],
  ["Az-Zaqqum kya hai", "Jhannamiyo ka khana", "Jhannamiyo ka paani", "Jhannnamiyo ka ghr", "Jahannamiyo ka kapda", 1],
  ["Musa_A.s or Haroon_A.S ka rista kya hai", "Cousins", "Bhai", "Baap-Beta", "Friends", 2],
  ["Jannat me tuba ka matlab kya hai", "fruit", "tree", "river", "door", 2],
  ["what does Allah's name Al-Ghani means", "The Giver", "The Independent", "The Protector", "The Wise", 2],
  ["Which is not one of the rights of a Muslim upon another Muslim", "if one invites, you accept it", "if one dies, you attend the funeral", "if one asks for advice, you give sincerely", "if one asks for money, you give", 4],
  ["kayamat kedin soor fukne waale farishte ka naam kya hai", "jibraeel(as)", "Mikaeel(as)", "Malik ul moat(as)", "Israfeel(as)", 4],
  ["kis nabi ke waqt me Namrood ko baadshaahi mili thi", "Ibrahim (as)", "Yusuf (as)", "Luth (as)", "isa (as)", 1],
  ["Hamare nabi ke konsee chacha ne imaan nhi laya tha", "Abdul Muttalib", "Hamza", "Abu Lahab", "Al-abbas", 3],
  ["Hame sujood ki halat me kya karna mana hai", "MAke dua in Arabic", "Recite Quran", "Make Dua in another language", "Recite adhkar", 2],
  ["konsi surah bina Bismillah ke shuru hoti hai", "Surah Rahman", "Surah Yasin", "Surah Fatihah", "Surah Tawba", 4],
  ["Abu Bakr(ra) ka pura naam kya thaa", "Abdur Rahman Ibn Uthman", "Uthman Ibn Abdullah", "Abdullah Ibn Uthman", "Abdullah Ibn Abdur Rahman", 3],
  ["Why does Allah allow suffering to happen?", "Because life is a test", "Because we were born to suffer", "Because Allah likes us to suffer", "Because we appreciate the good even more", 1],
  ["Jannat ke kitne Darwaze hai", "1", "5", "7", "8", 4],
  ["konsa fruit ka zikr Quran me aaya hai", "mango", "apple", "grapes", "oranges", 3],
  ["Namaz kaha padhna mana hai", "Kaabe ki chat per", "Kaabe ke ander", "market", "House", 1],
  ["Quran ko dusra naam kya diya hai", "Ar-Rahmaan", "Al-Baqrah", "Al-Furqan", "Al-sahih", 3],
  ["konse khalifah ne Al-Aqsa ko control kiya tha ", "Abu Bakr(ra)", "Umar ibnal-khattab", "Uthman ibn Affan", "Ali ibn Abi Talib", 2],
  ["ye dua kin logo ke liye hai-Rabbir Humhumma Kama Rabba Yaani Shageera", "Children", "Parents", "Whole Ummah", "bimaar ke liye", 2],
  ["Hamare nabi ne miraj par kitne nabiyo se mulaakaat ki ", "5", "6", "7", "8", 4],
  ["Kis Nbi ka Zikr Quran me Baar Baar Aaya hai", "muhammad(saw)", "Isa(as)", "Musa (as)", "Adam (as)", 3],
  ["Taraweeh ka meaning kya hai", "To rest", "To pray", "To stay up", "to Sleep", 1],
  ["Scholars ne shirk ko kitne type me divide kiya hai", "2", "3", "4", "5", 1],
  ["miraj me hamare nabi ko gift me kya mila", "fasting ramdan", "performing hajj", "Praying 5 times Salah", "paying Zakat", 3],
  ["gunah kiske likhe nhi jaate ", "na Baalik ke", "Baalik ke", "Bimaar ke", "Kaafir ke", 1],
  ["jahannam ke darwaaze pe kon khada rahega", "Jibraeel (as)", "Mikaeel (as)", "Maalik (as)", "Israfeel (as)", 3],
  // ... (other questions)
];

let currentQuestionIndex = 0;
let money = 0;

const quizContainer = document.getElementById("quiz-container");
const questionContainer = document.getElementById("question-container");
const optionsContainer = document.getElementById("options-container");
const resultElement = document.getElementById("result");
const finalResult = document.getElementById("final-result");
const finalMoney = document.getElementById("final-money");
const victoryAudio = document.getElementById("victory-audio");

// Function to generate levels dynamically
function generateLevels(numQuestions) {
  const levels = [];
  for (let i = 0; i < numQuestions; i++) {
    levels.push((i + 1) * 10);
  }
  return levels;
}

const levels = generateLevels(questions.length);

function showQuestion() {
  const question = questions[currentQuestionIndex];
  questionContainer.innerHTML = `<h2>Question for earning more good deeds = ${levels[currentQuestionIndex]}</h2><p>${currentQuestionIndex + 1}. ${question[0]}?</p>`;
  optionsContainer.innerHTML = "";
  for (let i = 1; i < question.length - 1; i++) {
    const optionBox = document.createElement("div");
    optionBox.classList.add("option-box");
    optionBox.textContent = question[i];
    optionBox.addEventListener("click", () => handleAnswer(i));
    optionsContainer.appendChild(optionBox);
  }
}

function handleAnswer(selectedOption) {
  const question = questions[currentQuestionIndex];
  const correctOption = question[question.length - 1];

  const optionBoxes = optionsContainer.children;
  for (let i = 0; i < optionBoxes.length; i++) {
    optionBoxes[i].classList.add(i + 1 === correctOption ? "correct" : "incorrect");
    optionBoxes[i].removeEventListener("click", () => handleAnswer(i + 1));
    optionBoxes[i].style.cursor = "default";
  }

  if (selectedOption === correctOption) {
    resultElement.textContent = `Correct! You have won Good deeds ${levels[currentQuestionIndex]}`;
    money = levels[currentQuestionIndex];
  } else {
    resultElement.innerHTML = `
      Incorrect! Sorry, you need to work hard on your imaan. You chose <span class="incorrect">${question[selectedOption]}</span>.
      The correct answer is <span class="correct">${question[correctOption]}</span>.
    `;
    setTimeout(() => {
      window.location.href = "wrong-answer.html";
    }, 2000);
    return;
  }

  currentQuestionIndex++;

  setTimeout(() => {
    if (currentQuestionIndex < questions.length) {
      showQuestion();
    } else {
      endQuiz();
    }
  }, 2000);
}

function endQuiz() {
  quizContainer.style.display = "none";
  finalResult.style.display = "block";
  finalMoney.textContent = money;
  victoryAudio.play();
}

showQuestion();
quizContainer.style.display = "block";

/* =========================================================================
   JAVASCRIPT CONTROLLER (Multi-Page Mobile & Offline Engine)
   Platform: GramaShiksha - Digital Learning Platform for Rural Schools
   ========================================================================= */

let currentStudent = null;
let isKannada = false;

let studentRoster = [
  { usn: "2TG25CS014", name: "Deepa V Desai", email: "deepa@tce.edu", phone: "9876543210", mascot: "Lion", score: 20, stars: 20, quizzesDone: 1, badge: "Silver Star" },
  { usn: "2TG25CS024", name: "Keerti I Butanavar", email: "keerti@tce.edu", phone: "9876543211", mascot: "Elephant", score: 30, stars: 30, quizzesDone: 2, badge: "Gold Star" },
  { usn: "2TG25CS033", name: "Nagaveni P. G", email: "nagaveni@tce.edu", phone: "9876543212", mascot: "Peacock", score: 10, stars: 10, quizzesDone: 1, badge: "Bronze Star" },
  { usn: "2TG25CS049", name: "Priya M Belavanaki", email: "priya@tce.edu", phone: "9876543213", mascot: "Lion", score: 20, stars: 20, quizzesDone: 1, badge: "Silver Star" }
];

// =========================================================================
// 10 QUESTIONS PER SUBJECT (Math, General Science, Language Arts)
// =========================================================================
const mathQuestions = [
  { q: "Q1: An orchard has 8 mango trees and 7 coconut trees. Total trees? (8 + 7 = ?)", ans: 15 },
  { q: "Q2: A classroom has 6 desks with 4 students at each desk. Total students? (6 x 4 = ?)", ans: 24 },
  { q: "Q3: A farmer had 25 sacks of rice and sold 9 sacks. How many are left? (25 - 9 = ?)", ans: 16 },
  { q: "Q4: Divide 36 pencils equally among 6 students. Pencils per student? (36 ÷ 6 = ?)", ans: 6 },
  { q: "Q5: A bus carries 18 boys and 14 girls. Total children in the bus? (18 + 14 = ?)", ans: 32 },
  { q: "Q6: One notebook costs ₹12. What is the cost of 5 notebooks? (12 x 5 = ?)", ans: 60 },
  { q: "Q7: A water tank holds 50 liters. 17 liters are used. How many liters remain? (50 - 17 = ?)", ans: 33 },
  { q: "Q8: There are 7 days in a week. How many days are in 4 weeks? (7 x 4 = ?)", ans: 28 },
  { q: "Q9: A library has 45 Kannada books and 35 English books. Total books? (45 + 35 = ?)", ans: 80 },
  { q: "Q10: Share 48 laddus equally among 8 friends. Laddus each friend gets? (48 ÷ 8 = ?)", ans: 6 }
];

const sciQuestions = [
  { q: "Q1: Which energy source do green plants use to make food (Photosynthesis)?", opts: ["Sunlight", "Moonlight", "Electricity"], ans: "Sunlight" },
  { q: "Q2: Which gas do humans breathe in to stay alive?", opts: ["Carbon Dioxide", "Oxygen", "Nitrogen"], ans: "Oxygen" },
  { q: "Q3: Which part of the plant absorbs water from the soil?", opts: ["Leaf", "Flower", "Roots"], ans: "Roots" },
  { q: "Q4: What is the main source of fresh water on Earth?", opts: ["Rain", "Ocean Salt Water", "Plastic"], ans: "Rain" },
  { q: "Q5: Which planet is known as the Blue Planet?", opts: ["Mars", "Earth", "Jupiter"], ans: "Earth" },
  { q: "Q6: How many legs does an insect (like an ant) have?", opts: ["4", "6", "8"], ans: "6" },
  { q: "Q7: Which vitamin do we get from morning sunlight?", opts: ["Vitamin D", "Vitamin C", "Vitamin A"], ans: "Vitamin D" },
  { q: "Q8: What state of matter is ice?", opts: ["Liquid", "Gas", "Solid"], ans: "Solid" },
  { q: "Q9: Which organ pumps blood throughout the human body?", opts: ["Lungs", "Heart", "Stomach"], ans: "Heart" },
  { q: "Q10: Which gas do plants absorb during photosynthesis?", opts: ["Carbon Dioxide", "Helium", "Neon"], ans: "Carbon Dioxide" }
];

const langQuestions = [
  { q: 'Q1: What is the English word for "ನೀರು (Neeru)"?', opts: ["Water", "Fire", "Tree"], ans: "Water" },
  { q: 'Q2: What is the English word for "ಪುಸ್ತಕ (Pustaka)"?', opts: ["Pen", "Book", "School"], ans: "Book" },
  { q: 'Q3: What is the English word for "ಶಾಲೆ (Shaale)"?', opts: ["Hospital", "Market", "School"], ans: "School" },
  { q: 'Q4: What is the English word for "ಮರ (Mara)"?', opts: ["Tree", "River", "Mountain"], ans: "Tree" },
  { q: 'Q5: What is the English word for "ಸೂರ್ಯ (Surya)"?', opts: ["Moon", "Sun", "Star"], ans: "Sun" },
  { q: 'Q6: What is the English word for "ಹೂವು (Hoovu)"?', opts: ["Fruit", "Leaf", "Flower"], ans: "Flower" },
  { q: 'Q7: What is the English word for "ಶಿಕ್ಷಕರು (Shikshakaru)"?', opts: ["Teacher", "Student", "Doctor"], ans: "Teacher" },
  { q: 'Q8: What is the English word for "ಮನೆ (Mane)"?', opts: ["Road", "House", "Garden"], ans: "House" },
  { q: 'Q9: What is the English word for "ಆಕಾಶ (Aakaasha)"?', opts: ["Sky", "Earth", "Ocean"], ans: "Sky" },
  { q: 'Q10: What is the English word for "ಮಿತ್ರ (Mitra)"?', opts: ["Enemy", "Friend", "Brother"], ans: "Friend" }
];

const dictionary = {
  EN: {
    subtitle: "Offline Rural Learning Hub",
    langBtn: "ಕನ್ನಡ",
    banner: "Offline Mode Active • Zero Internet Required",
    regHeading: "Student Login",
    regDesc: "Enter your details and pick an animal avatar to start learning!",
    lblName: "Student Full Name",
    lblUsn: "Roll No / USN",
    lblEmail: "Email ID",
    lblPhone: "Phone Number",
    lblPassword: "Password",
    lblAvatar: "Select Animal Avatar",
    btnStart: "🚀 Login & Start Learning",
    lblModules: "Learning Activities (ABL)",
    mathTitle: "Math Activity",
    mathDesc: "10 arithmetic & word puzzles",
    sciTitle: "General Science",
    sciDesc: "10 nature, plants & science MCQs",
    langTitle: "Language Arts",
    langDesc: "10 Kannada to English word matches",
    navHome: "Home",
    navQuizzes: "Quizzes",
    navProgress: "Progress",
    navTeacher: "Teacher"
  },
  KN: {
    subtitle: "ಗ್ರಾಮೀಣ ಆಫ್‌ಲೈನ್ ಕಲಿಕಾ ಕೇಂದ್ರ",
    langBtn: "English",
    banner: "ಆಫ್‌ಲೈನ್ ಮೋಡ್ ಸಕ್ರಿಯ • ಇಂಟರ್ನೆಟ್ ಅಗತ್ಯವಿಲ್ಲ",
    regHeading: "ವಿದ್ಯಾರ್ಥಿ ಲಾಗಿನ್",
    regDesc: "ಕಲಿಕೆ ಪ್ರಾರಂಭಿಸಲು ನಿಮ್ಮ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ!",
    lblName: "ವಿದ್ಯಾರ್ಥಿಯ ಪೂರ್ಣ ಹೆಸರು",
    lblUsn: "ರೋಲ್ ನಂ / USN",
    lblEmail: "ಇಮೇಲ್ ಐಡಿ",
    lblPhone: "ಫೋನ್ ಸಂಖ್ಯೆ",
    lblPassword: "ಪಾಸ್‌ವರ್ಡ್",
    lblAvatar: "ನಿಮ್ಮ ಇಷ್ಟದ ಪ್ರಾಣಿ ಅವತಾರ",
    btnStart: "🚀 ಲಾಗಿನ್ ಮತ್ತು ಕಲಿಕೆ ಪ್ರಾರಂಭಿಸಿ",
    lblModules: "ಚಟುವಟಿಕೆ ಆಧಾರಿತ ಕಲಿಕೆ (ABL)",
    mathTitle: "ಗಣಿತ ಚಟುವಟಿಕೆ",
    mathDesc: "10 ಹಣ್ಣಿನ ಲೆಕ್ಕ ಮತ್ತು ಗುಣಾಕಾರ ಒಗಟುಗಳು",
    sciTitle: "ಪರಿಸರ ವಿಜ್ಞಾನ",
    sciDesc: "10 ಸಸ್ಯಗಳು, ಸೂರ್ಯನ ಬೆಳಕು ಮತ್ತು ವಿಜ್ಞಾನ ಪ್ರಶ್ನೆಗಳು",
    langTitle: "ಭಾಷಾ ಕೌಶಲ್ಯ",
    langDesc: "10 ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಪದಗಳ ಹೊಂದಾಣಿಕೆ",
    navHome: "ಮುಖಪುಟ",
    navQuizzes: "ರಸಪ್ರಶ್ನೆ",
    navProgress: "ಪ್ರಗತಿ",
    navTeacher: "ಶಿಕ್ಷಕರು"
  }
};

const mascotMap = { "Lion": "🦁", "Elephant": "🐘", "Peacock": "🦚" };

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.innerText = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

// Render all 10 questions into each quiz page
function renderAllQuizzes() {
  const mathContainer = document.getElementById("mathQuestionsList");
  mathContainer.innerHTML = mathQuestions.map((item, i) => `
    <div class="question-box">
      <p class="question-text">${item.q}</p>
      <input type="number" id="ansMath${i}" class="input-field input-sm" placeholder="Answer">
      <span id="fbMath${i}" class="feedback-text"></span>
    </div>
  `).join("");

  const sciContainer = document.getElementById("sciQuestionsList");
  sciContainer.innerHTML = sciQuestions.map((item, i) => `
    <div class="question-box">
      <p class="question-text">${item.q}</p>
      <div class="radio-options">
        ${item.opts.map(opt => `<label><input type="radio" name="sci${i}" value="${opt}"> ${opt}</label>`).join("")}
      </div>
      <span id="fbSci${i}" class="feedback-text"></span>
    </div>
  `).join("");

  const langContainer = document.getElementById("langQuestionsList");
  langContainer.innerHTML = langQuestions.map((item, i) => `
    <div class="question-box">
      <p class="question-text">${item.q}</p>
      <div class="radio-options">
        ${item.opts.map(opt => `<label><input type="radio" name="lang${i}" value="${opt}"> ${opt}</label>`).join("")}
      </div>
      <span id="fbLang${i}" class="feedback-text"></span>
    </div>
  `).join("");
}

function showPage(pageId) {
  document.querySelectorAll(".page-view").forEach(sec => sec.classList.add("hidden"));
  document.getElementById(pageId).classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setActiveTab(tabId) {
  document.querySelectorAll(".nav-item").forEach(btn => btn.classList.remove("active"));
  document.getElementById(tabId).classList.add("active");
}

function updateLanguage() {
  const t = isKannada ? dictionary.KN : dictionary.EN;
  document.getElementById("txtSubtitle").innerText = t.subtitle;
  document.getElementById("lblLang").innerText = t.langBtn;
  document.getElementById("txtOfflineBanner").innerText = t.banner;
  document.getElementById("regHeading").innerText = t.regHeading;
  document.getElementById("regDesc").innerText = t.regDesc;
  document.getElementById("lblInputName").innerText = t.lblName;
  document.getElementById("lblInputUsn").innerText = t.lblUsn;
  document.getElementById("lblInputEmail").innerText = t.lblEmail;
  document.getElementById("lblInputPhone").innerText = t.lblPhone;
  document.getElementById("lblInputPassword").innerText = t.lblPassword;
  document.getElementById("lblChooseAvatar").innerText = t.lblAvatar;
  document.getElementById("btnStartLearning").innerText = t.btnStart;
  document.getElementById("lblModulesTitle").innerText = t.lblModules;
  document.getElementById("txtMathTitle").innerText = t.mathTitle;
  document.getElementById("txtMathDesc").innerText = t.mathDesc;
  document.getElementById("txtSciTitle").innerText = t.sciTitle;
  document.getElementById("txtSciDesc").innerText = t.sciDesc;
  document.getElementById("txtLangTitle").innerText = t.langTitle;
  document.getElementById("txtLangDesc").innerText = t.langDesc;
  document.getElementById("txtNavHome").innerText = t.navHome;
  document.getElementById("txtNavQuizzes").innerText = t.navQuizzes;
  document.getElementById("txtNavProgress").innerText = t.navProgress;
  document.getElementById("txtNavTeacher").innerText = t.navTeacher;
}

document.getElementById("btnLangToggle").addEventListener("click", () => {
  isKannada = !isKannada;
  updateLanguage();
  showToast(isKannada ? "ಕನ್ನಡ ಭಾಷೆ ಆಯ್ಕೆಯಾಗಿದೆ" : "Switched to English");
});

const avatarCards = document.querySelectorAll(".avatar-card");
avatarCards.forEach(card => {
  card.addEventListener("click", () => {
    avatarCards.forEach(c => c.classList.remove("selected"));
    card.classList.add("selected");
  });
});

// Page 1: Login / Registration Form
const formRegister = document.getElementById("formRegister");
formRegister.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("inputName").value.trim();
  const usn = document.getElementById("inputUsn").value.trim().toUpperCase();
  const email = document.getElementById("inputEmail").value.trim();
  const phone = document.getElementById("inputPhone").value.trim();
  const mascot = document.querySelector('input[name="mascot"]:checked').value;

  let existing = studentRoster.find(s => s.usn === usn);
  if (existing) {
    existing.name = name;
    existing.email = email;
    existing.phone = phone;
    existing.mascot = mascot;
    currentStudent = existing;
  } else {
    currentStudent = {
      usn, name, email, phone, mascot,
      score: 0, stars: 0, quizzesDone: 0, badge: "Beginner"
    };
    studentRoster.push(currentStudent);
  }

  updateDashboard();
  setActiveTab("tabHome");
  showPage("viewHome");
  showToast(`Welcome ${name}!`);
});

function updateDashboard() {
  if (!currentStudent) return;
  document.getElementById("dispName").innerText = currentStudent.name;
  document.getElementById("dispUsn").innerText = `USN: ${currentStudent.usn}`;
  document.getElementById("dispContact").innerText = `${currentStudent.email} • ${currentStudent.phone}`;
  document.getElementById("dispAvatar").innerText = mascotMap[currentStudent.mascot] || "🦁";
  document.getElementById("dispStars").innerText = `${currentStudent.stars} ⭐`;
  document.getElementById("dispBadge").innerText = currentStudent.badge;
  document.getElementById("statCompleted").innerText = `${currentStudent.quizzesDone}/3`;
  document.getElementById("statScore").innerText = `${currentStudent.score}/60`;

  document.getElementById("badgeBronze").classList.toggle("unlocked", currentStudent.stars >= 10);
  document.getElementById("badgeSilver").classList.toggle("unlocked", currentStudent.stars >= 20);
  document.getElementById("badgeGold").classList.toggle("unlocked", currentStudent.stars >= 30);
}

function calculateBadge() {
  if (!currentStudent) return;
  if (currentStudent.stars >= 30) currentStudent.badge = "Gold Star";
  else if (currentStudent.stars >= 20) currentStudent.badge = "Silver Star";
  else if (currentStudent.stars >= 10) currentStudent.badge = "Bronze Star";
  else currentStudent.badge = "Beginner";
}

document.getElementById("btnLogout").addEventListener("click", () => {
  currentStudent = null;
  formRegister.reset();
  setActiveTab("tabHome");
  showPage("viewRegister");
  showToast("Logged out successfully");
});

document.getElementById("btnGoQuizzes").addEventListener("click", () => {
  setActiveTab("tabQuizzes");
  showPage("viewQuizzes");
});

document.getElementById("btnGoProgress").addEventListener("click", () => {
  setActiveTab("tabProgress");
  showPage("viewProgress");
});

document.querySelectorAll(".btn-back").forEach(btn => {
  btn.addEventListener("click", () => showPage(btn.dataset.back));
});

document.getElementById("btnOpenMath").addEventListener("click", () => showPage("viewMathQuiz"));
document.getElementById("btnOpenSci").addEventListener("click", () => showPage("viewSciQuiz"));
document.getElementById("btnOpenLang").addEventListener("click", () => showPage("viewLangQuiz"));

// Page 4: Math Quiz Submission (10 Questions x 2 Stars = 20 Stars)
document.getElementById("btnSubmitMath").addEventListener("click", () => {
  let earned = 0;
  mathQuestions.forEach((item, i) => {
    const val = parseInt(document.getElementById(`ansMath${i}`).value);
    const fb = document.getElementById(`fbMath${i}`);
    if (val === item.ans) {
      fb.innerText = "✓ Correct! (+2)";
      fb.style.color = "#059669";
      earned += 2;
    } else {
      fb.innerText = `✗ Correct Answer: ${item.ans}`;
      fb.style.color = "#e11d48";
    }
  });
  if (currentStudent) {
    currentStudent.score = Math.min(60, currentStudent.score + earned);
    currentStudent.stars += earned;
    currentStudent.quizzesDone = Math.min(3, currentStudent.quizzesDone + 1);
    calculateBadge();
    updateDashboard();
  }
  showToast(`Math Quiz done! +${earned} Stars ⭐`);
});

// Page 5: Science Quiz Submission (10 Questions x 2 Stars = 20 Stars)
document.getElementById("btnSubmitSci").addEventListener("click", () => {
  let earned = 0;
  sciQuestions.forEach((item, i) => {
    const val = document.querySelector(`input[name="sci${i}"]:checked`)?.value;
    const fb = document.getElementById(`fbSci${i}`);
    if (val === item.ans) {
      fb.innerText = "✓ Correct! (+2)";
      fb.style.color = "#059669";
      earned += 2;
    } else {
      fb.innerText = `✗ Correct Answer: ${item.ans}`;
      fb.style.color = "#e11d48";
    }
  });
  if (currentStudent) {
    currentStudent.score = Math.min(60, currentStudent.score + earned);
    currentStudent.stars += earned;
    currentStudent.quizzesDone = Math.min(3, currentStudent.quizzesDone + 1);
    calculateBadge();
    updateDashboard();
  }
  showToast(`Science Quiz done! +${earned} Stars ⭐`);
});

// Page 6: Language Quiz Submission (10 Questions x 2 Stars = 20 Stars)
document.getElementById("btnSubmitLang").addEventListener("click", () => {
  let earned = 0;
  langQuestions.forEach((item, i) => {
    const val = document.querySelector(`input[name="lang${i}"]:checked`)?.value;
    const fb = document.getElementById(`fbLang${i}`);
    if (val === item.ans) {
      fb.innerText = "✓ Correct! (+2)";
      fb.style.color = "#059669";
      earned += 2;
    } else {
      fb.innerText = `✗ Correct Answer: ${item.ans}`;
      fb.style.color = "#e11d48";
    }
  });
  if (currentStudent) {
    currentStudent.score = Math.min(60, currentStudent.score + earned);
    currentStudent.stars += earned;
    currentStudent.quizzesDone = Math.min(3, currentStudent.quizzesDone + 1);
    calculateBadge();
    updateDashboard();
  }
  showToast(`Language Quiz done! +${earned} Stars ⭐`);
});

// Page 7: Offline Storage
document.getElementById("btnSaveOffline").addEventListener("click", () => {
  if (!currentStudent) { showToast("Please login first!"); return; }
  localStorage.setItem("gramashiksha_student", JSON.stringify(currentStudent));
  showToast("Progress saved to device storage!");
});

// 4-Tab Bottom Navigation
document.getElementById("tabHome").addEventListener("click", () => {
  setActiveTab("tabHome");
  showPage(currentStudent ? "viewHome" : "viewRegister");
});

document.getElementById("tabQuizzes").addEventListener("click", () => {
  if (!currentStudent) { showToast("Please login first!"); showPage("viewRegister"); return; }
  setActiveTab("tabQuizzes");
  showPage("viewQuizzes");
});

document.getElementById("tabProgress").addEventListener("click", () => {
  if (!currentStudent) { showToast("Please login first!"); showPage("viewRegister"); return; }
  setActiveTab("tabProgress");
  updateDashboard();
  showPage("viewProgress");
});

document.getElementById("tabTeacher").addEventListener("click", () => {
  setActiveTab("tabTeacher");
  renderRosterTable();
  showPage("viewTeacher");
});

// Page 8: Teacher Roster & CSV Export
function renderRosterTable() {
  const tbody = document.getElementById("tableRosterBody");
  tbody.innerHTML = "";
  studentRoster.forEach(s => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td style="font-weight:700; font-family:monospace;">${s.usn}</td>
      <td style="font-weight:600;">${s.name}</td>
      <td>${s.phone}</td>
      <td>${mascotMap[s.mascot] || "🦁"} ${s.mascot}</td>
      <td style="text-align:center; font-weight:700; color:#059669;">${s.score}/60</td>
      <td style="text-align:center; font-weight:700; color:#d97706;">${s.stars} ⭐</td>
      <td><span class="rank-badge">${s.badge}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

document.getElementById("btnDownloadCsv").addEventListener("click", () => {
  let csv = "USN,StudentName,Email,Phone,Mascot,Score,Stars,Badge\n";
  studentRoster.forEach(s => {
    csv += `${s.usn},${s.name},${s.email},${s.phone},${s.mascot},${s.score},${s.stars},${s.badge}\n`;
  });
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "rural_school_records.csv";
  a.click();
  showToast("Exported 'rural_school_records.csv'!");
});

// Initialize
renderAllQuizzes();
updateLanguage();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
     }

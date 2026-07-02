// Question data grouped at the top so it is easy to edit later.
const chapterData = {
  ch1: {
    title: "Computer Technology Overview",
    mcqQuestions: [
      { question: "What does the word 'Computer' come from?", options: ["Compute (to calculate)", "Company", "Compress", "Compile"], answer: "Compute (to calculate)" },
      { question: "Which of these is NOT a characteristic of a computer?", options: ["Speed", "Accuracy", "Emotion", "Storage"], answer: "Emotion" },
      { question: "Who is known as the father of the computer?", options: ["Charles Babbage", "Bill Gates", "Steve Jobs", "Alan Turing"], answer: "Charles Babbage" },
      { question: "A computer works on which basic cycle?", options: ["Input - Process - Output", "Start - Stop - Run", "Save - Open - Close", "Write - Read - Delete"], answer: "Input - Process - Output" },
      { question: "Which of these is an example of a computer used in daily life?", options: ["ATM machine", "Bicycle", "Umbrella", "Table fan"], answer: "ATM machine" }
    ],
    fullFormItems: [
      { short: "IT", full: "Information Technology" },
      { short: "PC", full: "Personal Computer" },
      { short: "IPO", full: "Input Process Output" },
      { short: "ENIAC", full: "Electronic Numerical Integrator and Computer" },
      { short: "AI", full: "Artificial Intelligence" }
    ],
    shortAnswerQuestions: [
      { question: "What is a computer? Explain in 2-3 lines.", keywords: ["electronic", "device", "data", "process", "information"] },
      { question: "Write any three characteristics of a computer.", keywords: ["speed", "accuracy", "storage", "diligence", "versatility"] },
      { question: "How has technology changed our daily life? Give one example.", keywords: ["communication", "easier", "faster", "internet", "mobile"] }
    ],
    shortNotes: [
      { title: "What is a Computer?", text: "A computer is an electronic device that takes data as input, processes it, and gives useful information as output." },
      { title: "Characteristics of a Computer", text: "Computers are known for their speed, accuracy, storage capacity, diligence (working without tiredness), and versatility (doing many types of tasks)." },
      { title: "Uses of Computers", text: "Computers are used in schools, hospitals, banks, offices, and homes — for learning, communication, entertainment, and calculations." }
    ],
    quizQuestions: [
      { question: "What does the word 'Computer' come from?", options: ["Compute (to calculate)", "Company", "Compress", "Compile"], answer: "Compute (to calculate)" },
      { question: "Which of these is NOT a characteristic of a computer?", options: ["Speed", "Accuracy", "Emotion", "Storage"], answer: "Emotion" },
      { question: "Who is known as the father of the computer?", options: ["Charles Babbage", "Bill Gates", "Steve Jobs", "Alan Turing"], answer: "Charles Babbage" },
      { question: "A computer works on which basic cycle?", options: ["Input - Process - Output", "Start - Stop - Run", "Save - Open - Close", "Write - Read - Delete"], answer: "Input - Process - Output" },
      { question: "Which of these is an example of a computer used in daily life?", options: ["ATM machine", "Bicycle", "Umbrella", "Table fan"], answer: "ATM machine" }
    ]
  },
  ch2: {
    title: "Hardware",
    mcqQuestions: [
      { question: "Which of these is an INPUT device?", options: ["Keyboard", "Monitor", "Printer", "Speaker"], answer: "Keyboard" },
      { question: "Which of these is an OUTPUT device?", options: ["Mouse", "Scanner", "Monitor", "Keyboard"], answer: "Monitor" },
      { question: "Which part of the computer is called the 'brain' of the computer?", options: ["CPU", "Mouse", "Monitor", "Keyboard"], answer: "CPU" },
      { question: "Which device is used to point and click on the screen?", options: ["Mouse", "Printer", "Scanner", "Speaker"], answer: "Mouse" },
      { question: "Which device converts a paper document into a digital image?", options: ["Scanner", "Printer", "Monitor", "Mouse"], answer: "Scanner" }
    ],
    fullFormItems: [
      { short: "CPU", full: "Central Processing Unit" },
      { short: "ALU", full: "Arithmetic Logic Unit" },
      { short: "CU", full: "Control Unit" },
      { short: "LED", full: "Light Emitting Diode" },
      { short: "USB", full: "Universal Serial Bus" }
    ],
    shortAnswerQuestions: [
      { question: "What is hardware? Give two examples.", keywords: ["physical", "touch", "parts", "keyboard", "monitor"] },
      { question: "Explain the difference between input and output devices.", keywords: ["input", "data", "output", "result", "display"] },
      { question: "What is the function of the CPU?", keywords: ["process", "calculate", "control", "brain", "instructions"] }
    ],
    shortNotes: [
      { title: "What is Hardware?", text: "Hardware means all the physical parts of a computer that we can touch and see, like the keyboard, mouse, monitor, and CPU." },
      { title: "Input Devices", text: "Input devices are used to give data or instructions to the computer, such as keyboard, mouse, scanner, and microphone." },
      { title: "Output Devices", text: "Output devices show the result of processing to the user, such as monitor, printer, and speaker." },
      { title: "CPU", text: "The CPU (Central Processing Unit) is the brain of the computer. It has two main parts: ALU (does calculations) and CU (controls operations)." }
    ],
    quizQuestions: [
      { question: "Which of these is an INPUT device?", options: ["Keyboard", "Monitor", "Printer", "Speaker"], answer: "Keyboard" },
      { question: "Which of these is an OUTPUT device?", options: ["Mouse", "Scanner", "Monitor", "Keyboard"], answer: "Monitor" },
      { question: "Which part of the computer is called the 'brain' of the computer?", options: ["CPU", "Mouse", "Monitor", "Keyboard"], answer: "CPU" },
      { question: "Which device is used to point and click on the screen?", options: ["Mouse", "Printer", "Scanner", "Speaker"], answer: "Mouse" },
      { question: "Which device converts a paper document into a digital image?", options: ["Scanner", "Printer", "Monitor", "Mouse"], answer: "Scanner" }
    ]
  },
  ch3: {
    title: "Software",
    mcqQuestions: [
      { question: "Software is a set of...", options: ["Instructions", "Wires", "Chips", "Screws"], answer: "Instructions" },
      { question: "Which of these is System Software?", options: ["Operating System", "MS Paint", "Games", "Calculator app"], answer: "Operating System" },
      { question: "Which of these is Application Software?", options: ["MS Word", "Windows", "Linux", "BIOS"], answer: "MS Word" },
      { question: "Which is an example of an Operating System?", options: ["Windows", "MS Excel", "Photoshop", "Chrome"], answer: "Windows" },
      { question: "Software that can be copied and used for free is called?", options: ["Freeware", "Hardware", "Firmware", "Malware"], answer: "Freeware" }
    ],
    fullFormItems: [
      { short: "OS", full: "Operating System" },
      { short: "GUI", full: "Graphical User Interface" },
      { short: "MS", full: "MicroSoft" },
      { short: "URL", full: "Uniform Resource Locator" },
      { short: "APP", full: "Application" }
    ],
    shortAnswerQuestions: [
      { question: "What is software? Give two examples.", keywords: ["program", "instructions", "operating system", "application"] },
      { question: "Explain the difference between System Software and Application Software.", keywords: ["system", "manage", "hardware", "application", "specific", "task"] },
      { question: "What is the role of an Operating System?", keywords: ["manage", "resources", "hardware", "software", "interface"] }
    ],
    shortNotes: [
      { title: "What is Software?", text: "Software is a set of instructions or programs that tell the computer what to do. Unlike hardware, it cannot be touched." },
      { title: "System Software", text: "System software manages and controls the computer's hardware, e.g., Windows, Linux, macOS." },
      { title: "Application Software", text: "Application software helps users perform specific tasks, e.g., MS Word for typing, MS Paint for drawing." }
    ],
    quizQuestions: [
      { question: "Software is a set of...", options: ["Instructions", "Wires", "Chips", "Screws"], answer: "Instructions" },
      { question: "Which of these is System Software?", options: ["Operating System", "MS Paint", "Games", "Calculator app"], answer: "Operating System" },
      { question: "Which of these is Application Software?", options: ["MS Word", "Windows", "Linux", "BIOS"], answer: "MS Word" },
      { question: "Which is an example of an Operating System?", options: ["Windows", "MS Excel", "Photoshop", "Chrome"], answer: "Windows" },
      { question: "Software that can be copied and used for free is called?", options: ["Freeware", "Hardware", "Firmware", "Malware"], answer: "Freeware" }
    ]
  },
  ch4: {
    title: "Storage",
    mcqQuestions: [
      { question: "Which of these is a Primary Storage device?", options: ["RAM", "Pen Drive", "CD", "Hard Disk"], answer: "RAM" },
      { question: "Which storage loses data when the computer is switched off?", options: ["RAM", "ROM", "Hard Disk", "Pen Drive"], answer: "RAM" },
      { question: "Which of these is used to permanently store data even after power off?", options: ["Hard Disk", "RAM", "Cache", "Register"], answer: "Hard Disk" },
      { question: "The smallest unit of computer memory is?", options: ["Bit", "Byte", "Kilobyte", "Megabyte"], answer: "Bit" },
      { question: "Which device is used to transfer files easily between computers?", options: ["Pen Drive", "Monitor", "Keyboard", "Speaker"], answer: "Pen Drive" }
    ],
    fullFormItems: [
      { short: "RAM", full: "Random Access Memory" },
      { short: "ROM", full: "Read Only Memory" },
      { short: "CD", full: "Compact Disc" },
      { short: "DVD", full: "Digital Versatile Disc" },
      { short: "GB", full: "Gigabyte" }
    ],
    shortAnswerQuestions: [
      { question: "What is storage in a computer? Why is it needed?", keywords: ["save", "data", "memory", "later", "use"] },
      { question: "Differentiate between Primary and Secondary storage.", keywords: ["primary", "temporary", "ram", "secondary", "permanent", "hard disk"] },
      { question: "Name any three secondary storage devices.", keywords: ["hard disk", "pen drive", "cd", "dvd", "memory card"] }
    ],
    shortNotes: [
      { title: "What is Storage?", text: "Storage is where a computer keeps data and instructions so they can be used now or later." },
      { title: "Primary Storage", text: "Primary storage like RAM is fast but temporary — data is lost when the computer is turned off." },
      { title: "Secondary Storage", text: "Secondary storage like hard disk, pen drive, and CD/DVD stores data permanently, even after power off." },
      { title: "Units of Storage", text: "Storage is measured in Bit, Byte, Kilobyte (KB), Megabyte (MB), Gigabyte (GB), and Terabyte (TB)." }
    ],
    quizQuestions: [
      { question: "Which of these is a Primary Storage device?", options: ["RAM", "Pen Drive", "CD", "Hard Disk"], answer: "RAM" },
      { question: "Which storage loses data when the computer is switched off?", options: ["RAM", "ROM", "Hard Disk", "Pen Drive"], answer: "RAM" },
      { question: "Which of these is used to permanently store data even after power off?", options: ["Hard Disk", "RAM", "Cache", "Register"], answer: "Hard Disk" },
      { question: "The smallest unit of computer memory is?", options: ["Bit", "Byte", "Kilobyte", "Megabyte"], answer: "Bit" },
      { question: "Which device is used to transfer files easily between computers?", options: ["Pen Drive", "Monitor", "Keyboard", "Speaker"], answer: "Pen Drive" }
    ]
  },
  ch5: {
    title: "Classification of Computers",
    mcqQuestions: [
      { question: "Which is the fastest and most powerful type of computer?", options: ["Supercomputer", "Microcomputer", "Laptop", "Tablet"], answer: "Supercomputer" },
      { question: "Which type of computer do we normally use at home or school?", options: ["Microcomputer", "Supercomputer", "Mainframe", "Minicomputer"], answer: "Microcomputer" },
      { question: "Which computers are used by banks and large companies to handle huge data?", options: ["Mainframe Computer", "Microcomputer", "Laptop", "Smartphone"], answer: "Mainframe Computer" },
      { question: "Computers classified by size include all EXCEPT?", options: ["Supercomputer", "Analog Computer", "Minicomputer", "Microcomputer"], answer: "Analog Computer" },
      { question: "A laptop is an example of which type of computer?", options: ["Microcomputer", "Supercomputer", "Mainframe", "Minicomputer"], answer: "Microcomputer" }
    ],
    fullFormItems: [
      { short: "PDA", full: "Personal Digital Assistant" },
      { short: "CAD", full: "Computer Aided Design" },
      { short: "HP", full: "Hewlett Packard" },
      { short: "IBM", full: "International Business Machines" },
      { short: "VR", full: "Virtual Reality" }
    ],
    shortAnswerQuestions: [
      { question: "How are computers classified based on size?", keywords: ["supercomputer", "mainframe", "mini", "micro"] },
      { question: "What is a Supercomputer used for? Give one example use.", keywords: ["fast", "weather", "research", "powerful", "calculations"] },
      { question: "Give two examples of Microcomputers used in daily life.", keywords: ["laptop", "desktop", "smartphone", "tablet"] }
    ],
    shortNotes: [
      { title: "Classification by Size", text: "Computers are classified by size and power into: Supercomputer, Mainframe Computer, Minicomputer, and Microcomputer." },
      { title: "Supercomputer", text: "Supercomputers are the fastest and most powerful, used for weather forecasting, space research, and scientific calculations." },
      { title: "Mainframe Computer", text: "Mainframe computers handle huge amounts of data at once and are used by banks, airlines, and large organizations." },
      { title: "Microcomputer", text: "Microcomputers are small, affordable computers for personal use, such as desktops, laptops, and smartphones." }
    ],
    quizQuestions: [
      { question: "Which is the fastest and most powerful type of computer?", options: ["Supercomputer", "Microcomputer", "Laptop", "Tablet"], answer: "Supercomputer" },
      { question: "Which type of computer do we normally use at home or school?", options: ["Microcomputer", "Supercomputer", "Mainframe", "Minicomputer"], answer: "Microcomputer" },
      { question: "Which computers are used by banks and large companies to handle huge data?", options: ["Mainframe Computer", "Microcomputer", "Laptop", "Smartphone"], answer: "Mainframe Computer" },
      { question: "Computers classified by size include all EXCEPT?", options: ["Supercomputer", "Analog Computer", "Minicomputer", "Microcomputer"], answer: "Analog Computer" },
      { question: "A laptop is an example of which type of computer?", options: ["Microcomputer", "Supercomputer", "Mainframe", "Minicomputer"], answer: "Microcomputer" }
    ]
  }
};

// Basic app state stored in JavaScript variables.
const student = {
  name: "",
  rollNumber: "",
  mcqScore: 0,
  fullFormScore: 0,
  shortAnswerScore: 0,
  quizScore: 0
};

const sectionMap = {
  start: "start-screen",
  mcq: "mcq-section",
  fullform: "full-form-section",
  shortanswer: "short-answer-section",
  notes: "short-notes-section",
  quiz: "quiz-round-section",
  game: "game-section",
  result: "result-section"
};

const sectionOrder = Object.keys(sectionMap);

// Question arrays pulled from the selected chapter in the grouped question bank.
const selectedChapterKey = "ch1";
const selectedChapter = chapterData[selectedChapterKey] || chapterData.ch1;
const mcqQuestions = selectedChapter.mcqQuestions;
const fullFormItems = selectedChapter.fullFormItems;
const shortAnswerQuestions = selectedChapter.shortAnswerQuestions;
const shortNotes = selectedChapter.shortNotes;
const quizQuestions = selectedChapter.quizQuestions;
const gamePairs = [];

let fullFormCurrentIndex = 0;
let shortAnswerCurrentIndex = 0;
let notesCurrentIndex = 0;
let mcqCurrentIndex = 0;
let quizCurrentIndex = 0;
let quizTimerId = null;
let quizTimeLeft = 10;
let testStarted = false;
let currentSectionIndex = 0;
let fullFormAnswered = false;
let shortAnswerAnswered = false;
let mcqAnswered = false;
let quizAnswered = false;

function renderNotes() {
  const note = shortNotes[notesCurrentIndex];
  if (!note) return;

  document.getElementById("notes-number").textContent = `Note ${notesCurrentIndex + 1} of ${shortNotes.length}`;
  document.getElementById("notes-title").textContent = note.title;
  document.getElementById("notes-text").textContent = note.text;
}

function renderMcqQuestion() {
  mcqAnswered = false;
  const item = mcqQuestions[mcqCurrentIndex];
  if (!item) return;

  document.getElementById("mcq-question-number").textContent = `Question ${mcqCurrentIndex + 1} of ${mcqQuestions.length}`;
  document.getElementById("mcq-question").textContent = item.question;
  document.getElementById("mcq-feedback").textContent = "";
  document.getElementById("mcq-feedback").className = "feedback-message";

  const optionsContainer = document.getElementById("mcq-options");
  optionsContainer.innerHTML = "";

  item.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "quiz-option-btn";
    button.textContent = option;
    button.addEventListener("click", () => checkMcqAnswer(option));
    optionsContainer.appendChild(button);
  });
}

function checkMcqAnswer(selectedAnswer) {
  const item = mcqQuestions[mcqCurrentIndex];
  const feedback = document.getElementById("mcq-feedback");

  if (!item || mcqAnswered) return;

  mcqAnswered = true;
  const optionButtons = document.querySelectorAll("#mcq-options .quiz-option-btn");
  optionButtons.forEach((button) => {
    button.disabled = true;
  });

  if (selectedAnswer === item.answer) {
    student.mcqScore = Math.min(student.mcqScore + 1, mcqQuestions.length);
    feedback.textContent = "Correct!";
    feedback.className = "feedback-message feedback-correct";
  } else {
    feedback.textContent = `Wrong. The correct answer is: ${item.answer}`;
    feedback.className = "feedback-message feedback-wrong";
  }

  if (mcqCurrentIndex < mcqQuestions.length - 1) {
    mcqCurrentIndex += 1;
    setTimeout(renderMcqQuestion, 900);
  } else {
    setTimeout(() => {
      showSection("fullform");
    }, 900);
  }
}

function renderFullFormQuestion() {
  fullFormAnswered = false;
  const submitButton = document.getElementById("submit-full-form-btn");
  const answerInput = document.getElementById("full-form-answer");
  if (submitButton) submitButton.disabled = false;
  if (answerInput) answerInput.disabled = false;
  const item = fullFormItems[fullFormCurrentIndex];
  if (!item) return;

  document.getElementById("full-form-question-number").textContent = `Question ${fullFormCurrentIndex + 1} of ${fullFormItems.length}`;
  document.getElementById("full-form-abbreviation").textContent = item.short;
  document.getElementById("full-form-answer").value = "";
  document.getElementById("full-form-feedback").textContent = "";
  document.getElementById("full-form-feedback").className = "feedback-message";
  document.getElementById("full-form-answer").focus();
}

function checkFullFormAnswer() {
  const answerInput = document.getElementById("full-form-answer");
  const feedback = document.getElementById("full-form-feedback");
  const typedAnswer = answerInput.value.trim();

  if (fullFormAnswered) return;

  if (!typedAnswer) {
    feedback.textContent = "Please type an answer first.";
    feedback.className = "feedback-message feedback-wrong";
    return;
  }

  fullFormAnswered = true;
  document.getElementById("submit-full-form-btn").disabled = true;
  document.getElementById("full-form-answer").disabled = true;

  const item = fullFormItems[fullFormCurrentIndex];
  const isCorrect = typedAnswer.toLowerCase() === item.full.toLowerCase();

  if (isCorrect) {
    student.fullFormScore = Math.min(student.fullFormScore + 1, fullFormItems.length);
    feedback.textContent = `Correct! ${item.short} means ${item.full}.`;
    feedback.className = "feedback-message feedback-correct";
  } else {
    feedback.textContent = `Not quite. The correct answer is: ${item.full}`;
    feedback.className = "feedback-message feedback-wrong";
  }

  if (fullFormCurrentIndex < fullFormItems.length - 1) {
    fullFormCurrentIndex += 1;
    setTimeout(renderFullFormQuestion, 1000);
  } else {
    setTimeout(() => {
      showSection("shortanswer");
    }, 1000);
  }
}

function renderShortAnswerQuestion() {
  shortAnswerAnswered = false;
  const submitButton = document.getElementById("submit-short-answer-btn");
  const answerInput = document.getElementById("short-answer-input");
  if (submitButton) submitButton.disabled = false;
  if (answerInput) answerInput.disabled = false;
  const item = shortAnswerQuestions[shortAnswerCurrentIndex];
  if (!item) return;

  document.getElementById("short-answer-question-number").textContent = `Question ${shortAnswerCurrentIndex + 1} of ${shortAnswerQuestions.length}`;
  document.getElementById("short-answer-question").textContent = item.question;
  document.getElementById("short-answer-input").value = "";
  document.getElementById("short-answer-feedback").textContent = "";
  document.getElementById("short-answer-feedback").className = "feedback-message";
  document.getElementById("short-answer-input").focus();
}

function checkShortAnswer() {
  const answerInput = document.getElementById("short-answer-input");
  const feedback = document.getElementById("short-answer-feedback");
  const typedAnswer = answerInput.value.trim();

  if (shortAnswerAnswered) return;

  if (!typedAnswer) {
    feedback.textContent = "Please type an answer first.";
    feedback.className = "feedback-message feedback-wrong";
    return;
  }

  shortAnswerAnswered = true;
  document.getElementById("submit-short-answer-btn").disabled = true;
  document.getElementById("short-answer-input").disabled = true;

  const item = shortAnswerQuestions[shortAnswerCurrentIndex];
  const lowerAnswer = typedAnswer.toLowerCase();
  const foundKeywords = item.keywords.filter((keyword) => lowerAnswer.includes(keyword.toLowerCase()));
  const scoreForQuestion = foundKeywords.length;
  const totalShortAnswerPossible = shortAnswerQuestions.reduce((total, q) => total + q.keywords.length, 0);
  student.shortAnswerScore = Math.min(student.shortAnswerScore + scoreForQuestion, totalShortAnswerPossible);

  const includedList = foundKeywords.join(", ");
  const missedList = item.keywords.filter((keyword) => !foundKeywords.includes(keyword)).join(", ");

  feedback.innerHTML = `You found ${scoreForQuestion} keyword(s).<br>Included: ${includedList || "none"}.<br>Missed: ${missedList || "none"}.`;
  feedback.className = "feedback-message feedback-correct";

  if (shortAnswerCurrentIndex < shortAnswerQuestions.length - 1) {
    shortAnswerCurrentIndex += 1;
    setTimeout(renderShortAnswerQuestion, 1200);
  } else {
    setTimeout(() => {
      showSection("notes");
    }, 1200);
  }
}

function renderQuizQuestion() {
  quizAnswered = false;
  const item = quizQuestions[quizCurrentIndex];
  if (!item) return;

  quizTimeLeft = 10;
  document.getElementById("quiz-question-number").textContent = `Question ${quizCurrentIndex + 1} of ${quizQuestions.length}`;
  document.getElementById("quiz-timer").textContent = `Time left: ${quizTimeLeft}`;
  document.getElementById("quiz-question").textContent = item.question;
  document.getElementById("quiz-feedback").textContent = "";
  document.getElementById("quiz-feedback").className = "feedback-message";

  const optionsContainer = document.getElementById("quiz-options");
  optionsContainer.innerHTML = "";

  item.options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "quiz-option-btn";
    button.textContent = option;
    button.addEventListener("click", () => checkQuizAnswer(option));
    optionsContainer.appendChild(button);
  });

  if (quizTimerId) clearInterval(quizTimerId);
  quizTimerId = setInterval(() => {
    quizTimeLeft -= 1;
    document.getElementById("quiz-timer").textContent = `Time left: ${quizTimeLeft}`;

    if (quizTimeLeft <= 0) {
      clearInterval(quizTimerId);
      checkQuizAnswer(null);
    }
  }, 1000);
}

function checkQuizAnswer(selectedAnswer) {
  if (quizTimerId) clearInterval(quizTimerId);

  const item = quizQuestions[quizCurrentIndex];
  if (!item || quizAnswered) return;

  quizAnswered = true;
  const optionButtons = document.querySelectorAll("#quiz-options .quiz-option-btn");
  optionButtons.forEach((button) => {
    button.disabled = true;
  });
  const feedback = document.getElementById("quiz-feedback");

  if (!item) return;

  if (selectedAnswer === item.answer) {
    student.quizScore = Math.min(student.quizScore + 1, quizQuestions.length);
    feedback.textContent = "Correct!";
    feedback.className = "feedback-message feedback-correct";
  } else {
    feedback.textContent = `Wrong. The correct answer is: ${item.answer}`;
    feedback.className = "feedback-message feedback-wrong";
  }

  if (quizCurrentIndex < quizQuestions.length - 1) {
    quizCurrentIndex += 1;
    setTimeout(renderQuizQuestion, 900);
  } else {
    setTimeout(() => {
      showSection("game");
    }, 900);
  }
}

function showResults() {
  document.getElementById("result-name").textContent = student.name || "Student";
  document.getElementById("result-roll").textContent = student.rollNumber || "-";
  document.getElementById("result-mcq").textContent = `${student.mcqScore}/${mcqQuestions.length}`;
  document.getElementById("result-fullform").textContent = `${student.fullFormScore}/${fullFormItems.length}`;
  const shortAnswerPossible = shortAnswerQuestions.reduce((total, q) => total + q.keywords.length, 0);
  document.getElementById("result-shortanswer").textContent = `${student.shortAnswerScore}/${shortAnswerPossible}`;
  document.getElementById("result-quiz").textContent = `${student.quizScore}/${quizQuestions.length}`;

  const totalScore = student.mcqScore + student.fullFormScore + student.shortAnswerScore + student.quizScore;
  const totalPossible = mcqQuestions.length + fullFormItems.length + shortAnswerPossible + quizQuestions.length;
  const percentage = totalPossible > 0 ? Math.round((totalScore / totalPossible) * 100) : 0;

  document.getElementById("result-total").textContent = `Total Score: ${totalScore}/${totalPossible}`;
  document.getElementById("result-percentage").textContent = `Percentage: ${percentage}%`;

  let message = "Needs more practice";
  if (percentage >= 80) {
    message = "Excellent!";
  } else if (percentage >= 60) {
    message = "Good effort!";
  }

  document.getElementById("result-message").textContent = message;
  document.getElementById("result-message").className = "feedback-message feedback-correct";
  if (percentage < 60) {
    document.getElementById("result-message").className = "feedback-message feedback-wrong";
  }
}

function showSection(sectionName) {
  const targetId = sectionMap[sectionName] || sectionName;
  const targetIndex = sectionOrder.indexOf(sectionName);

  if (quizTimerId) {
    clearInterval(quizTimerId);
    quizTimerId = null;
  }

  if (testStarted && targetIndex < currentSectionIndex && sectionName !== "start" && sectionName !== "result") {
    return;
  }

  document.querySelectorAll(".screen").forEach((section) => {
    section.classList.remove("active");
    section.setAttribute("aria-hidden", "true");
  });

  document.querySelectorAll(".nav-btn").forEach((button) => {
    button.classList.remove("active");
    const buttonIndex = sectionOrder.indexOf(button.dataset.target);
    const blocked = testStarted && buttonIndex < currentSectionIndex && button.dataset.target !== "start" && button.dataset.target !== "result";
    button.disabled = blocked;
  });

  const section = document.getElementById(targetId);
  if (section) {
    section.classList.add("active");
    section.setAttribute("aria-hidden", "false");
  }

  const navButton = document.querySelector(`.nav-btn[data-target="${sectionName}"]`);
  if (navButton) {
    navButton.classList.add("active");
  }

  if (sectionName === "mcq") {
    mcqCurrentIndex = 0;
    renderMcqQuestion();
  }

  if (sectionName === "notes") {
    notesCurrentIndex = 0;
    renderNotes();
  }

  if (sectionName === "fullform") {
    fullFormCurrentIndex = 0;
    renderFullFormQuestion();
  }

  if (sectionName === "shortanswer") {
    shortAnswerCurrentIndex = 0;
    renderShortAnswerQuestion();
  }

  if (sectionName === "quiz") {
    quizCurrentIndex = 0;
    renderQuizQuestion();
  }

  if (sectionName === "result") {
    showResults();
  }

  currentSectionIndex = sectionOrder.indexOf(sectionName);
}

function goToNextSection() {
  const nextIndex = Math.min(currentSectionIndex + 1, sectionOrder.length - 1);
  showSection(sectionOrder[nextIndex]);
}

function startTest() {
  const nameInput = document.getElementById("student-name");
  const rollInput = document.getElementById("student-roll");
  const errorMessage = document.getElementById("start-error");

  student.name = nameInput.value.trim();
  student.rollNumber = rollInput.value.trim();

  if (!student.name || !student.rollNumber) {
    errorMessage.textContent = "Please enter both your name and roll number.";
    return;
  }

  errorMessage.textContent = "";
  testStarted = true;
  document.getElementById("chapter-title").textContent = `Chapter: ${selectedChapter.title}`;
  student.mcqScore = 0;
  student.fullFormScore = 0;
  student.shortAnswerScore = 0;
  student.quizScore = 0;
  mcqCurrentIndex = 0;
  fullFormCurrentIndex = 0;
  shortAnswerCurrentIndex = 0;
  notesCurrentIndex = 0;
  quizCurrentIndex = 0;
  fullFormAnswered = false;
  shortAnswerAnswered = false;
  mcqAnswered = false;
  quizAnswered = false;
  mcqCurrentIndex = 0;
  fullFormCurrentIndex = 0;
  shortAnswerCurrentIndex = 0;
  notesCurrentIndex = 0;
  quizCurrentIndex = 0;
  fullFormAnswered = false;
  shortAnswerAnswered = false;
  mcqAnswered = false;
  quizAnswered = false;
  document.getElementById("student-name-display").textContent = student.name;
  document.getElementById("student-roll-display").textContent = student.rollNumber;

  showSection("mcq");
}

document.addEventListener("DOMContentLoaded", () => {
  const startButton = document.getElementById("start-btn");
  if (startButton) {
    startButton.addEventListener("click", startTest);
  }

  document.querySelectorAll(".nav-btn").forEach((button) => {
    button.addEventListener("click", () => {
      showSection(button.dataset.target);
    });
  });

  document.querySelectorAll(".next-btn").forEach((button) => {
    button.addEventListener("click", goToNextSection);
  });

  const submitFullFormButton = document.getElementById("submit-full-form-btn");
  if (submitFullFormButton) {
    submitFullFormButton.addEventListener("click", checkFullFormAnswer);
  }

  const submitShortAnswerButton = document.getElementById("submit-short-answer-btn");
  if (submitShortAnswerButton) {
    submitShortAnswerButton.addEventListener("click", checkShortAnswer);
  }

  const gotItButton = document.getElementById("got-it-notes-btn");
  if (gotItButton) {
    gotItButton.addEventListener("click", () => {
      if (notesCurrentIndex < shortNotes.length - 1) {
        notesCurrentIndex += 1;
        renderNotes();
      } else {
        showSection("quiz");
      }
    });
  }

  const restartButton = document.getElementById("restart-btn");
  if (restartButton) {
    restartButton.addEventListener("click", () => {
      testStarted = false;
      student.name = "";
      student.rollNumber = "";
      student.mcqScore = 0;
      student.fullFormScore = 0;
      student.shortAnswerScore = 0;
      student.quizScore = 0;
      mcqCurrentIndex = 0;
      fullFormCurrentIndex = 0;
      shortAnswerCurrentIndex = 0;
      notesCurrentIndex = 0;
      quizCurrentIndex = 0;
      fullFormAnswered = false;
      shortAnswerAnswered = false;
      mcqAnswered = false;
      quizAnswered = false;
      document.getElementById("student-name").value = "";
      document.getElementById("student-roll").value = "";
      document.getElementById("student-name-display").textContent = "Student";
      document.getElementById("student-roll-display").textContent = "-";
      showSection("start");
    });
  }

  window.addEventListener("beforeunload", (event) => {
    if (testStarted) {
      event.preventDefault();
      event.returnValue = "";
    }
  });

  showSection("start");
});

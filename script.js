fetch("history.json")
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById("history-container");

    data.forEach(item => {
      const block = document.createElement("div");
      block.classList.add("history-block");

      block.innerHTML = `
        <div class="history-block-inner card">
            <div class="history-image">
                <img src="${item.image}" alt="${item.title}">
            </div>
            <div class="history-content">
                    <h4 class="topline">${item.topline}</h4>
                    <h3>${item.title}</h3>
                    <p>${item.text}</p>
            </div>
        </div>
      `;

      container.appendChild(block);
    });
  })
  .catch(error => {
    console.error("Fehler beim Laden der JSON:", error);
  });

fetch("hall-of-fame.json")
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById("hall-of-fame-person-container");

    data.forEach(item => {
      const block = document.createElement("div");
      block.classList.add("hall-of-fame-person");
      block.classList.add("card");

      block.innerHTML = `
        <div class="hall-of-fame-person-inner">
            <div class="hall-of-fame-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="hall-of-fame-content">
                  <h4 class="topline">${item.title}</h4>
                  <h4>${item.name}</h4>
            </div>
        </div>
      `;

      container.appendChild(block);
    });
  })
  .catch(error => {
    console.error("Fehler beim Laden der JSON:", error);
  });

const quizData = [
    {
        "question": "Wie oft ist der FC Bayern München Deutscher Meister geworden?",
        "options": ["20", "48", "34", "27"],
        "answer": "34"
    },
    {
        "question": "Wann ist der FC Bayern München in die Säbener Straße umgezogen?",
        "options": ["1949", "2001", "1972", "1988"],
        "answer": "1949"
    },
    {
        "question": "Wie oft hat der FC Bayern München die UEFA Champions League gewonnen?",
        "options": ["3", "4", "5", "6"],
        "answer": "6"
    },
    {
        "question": "Wer war der erste Präsident des FC Bayern München?",
        "options": ["Uli Hoeneß", "Kurt Landauer", "Franz John", "Herbert Hainer"],
        "answer": "Franz John"
    },
    {
        "question": "Mit welchem Trainer gewann der FC Bayern München das historische Triple im Jahr 2013?",
        "options": ["Pep Guardiola", "Jupp Heynckes", "Carlo Ancelotti", "Ottmar Hitzfeld"],
        "answer": "Jupp Heynckes"
    }
];

const questionElement = document.getElementById("question");
  const optionsElement = document.getElementById("options");
  const submitButton = document.getElementById("submit");
  const quiz = document.getElementById("quiz");
  
  let currentQuestion = 0;
  let score = 0;
  
  function showQuestion() {
    const question = quizData[currentQuestion];
    questionElement.innerText = question.question;
  
    optionsElement.innerHTML = "";
    question.options.forEach(option => {
      const button = document.createElement("button");
      button.innerText = option;
      optionsElement.appendChild(button);
      button.addEventListener("click", selectAnswer);
    });
  }
  
  function selectAnswer(e) {
    const selectedButton = e.target;
    const answer = quizData[currentQuestion].answer;
  
    if (selectedButton.innerText === answer) {
      score++;
    }
  
    currentQuestion++;
  
    if (currentQuestion < quizData.length) {
      showQuestion();
    } else {
      showResult();
    }
  }
  
  function showResult() {
    quiz.innerHTML = `
      <h1>Quiz Abgeschlossen!</h1>
      <p>Dein Score: ${score}/${quizData.length}</p>
    `
    if(score === quizData.length) {
        quiz.innerHTML += `<p>Glückwunsch! Du hast alle Fragen richtig beantwortet!</p>`;
    } else if(score >= quizData.length / 2) {
        quiz.innerHTML += `<p>Gut gemacht! Du hast mehr als die Hälfte der Fragen richtig beantwortet!</p>`;
    } else {
        quiz.innerHTML += `<p>Schade! Du hast weniger als die Hälfte der Fragen richtig beantwortet. Versuch es nochmal!</p>`;
    }   
  }
  
  showQuestion();
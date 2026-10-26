(function () {
  const answerStorageKey = "careercompass.answers";
  const resultStorageKey = "careercompass.results";
  let currentQuestion = 0;
  let answers = [];

  function readStorage(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      console.error("Unable to read CareerCompass browser storage.", error);
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Unable to save CareerCompass progress.", error);
      window.CareerCompass.showToast("Your progress could not be saved in this browser.");
    }
  }

  function renderQuestion() {
    const question = window.CAREER_COMPASS_DATA.questions[currentQuestion];
    const selected = answers[currentQuestion];
    document.getElementById("question-count").textContent = "QUESTION " + (currentQuestion + 1) + " OF " + window.CAREER_COMPASS_DATA.questions.length;
    const percentage = Math.round(((currentQuestion + 1) / window.CAREER_COMPASS_DATA.questions.length) * 100);
    document.getElementById("progress-label").textContent = percentage + "%";
    document.getElementById("quiz-progress").style.width = percentage + "%";
    document.getElementById("question-area").innerHTML = '<h3>' + window.CareerCompass.escapeHtml(question.text) + '</h3><div class="answer-list">' + question.options.map(function (option, index) {
      const isSelected = selected === index;
      return '<label class="answer-option' + (isSelected ? " selected" : "") + '"><input type="radio" name="quiz-answer" value="' + index + '"' + (isSelected ? " checked" : "") + '><span class="answer-radio">' + (isSelected ? '<i class="fa-solid fa-check"></i>' : "") + '</span><span>' + window.CareerCompass.escapeHtml(option.text) + "</span></label>";
    }).join("") + "</div>";
    document.getElementById("quiz-prev").disabled = currentQuestion === 0;
    document.getElementById("quiz-next").classList.toggle("hidden", currentQuestion === window.CAREER_COMPASS_DATA.questions.length - 1);
    document.getElementById("quiz-submit").classList.toggle("hidden", currentQuestion !== window.CAREER_COMPASS_DATA.questions.length - 1);
    document.getElementById("quiz-validation").textContent = "";
    document.querySelectorAll(".answer-option").forEach(function (option) {
      option.addEventListener("click", function () {
        const selectedIndex = Number(option.querySelector("input").value);
        answers[currentQuestion] = selectedIndex;
        writeStorage(answerStorageKey, answers);
        renderQuestion();
      });
    });
  }

  function startQuiz() {
    document.getElementById("quiz-welcome").classList.add("hidden");
    document.getElementById("quiz-flow").classList.remove("hidden");
    const unanswered = window.CAREER_COMPASS_DATA.questions.findIndex(function (_, index) {
      return !Number.isInteger(answers[index]);
    });
    currentQuestion = unanswered < 0 ? window.CAREER_COMPASS_DATA.questions.length - 1 : unanswered;
    renderQuestion();
  }

  function calculateScores() {
    const scores = {};
    answers.forEach(function (answerIndex, questionIndex) {
      const option = window.CAREER_COMPASS_DATA.questions[questionIndex].options[answerIndex];
      if (option) scores[option.category] = (scores[option.category] || 0) + 1;
    });
    return scores;
  }

  function submitQuiz() {
    if (window.CAREER_COMPASS_DATA.questions.some(function (_, index) { return !Number.isInteger(answers[index]); })) {
      document.getElementById("quiz-validation").textContent = "Please choose an answer before viewing your matches.";
      return;
    }
    const scores = calculateScores();
    const topCategory = Object.keys(scores).sort(function (a, b) { return scores[b] - scores[a]; })[0];
    const bestCareer = window.CAREER_COMPASS_DATA.careers.find(function (career) { return career.category === topCategory; }) || window.CAREER_COMPASS_DATA.careers[0];
    const result = { scores: scores, careerId: bestCareer.id, completedAt: new Date().toISOString() };
    writeStorage(resultStorageKey, result);
    window.location.href = "results.html";
  }

  function downloadReport() {
    const career = window.CareerCompass.selectedCareer();
    const acquiredSkills = window.CareerCompassSkills.getSavedSkills(career.id).filter(function (skill) {
      return career.skills.includes(skill);
    });
    const missingSkills = career.skills.filter(function (skill) {
      return !acquiredSkills.includes(skill);
    });
    const readiness = Math.round((acquiredSkills.length / career.skills.length) * 100);
    const completedSteps = window.CareerCompassRoadmap.getProgress(career.id).length;
    const report = [
      "CareerCompass Career Exploration Report",
      "Generated: " + new Date().toLocaleDateString(),
      "",
      "Recommended career: " + career.name,
      "Career match: " + window.CareerCompass.getMatch(career) + "%",
      "Readiness score: " + readiness + "%",
      "Industry: " + career.domain,
      "Salary context: " + career.salary,
      "Demand: " + career.demand,
      "",
      "Skills acquired: " + (acquiredSkills.length ? acquiredSkills.join(", ") : "None selected yet"),
      "Skills to explore: " + (missingSkills.length ? missingSkills.join(", ") : "None"),
      "Roadmap progress: " + completedSteps + " of " + career.roadmap.length + " steps complete",
      "",
      "Learning roadmap:",
      career.roadmap.map(function (step, index) { return (index + 1) + ". " + step.title + " — " + step.detail; }).join("\n"),
      "",
      "Learning resources: " + career.resources.join(", "),
      "",
      "Salary estimates are illustrative, vary by location and experience, and are not guarantees. Career suggestions are for exploration, not a formal assessment."
    ].join("\n");
    let url;
    const link = document.createElement("a");
    try {
      url = URL.createObjectURL(new Blob([report], { type: "text/plain;charset=utf-8" }));
      link.href = url;
      link.download = "careercompass-" + career.id + "-report.txt";
      document.body.appendChild(link);
      link.click();
      window.setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    } catch (error) {
      if (url) URL.revokeObjectURL(url);
      console.error("Unable to download the CareerCompass report.", error);
      window.CareerCompass.showToast("The report could not be downloaded. Please try again.");
    } finally {
      link.remove();
    }
  }

  function setupContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const form = event.currentTarget;
      if (!form.reportValidity()) return;
      const formData = new FormData(form);
      const subject = encodeURIComponent("Career guidance request from " + formData.get("name"));
      const body = encodeURIComponent(
        "Name: " + formData.get("name") + "\nEmail: " + formData.get("email") + "\n\n" + formData.get("message")
      );
      document.getElementById("contact-status").textContent = "Your email app should open with this message ready to send.";
      window.location.href = "mailto:hello@careercompass.example?subject=" + subject + "&body=" + body;
    });
  }

  function animateStats() {
    const counters = document.querySelectorAll("[data-count]");
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        const target = Number(element.dataset.count);
        const start = performance.now();
        function update(now) {
          const progress = Math.min((now - start) / 900, 1);
          element.textContent = Math.round(target * (1 - Math.pow(1 - progress, 3)));
          if (progress < 1) window.requestAnimationFrame(update);
        }
        window.requestAnimationFrame(update);
        observer.unobserve(element);
      });
    }, { threshold: 0.4 });
    counters.forEach(function (counter) { observer.observe(counter); });
  }

  function setupTheme() {
    const themeKey = "careercompass.theme";
    const savedTheme = localStorage.getItem(themeKey);
    if (savedTheme === "dark") document.body.classList.add("dark-mode");
    const toggle = document.getElementById("theme-toggle");
    function updateIcon() {
      const icon = document.querySelector("#theme-toggle i");
      if (icon) icon.className = document.body.classList.contains("dark-mode") ? "fa-solid fa-sun" : "fa-solid fa-moon";
    }
    updateIcon();
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      document.body.classList.toggle("dark-mode");
      const theme = document.body.classList.contains("dark-mode") ? "dark" : "light";
      try {
        localStorage.setItem(themeKey, theme);
      } catch (error) {
        console.error("Unable to save theme preference.", error);
      }
      updateIcon();
    });
  }

  function restoreResult() {
    const result = readStorage(resultStorageKey, null);
    if (!result || !result.scores || !window.CAREER_COMPASS_DATA.careers.some(function (career) { return career.id === result.careerId; })) return;
    window.CareerCompass.setScores(result.scores);
    window.CareerCompass.setSelectedCareer(result.careerId);
    const resultsPage = document.getElementById("results-content");
    if (resultsPage) {
      window.CareerCompass.renderResults(result.scores);
      resultsPage.classList.remove("hidden");
      document.getElementById("results-empty").classList.add("hidden");
    }
    const dashboardPage = document.getElementById("dashboard-content");
    if (dashboardPage) {
      const requestedId = new URLSearchParams(window.location.search).get("career");
      const career = requestedId
        ? window.CAREER_COMPASS_DATA.careers.find(function (item) { return item.id === requestedId; })
        : window.CareerCompass.selectedCareer();
      if (career) {
        window.CareerCompass.renderDashboard(career);
        dashboardPage.classList.remove("hidden");
        document.getElementById("dashboard-empty").classList.add("hidden");
      }
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    answers = readStorage(answerStorageKey, []);
    if (!Array.isArray(answers)) answers = [];
    answers = answers.slice(0, window.CAREER_COMPASS_DATA.questions.length);
    const startButton = document.getElementById("start-quiz");
    if (startButton) startButton.addEventListener("click", startQuiz);
    const resumeButton = document.getElementById("resume-quiz");
    if (resumeButton) resumeButton.addEventListener("click", startQuiz);
    const previousButton = document.getElementById("quiz-prev");
    if (previousButton) previousButton.addEventListener("click", function () {
      if (currentQuestion > 0) {
        currentQuestion -= 1;
        renderQuestion();
      }
    });
    const nextButton = document.getElementById("quiz-next");
    if (nextButton) nextButton.addEventListener("click", function () {
      if (!Number.isInteger(answers[currentQuestion])) {
        document.getElementById("quiz-validation").textContent = "Choose an answer to continue.";
        return;
      }
      currentQuestion += 1;
      renderQuestion();
    });
    const submitButton = document.getElementById("quiz-submit");
    if (submitButton) submitButton.addEventListener("click", submitQuiz);
    const reportButton = document.getElementById("download-report");
    if (reportButton) reportButton.addEventListener("click", downloadReport);
    const year = document.getElementById("current-year");
    if (year) year.textContent = new Date().getFullYear();
    setupTheme();
    setupContactForm();
    animateStats();
    const menuButton = document.getElementById("menu-toggle");
    const menu = document.getElementById("main-nav");
    if (menuButton && menu) menuButton.addEventListener("click", function () {
      const isOpen = menu.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });
    if (menuButton && menu) menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menu.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
    const quizProgress = document.getElementById("quiz-progress");
    if (quizProgress) quizProgress.style.width = "10%";
    if (answers.some(function (answer) { return Number.isInteger(answer); })) {
      if (resumeButton) resumeButton.classList.remove("hidden");
    }
    restoreResult();
    if (document.getElementById("results-content") && document.getElementById("results-content").classList.contains("hidden")) {
      document.getElementById("results-empty").classList.remove("hidden");
    }
    if (document.getElementById("dashboard-content") && document.getElementById("dashboard-content").classList.contains("hidden")) {
      document.getElementById("dashboard-empty").classList.remove("hidden");
    }
  });
}());

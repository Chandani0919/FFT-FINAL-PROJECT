(function () {
  const storageKey = "careercompass.tasteTests";
  let activeCareer = null;
  let activeChallenge = null;

  function readAnswers() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
    } catch (error) {
      console.error("Unable to read saved career taste-test choices.", error);
      window.CareerCompass.showToast("Your saved taste-test choice could not be read.");
      return {};
    }
  }

  function saveAnswer(careerId, choiceIndex) {
    try {
      const saved = readAnswers();
      saved[careerId] = choiceIndex;
      localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch (error) {
      console.error("Unable to save career taste-test choice.", error);
      window.CareerCompass.showToast("Your taste-test choice could not be saved in this browser.");
    }
  }

  function showAnswer(choiceIndex) {
    const choice = activeChallenge.choices[choiceIndex];
    const feedback = document.getElementById("taste-test-feedback");
    const retry = document.getElementById("taste-test-retry");
    if (!choice || !feedback || !retry) return;
    document.querySelectorAll(".taste-test-choice").forEach(function (button, index) {
      button.disabled = true;
      button.classList.toggle("selected", index === choiceIndex);
    });
    feedback.innerHTML = "<strong>Your instinct highlights: " + window.CareerCompass.escapeHtml(choice.strength) + "</strong><p>" + window.CareerCompass.escapeHtml(choice.feedback) + "</p>";
    feedback.classList.remove("hidden");
    retry.classList.remove("hidden");
  }

  function render(career) {
    activeCareer = career;
    activeChallenge = window.CAREER_COMPASS_DATA.careerChallenges[career.id];
    const scenario = document.getElementById("taste-test-scenario");
    const choicesContainer = document.getElementById("taste-test-choices");
    if (!activeChallenge || !scenario || !choicesContainer) {
      console.error("Career taste-test content is missing for " + career.id + ".");
      window.CareerCompass.showToast("A taste-test challenge is not available for this career yet.");
      return;
    }
    scenario.textContent = activeChallenge.title + " — " + activeChallenge.situation;
    choicesContainer.innerHTML = activeChallenge.choices.map(function (choice, index) {
      return '<button class="taste-test-choice" type="button" data-choice="' + index + '">' + window.CareerCompass.escapeHtml(choice.label) + "</button>";
    }).join("");
    choicesContainer.querySelectorAll(".taste-test-choice").forEach(function (button) {
      button.addEventListener("click", function () {
        const choiceIndex = Number(button.dataset.choice);
        saveAnswer(career.id, choiceIndex);
        showAnswer(choiceIndex);
      });
    });
    const retry = document.getElementById("taste-test-retry");
    retry.onclick = function () {
      const saved = readAnswers();
      delete saved[activeCareer.id];
      try {
        localStorage.setItem(storageKey, JSON.stringify(saved));
      } catch (error) {
        console.error("Unable to reset saved career taste-test choice.", error);
        window.CareerCompass.showToast("Your taste-test choice could not be reset in this browser.");
      }
      render(activeCareer);
    };
    document.getElementById("taste-test-feedback").classList.add("hidden");
    retry.classList.add("hidden");
    const savedChoice = readAnswers()[career.id];
    if (Number.isInteger(savedChoice) && savedChoice >= 0 && savedChoice < activeChallenge.choices.length) {
      showAnswer(savedChoice);
    }
  }

  window.CareerCompassTasteTest = { render: render };
}());

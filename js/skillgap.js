(function () {
  const storageKey = "careercompass.skills";

  function getSavedSkills(careerId) {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      return Array.isArray(saved[careerId]) ? saved[careerId] : [];
    } catch (error) {
      console.error("Unable to read saved skill progress.", error);
      return [];
    }
  }

  function saveSkills(careerId, skills) {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      saved[careerId] = skills;
      localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch (error) {
      console.error("Unable to save skill progress.", error);
      window.CareerCompass.showToast("Your skill progress could not be saved in this browser.");
    }
  }

  function render(career) {
    const acquiredContainer = document.getElementById("acquired-skills");
    const missingContainer = document.getElementById("missing-skills");
    const checkedSkills = getSavedSkills(career.id).filter(function (skill) {
      return career.skills.includes(skill);
    });
    const missingSkills = career.skills.filter(function (skill) {
      return !checkedSkills.includes(skill);
    });
    const percentage = Math.round((checkedSkills.length / career.skills.length) * 100);

    acquiredContainer.innerHTML = checkedSkills.length
      ? checkedSkills.map(function (skill) {
        return '<button class="skill-chip checked" type="button" data-skill="' + window.CareerCompass.escapeHtml(skill) + '" aria-pressed="true"><i class="fa-solid fa-check"></i>' + window.CareerCompass.escapeHtml(skill) + "</button>";
      }).join("")
      : '<span class="skill-empty">Your selected skills will appear here.</span>';
    missingContainer.innerHTML = missingSkills.length
      ? missingSkills.map(function (skill) {
        return '<button class="skill-chip missing-chip" type="button" data-skill="' + window.CareerCompass.escapeHtml(skill) + '" aria-pressed="false"><i class="fa-solid fa-plus"></i>' + window.CareerCompass.escapeHtml(skill) + "</button>";
      }).join("")
      : '<span class="skill-empty">You have checked off every skill. Great progress!</span>';
    document.getElementById("readiness-value").textContent = percentage + "%";
    document.getElementById("readiness-progress").style.width = percentage + "%";
    document.querySelectorAll(".skill-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        const next = getSavedSkills(career.id);
        const skill = chip.dataset.skill;
        const updated = next.includes(skill) ? next.filter(function (item) { return item !== skill; }) : next.concat(skill);
        saveSkills(career.id, updated);
        render(career);
        window.CareerCompass.updateDashboardStats(career);
      });
    });
    return { acquired: checkedSkills, missing: missingSkills, percentage: percentage };
  }

  window.CareerCompassSkills = { render: render, getSavedSkills: getSavedSkills };
}());

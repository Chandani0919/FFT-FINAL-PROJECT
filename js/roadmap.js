(function () {
  const storageKey = "careercompass.roadmap";

  function getProgress(careerId) {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      return Array.isArray(saved[careerId]) ? saved[careerId] : [];
    } catch (error) {
      console.error("Unable to read saved roadmap progress.", error);
      return [];
    }
  }

  function saveProgress(careerId, completed) {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      saved[careerId] = completed;
      localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch (error) {
      console.error("Unable to save roadmap progress.", error);
      window.CareerCompass.showToast("Your roadmap progress could not be saved in this browser.");
    }
  }

  function render(career) {
    const timeline = document.getElementById("roadmap-timeline");
    const completed = getProgress(career.id).filter(function (index) {
      return Number.isInteger(index) && index >= 0 && index < career.roadmap.length;
    });
    timeline.innerHTML = career.roadmap.map(function (step, index) {
      const isComplete = completed.includes(index);
      return '<div class="timeline-step' + (isComplete ? " complete" : "") + '"><label><input type="checkbox" data-step="' + index + '"' + (isComplete ? " checked" : "") + '><span>' + window.CareerCompass.escapeHtml(step.title) + '</span></label><p>' + window.CareerCompass.escapeHtml(step.detail) + "</p></div>";
    }).join("");
    document.getElementById("roadmap-title").textContent = career.name + " learning roadmap";

    function updateProgress() {
      const count = timeline.querySelectorAll('input[type="checkbox"]:checked').length;
      const percentage = Math.round((count / career.roadmap.length) * 100);
      document.getElementById("roadmap-progress-text").textContent = count + " of " + career.roadmap.length + " complete";
      document.getElementById("roadmap-progress").style.width = percentage + "%";
    }

    timeline.querySelectorAll('input[type="checkbox"]').forEach(function (checkbox) {
      checkbox.addEventListener("change", function () {
        const step = Number(checkbox.dataset.step);
        const next = getProgress(career.id);
        const updated = checkbox.checked
          ? Array.from(new Set(next.concat(step)))
          : next.filter(function (item) { return item !== step; });
        saveProgress(career.id, updated);
        checkbox.closest(".timeline-step").classList.toggle("complete", checkbox.checked);
        updateProgress();
        window.CareerCompass.updateDashboardStats(career);
      });
    });
    updateProgress();
    return { complete: completed.length, total: career.roadmap.length };
  }

  window.CareerCompassRoadmap = { render: render, getProgress: getProgress };
}());

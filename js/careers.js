(function () {
  let scores = {};
  let activeCareerId = null;

  function getCareers() {
    return window.CAREER_COMPASS_DATA.careers;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character];
    });
  }

  function getMatch(career) {
    const highest = Math.max.apply(null, Object.values(scores).concat([0]));
    if (!highest || !scores[career.category]) return 48;
    return Math.round(55 + (scores[career.category] / highest) * 45);
  }

  function getJobUrl(portal, jobRole) {
    const query = encodeURIComponent(jobRole);
    if (portal.name === "Naukri") {
      return portal.url + encodeURIComponent(jobRole.toLowerCase().replace(/\s+/g, "-")) + "-jobs";
    }
    return portal.url + query;
  }

  function jobLinksMarkup(career, compact) {
    const roles = career.jobRoles || [career.name];
    if (compact) {
      const portal = window.CAREER_COMPASS_DATA.jobPortals[0];
      return roles.map(function (jobRole) {
        return '<a class="job-link job-role-link" href="' + getJobUrl(portal, jobRole) + '" target="_blank" rel="noopener noreferrer" aria-label="Search ' + escapeHtml(jobRole) + ' jobs on ' + escapeHtml(portal.name) + '">' + escapeHtml(jobRole) + "</a>";
      }).join("");
    }
    return roles.map(function (jobRole) {
      const links = window.CAREER_COMPASS_DATA.jobPortals.map(function (portal) {
        const iconStyle = portal.name === "LinkedIn" ? "fa-brands" : "fa-solid";
        return '<a class="job-link" href="' + getJobUrl(portal, jobRole) + '" target="_blank" rel="noopener noreferrer" aria-label="Search ' + escapeHtml(jobRole) + ' jobs on ' + escapeHtml(portal.name) + '"><i class="' + iconStyle + " " + escapeHtml(portal.icon) + '"></i>' + escapeHtml(portal.name) + "</a>";
      }).join("");
      return '<div class="job-role-group"><h4>' + escapeHtml(jobRole) + '</h4><div class="job-links">' + links + "</div></div>";
    }).join("");
  }

  function careerCard(career) {
    const traits = career.traits.slice(0, 2).join(" · ");
    const dashboardUrl = "dashboard.html?career=" + encodeURIComponent(career.id);
    return '<article class="career-card"><div class="career-image" style="background-image:url(&quot;' + escapeHtml(career.image) + '&quot;)"><span class="career-match">' + getMatch(career) + '% match</span></div><div class="career-content"><span class="career-domain">' + escapeHtml(career.domain) + '</span><h3>' + escapeHtml(career.name) + '</h3><p>' + escapeHtml(career.description) + '</p><div class="career-meta"><span><i class="fa-solid fa-arrow-trend-up"></i> ' + escapeHtml(career.demand) + '</span><span><i class="fa-solid fa-indian-rupee-sign"></i> ' + escapeHtml(career.salary) + '</span><span><i class="fa-solid fa-face-smile"></i> ' + escapeHtml(traits) + '</span></div><div class="career-actions"><a class="button button-primary" href="' + dashboardUrl + '">Build my plan <i class="fa-solid fa-arrow-right"></i></a></div><div class="career-job-links"><span class="career-job-label">Search specific job titles</span><div class="job-links">' + jobLinksMarkup(career, true) + '</div></div></div></article>';
  }

  function renderResults(nextScores) {
    scores = nextScores;
    const filter = document.getElementById("career-filter");
    const currentFilter = filter.value || "all";
    const domains = Array.from(new Set(getCareers().map(function (career) { return career.domain; })));
    filter.innerHTML = '<option value="all">All domains</option>' + domains.map(function (domain) {
      return '<option value="' + escapeHtml(domain) + '">' + escapeHtml(domain) + "</option>";
    }).join("");
    filter.value = domains.includes(currentFilter) ? currentFilter : "all";
    const ordered = getCareers().slice().sort(function (a, b) { return getMatch(b) - getMatch(a); });
    renderCareerCards(ordered);
  }

  function renderCareerCards(careers) {
    const query = document.getElementById("career-search").value.trim().toLowerCase();
    const domain = document.getElementById("career-filter").value;
    const visible = careers.filter(function (career) {
      const searchable = [career.name, career.domain, career.description].concat(career.jobRoles || [], career.skills, career.traits).join(" ").toLowerCase();
      return (!query || searchable.includes(query)) && (domain === "all" || career.domain === domain);
    });
    document.getElementById("career-results").innerHTML = visible.map(careerCard).join("");
    document.getElementById("career-empty").classList.toggle("hidden", visible.length > 0);
  }

  function selectedCareer() {
    return getCareers().find(function (career) { return career.id === activeCareerId; }) || getCareers()[0];
  }

  function updateDashboardStats(career) {
    const skill = window.CareerCompassSkills.render(career);
    const roadmap = window.CareerCompassRoadmap.getProgress(career.id).filter(function (index) {
      return Number.isInteger(index) && index >= 0 && index < career.roadmap.length;
    });
    const highest = Math.max.apply(null, Object.values(scores).concat([0]));
    const primaryMatch = getMatch(career);
    document.getElementById("dashboard-stats").innerHTML =
      '<div class="dashboard-stat"><span>Career match</span><strong>' + primaryMatch + '%</strong></div>' +
      '<div class="dashboard-stat"><span>Recommended career</span><strong>' + escapeHtml(career.name) + '</strong></div>' +
      '<div class="dashboard-stat"><span>Readiness score</span><strong>' + skill.percentage + '%</strong></div>' +
      '<div class="dashboard-stat"><span>Roadmap progress</span><strong>' + roadmap.length + " / " + career.roadmap.length + "</strong></div>";
    document.getElementById("dashboard-career-summary").textContent = "Your current focus: " + career.name + ". Keep exploring and make this plan your own.";
  }

  function renderDashboard(career) {
    activeCareerId = career.id;
    window.CareerCompassSkills.render(career);
    window.CareerCompassRoadmap.render(career);
    document.getElementById("learning-resources").innerHTML = career.resources.map(function (name) {
      const resource = window.CAREER_COMPASS_DATA.resources[name];
      return '<a class="resource-link" href="' + escapeHtml(resource.url) + '" target="_blank" rel="noopener noreferrer"><span><i class="fa-solid ' + escapeHtml(resource.icon) + '"></i>' + escapeHtml(name) + "</span><i class=\"fa-solid fa-arrow-up-right-from-square\"></i></a>";
    }).join("");
    document.getElementById("dashboard-job-links").innerHTML = jobLinksMarkup(career, false);
    if (window.CareerCompassTasteTest) window.CareerCompassTasteTest.render(career);
    updateDashboardStats(career);
  }

  function selectCareer(careerId) {
    const career = getCareers().find(function (item) { return item.id === careerId; });
    if (!career) {
      window.CareerCompass.showToast("That career could not be found. Please choose another.");
      return;
    }
    window.location.href = "dashboard.html?career=" + encodeURIComponent(career.id);
  }

  function setScores(nextScores) {
    scores = nextScores;
  }

  function setSelectedCareer(careerId) {
    if (getCareers().some(function (career) { return career.id === careerId; })) activeCareerId = careerId;
  }

  document.addEventListener("DOMContentLoaded", function () {
    const search = document.getElementById("career-search");
    const filter = document.getElementById("career-filter");
    if (search && filter) {
      search.addEventListener("input", function () {
        renderCareerCards(getCareers().slice().sort(function (a, b) { return getMatch(b) - getMatch(a); }));
      });
      filter.addEventListener("change", function () {
        renderCareerCards(getCareers().slice().sort(function (a, b) { return getMatch(b) - getMatch(a); }));
      });
    }
  });

  window.CareerCompass = Object.assign(window.CareerCompass || {}, {
    escapeHtml: escapeHtml,
    getMatch: getMatch,
    getJobUrl: getJobUrl,
    jobLinksMarkup: jobLinksMarkup,
    renderResults: renderResults,
    renderDashboard: renderDashboard,
    selectCareer: selectCareer,
    selectedCareer: selectedCareer,
    setScores: setScores,
    setSelectedCareer: setSelectedCareer,
    updateDashboardStats: updateDashboardStats,
    showToast: function (message) {
      const toast = document.getElementById("toast");
      toast.textContent = message;
      toast.classList.add("show");
      window.clearTimeout(window.CareerCompass.toastTimer);
      window.CareerCompass.toastTimer = window.setTimeout(function () { toast.classList.remove("show"); }, 3200);
    }
  });
}());

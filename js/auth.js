(function () {
  const accountsKey = "careercompass.demoAccounts";
  const sessionKey = "careercompass.demoSession";
  const iterations = 120000;

  function readAccounts() {
    const stored = localStorage.getItem(accountsKey);
    if (!stored) return [];
    const accounts = JSON.parse(stored);
    if (!Array.isArray(accounts)) throw new Error("The saved demo account data is invalid.");
    return accounts;
  }

  function readSession() {
    try {
      const session = JSON.parse(sessionStorage.getItem(sessionKey) || "null");
      return session && typeof session.email === "string" && typeof session.name === "string" ? session : null;
    } catch (error) {
      console.error("Unable to read the browser demo session.", error);
      return null;
    }
  }

  function requestedDestination() {
    const next = new URLSearchParams(window.location.search).get("next");
    if (!next) return null;
    try {
      const destination = new URL(next, window.location.href);
      const page = destination.pathname.split("/").pop();
      if (destination.origin === window.location.origin && ["quiz.html", "results.html", "dashboard.html"].includes(page)) {
        return destination.pathname + destination.search + destination.hash;
      }
    } catch (error) {
      console.error("Unable to read the requested CareerCompass page.", error);
    }
    return null;
  }

  function protectCareerPages() {
    const page = window.location.pathname.split("/").pop();
    if (!["quiz.html", "results.html", "dashboard.html"].includes(page) || readSession()) return;
    const destination = window.location.pathname + window.location.search + window.location.hash;
    window.location.replace("login.html?next=" + encodeURIComponent(destination));
  }

  function bytesToHex(bytes) {
    return Array.from(new Uint8Array(bytes)).map(function (byte) {
      return byte.toString(16).padStart(2, "0");
    }).join("");
  }

  function hexToBytes(hex) {
    if (!/^(?:[0-9a-f]{2})+$/i.test(hex)) throw new Error("The saved demo account data is invalid.");
    const bytes = new Uint8Array(hex.length / 2);
    for (let index = 0; index < bytes.length; index += 1) {
      bytes[index] = parseInt(hex.slice(index * 2, index * 2 + 2), 16);
    }
    return bytes;
  }

  async function hashPassword(password, salt) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error("Password hashing is unavailable here. Open the site on localhost or a secure connection to use the demo account.");
    }
    const key = await window.crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    return window.crypto.subtle.deriveBits({
      name: "PBKDF2",
      salt: salt,
      iterations: iterations,
      hash: "SHA-256"
    }, key, 256);
  }

  async function createPasswordRecord(password) {
    const salt = window.crypto.getRandomValues(new Uint8Array(16));
    const hash = await hashPassword(password, salt);
    return { salt: bytesToHex(salt), passwordHash: bytesToHex(hash) };
  }

  function setMessage(element, message, isError) {
    element.textContent = message;
    element.classList.toggle("error", Boolean(isError));
    element.classList.toggle("success", !isError && Boolean(message));
  }

  function updateAccountLink(session) {
    document.querySelectorAll(".account-link").forEach(function (link) {
      link.textContent = session ? "Account: " + session.name : "Log in";
      link.href = "login.html";
      link.setAttribute("aria-label", session ? "Demo account for " + session.name : "Log in or create a demo account");
    });
  }

  function setupMobileMenu() {
    const button = document.getElementById("menu-toggle");
    const menu = document.getElementById("main-nav");
    if (!button || !menu) return;
    button.addEventListener("click", function () {
      const isOpen = menu.classList.toggle("open");
      button.setAttribute("aria-expanded", String(isOpen));
      button.innerHTML = isOpen ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
    });
  }

  function redirectAfterLogin() {
    const destination = requestedDestination();
    if (destination) {
      window.location.href = destination;
      return;
    }
    const hasResults = Boolean(localStorage.getItem("careercompass.results"));
    window.location.href = hasResults ? "results.html" : "index.html";
  }

  function setupLogin() {
    const form = document.getElementById("login-form");
    if (!form) return;
    const session = readSession();
    const formView = document.getElementById("login-form-view");
    const signedInView = document.getElementById("signed-in-view");
    if (session) {
      formView.classList.add("hidden");
      signedInView.classList.remove("hidden");
      document.getElementById("signed-in-name").textContent = "Welcome, " + session.name;
      document.getElementById("signed-in-email").textContent = session.email;
      document.getElementById("logout-button").addEventListener("click", function () {
        sessionStorage.removeItem(sessionKey);
        window.location.reload();
      });
      return;
    }
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      const message = document.getElementById("login-message");
      if (!form.reportValidity()) return;
      const email = form.elements.email.value.trim().toLowerCase();
      const password = form.elements.password.value;
      setMessage(message, "", false);
      try {
        const account = readAccounts().find(function (item) { return item.email === email; });
        if (!account) {
          setMessage(message, "No demo account was found for that email. Create an account first.", true);
          return;
        }
        const calculatedHash = bytesToHex(await hashPassword(password, hexToBytes(account.salt)));
        if (calculatedHash !== account.passwordHash) {
          setMessage(message, "That email and password do not match.", true);
          return;
        }
        sessionStorage.setItem(sessionKey, JSON.stringify({ name: account.name, email: account.email }));
        redirectAfterLogin();
      } catch (error) {
        console.error("Unable to log in to the browser demo account.", error);
        setMessage(message, error.message || "Could not log in to the demo account. Try again.", true);
      }
    });
  }

  function setupSignup() {
    const form = document.getElementById("signup-form");
    if (!form) return;
    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      const message = document.getElementById("signup-message");
      const name = form.elements.name.value.trim();
      const email = form.elements.email.value.trim().toLowerCase();
      const password = form.elements.password.value;
      const confirmation = form.elements.confirm.value;
      setMessage(message, "", false);
      if (!form.reportValidity()) return;
      if (name.length < 2) {
        setMessage(message, "Enter a name with at least 2 characters.", true);
        return;
      }
      if (password.length < 8) {
        setMessage(message, "Use at least 8 characters for the demo password.", true);
        return;
      }
      if (password !== confirmation) {
        setMessage(message, "The passwords do not match.", true);
        return;
      }
      if (!document.getElementById("demo-consent").checked) {
        setMessage(message, "Confirm that you understand this is a browser-only demo.", true);
        return;
      }
      try {
        const accounts = readAccounts();
        if (accounts.some(function (account) { return account.email === email; })) {
          setMessage(message, "A demo account already exists for this email. Log in instead.", true);
          return;
        }
        const passwordRecord = await createPasswordRecord(password);
        accounts.push({ name: name, email: email, salt: passwordRecord.salt, passwordHash: passwordRecord.passwordHash });
        localStorage.setItem(accountsKey, JSON.stringify(accounts));
        sessionStorage.setItem(sessionKey, JSON.stringify({ name: name, email: email }));
        redirectAfterLogin();
      } catch (error) {
        console.error("Unable to create a browser demo account.", error);
        setMessage(message, error.message || "Could not create a demo account. Try again.", true);
      }
    });
  }

  protectCareerPages();

  document.addEventListener("DOMContentLoaded", function () {
    updateAccountLink(readSession());
    setupMobileMenu();
    setupLogin();
    setupSignup();
    const destination = requestedDestination();
    if (destination) {
      document.querySelectorAll('a[href="signup.html"], a[href="login.html"]').forEach(function (link) {
        link.href += "?next=" + encodeURIComponent(destination);
      });
    }
  });
}());

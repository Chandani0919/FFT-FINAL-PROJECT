# 🧭 CareerCompass

CareerCompass helps students and freshers find a career direction. Answer a short interest quiz, explore matching careers, check your skill gaps, follow a learning roadmap, and jump straight to relevant job searches.

Built entirely with **HTML, CSS and vanilla JavaScript**. There is no backend or framework, and all data stays in your browser.

## ✨ Features

- **Career quiz:** 10 questions on interests and strengths, with progress saved so you can resume later
- **Career matches:** results ranked by match percentage, with search and domain filter
- **Career dashboard:** a personalised view for each career
  - **Skill check-in:** tick the skills you already have and see your readiness score
  - **Learning roadmap:** a step-by-step plan with checkable progress
  - **Career taster:** a short scenario-based reflection to try out the type of work
  - **Learning resources:** curated links to build your next skill
  - **Job search links:** role-specific searches on job portals such as Naukri and LinkedIn
- **Download report:** export your career summary as a `.txt` file
- **Demo login / signup:** browser-only accounts (see the note below)
- **Dark mode** and a fully **responsive** layout
- **Accessible:** ARIA labels, keyboard-friendly controls, reduced-motion support

## 🛠️ Tech Stack

| Area | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 (custom properties, Grid, Flexbox) |
| Logic | Vanilla JavaScript (ES6) |
| Storage | `localStorage` / `sessionStorage` |
| Security (demo) | Web Crypto API (PBKDF2-SHA256) for password hashing |
| Icons and fonts | Font Awesome, Google Fonts (DM Sans, Manrope) |

## 📁 Project Structure

```
careercompass/
├── index.html
├── quiz.html
├── results.html
├── dashboard.html
├── login.html
├── signup.html
├── css/
│   ├── style.css        # shared styles and theme variables
│   ├── home.css
│   ├── quiz.css
│   ├── results.css
│   ├── dashboard.css
│   └── auth.css
└── js/
    ├── data.js          # careers, questions, roadmaps, resources
    ├── quiz.js          # quiz flow, scoring, theme, report download
    ├── careers.js       # results and dashboard rendering
    ├── skillgap.js      # skill check-in and readiness score
    ├── roadmap.js       # roadmap progress tracking
    ├── taste-test.js    # career taster scenarios
    └── auth.js          # demo login/signup and page protection
```

## 🚀 Run Locally

```bash
git clone https://github.com/Chandani0919/careercompass.git
cd careercompass
```

Serve the folder with a local server (the demo login needs `localhost` or HTTPS for the Web Crypto API):

```bash
# Python
python -m http.server 8000

# or Node
npx serve .
```

Then open **http://localhost:8000**. In VS Code you can also use the **Live Server** extension.

## 🌐 Deployment

Deployed as a static site (for example on **Render** or **GitHub Pages**):

- **Build command:** *(leave blank)*
- **Publish directory:** `.`

## 🔐 Important Note on Accounts

Login and signup are a **browser-only demo**. Accounts and results are stored in `localStorage` on your device, do not sync across devices, and are **not secure authentication**. Do not use a real or reused password.

## 📌 Disclaimer

Career suggestions are for exploration, not a formal assessment. Salary figures are illustrative estimates and vary by location, experience and employer.

## 🔮 Future Improvements

- Backend with real authentication and a database
- More career fields and a larger question bank
- Downloadable PDF report
- Progress sync across devices

## 👩‍💻 Author

**Chandani Maurya D**
GitHub: [@Chandani0919](https://github.com/Chandani0919)
LinkedIn: [Chandani Maurya](https://www.linkedin.com/in/chandani-maurya-927bab280)

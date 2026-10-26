window.CAREER_COMPASS_DATA = {
  questions: [
    { text: "Which kind of challenge sounds most satisfying?", options: [
      { text: "Building something useful with code", category: "technology" },
      { text: "Finding patterns in information", category: "data" },
      { text: "Helping someone feel healthier", category: "healthcare" },
      { text: "Making an idea clear and appealing", category: "design" }
    ] },
    { text: "Which school subject do you most enjoy?", options: [
      { text: "Maths, computing, or science", category: "technology" },
      { text: "Biology or health science", category: "healthcare" },
      { text: "Art, media, or communication", category: "design" },
      { text: "Business, economics, or social studies", category: "business" }
    ] },
    { text: "When working with others, what role comes naturally?", options: [
      { text: "I organize the plan and keep us on track", category: "business" },
      { text: "I listen carefully and help people feel supported", category: "education" },
      { text: "I spot details and figure out how things work", category: "technology" },
      { text: "I bring fresh ideas and a creative perspective", category: "design" }
    ] },
    { text: "What would you most like to learn more about?", options: [
      { text: "How artificial intelligence can solve problems", category: "data" },
      { text: "How the body works and how to care for people", category: "healthcare" },
      { text: "How people discover and choose products", category: "marketing" },
      { text: "How to protect computers and online information", category: "security" }
    ] },
    { text: "Which project would you choose for a free afternoon?", options: [
      { text: "Make a website or small app", category: "technology" },
      { text: "Create a poster, video, or visual story", category: "design" },
      { text: "Research a question and share what I find", category: "data" },
      { text: "Help someone learn a skill I know", category: "education" }
    ] },
    { text: "What kind of impact would feel meaningful?", options: [
      { text: "Making everyday tasks easier with technology", category: "technology" },
      { text: "Helping people stay well or recover", category: "healthcare" },
      { text: "Helping a team make smarter decisions", category: "business" },
      { text: "Sharing a message that inspires action", category: "marketing" }
    ] },
    { text: "How do you usually approach a tricky problem?", options: [
      { text: "Break it into logical steps and test ideas", category: "technology" },
      { text: "Ask questions and look for useful evidence", category: "data" },
      { text: "Talk it through and understand people involved", category: "education" },
      { text: "Try a few creative approaches and see what works", category: "design" }
    ] },
    { text: "Which work setting sounds most appealing?", options: [
      { text: "A team creating digital products", category: "technology" },
      { text: "A clinic, hospital, or community health center", category: "healthcare" },
      { text: "A classroom or learning community", category: "education" },
      { text: "A company growing a brand or business", category: "business" }
    ] },
    { text: "Which strength would you most like to use every day?", options: [
      { text: "Curiosity about numbers and patterns", category: "data" },
      { text: "Patience, empathy, and careful attention", category: "healthcare" },
      { text: "Clear communication and creative thinking", category: "marketing" },
      { text: "Precision and a strong sense of responsibility", category: "security" }
    ] },
    { text: "What sounds most like a future you would enjoy?", options: [
      { text: "Designing and building tools people rely on", category: "technology" },
      { text: "Turning complex information into helpful insights", category: "data" },
      { text: "Guiding, teaching, or caring for others", category: "education" },
      { text: "Bringing people and a great idea together", category: "marketing" }
    ] }
  ],
  careers: [
    {
      id: "software-developer", name: "Software Developer", domain: "Technology", category: "technology",
      jobRoles: ["Frontend Developer", "Backend Developer", "Full Stack Developer"],
      description: "Design, build, and maintain the applications and systems people use every day.",
      skills: ["HTML", "CSS", "JavaScript", "Problem solving", "Git & GitHub", "React"],
      salary: "₹4–12 LPA (India, early-career estimate)", demand: "Strong demand", traits: ["Curious", "Logical", "Persistent"],
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
      roadmap: [
        { title: "Learn HTML", detail: "Understand page structure, semantic elements, and accessible markup." },
        { title: "Learn CSS", detail: "Practice layouts, responsive design, and visual styling." },
        { title: "Learn JavaScript", detail: "Build confidence with variables, functions, and interactive web pages." },
        { title: "Learn Git & GitHub", detail: "Track your changes and learn the basics of collaborative coding." },
        { title: "Build projects", detail: "Create small, useful projects that put your skills into practice." },
        { title: "Learn React", detail: "Explore a popular way to build component-based user interfaces." },
        { title: "Create a portfolio", detail: "Share your best work, what you learned, and how to contact you." },
        { title: "Prepare and apply", detail: "Practice interviews and look for entry-level roles or internships." }
      ],
      resources: ["freeCodeCamp", "Coursera", "Udemy"]
    },
    {
      id: "data-analyst", name: "Data Analyst", domain: "Data & Analytics", category: "data",
      jobRoles: ["Junior Data Analyst", "Business Intelligence Analyst", "Reporting Analyst"],
      description: "Turn raw information into clear insights that help people make better decisions.",
      skills: ["Excel", "SQL", "Statistics", "Data visualization", "Python", "Communication"],
      salary: "₹4–10 LPA (India, early-career estimate)", demand: "Growing demand", traits: ["Analytical", "Curious", "Detail-oriented"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      roadmap: [
        { title: "Build spreadsheet skills", detail: "Practice formulas, sorting, filtering, and pivot tables in Excel or Sheets." },
        { title: "Learn data fundamentals", detail: "Get comfortable with data types, quality, and descriptive statistics." },
        { title: "Learn SQL", detail: "Query, filter, and combine data from relational databases." },
        { title: "Practice data visualization", detail: "Create useful charts and dashboards with a tool such as Tableau or Power BI." },
        { title: "Explore Python", detail: "Use pandas to clean, analyze, and explore datasets." },
        { title: "Complete a case study", detail: "Answer a real question using a public dataset and explain your approach." },
        { title: "Create a portfolio", detail: "Publish a few clear project write-ups with your findings and visualizations." },
        { title: "Prepare and apply", detail: "Practice explaining insights and apply for internships or junior roles." }
      ],
      resources: ["Coursera", "Khan Academy", "edX"]
    },
    {
      id: "ui-ux-designer", name: "UI/UX Designer", domain: "Design", category: "design",
      jobRoles: ["UX Designer", "UI Designer", "UX Researcher"],
      description: "Make digital products easier and more enjoyable through thoughtful research and design.",
      skills: ["Visual design", "Figma", "User research", "Wireframing", "Prototyping", "Communication"],
      salary: "₹4–12 LPA (India, early-career estimate)", demand: "Steady demand", traits: ["Empathetic", "Creative", "Observant"],
      image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=80",
      roadmap: [
        { title: "Learn design fundamentals", detail: "Explore color, typography, layout, hierarchy, and accessibility." },
        { title: "Practice with Figma", detail: "Learn frames, components, auto layout, and prototyping basics." },
        { title: "Understand user research", detail: "Practice listening to users and identifying needs without assumptions." },
        { title: "Sketch and wireframe", detail: "Turn a user need into a simple, testable flow." },
        { title: "Build an interactive prototype", detail: "Connect screens and try your ideas with a few people." },
        { title: "Learn inclusive design", detail: "Check contrast, keyboard access, readable content, and diverse needs." },
        { title: "Write case studies", detail: "Show your process, decisions, feedback, and what you would improve." },
        { title: "Share your portfolio", detail: "Ask for feedback and look for internships or junior design roles." }
      ],
      resources: ["Coursera", "Udemy", "edX"]
    },
    {
      id: "doctor", name: "Doctor", domain: "Healthcare", category: "healthcare",
      jobRoles: ["Resident Doctor", "Medical Officer", "General Physician"],
      description: "Assess health concerns, support patients, and work with teams to improve wellbeing.",
      skills: ["Biology", "Patient communication", "Critical thinking", "Empathy", "Attention to detail", "Teamwork"],
      salary: "Varies widely by specialty and location", demand: "Essential field", traits: ["Empathetic", "Resilient", "Responsible"],
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80",
      roadmap: [
        { title: "Explore health sciences", detail: "Build a strong foundation in biology, chemistry, and human health." },
        { title: "Learn about medical careers", detail: "Talk with health professionals and explore different specialties." },
        { title: "Check local entry requirements", detail: "Review accredited medical school and entrance exam requirements in your region." },
        { title: "Prepare for entrance exams", detail: "Create a realistic study plan for the exams required where you live." },
        { title: "Complete medical education", detail: "Follow the accredited degree and clinical training pathway in your country." },
        { title: "Gain supervised experience", detail: "Complete required clinical placements, internship, or residency training." },
        { title: "Meet licensing requirements", detail: "Verify registration, exams, and professional standards with your local regulator." },
        { title: "Continue learning", detail: "Keep skills current through mentorship and ongoing professional development." }
      ],
      resources: ["Khan Academy", "Coursera", "edX"]
    },
    {
      id: "teacher", name: "Teacher", domain: "Education", category: "education",
      jobRoles: ["Primary School Teacher", "Secondary School Teacher", "Private Tutor"],
      description: "Help learners build knowledge, confidence, and skills in a supportive environment.",
      skills: ["Communication", "Subject knowledge", "Lesson planning", "Empathy", "Organization", "Public speaking"],
      salary: "Varies by school, location, and experience", demand: "Community essential", traits: ["Patient", "Encouraging", "Adaptable"],
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
      roadmap: [
        { title: "Explore subjects you enjoy", detail: "Identify topics you would enjoy helping other people understand." },
        { title: "Practice explaining ideas", detail: "Try tutoring, peer support, or making a short lesson for a friend." },
        { title: "Learn about learners", detail: "Explore inclusive teaching, child development, and different learning needs." },
        { title: "Check local qualifications", detail: "Requirements vary; review your regional teacher education and certification rules." },
        { title: "Study your chosen subject", detail: "Build the subject knowledge required for your preferred teaching level." },
        { title: "Complete supervised practice", detail: "Gain classroom experience through an accredited training pathway." },
        { title: "Build a teaching portfolio", detail: "Collect lesson plans, reflections, and examples of learning activities." },
        { title: "Apply and keep growing", detail: "Seek a supportive school community and continue professional learning." }
      ],
      resources: ["Khan Academy", "Coursera", "edX"]
    },
    {
      id: "cybersecurity-analyst", name: "Cybersecurity Analyst", domain: "Cybersecurity", category: "security",
      jobRoles: ["SOC Analyst", "Information Security Analyst", "Security Operations Analyst"],
      description: "Help protect systems and information by spotting risks and responding to threats.",
      skills: ["Networking", "Linux", "Security fundamentals", "Problem solving", "Python", "Communication"],
      salary: "₹5–14 LPA (India, early-career estimate)", demand: "Growing demand", traits: ["Vigilant", "Analytical", "Ethical"],
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
      roadmap: [
        { title: "Learn computer fundamentals", detail: "Understand operating systems, hardware, and how computers communicate." },
        { title: "Study networking basics", detail: "Explore IP addresses, DNS, HTTP, and common network concepts." },
        { title: "Practice Linux and scripting", detail: "Get comfortable with command-line tools and basic Python." },
        { title: "Learn security foundations", detail: "Study authentication, access control, encryption, and common risks." },
        { title: "Use safe practice labs", detail: "Practice only in authorized learning environments and capture what you learn." },
        { title: "Explore incident response", detail: "Learn how teams detect, document, and respond to security events." },
        { title: "Build a learning portfolio", detail: "Share lab notes, defensive projects, and relevant certifications." },
        { title: "Prepare and apply", detail: "Look for internships, junior analyst roles, and mentorship opportunities." }
      ],
      resources: ["Coursera", "edX", "Udemy"]
    },
    {
      id: "ai-engineer", name: "AI Engineer", domain: "Data & AI", category: "data",
      jobRoles: ["Machine Learning Engineer", "AI Engineer", "Junior Data Scientist"],
      description: "Create and improve software that uses data and machine learning to solve problems.",
      skills: ["Python", "Statistics", "Machine learning", "Data handling", "Problem solving", "Ethics"],
      salary: "₹6–18 LPA (India, early-career estimate)", demand: "Growing demand", traits: ["Experimental", "Mathematical", "Curious"],
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
      roadmap: [
        { title: "Learn Python", detail: "Practice programming basics, functions, and working with libraries." },
        { title: "Build math foundations", detail: "Review algebra, probability, statistics, and linear algebra concepts." },
        { title: "Work with data", detail: "Learn to collect, clean, explore, and visualize datasets responsibly." },
        { title: "Study machine learning", detail: "Understand training, evaluation, overfitting, and core model types." },
        { title: "Explore an ML library", detail: "Try a beginner-friendly project with scikit-learn or a similar tool." },
        { title: "Learn AI responsibility", detail: "Consider privacy, bias, reliability, and human oversight in AI systems." },
        { title: "Build a focused project", detail: "Solve a small problem, document limitations, and explain your choices." },
        { title: "Share your work and apply", detail: "Publish your project and look for internships or junior opportunities." }
      ],
      resources: ["Coursera", "Khan Academy", "edX"]
    },
    {
      id: "digital-marketer", name: "Digital Marketer", domain: "Marketing", category: "marketing",
      jobRoles: ["SEO Specialist", "Social Media Executive", "Content Marketing Executive"],
      description: "Help organizations connect with people through useful content and digital channels.",
      skills: ["Writing", "Social media", "Analytics", "SEO", "Creativity", "Communication"],
      salary: "₹3–9 LPA (India, early-career estimate)", demand: "Steady demand", traits: ["Creative", "Communicative", "Adaptable"],
      image: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=800&q=80",
      roadmap: [
        { title: "Learn marketing basics", detail: "Explore audiences, positioning, customer needs, and marketing goals." },
        { title: "Practice clear writing", detail: "Create concise content for different audiences and formats." },
        { title: "Explore social channels", detail: "Learn how organizations plan and evaluate social media content." },
        { title: "Learn SEO fundamentals", detail: "Understand search intent, useful content, and basic on-page SEO." },
        { title: "Build analytics skills", detail: "Use metrics to understand what content helps people take action." },
        { title: "Plan a small campaign", detail: "Set an objective, choose channels, and measure results responsibly." },
        { title: "Create a portfolio", detail: "Show writing samples, campaign ideas, and the results you can share." },
        { title: "Find an entry point", detail: "Look for internships, volunteer projects, or junior marketing roles." }
      ],
      resources: ["Coursera", "Udemy", "HubSpot Academy"]
    },
    {
      id: "business-analyst", name: "Business Analyst", domain: "Business", category: "business",
      jobRoles: ["Junior Business Analyst", "Business Systems Analyst", "Process Analyst"],
      description: "Connect people, processes, and information to help organizations solve the right problems.",
      skills: ["Communication", "Excel", "Critical thinking", "Data analysis", "Documentation", "Teamwork"],
      salary: "₹4–11 LPA (India, early-career estimate)", demand: "Steady demand", traits: ["Organized", "Collaborative", "Analytical"],
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=80",
      roadmap: [
        { title: "Explore how organizations work", detail: "Learn about customers, teams, processes, and business goals." },
        { title: "Build communication skills", detail: "Practice asking clear questions and summarizing what you hear." },
        { title: "Learn spreadsheet analysis", detail: "Use spreadsheets to organize information and spot useful patterns." },
        { title: "Practice process mapping", detail: "Visualize how work happens and identify areas to investigate." },
        { title: "Learn requirements basics", detail: "Turn stakeholder needs into clear, testable requirements." },
        { title: "Try a case study", detail: "Analyze a small business problem and recommend a practical next step." },
        { title: "Build a project portfolio", detail: "Share your analysis, assumptions, and recommendations clearly." },
        { title: "Prepare and apply", detail: "Practice case discussions and explore internships or junior roles." }
      ],
      resources: ["Coursera", "Udemy", "edX"]
    }
  ],
  careerChallenges: {
    "software-developer": {
      title: "A feature breaks before a demo",
      situation: "A change that worked yesterday now causes an error. The team is due to show the feature soon. What would you do first?",
      choices: [
        { label: "Reproduce the issue and narrow down what changed.", feedback: "You chose a classic debugging approach: observe the problem, form a small hypothesis, and test it. Developers use this kind of patient investigation every day.", strength: "Systematic problem-solving" },
        { label: "Ask a teammate to pair with you and compare notes.", feedback: "Good software work is collaborative. Explaining the symptoms out loud can reveal a clue, and pairing brings another perspective to the problem.", strength: "Collaboration and communication" },
        { label: "Check the impact, then agree a safe fallback for the demo.", feedback: "Developers balance technical fixes with user impact. A clear fallback can protect the experience while the team investigates the root cause.", strength: "Practical judgment" }
      ]
    },
    "data-analyst": {
      title: "Two metrics tell different stories",
      situation: "A weekly report shows more visitors but fewer completed sign-ups. Your manager asks what changed. What would you do next?",
      choices: [
        { label: "Check whether the tracking or data collection changed.", feedback: "Before interpreting a trend, analysts validate the measurement. A tracking issue can look like a business change when it is really a data-quality problem.", strength: "Attention to data quality" },
        { label: "Break the numbers down by source and device.", feedback: "Segmenting the data can uncover patterns hidden in an overall average. You are looking for a useful explanation, not just a headline number.", strength: "Analytical curiosity" },
        { label: "Show both trends and ask what decision the report should support.", feedback: "Great analysis connects evidence to a decision. Communicating the tension clearly helps a team investigate the right question.", strength: "Clear communication" }
      ]
    },
    "ui-ux-designer": {
      title: "People abandon a confusing screen",
      situation: "In a usability session, someone pauses on a sign-up screen and says they are not sure what to do next. What is your next move?",
      choices: [
        { label: "Ask them to talk through what they expected to happen.", feedback: "Listening before proposing a fix helps designers understand the real need instead of guessing. That is a core user-research habit.", strength: "Empathy and research" },
        { label: "Sketch a simpler version and test it with another person.", feedback: "A quick prototype makes an idea testable. Designers learn by iterating, not by waiting for a perfect first draft.", strength: "Experimentation" },
        { label: "Check whether the instructions and next action are easy to spot.", feedback: "Visual hierarchy and plain language help people move through an interface. You focused on a practical design detail that can remove friction.", strength: "Interaction design" }
      ]
    },
    doctor: {
      title: "A patient feels overwhelmed",
      situation: "During a supervised clinic visit, a patient seems unsure about the next step in their care. What is the most helpful first response?",
      choices: [
        { label: "Listen, acknowledge their concern, and ask what feels unclear.", feedback: "Care starts with understanding the person. Listening and checking what they need is an important part of patient-centred communication.", strength: "Empathy and communication" },
        { label: "Ask the supervising clinician how to explain the plan clearly.", feedback: "Healthcare is team-based. Seeking guidance from the responsible clinician keeps explanations accurate and appropriate.", strength: "Teamwork and responsibility" },
        { label: "Use simple language, then check what they understood.", feedback: "Clear communication matters. Inviting someone to explain the next step in their own words can reveal where more support is needed.", strength: "Clarity and careful listening" }
      ]
    },
    teacher: {
      title: "A learner is stuck on a topic",
      situation: "A student has tried the same type of maths problem several times and is losing confidence. What would you try?",
      choices: [
        { label: "Ask them to show how they are thinking about the problem.", feedback: "Understanding a learner's reasoning helps a teacher find the exact point of confusion, rather than simply repeating the same explanation.", strength: "Listening and diagnosis" },
        { label: "Use a visual example or a real-world analogy.", feedback: "Trying a different explanation can make an abstract idea feel concrete. Adaptability is a valuable teaching skill.", strength: "Creative explanation" },
        { label: "Break the task into a smaller step they can succeed at.", feedback: "Small, achievable steps can rebuild confidence and make progress visible. You are thinking about both learning and motivation.", strength: "Patience and encouragement" }
      ]
    },
    "cybersecurity-analyst": {
      title: "An unusual sign-in alert appears",
      situation: "A monitoring tool flags an unfamiliar sign-in pattern. You are on a training team with a clear incident process. What do you do first?",
      choices: [
        { label: "Record the alert details and follow the response checklist.", feedback: "Careful documentation and established procedures help security teams respond consistently and preserve useful evidence.", strength: "Discipline and attention to detail" },
        { label: "Check related logs for context within your authorized access.", feedback: "Analysts correlate signals to understand whether an alert is isolated or part of a pattern, while staying within their access and process.", strength: "Investigation and ethics" },
        { label: "Notify the appropriate teammate and share what you observed.", feedback: "Timely, precise communication helps the response team coordinate. Security work is collaborative, especially when an alert may affect others.", strength: "Communication and teamwork" }
      ]
    },
    "ai-engineer": {
      title: "A model works well for some cases",
      situation: "A prototype gives useful results overall, but a review shows it is less reliable for one group of examples. What would you do next?",
      choices: [
        { label: "Investigate the data and evaluation across those examples.", feedback: "Looking for gaps in data coverage and evaluation helps reveal why performance differs. Responsible AI work starts with measuring limitations.", strength: "Evidence-led investigation" },
        { label: "Document the limitation and involve affected stakeholders.", feedback: "Making limitations visible is essential when model outputs may influence people. Good engineering includes clear communication and human context.", strength: "Responsible communication" },
        { label: "Try a change, then compare results across all groups.", feedback: "Testing changes against a broad evaluation set helps avoid improving one result while creating another problem. You chose an iterative approach.", strength: "Experimentation and rigor" }
      ]
    },
    "digital-marketer": {
      title: "A campaign gets clicks but few sign-ups",
      situation: "A post attracts plenty of attention, but few people complete the next step. Your team asks how to improve the campaign. What do you explore?",
      choices: [
        { label: "Check whether the message and landing page match.", feedback: "A smooth journey matters from first impression to next step. You are considering the whole experience, not just the post.", strength: "Audience-focused thinking" },
        { label: "Review the audience and channel data before changing copy.", feedback: "Useful marketing decisions start with understanding who responded and where. You are using evidence instead of guessing.", strength: "Data-informed creativity" },
        { label: "Test one clear message change and compare outcomes.", feedback: "A focused experiment can show whether a change helps. Good marketers learn from results and keep the audience in mind.", strength: "Creative experimentation" }
      ]
    },
    "business-analyst": {
      title: "Teams want different things",
      situation: "Two teams describe different priorities for a new process. Before anyone builds a solution, what would you do?",
      choices: [
        { label: "Ask each team what outcome matters most and why.", feedback: "Clarifying goals helps uncover the needs behind each request. Business analysts translate perspectives into a shared problem.", strength: "Listening and facilitation" },
        { label: "Map the current process and where each team gets blocked.", feedback: "A process map can make assumptions and bottlenecks visible. It gives everyone something concrete to discuss.", strength: "Structured analysis" },
        { label: "Write down the options, trade-offs, and open questions.", feedback: "Clear documentation helps teams compare choices and make decisions transparently, especially when priorities differ.", strength: "Communication and organization" }
      ]
    }
  },
  resources: {
    "Coursera": { url: "https://www.coursera.org/", icon: "fa-graduation-cap" },
    "Udemy": { url: "https://www.udemy.com/", icon: "fa-laptop" },
    "freeCodeCamp": { url: "https://www.freecodecamp.org/", icon: "fa-code" },
    "Khan Academy": { url: "https://www.khanacademy.org/", icon: "fa-book-open" },
    "edX": { url: "https://www.edx.org/", icon: "fa-university" },
    "HubSpot Academy": { url: "https://academy.hubspot.com/", icon: "fa-bullhorn" }
  },
  jobPortals: [
    { name: "LinkedIn", url: "https://www.linkedin.com/jobs/search/?keywords=", icon: "fa-linkedin" },
    { name: "Indeed", url: "https://in.indeed.com/jobs?q=", icon: "fa-magnifying-glass" },
    { name: "Naukri", url: "https://www.naukri.com/", icon: "fa-briefcase" },
    { name: "Glassdoor", url: "https://www.glassdoor.com/Job/jobs.htm?sc.keyword=", icon: "fa-building" }
  ]
};

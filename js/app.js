const CONTENT = window.AGENTIC_CONTENT;
const STORAGE_KEY = "agentic_ai_systems_lab_v0_4_state";

const state = loadState();
let currentView = "home";
let currentPath = "all";
let currentTopicId = state.lastTopic || CONTENT.topics[0].id;
let currentTab = "overview";
let simScenarioId = CONTENT.simulator.scenarios[0].id;
let simStep = 0;
let activeSlideIndex = 0;
let activeSlides = [];

function loadState() {
  const fallback = { completed: {}, bookmarks: {}, notes: {}, quiz: {}, labs: {}, lastTopic: null, theme: "dark", simulatorRuns: 0 };
  try { return { ...fallback, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") }; } catch { return fallback; }
}
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function $(id) { return document.getElementById(id); }
function topicById(id) { return CONTENT.topics.find(t => t.id === id) || CONTENT.topics[0]; }
function pct(num, den) { return den ? Math.round((num / den) * 100) : 0; }
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>'"]/g, s => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[s]));
}
function downloadText(filename, text, type = "text/plain") {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function init() {
  document.documentElement.dataset.theme = state.theme || "dark";
  bindChrome();
  renderAll();
  navigate("home");
}

function bindChrome() {
  document.querySelectorAll("[data-view]").forEach(btn => btn.addEventListener("click", e => {
    e.preventDefault();
    navigate(btn.dataset.view);
  }));
  $("mobileMenuButton").addEventListener("click", () => document.querySelector(".side-rail").classList.toggle("open"));
  $("themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = state.theme;
    $("themeToggle").textContent = state.theme === "light" ? "☀️" : "🌙";
    saveState();
  });
  $("themeToggle").textContent = state.theme === "light" ? "☀️" : "🌙";
  $("globalSearch").addEventListener("input", () => {
    if (currentView !== "learn") navigate("learn"); else renderLearn();
  });
  $("resumeButton").addEventListener("click", () => openLesson(state.lastTopic || currentTopicId));
  $("helpBubble").addEventListener("click", () => $("studentCoach").classList.remove("hidden"));
  $("closeCoach").addEventListener("click", () => $("studentCoach").classList.add("hidden"));
  $("analyticsBubble").addEventListener("click", renderImpactOverlay);
  $("impactButton").addEventListener("click", renderImpactOverlay);
  $("impactOverlay").addEventListener("click", e => { if (e.target.id === "impactOverlay") $("impactOverlay").classList.add("hidden"); });
  $("slideOverlay").addEventListener("click", e => { if (e.target.id === "slideOverlay") closeSlides(); });
  window.addEventListener("keydown", e => {
    if (!$("slideOverlay").classList.contains("hidden")) {
      if (e.key === "Escape") closeSlides();
      if (e.key === "ArrowRight") changeSlide(1);
      if (e.key === "ArrowLeft") changeSlide(-1);
    }
  });
}

function renderAll() {
  renderHome();
  renderLearn();
  renderSimulator();
  renderPractice();
  renderProgress();
  renderGuide();
  renderTrainer();
  renderLesson();
}

function navigate(view) {
  currentView = view;
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const screen = $(`${view}Screen`);
  if (screen) screen.classList.add("active");
  document.querySelectorAll(".rail-link").forEach(b => b.classList.toggle("active", b.dataset.view === view));
  document.querySelector(".side-rail").classList.remove("open");
  const titles = {
    home: "Build mental models before building agents",
    learn: "Explore agentic AI topics",
    simulator: "Run a guided meta-agent simulation",
    practice: "Apply the concepts to scenarios",
    progress: "Track learning progress",
    guide: "Use the platform effectively",
    trainer: "Run a classroom or workshop session",
    lesson: "Focused lesson player"
  };
  $("pageTitle").textContent = titles[view] || CONTENT.meta.title;
  if (view === "learn") renderLearn();
  if (view === "progress") renderProgress();
}

function renderHome() {
  const completed = Object.keys(state.completed).length;
  const total = CONTENT.topics.length;
  $("homeScreen").innerHTML = `
    <div class="hero-grid">
      <section class="hero-card">
        <p class="eyebrow">${CONTENT.meta.version} · ${CONTENT.meta.releaseName}</p>
        <h2 class="hero-title">Learn <span>agents</span> through systems thinking.</h2>
        <p class="hero-subtitle">${CONTENT.meta.mission}</p>
        <div class="hero-actions">
          <button class="primary-button" id="startPathButton">Start Beginner Path</button>
          <button class="secondary-button" id="openSimulatorButton">Run Guided Simulator</button>
          <button class="secondary-button" id="openTrainerButton">Trainer Mode</button>
          <button class="ghost-button" id="downloadWorksheetButton">Download Worksheet</button>
        </div>
      </section>
      <aside class="side-summary">
        <div class="stat-card"><strong>${CONTENT.topics.length}</strong><span>lessons across beginner, engineering, architecture, product, and safety paths</span></div>
        <div class="stat-card"><strong>${completed}/${total}</strong><span>topics completed · ${pct(completed, total)}% progress</span><div class="progress-track"><div class="progress-bar" style="width:${pct(completed, total)}%"></div></div></div>
        <div class="stat-card"><strong>${CONTENT.labs.length}</strong><span>scenario labs with immediate design feedback</span></div>
      </aside>
    </div>
    <section class="path-strip" aria-label="Learning paths">
      ${CONTENT.paths.filter(p => p.id !== "all").map(p => `<button class="path-chip" data-home-path="${p.id}">${p.label}</button>`).join("")}
    </section>
    <section class="grid-3">
      ${CONTENT.roadmap.map((r, i) => `<div class="info-box"><p class="eyebrow">Stage ${i + 1}</p><h3>${r.title}</h3><p>${r.text}</p></div>`).join("")}
    </section>
  `;
  $("startPathButton").addEventListener("click", () => { currentPath = "beginner"; navigate("learn"); });
  $("openSimulatorButton").addEventListener("click", () => navigate("simulator"));
  $("openTrainerButton").addEventListener("click", () => navigate("trainer"));
  $("downloadWorksheetButton").addEventListener("click", downloadWorksheet);
  document.querySelectorAll("[data-home-path]").forEach(b => b.addEventListener("click", () => { currentPath = b.dataset.homePath; navigate("learn"); }));
}

function filteredTopics() {
  const q = $("globalSearch")?.value.trim().toLowerCase() || "";
  return CONTENT.topics.filter(t => {
    const pathMatch = currentPath === "all" || t.path === currentPath;
    const text = [t.title, t.summary, t.level, t.path, ...(t.tags || [])].join(" ").toLowerCase();
    return pathMatch && (!q || text.includes(q));
  });
}

function renderLearn() {
  const topics = filteredTopics();
  $("learnScreen").innerHTML = `
    <div class="content-grid">
      <aside class="panel filter-panel">
        <h2>Learning paths</h2>
        <p class="panel-note">Select a path, then open a topic. Each topic includes overview, architecture, guided simulation, scenario, flashcards, quiz, notes, and deep dive.</p>
        <div class="path-strip">
          ${CONTENT.paths.map(p => `<button class="path-chip ${p.id === currentPath ? "active" : ""}" data-path-filter="${p.id}">${p.label}</button>`).join("")}
        </div>
        <hr class="soft" />
        <div class="topic-list-mini">
          ${topics.map(t => `<button class="topic-mini ${t.id === currentTopicId ? "active" : ""}" data-topic-open="${t.id}"><strong>${t.title}</strong><small>${t.level} · ${t.duration}</small></button>`).join("") || `<p class="panel-note">No topics match the current search.</p>`}
        </div>
      </aside>
      <section>
        <div class="hero-card" style="margin-bottom:1rem;">
          <p class="eyebrow">Topic Catalog</p>
          <h2>${topics.length} topics available</h2>
          <p class="hero-subtitle">Use this as a self-learning app, workshop companion, or portfolio prototype for teaching agentic AI systems.</p>
        </div>
        <div class="topic-cards">
          ${topics.map(renderTopicCard).join("")}
        </div>
      </section>
    </div>
  `;
  document.querySelectorAll("[data-path-filter]").forEach(b => b.addEventListener("click", () => { currentPath = b.dataset.pathFilter; renderLearn(); }));
  document.querySelectorAll("[data-topic-open]").forEach(b => b.addEventListener("click", () => openLesson(b.dataset.topicOpen)));
  document.querySelectorAll("[data-topic-bookmark]").forEach(b => b.addEventListener("click", e => { e.stopPropagation(); toggleBookmark(b.dataset.topicBookmark); renderLearn(); }));
}

function renderTopicCard(t) {
  const done = !!state.completed[t.id];
  const bookmarked = !!state.bookmarks[t.id];
  return `
    <article class="topic-card">
      <div class="card-tags"><span class="tag">${t.level}</span><span class="tag">${t.duration}</span><span class="tag">${t.path}</span>${done ? `<span class="tag">✓ Done</span>` : ""}</div>
      <h3>${t.title}</h3>
      <p>${t.summary}</p>
      <div class="card-tags">${t.tags.map(tag => `<span class="tag">#${tag}</span>`).join("")}</div>
      <div class="card-actions">
        <button class="primary-button" data-topic-open="${t.id}">Start</button>
        <button class="ghost-button" data-topic-bookmark="${t.id}">${bookmarked ? "★ Saved" : "☆ Save"}</button>
      </div>
    </article>`;
}

function openLesson(id) {
  currentTopicId = id;
  state.lastTopic = id;
  saveState();
  currentTab = "overview";
  renderLesson();
  navigate("lesson");
}
function toggleBookmark(id) { state.bookmarks[id] = !state.bookmarks[id]; if (!state.bookmarks[id]) delete state.bookmarks[id]; saveState(); }

function topicCompletion(t) {
  let score = 0;
  if (state.completed[t.id]) score += 45;
  if (state.quiz[t.id]?.passed) score += 35;
  if (state.notes[t.id]?.trim()) score += 10;
  if (state.bookmarks[t.id]) score += 10;
  return Math.min(score, 100);
}

function renderLesson() {
  const t = topicById(currentTopicId);
  const completion = topicCompletion(t);
  $("lessonScreen").innerHTML = `
    <article class="lesson-shell">
      <button class="ghost-button" id="backToLearn">← Back to catalog</button>
      <div class="lesson-header" style="margin-top:1rem;">
        <div>
          <p class="eyebrow">${t.level} · ${t.path} path · ${t.duration}</p>
          <div class="lesson-title-row"><h2>${t.title}</h2><button class="ghost-button" id="bookmarkLesson">${state.bookmarks[t.id] ? "★ Bookmarked" : "☆ Bookmark"}</button></div>
          <p class="panel-note">${t.summary}</p>
          <div class="card-tags">${t.tags.map(tag => `<span class="tag">#${tag}</span>`).join("")}</div>
        </div>
        <aside class="progress-ring">
          <p class="eyebrow">Lesson progress</p>
          <strong style="font-size:2rem;">${completion}%</strong>
          <div class="progress-track"><div class="progress-bar" style="width:${completion}%"></div></div>
          <p class="tiny">Quiz + completion + notes improve progress.</p>
        </aside>
      </div>
      <div class="tabs" role="tablist">
        ${["overview", "architecture", "simulation", "scenario", "flashcards", "quiz", "notes", "deepdive"].map(tab => `<button class="tab ${currentTab === tab ? "active" : ""}" data-lesson-tab="${tab}">${label(tab)}</button>`).join("")}
      </div>
      <section class="tab-panel ${currentTab === "overview" ? "active" : ""}">${renderOverview(t)}</section>
      <section class="tab-panel ${currentTab === "architecture" ? "active" : ""}">${renderArchitecture(t)}</section>
      <section class="tab-panel ${currentTab === "simulation" ? "active" : ""}">${renderTopicSimulation(t)}</section>
      <section class="tab-panel ${currentTab === "scenario" ? "active" : ""}">${renderScenario(t)}</section>
      <section class="tab-panel ${currentTab === "flashcards" ? "active" : ""}">${renderFlashcards(t)}</section>
      <section class="tab-panel ${currentTab === "quiz" ? "active" : ""}">${renderQuiz(t)}</section>
      <section class="tab-panel ${currentTab === "notes" ? "active" : ""}">${renderNotes(t)}</section>
      <section class="tab-panel ${currentTab === "deepdive" ? "active" : ""}">${renderDeepDive(t)}</section>
    </article>
  `;
  $("backToLearn").addEventListener("click", () => navigate("learn"));
  $("bookmarkLesson").addEventListener("click", () => { toggleBookmark(t.id); renderLesson(); renderLearn(); });
  document.querySelectorAll("[data-lesson-tab]").forEach(b => b.addEventListener("click", () => { currentTab = b.dataset.lessonTab; renderLesson(); }));
  bindLessonTab(t);
}
function label(tab) { return ({ overview: "Overview", architecture: "Architecture", simulation: "Guided Simulation", scenario: "Scenario", flashcards: "Flashcards", quiz: "Mini Quiz", notes: "Notes", deepdive: "Deep Dive" })[tab] || tab; }
function renderOverview(t) {
  return `
    <div class="grid-2">
      <div class="info-box"><p class="eyebrow">Plain-language idea</p><h3>What it means</h3><p>${t.summary}</p></div>
      <div class="info-box"><p class="eyebrow">Visual analogy</p><h3>Mental hook</h3><p>${t.analogy}</p></div>
    </div>
    <div class="info-box" style="margin-top:1rem;"><p class="eyebrow">Why it matters</p><p>${t.why}</p></div>
    <div class="grid-3" style="margin-top:1rem;">${t.mentalModel.map((m, i) => `<div class="info-box"><span class="tag">${i + 1}</span><p>${m}</p></div>`).join("")}</div>
    <div class="hero-actions"><button class="primary-button" id="markCompleteButton">Mark Topic Complete</button><button class="secondary-button" id="startLessonSlides">Start Lesson Slides</button></div>
  `;
}
function renderArchitecture(t) {
  return `<div class="architecture-flow">${t.flow.map((f, i) => `<div class="flow-box"><strong>${i + 1}. ${f[0]}</strong><p>${f[1]}</p></div>`).join("")}</div>`;
}
function renderTopicSimulation(t) {
  return `
    <div class="sim-stage">
      <p class="eyebrow">Topic-specific walkthrough</p>
      <h3>${t.title} in action</h3>
      <div class="timeline">${t.simulation.map((s, i) => `<div class="timeline-item"><strong>${i + 1}. ${s.title}</strong><p>${s.text}</p></div>`).join("")}</div>
      <div class="hero-actions"><button class="secondary-button" id="topicSlidesButton">Present This Walkthrough</button><button class="ghost-button" id="markSimCompleteButton">I understand this simulation</button></div>
    </div>`;
}
function renderScenario(t) {
  return `<div class="info-box"><p class="eyebrow">Scenario lab prompt</p><h3>Apply the concept</h3><p>${t.scenario}</p><textarea class="note-area" id="scenarioAnswer" placeholder="Write your answer or trainer discussion notes here..."></textarea><div class="hero-actions"><button class="primary-button" id="saveScenarioAnswer">Save Scenario Notes</button></div></div>`;
}
function renderFlashcards(t) {
  return `<div class="grid-3">${t.flashcards.map(([front, back]) => `<div class="flashcard"><p class="eyebrow">${front}</p><p>${back}</p></div>`).join("")}</div><div class="info-box" style="margin-top:1rem;"><p class="eyebrow">Cheat sheet</p>${t.cheatsheet.map(c => `<div class="cheat-item" style="margin:.5rem 0;">${c}</div>`).join("")}</div>`;
}
function renderQuiz(t) {
  const prev = state.quiz[t.id];
  return `<div class="info-box"><p class="eyebrow">Mini quiz</p><h3>Check understanding</h3><div id="quizQuestions">${t.quiz.map((q, qi) => `<div class="quiz-block" style="margin:1rem 0;"><strong>${qi + 1}. ${q.q}</strong>${q.options.map((o, oi) => `<button class="quiz-option" data-q="${qi}" data-o="${oi}">${o}</button>`).join("")}</div>`).join("")}</div><p id="quizResult" class="result-box ${prev?.passed ? "" : "hidden"}">${prev?.passed ? `Previous score: ${prev.score}/${t.quiz.length}` : ""}</p></div>`;
}
function renderNotes(t) {
  return `<div class="info-box"><p class="eyebrow">Personal notes</p><h3>Capture your understanding</h3><textarea class="note-area" id="lessonNotes" placeholder="Write notes, examples, doubts, or implementation ideas...">${escapeHtml(state.notes[t.id] || "")}</textarea><div class="hero-actions"><button class="primary-button" id="saveNotesButton">Save Notes</button><button class="secondary-button" id="exportNotesButton">Export Notes</button></div></div>`;
}
function renderDeepDive(t) {
  return `<div class="info-box"><p class="eyebrow">Deep dive</p><h3>For architects and implementers</h3><p>${t.deepDive}</p><hr class="soft" /><p class="panel-note"><strong>Design review question:</strong> What would fail if this concept were missing from a production multi-agent platform?</p></div>`;
}
function bindLessonTab(t) {
  if ($("markCompleteButton")) $("markCompleteButton").addEventListener("click", () => { state.completed[t.id] = new Date().toISOString(); saveState(); renderAll(); navigate("lesson"); });
  if ($("markSimCompleteButton")) $("markSimCompleteButton").addEventListener("click", () => { state.completed[t.id] = new Date().toISOString(); saveState(); renderAll(); navigate("lesson"); });
  if ($("startLessonSlides")) $("startLessonSlides").addEventListener("click", () => startTopicSlides(t));
  if ($("topicSlidesButton")) $("topicSlidesButton").addEventListener("click", () => startTopicSlides(t, true));
  if ($("saveScenarioAnswer")) $("saveScenarioAnswer").addEventListener("click", () => { state.notes[t.id] = ($("scenarioAnswer").value || "").trim(); saveState(); renderLesson(); });
  if ($("saveNotesButton")) $("saveNotesButton").addEventListener("click", () => { state.notes[t.id] = $("lessonNotes").value; saveState(); renderLesson(); });
  if ($("exportNotesButton")) $("exportNotesButton").addEventListener("click", () => downloadText(`${t.id}_notes.md`, `# ${t.title}\n\n${state.notes[t.id] || $("lessonNotes").value || ""}`));
  document.querySelectorAll(".quiz-option").forEach(btn => btn.addEventListener("click", () => handleQuiz(t, Number(btn.dataset.q), Number(btn.dataset.o))));
}
function handleQuiz(t, qi, oi) {
  const q = t.quiz[qi];
  const buttons = [...document.querySelectorAll(`[data-q="${qi}"]`)];
  buttons.forEach(b => {
    const idx = Number(b.dataset.o);
    b.classList.toggle("correct", idx === q.answer);
    b.classList.toggle("wrong", idx === oi && idx !== q.answer);
  });
  const quizState = state.quiz[t.id] || { answers: {} };
  quizState.answers[qi] = oi;
  const score = t.quiz.reduce((acc, item, idx) => acc + (quizState.answers[idx] === item.answer ? 1 : 0), 0);
  quizState.score = score;
  quizState.passed = score === t.quiz.length;
  state.quiz[t.id] = quizState;
  if (quizState.passed) state.completed[t.id] = state.completed[t.id] || new Date().toISOString();
  saveState();
  const box = $("quizResult");
  box.classList.remove("hidden");
  box.textContent = quizState.passed ? `Passed: ${score}/${t.quiz.length}. Topic marked complete.` : `Score: ${score}/${t.quiz.length}. Review the highlighted answer and continue.`;
}

function renderSimulator() {
  const scenario = CONTENT.simulator.scenarios.find(s => s.id === simScenarioId) || CONTENT.simulator.scenarios[0];
  const step = CONTENT.simulator.steps[simStep];
  $("simulatorScreen").innerHTML = `
    <div class="sim-layout">
      <section class="sim-stage">
        <p class="eyebrow">${CONTENT.simulator.title}</p>
        <h2>${scenario.name}</h2>
        <p class="panel-note"><strong>Input:</strong> ${scenario.input}</p>
        <div class="path-strip">${CONTENT.simulator.scenarios.map(s => `<button class="path-chip ${s.id === simScenarioId ? "active" : ""}" data-sim-scenario="${s.id}">${s.name}</button>`).join("")}</div>
        <div class="bubble"><strong>${step.label}: ${step.title}</strong><br>${step.detail}</div>
        <div class="sim-visual">${CONTENT.simulator.steps.map((s, i) => `<div class="sim-node ${i === simStep ? "active" : ""} ${i < simStep ? "done" : ""}"><strong>${s.label}</strong><p>${s.title}</p></div>`).join("")}</div>
        <div class="controls"><button class="secondary-button" id="prevSim">← Previous</button><button class="primary-button" id="nextSim">Next Step →</button><button class="ghost-button" id="resetSim">Reset</button><button class="ghost-button" id="presentSim">Present Simulation</button></div>
      </section>
      <aside>
        <section class="panel"><h2>Business Value</h2><p class="panel-note">${scenario.businessValue}</p></section>
        <section class="panel" style="margin-top:1rem;"><h2>Event Payload</h2><div class="code-box">${escapeHtml(JSON.stringify(scenario.payload, null, 2))}</div></section>
        <section class="panel" style="margin-top:1rem;"><h2>Audit Trail</h2><div class="audit-list">${CONTENT.simulator.steps.slice(0, simStep + 1).map((s, i) => `<div class="audit-item" style="margin-bottom:.5rem;"><strong>${i + 1}. ${s.title}</strong><br><span class="tiny">Recorded trace event: ${s.id}</span></div>`).join("")}</div></section>
      </aside>
    </div>`;
  document.querySelectorAll("[data-sim-scenario]").forEach(b => b.addEventListener("click", () => { simScenarioId = b.dataset.simScenario; simStep = 0; renderSimulator(); }));
  $("prevSim").addEventListener("click", () => { simStep = Math.max(0, simStep - 1); renderSimulator(); });
  $("nextSim").addEventListener("click", () => { simStep = Math.min(CONTENT.simulator.steps.length - 1, simStep + 1); if (simStep === CONTENT.simulator.steps.length - 1) { state.simulatorRuns = (state.simulatorRuns || 0) + 1; saveState(); } renderSimulator(); });
  $("resetSim").addEventListener("click", () => { simStep = 0; renderSimulator(); });
  $("presentSim").addEventListener("click", startSimulatorSlides);
}

function renderPractice() {
  $("practiceScreen").innerHTML = `
    <div class="hero-card" style="margin-bottom:1rem;"><p class="eyebrow">Practice Labs</p><h2>Make architecture choices and get immediate feedback.</h2><p class="hero-subtitle">These labs are intentionally simple. The goal is to train decision instincts: when to use agency, when to limit actions, and when to add governance.</p></div>
    <div class="lab-grid">${CONTENT.labs.map(renderLab).join("")}</div>`;
  CONTENT.labs.forEach(lab => {
    document.querySelectorAll(`[data-lab="${lab.id}"]`).forEach(input => input.addEventListener("change", () => {
      const choice = lab.choices[Number(input.value)];
      state.labs[lab.id] = { choice: Number(input.value), score: choice.score, at: new Date().toISOString() };
      saveState();
      $(`result-${lab.id}`).textContent = `${choice.score > 0 ? "Good choice." : choice.score === 0 ? "Safe but limited." : "Risk detected."} ${choice.feedback}`;
      renderProgress();
    }));
  });
}
function renderLab(lab) {
  const selected = state.labs[lab.id]?.choice;
  return `<article class="lab-card"><p class="eyebrow">${lab.difficulty}</p><h3>${lab.title}</h3><p>${lab.prompt}</p><div class="choice-list">${lab.choices.map((c, i) => `<label class="choice"><input type="radio" name="${lab.id}" data-lab="${lab.id}" value="${i}" ${selected === i ? "checked" : ""}/><span>${c.text}</span></label>`).join("")}</div><div class="result-box" id="result-${lab.id}">${selected !== undefined ? lab.choices[selected].feedback : "Select an option to see design feedback."}</div></article>`;
}

function renderProgress() {
  const completed = Object.keys(state.completed).length;
  const quizPassed = Object.values(state.quiz).filter(q => q.passed).length;
  const labsDone = Object.keys(state.labs).length;
  const bookmarks = Object.keys(state.bookmarks).length;
  const earned = getEarnedBadges();
  const rows = CONTENT.topics.map(t => `<div class="timeline-item"><strong>${t.title}</strong><p>${state.completed[t.id] ? "Completed" : "Open"} · Quiz: ${state.quiz[t.id]?.passed ? "Passed" : "Pending"} · Notes: ${state.notes[t.id] ? "Saved" : "None"}</p><div class="progress-track"><div class="progress-bar" style="width:${topicCompletion(t)}%"></div></div></div>`).join("");
  $("progressScreen").innerHTML = `
    <div class="progress-dashboard">
      <div class="stat-card"><strong>${completed}</strong><span>topics completed</span></div>
      <div class="stat-card"><strong>${quizPassed}</strong><span>quizzes passed</span></div>
      <div class="stat-card"><strong>${labsDone}</strong><span>practice labs attempted</span></div>
      <div class="stat-card"><strong>${bookmarks}</strong><span>bookmarked topics</span></div>
    </div>
    <section class="panel" style="margin-top:1rem;"><h2>Badges</h2><div class="badge-grid">${CONTENT.badges.map(b => `<div class="badge-card ${earned.includes(b.id) ? "earned" : ""}"><strong>${earned.includes(b.id) ? "🏅 " : "○ "}${b.title}</strong><p class="tiny">${b.condition}</p></div>`).join("")}</div></section>
    <section class="panel" style="margin-top:1rem;"><h2>Topic Progress</h2><div class="schedule-block">${rows}</div><div class="hero-actions"><button class="primary-button" id="exportProgressButton">Export Progress JSON</button><button class="secondary-button" id="importProgressButton">Import Progress JSON</button><button class="ghost-button" id="resetProgressButton">Reset Progress</button><input id="progressFile" type="file" accept="application/json" class="hidden" /></div></section>`;
  $("exportProgressButton").addEventListener("click", () => downloadText("agentic_ai_lab_progress.json", JSON.stringify(state, null, 2), "application/json"));
  $("importProgressButton").addEventListener("click", () => $("progressFile").click());
  $("progressFile").addEventListener("change", e => importProgress(e.target.files[0]));
  $("resetProgressButton").addEventListener("click", () => { if (confirm("Reset all local progress?")) { localStorage.removeItem(STORAGE_KEY); location.reload(); } });
}
function getEarnedBadges() {
  const completedIds = Object.keys(state.completed);
  const earned = [];
  if (completedIds.length) earned.push("first-topic");
  if (state.completed["agent-loop"]) earned.push("loop-master");
  if (state.completed["tools-function-calling"] || state.completed["policy-guardrails"]) earned.push("tool-governor");
  if (state.completed["orchestration-patterns"]) earned.push("orchestrator");
  if (["evaluation-agent-systems", "policy-guardrails", "failure-modes"].some(id => state.completed[id])) earned.push("safety-reviewer");
  if (completedIds.length >= 8) earned.push("platform-architect");
  return earned;
}
function importProgress(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try { Object.assign(state, JSON.parse(reader.result)); saveState(); renderAll(); navigate("progress"); }
    catch { alert("Could not import this JSON file."); }
  };
  reader.readAsText(file);
}

function renderGuide() {
  $("guideScreen").innerHTML = `
    <div class="hero-card" style="margin-bottom:1rem;"><p class="eyebrow">Student Guide</p><h2>Recommended learning sequence</h2><p class="hero-subtitle">Use the platform as a guided lab, not as a static article. The simulation and scenario practice are the core learning mechanisms.</p></div>
    <div class="guide-list">
      <div class="info-box"><h3>1. Start with Beginner path</h3><p>Complete <strong>What Makes AI Agentic?</strong> and <strong>The Agent Loop</strong> before architecture topics.</p></div>
      <div class="info-box"><h3>2. Move to implementation</h3><p>Study tools, planning, registry, memory, and retrieval. These are the build-level components.</p></div>
      <div class="info-box"><h3>3. Run the simulator</h3><p>Use the guided meta-agent runtime simulation to connect policy, context, planning, registry, execution, validation, memory, and response.</p></div>
      <div class="info-box"><h3>4. Practice as architect</h3><p>Use labs and design-review checklist to decide safe v1 scope, production controls, and evaluation gates.</p></div>
      <div class="info-box"><h3>5. Trainer usage</h3><p>For a class, use 30/60/90-minute workshop plans and presenter mode. Ask learners to explain each runtime stage in their own words.</p></div>
    </div>`;
}

function renderTrainer() {
  $("trainerScreen").innerHTML = `
    <div class="trainer-layout">
      <section class="panel"><p class="eyebrow">Trainer Command Center</p><h2>Workshop plans</h2><div class="schedule-block">${CONTENT.trainer.workshops.map((w, i) => `<div class="info-box"><h3>${w.title}</h3>${w.blocks.map(b => `<p class="panel-note">${b}</p>`).join("")}<button class="secondary-button" data-workshop="${i}">Present Plan</button></div>`).join("")}</div></section>
      <section class="panel"><p class="eyebrow">Activity Cards</p><h2>Group exercises</h2><div class="schedule-block">${CONTENT.trainer.activityCards.map((a, i) => `<div class="worksheet-card"><strong>Activity ${i + 1}</strong><p>${a}</p></div>`).join("")}</div><hr class="soft" /><h3>Teaching script</h3><p class="panel-note">${CONTENT.trainer.teachingScript}</p><div class="hero-actions"><button class="primary-button" id="trainerSlidesButton">Start Trainer Slides</button><button class="secondary-button" id="trainerWorksheetButton">Download Trainer Worksheet</button></div></section>
    </div>`;
  document.querySelectorAll("[data-workshop]").forEach(b => b.addEventListener("click", () => startWorkshopSlides(Number(b.dataset.workshop))));
  $("trainerSlidesButton").addEventListener("click", startTrainerSlides);
  $("trainerWorksheetButton").addEventListener("click", downloadWorksheet);
}

function startTopicSlides(t, simulationOnly = false) {
  const base = simulationOnly ? [] : [
    { title: t.title, body: t.summary },
    { title: "Mental model", body: t.mentalModel.join("\n") },
    { title: "Why it matters", body: t.why }
  ];
  activeSlides = [...base, ...t.simulation.map((s, i) => ({ title: `${i + 1}. ${s.title}`, body: s.text })), { title: "Scenario", body: t.scenario }];
  activeSlideIndex = 0;
  renderSlides();
}
function startSimulatorSlides() {
  const scenario = CONTENT.simulator.scenarios.find(s => s.id === simScenarioId) || CONTENT.simulator.scenarios[0];
  activeSlides = [{ title: scenario.name, body: `${scenario.input}\n\nValue: ${scenario.businessValue}` }, ...CONTENT.simulator.steps.map(s => ({ title: `${s.label}: ${s.title}`, body: s.detail }))];
  activeSlideIndex = 0;
  renderSlides();
}
function startTrainerSlides() {
  activeSlides = [
    { title: "Agentic AI Systems Lab", body: "Teach agentic AI as controlled systems engineering, not as hype." },
    { title: "Core sequence", body: "Agent basics → loop → tools → memory → orchestration → safety → evaluation → observability." },
    { title: "Teaching anchor", body: "Use the guided simulator to show how a task moves through policy, context, planning, registry, execution, validation, memory, and response." },
    { title: "Workshop close", body: "Learners should leave able to classify use cases, choose orchestration mode, define guardrails, and review production readiness." }
  ];
  activeSlideIndex = 0;
  renderSlides();
}
function startWorkshopSlides(index) {
  const w = CONTENT.trainer.workshops[index];
  activeSlides = [{ title: w.title, body: w.blocks.join("\n") }, ...CONTENT.trainer.activityCards.slice(0, 3).map((a, i) => ({ title: `Activity ${i + 1}`, body: a }))];
  activeSlideIndex = 0;
  renderSlides();
}
function renderSlides() {
  const s = activeSlides[activeSlideIndex] || activeSlides[0];
  $("slideOverlay").classList.remove("hidden");
  $("slideOverlay").innerHTML = `<div class="slide-card"><p class="eyebrow">Slide ${activeSlideIndex + 1} / ${activeSlides.length}</p><h2 class="slide-title">${escapeHtml(s.title)}</h2><p class="slide-body">${escapeHtml(s.body).replace(/\n/g, "<br>")}</p><div class="slide-nav"><button class="secondary-button" id="prevSlide">← Previous</button><button class="ghost-button" id="closeSlides">Close</button><button class="primary-button" id="nextSlide">Next →</button></div></div>`;
  $("prevSlide").addEventListener("click", () => changeSlide(-1));
  $("nextSlide").addEventListener("click", () => changeSlide(1));
  $("closeSlides").addEventListener("click", closeSlides);
}
function changeSlide(delta) { activeSlideIndex = Math.max(0, Math.min(activeSlides.length - 1, activeSlideIndex + delta)); renderSlides(); }
function closeSlides() { $("slideOverlay").classList.add("hidden"); }

function renderImpactOverlay() {
  const completed = Object.keys(state.completed).length;
  const labs = Object.keys(state.labs).length;
  const earned = getEarnedBadges().length;
  $("impactOverlay").classList.remove("hidden");
  $("impactOverlay").innerHTML = `<div class="modal-card"><button class="icon-button" style="float:right" id="closeImpact">✕</button><p class="eyebrow">Learning Impact</p><h2>Agentic AI readiness snapshot</h2><div class="grid-3"><div class="stat-card"><strong>${pct(completed, CONTENT.topics.length)}%</strong><span>topic completion</span></div><div class="stat-card"><strong>${labs}/${CONTENT.labs.length}</strong><span>labs attempted</span></div><div class="stat-card"><strong>${earned}/${CONTENT.badges.length}</strong><span>badges earned</span></div></div><hr class="soft"><p class="panel-note">Recommended next step: ${completed < 2 ? "complete the Beginner path" : labs < CONTENT.labs.length ? "attempt remaining practice labs" : "use Trainer mode or design review checklist"}.</p></div>`;
  $("closeImpact").addEventListener("click", () => $("impactOverlay").classList.add("hidden"));
}

function downloadWorksheet() {
  const lines = [];
  lines.push(`# ${CONTENT.meta.title} ${CONTENT.meta.version} Worksheet`);
  lines.push(`\n## Learning Flow\n${CONTENT.meta.corePattern}`);
  lines.push(`\n## Key Questions`);
  lines.push(`1. What makes this workflow agentic instead of only conversational?`);
  lines.push(`2. What tools are read-only, write, destructive, or sensitive?`);
  lines.push(`3. What should be stored in durable memory and why?`);
  lines.push(`4. Which orchestration mode fits the task?`);
  lines.push(`5. What evaluation scenario would prove the agent is safe and useful?`);
  lines.push(`\n## Design Review Checklist`);
  ["Goal and users", "Agent role and autonomy level", "Tool permissions", "Memory write-back rules", "Policy and approval gates", "Evaluation dataset", "Observability and trace fields", "Rollout and owner"].forEach((x, i) => lines.push(`${i + 1}. [ ] ${x}`));
  lines.push(`\n## Topic Catalog`);
  CONTENT.topics.forEach(t => lines.push(`- ${t.title} (${t.level}, ${t.path})`));
  downloadText("agentic_ai_systems_lab_worksheet.md", lines.join("\n"), "text/markdown");
}


// v0.2 interactive layer: richer architecture simulator, case studies, system builder, and failure lab.
state.systemBuilder = state.systemBuilder || {};
state.failureAnswers = state.failureAnswers || {};
let architecturePatternId = state.architecturePatternId || CONTENT.architecturePatterns[2].id;
let caseStudyId = state.caseStudyId || CONTENT.caseStudies[0].id;
let buildChallengeId = state.buildChallengeId || CONTENT.systemBuilder.challenges[0].id;

function renderHome() {
  const completed = Object.keys(state.completed).length;
  const total = CONTENT.topics.length;
  const caseCount = CONTENT.caseStudies.length;
  const patternCount = CONTENT.architecturePatterns.length;
  $("homeScreen").innerHTML = `
    <div class="hero-grid">
      <section class="hero-card">
        <p class="eyebrow">${CONTENT.meta.version} · ${CONTENT.meta.releaseName}</p>
        <h2 class="hero-title">Learn <span>agentic systems</span> by operating them.</h2>
        <p class="hero-subtitle">${CONTENT.meta.mission}</p>
        <div class="hero-actions">
          <button class="primary-button" id="startPathButton">Start Beginner Path</button>
          <button class="secondary-button" id="openSimulatorButton">Architecture Simulator</button>
          <button class="secondary-button" id="openPracticeButton">Build + Debug Lab</button>
          <button class="ghost-button" id="downloadWorksheetButton">Download Worksheet</button>
        </div>
      </section>
      <aside class="side-summary">
        <div class="stat-card"><strong>${patternCount}</strong><span>architecture patterns: loop, planner-executor, supervisor-worker, debate, HITL, and hub</span></div>
        <div class="stat-card"><strong>${completed}/${total}</strong><span>topics completed · ${pct(completed, total)}% progress</span><div class="progress-track"><div class="progress-bar" style="width:${pct(completed, total)}%"></div></div></div>
        <div class="stat-card"><strong>${caseCount}</strong><span>enterprise case studies mapped to agents, tools, risks, metrics, and ROI</span></div>
      </aside>
    </div>
    <section class="path-strip" aria-label="Learning paths">
      ${CONTENT.paths.filter(p => p.id !== "all").map(p => `<button class="path-chip" data-home-path="${p.id}">${p.label}</button>`).join("")}
    </section>
    <section class="grid-3">
      ${CONTENT.roadmap.map((r, i) => `<div class="info-box"><p class="eyebrow">Stage ${i + 1}</p><h3>${r.title}</h3><p>${r.text}</p></div>`).join("")}
    </section>
    <section class="panel v2-section">
      <p class="eyebrow">v0.2 Upgrade</p>
      <h2>What changed from v0.1</h2>
      <div class="upgrade-grid">
        <div class="upgrade-card"><strong>Architecture Pattern Simulator</strong><p>Pick a pattern and step through goal, routing, execution, validation, memory, and trace decisions.</p></div>
        <div class="upgrade-card"><strong>Concept Map</strong><p>See how loop, tools, RAG, memory, orchestration, policy, evaluation, and telemetry connect.</p></div>
        <div class="upgrade-card"><strong>Enterprise Case Studies</strong><p>Explore procurement, DevOps, code review, and data analyst agents with ROI and risk.</p></div>
        <div class="upgrade-card"><strong>Build + Debug Labs</strong><p>Assemble a system blueprint, score missing controls, and diagnose common agent failures.</p></div>
      </div>
    </section>
  `;
  $("startPathButton").addEventListener("click", () => { currentPath = "beginner"; navigate("learn"); });
  $("openSimulatorButton").addEventListener("click", () => navigate("simulator"));
  $("openPracticeButton").addEventListener("click", () => navigate("practice"));
  $("downloadWorksheetButton").addEventListener("click", downloadWorksheet);
  document.querySelectorAll("[data-home-path]").forEach(b => b.addEventListener("click", () => { currentPath = b.dataset.homePath; navigate("learn"); }));
}

function renderSimulator() {
  const pattern = CONTENT.architecturePatterns.find(p => p.id === architecturePatternId) || CONTENT.architecturePatterns[0];
  const caseStudy = CONTENT.caseStudies.find(c => c.id === caseStudyId) || CONTENT.caseStudies[0];
  const patternStep = Math.min(simStep, pattern.stages.length - 1);
  const stage = pattern.stages[patternStep];
  state.architecturePatternId = architecturePatternId;
  state.caseStudyId = caseStudyId;
  saveState();
  $("simulatorScreen").innerHTML = `
    <section class="hero-card sim-hero">
      <p class="eyebrow">Architecture Simulator</p>
      <h2>Choose the pattern before choosing the prompt.</h2>
      <p class="hero-subtitle">The simulator now teaches when to use each multi-agent pattern, what happens at every step, what can fail, and which enterprise value it creates.</p>
    </section>

    <div class="sim-layout v2-sim-layout">
      <section class="sim-stage">
        <p class="eyebrow">Pattern selection</p>
        <h2>${pattern.name}</h2>
        <p class="panel-note"><strong>Best for:</strong> ${pattern.bestFor}</p>
        <p class="panel-note"><strong>Avoid when:</strong> ${pattern.avoidWhen}</p>
        <div class="path-strip">${CONTENT.architecturePatterns.map(p => `<button class="path-chip ${p.id === architecturePatternId ? "active" : ""}" data-pattern="${p.id}">${p.name}</button>`).join("")}</div>
        <div class="stage-focus">
          <div class="stage-number">${patternStep + 1}</div>
          <div>
            <p class="eyebrow">${stage.label}</p>
            <h3>${stage.title}</h3>
            <p>${stage.what}</p>
            <p class="panel-note"><strong>Why it matters:</strong> ${stage.why}</p>
          </div>
        </div>
        <div class="sim-visual pattern-visual">${pattern.stages.map((s, i) => `<div class="sim-node ${i === patternStep ? "active" : ""} ${i < patternStep ? "done" : ""}"><strong>${s.label}</strong><p>${s.title}</p></div>`).join("")}</div>
        <div class="controls"><button class="secondary-button" id="prevPatternStep">← Previous</button><button class="primary-button" id="nextPatternStep">Next Step →</button><button class="ghost-button" id="resetPatternStep">Reset</button><button class="ghost-button" id="presentPattern">Present Pattern</button></div>
      </section>
      <aside>
        <section class="panel"><h2>Pattern value</h2><p class="panel-note">${pattern.value}</p></section>
        <section class="panel" style="margin-top:1rem;"><h2>Core components</h2><div class="component-cloud">${pattern.components.map(x => `<span class="tag">${x}</span>`).join("")}</div></section>
        <section class="panel" style="margin-top:1rem;"><h2>Failure watchlist</h2><div class="schedule-block">${pattern.risks.map(x => `<div class="audit-item"><strong>⚠ ${x}</strong></div>`).join("")}</div></section>
      </aside>
    </div>

    <section class="panel v2-section">
      <div class="section-head"><div><p class="eyebrow">Concept Map</p><h2>How agentic components connect</h2></div><button class="secondary-button" id="conceptSlides">Present Concept Map</button></div>
      <div class="concept-map">${CONTENT.conceptMap.map(group => `<article class="concept-cluster"><h3>${group.group}</h3><div class="component-cloud">${group.nodes.map(n => `<span class="tag">${n}</span>`).join("")}</div><p>${group.insight}</p></article>`).join("")}</div>
    </section>

    <section class="panel v2-section">
      <div class="section-head"><div><p class="eyebrow">Enterprise Case Study Mode</p><h2>${caseStudy.title}</h2><p class="panel-note">${caseStudy.problem}</p></div><button class="secondary-button" id="caseSlides">Present Case Study</button></div>
      <div class="path-strip">${CONTENT.caseStudies.map(c => `<button class="path-chip ${c.id === caseStudyId ? "active" : ""}" data-case="${c.id}">${c.title}</button>`).join("")}</div>
      <div class="case-study-layout">
        <div class="info-box"><p class="eyebrow">Pattern</p><h3>${caseStudy.pattern}</h3><p>${caseStudy.roi}</p></div>
        <div class="info-box"><p class="eyebrow">Agents</p><div class="component-cloud">${caseStudy.agents.map(a => `<span class="tag">${a}</span>`).join("")}</div></div>
        <div class="info-box"><p class="eyebrow">Data Sources</p><div class="component-cloud">${caseStudy.dataSources.map(a => `<span class="tag">${a}</span>`).join("")}</div></div>
        <div class="info-box"><p class="eyebrow">Tools</p><div class="component-cloud">${caseStudy.tools.map(a => `<span class="tag">${a}</span>`).join("")}</div></div>
        <div class="info-box"><p class="eyebrow">Risks</p>${caseStudy.risks.map(r => `<p class="panel-note">⚠ ${r}</p>`).join("")}</div>
        <div class="info-box"><p class="eyebrow">Metrics</p>${caseStudy.metrics.map(m => `<p class="panel-note">📈 ${m}</p>`).join("")}</div>
      </div>
      <div class="architecture-flow case-flow">${caseStudy.flow.map((f, i) => `<div class="flow-box"><strong>${i + 1}. ${f}</strong><p>${i === 0 ? "Start with governed intake." : i === caseStudy.flow.length - 1 ? "End with traceable action or approval." : "Transform evidence into the next controlled step."}</p></div>`).join("")}</div>
    </section>

    <section class="panel v2-section">
      <p class="eyebrow">Legacy Runtime Trace</p>
      <h2>${CONTENT.simulator.title}</h2>
      <p class="panel-note">The original v0.1 meta-agent runtime remains useful as a lower-level trace view: intake → policy → context → plan → registry → execute → validate → memory → response.</p>
      <div class="hero-actions"><button class="secondary-button" id="presentRuntimeTrace">Present Runtime Trace</button></div>
    </section>
  `;
  document.querySelectorAll("[data-pattern]").forEach(b => b.addEventListener("click", () => { architecturePatternId = b.dataset.pattern; simStep = 0; renderSimulator(); }));
  document.querySelectorAll("[data-case]").forEach(b => b.addEventListener("click", () => { caseStudyId = b.dataset.case; renderSimulator(); }));
  $("prevPatternStep").addEventListener("click", () => { simStep = Math.max(0, simStep - 1); renderSimulator(); });
  $("nextPatternStep").addEventListener("click", () => { simStep = Math.min(pattern.stages.length - 1, simStep + 1); if (simStep === pattern.stages.length - 1) { state.simulatorRuns = (state.simulatorRuns || 0) + 1; saveState(); } renderSimulator(); });
  $("resetPatternStep").addEventListener("click", () => { simStep = 0; renderSimulator(); });
  $("presentPattern").addEventListener("click", () => startPatternSlides(pattern));
  $("conceptSlides").addEventListener("click", startConceptSlides);
  $("caseSlides").addEventListener("click", () => startCaseStudySlides(caseStudy));
  $("presentRuntimeTrace").addEventListener("click", startSimulatorSlides);
}

function renderPractice() {
  $("practiceScreen").innerHTML = `
    <div class="hero-card" style="margin-bottom:1rem;"><p class="eyebrow">Practice Labs v0.2</p><h2>Design, score, and debug agentic systems.</h2><p class="hero-subtitle">The practice page now includes classic decision labs, a build-a-system blueprint lab, and a failure/debugging lab.</p></div>
    <section class="panel v2-section"><p class="eyebrow">Classic Architecture Choices</p><h2>Choose the safest design instinct</h2><div class="lab-grid">${CONTENT.labs.map(renderLab).join("")}</div></section>
    <section class="panel v2-section" id="systemBuilderBox">${renderSystemBuilder()}</section>
    <section class="panel v2-section" id="failureLabBox">${renderFailureLab()}</section>
  `;
  CONTENT.labs.forEach(lab => {
    document.querySelectorAll(`[data-lab="${lab.id}"]`).forEach(input => input.addEventListener("change", () => {
      const choice = lab.choices[Number(input.value)];
      state.labs[lab.id] = { choice: Number(input.value), score: choice.score, at: new Date().toISOString() };
      saveState();
      $(`result-${lab.id}`).textContent = `${choice.score > 0 ? "Good choice." : choice.score === 0 ? "Safe but limited." : "Risk detected."} ${choice.feedback}`;
      renderProgress();
    }));
  });
  bindSystemBuilder();
  bindFailureLab();
}

function renderSystemBuilder() {
  const challenge = CONTENT.systemBuilder.challenges.find(c => c.id === buildChallengeId) || CONTENT.systemBuilder.challenges[0];
  const selected = state.systemBuilder[challenge.id] || [];
  const result = scoreSystemBuilder(challenge, selected);
  return `
    <div class="section-head"><div><p class="eyebrow">Build-a-System Lab</p><h2>${challenge.title}</h2><p class="panel-note">${challenge.note}</p></div><button class="secondary-button" id="builderWorksheet">Export Blueprint</button></div>
    <div class="path-strip">${CONTENT.systemBuilder.challenges.map(c => `<button class="path-chip ${c.id === challenge.id ? "active" : ""}" data-builder-challenge="${c.id}">${c.title}</button>`).join("")}</div>
    <div class="builder-grid">
      ${CONTENT.systemBuilder.components.map(c => `<label class="choice builder-choice"><input type="checkbox" data-builder-component="${c.id}" ${selected.includes(c.id) ? "checked" : ""}/><span>${c.label}</span></label>`).join("")}
    </div>
    <div class="result-box"><strong>Blueprint score: ${result.score}%</strong><br>${result.message}</div>
    <div class="grid-2" style="margin-top:1rem;">
      <div class="info-box"><p class="eyebrow">Missing required controls</p>${result.missing.length ? result.missing.map(id => `<p class="panel-note">⚠ ${componentLabel(id)}</p>`).join("") : `<p class="panel-note">No required controls missing.</p>`}</div>
      <div class="info-box"><p class="eyebrow">Useful bonus controls</p>${result.bonusMissing.length ? result.bonusMissing.map(id => `<p class="panel-note">＋ ${componentLabel(id)}</p>`).join("") : `<p class="panel-note">All bonus controls selected.</p>`}</div>
    </div>
  `;
}
function componentLabel(id) {
  return CONTENT.systemBuilder.components.find(c => c.id === id)?.label || id;
}
function scoreSystemBuilder(challenge, selected) {
  const missing = challenge.required.filter(id => !selected.includes(id));
  const bonusMissing = challenge.bonus.filter(id => !selected.includes(id));
  const requiredScore = Math.round(((challenge.required.length - missing.length) / challenge.required.length) * 85);
  const bonusScore = Math.round(((challenge.bonus.length - bonusMissing.length) / Math.max(1, challenge.bonus.length)) * 15);
  const score = Math.max(0, Math.min(100, requiredScore + bonusScore));
  let message = "Solid blueprint. Explain why each selected control exists and how it will be operated.";
  if (score < 60) message = "Blueprint is incomplete. Add missing governance, evaluation, and observability before calling it production-ready.";
  else if (score < 85) message = "Good direction, but a few controls are still missing. Production readiness is not only about agents and tools.";
  return { score, missing, bonusMissing, message };
}
function bindSystemBuilder() {
  document.querySelectorAll("[data-builder-challenge]").forEach(b => b.addEventListener("click", () => { buildChallengeId = b.dataset.builderChallenge; state.buildChallengeId = buildChallengeId; saveState(); renderPractice(); }));
  document.querySelectorAll("[data-builder-component]").forEach(input => input.addEventListener("change", () => {
    const challenge = CONTENT.systemBuilder.challenges.find(c => c.id === buildChallengeId) || CONTENT.systemBuilder.challenges[0];
    const selected = [...document.querySelectorAll("[data-builder-component]:checked")].map(x => x.dataset.builderComponent);
    state.systemBuilder[challenge.id] = selected;
    saveState();
    $("systemBuilderBox").innerHTML = renderSystemBuilder();
    bindSystemBuilder();
  }));
  if ($("builderWorksheet")) $("builderWorksheet").addEventListener("click", exportBuilderBlueprint);
}
function renderFailureLab() {
  return `
    <div class="section-head"><div><p class="eyebrow">Failure and Debugging Lab</p><h2>Diagnose the first control that failed</h2><p class="panel-note">Agent incidents should be debugged through traces: plan, context, tool, policy, memory, validation, and output.</p></div><button class="secondary-button" id="failureSlides">Present Failures</button></div>
    <div class="lab-grid">${CONTENT.failureLab.map(f => {
      const picked = state.failureAnswers[f.id];
      return `<article class="lab-card"><p class="eyebrow">Failure Mode</p><h3>${f.title}</h3><p><strong>Symptom:</strong> ${f.symptom}</p><div class="choice-list">${f.choices.map((c, i) => `<button class="quiz-option ${picked === i ? (i === f.answer ? "correct" : "wrong") : ""}" data-failure="${f.id}" data-failure-choice="${i}">${c}</button>`).join("")}</div><div class="result-box">${picked === undefined ? "Choose a diagnosis." : picked === f.answer ? `Correct. ${f.correct}` : `Not sufficient. ${f.correct}`}</div></article>`;
    }).join("")}</div>
  `;
}
function bindFailureLab() {
  document.querySelectorAll("[data-failure]").forEach(btn => btn.addEventListener("click", () => {
    state.failureAnswers[btn.dataset.failure] = Number(btn.dataset.failureChoice);
    saveState();
    $("failureLabBox").innerHTML = renderFailureLab();
    bindFailureLab();
  }));
  if ($("failureSlides")) $("failureSlides").addEventListener("click", startFailureSlides);
}

function renderTrainer() {
  $("trainerScreen").innerHTML = `
    <div class="trainer-layout">
      <section class="panel"><p class="eyebrow">Trainer Command Center v0.2</p><h2>Workshop plans</h2><div class="schedule-block">${CONTENT.trainer.workshops.map((w, i) => `<div class="info-box"><h3>${w.title}</h3>${w.blocks.map(b => `<p class="panel-note">${b}</p>`).join("")}<button class="secondary-button" data-workshop="${i}">Present Plan</button></div>`).join("")}</div></section>
      <section class="panel"><p class="eyebrow">Audience Framing</p><h2>Explain at the right abstraction level</h2><div class="schedule-block">${CONTENT.trainer.audienceFrames.map(a => `<div class="worksheet-card"><strong>${a.label}</strong><p>${a.explanation}</p></div>`).join("")}</div><hr class="soft" /><h3>Facilitation script</h3>${CONTENT.trainer.facilitationScript.map((s, i) => `<p class="panel-note"><strong>${i + 1}.</strong> ${s}</p>`).join("")}<div class="hero-actions"><button class="primary-button" id="trainerSlidesButton">Start Trainer Slides</button><button class="secondary-button" id="trainerWorksheetButton">Download Trainer Worksheet</button></div></section>
    </div>
    <section class="panel v2-section"><p class="eyebrow">Activity Cards</p><h2>Group exercises</h2><div class="grid-3">${CONTENT.trainer.activityCards.map((a, i) => `<div class="worksheet-card"><strong>Activity ${i + 1}</strong><p>${a}</p></div>`).join("")}</div></section>
  `;
  document.querySelectorAll("[data-workshop]").forEach(b => b.addEventListener("click", () => startWorkshopSlides(Number(b.dataset.workshop))));
  $("trainerSlidesButton").addEventListener("click", startTrainerSlides);
  $("trainerWorksheetButton").addEventListener("click", downloadWorksheet);
}

function startPatternSlides(pattern) {
  activeSlides = [
    { title: pattern.name, body: `Best for: ${pattern.bestFor}\n\nAvoid when: ${pattern.avoidWhen}\n\nValue: ${pattern.value}` },
    { title: "Core components", body: pattern.components.join("\n") },
    ...pattern.stages.map((s, i) => ({ title: `${i + 1}. ${s.label}: ${s.title}`, body: `${s.what}\n\nWhy it matters: ${s.why}` })),
    { title: "Failure watchlist", body: pattern.risks.join("\n") }
  ];
  activeSlideIndex = 0;
  renderSlides();
}
function startConceptSlides() {
  activeSlides = CONTENT.conceptMap.map(g => ({ title: g.group, body: `${g.nodes.join(" → ")}\n\n${g.insight}` }));
  activeSlideIndex = 0;
  renderSlides();
}
function startCaseStudySlides(caseStudy) {
  activeSlides = [
    { title: caseStudy.title, body: `${caseStudy.problem}\n\nPattern: ${caseStudy.pattern}\n\nROI: ${caseStudy.roi}` },
    { title: "Agents", body: caseStudy.agents.join("\n") },
    { title: "Data and tools", body: `Data sources:\n${caseStudy.dataSources.join("\n")}\n\nTools:\n${caseStudy.tools.join("\n")}` },
    { title: "Risks and metrics", body: `Risks:\n${caseStudy.risks.join("\n")}\n\nMetrics:\n${caseStudy.metrics.join("\n")}` },
    { title: "Workflow", body: caseStudy.flow.map((f, i) => `${i + 1}. ${f}`).join("\n") }
  ];
  activeSlideIndex = 0;
  renderSlides();
}
function startFailureSlides() {
  activeSlides = CONTENT.failureLab.map(f => ({ title: f.title, body: `Symptom: ${f.symptom}\n\nCorrect fix: ${f.correct}` }));
  activeSlideIndex = 0;
  renderSlides();
}
function startTrainerSlides() {
  activeSlides = [
    { title: "Agentic AI Systems Lab v0.2", body: "Teach agentic AI as controlled systems engineering: architecture, tools, memory, policy, evaluation, and operations." },
    { title: "Boundary model", body: "Chatbot answers. RAG grounds. Copilot assists. Agent acts under control. Multi-agent system coordinates specialists." },
    { title: "Use the simulator", body: "Pick a pattern, step through its stages, then compare against an enterprise case study." },
    { title: "Use the labs", body: "Have learners assemble a blueprint and diagnose failure modes before calling a system production-ready." },
    { title: "Workshop close", body: "Learners should leave able to classify use cases, choose an orchestration pattern, define guardrails, and review operational readiness." }
  ];
  activeSlideIndex = 0;
  renderSlides();
}
function exportBuilderBlueprint() {
  const challenge = CONTENT.systemBuilder.challenges.find(c => c.id === buildChallengeId) || CONTENT.systemBuilder.challenges[0];
  const selected = state.systemBuilder[challenge.id] || [];
  const result = scoreSystemBuilder(challenge, selected);
  const lines = [
    `# ${challenge.title} Blueprint`,
    "",
    `Readiness Score: ${result.score}%`,
    "",
    "## Selected Components",
    ...selected.map(id => `- [x] ${componentLabel(id)}`),
    "",
    "## Missing Required Controls",
    ...(result.missing.length ? result.missing.map(id => `- [ ] ${componentLabel(id)}`) : ["None"]),
    "",
    "## Recommended Interpretation",
    result.message
  ];
  downloadText(`${challenge.id}_blueprint.md`, lines.join("\n"), "text/markdown");
}

function renderGuide() {
  $("guideScreen").innerHTML = `
    <div class="hero-card" style="margin-bottom:1rem;"><p class="eyebrow">Student Guide</p><h2>Recommended learning sequence</h2><p class="hero-subtitle">Use the platform as a guided lab. The strongest path is: learn the boundary, simulate architectures, study real cases, build a blueprint, then debug failures.</p></div>
    <div class="guide-list">
      <div class="info-box"><h3>1. Start with Beginner path</h3><p>Complete <strong>What Makes AI Agentic?</strong> and <strong>The Agent Loop</strong> before architecture topics.</p></div>
      <div class="info-box"><h3>2. Open Architecture Simulator</h3><p>Compare single-agent, planner-executor, supervisor-worker, debate, HITL, and hub patterns. Focus on when to use and when not to use each.</p></div>
      <div class="info-box"><h3>3. Study enterprise cases</h3><p>Procurement, DevOps, code review, and data analyst cases show how agents, data sources, tools, risks, metrics, and ROI fit together.</p></div>
      <div class="info-box"><h3>4. Build a system blueprint</h3><p>Use the Build-a-System Lab to select required controls. Missing policy, evaluation, or observability means the system is not production-ready.</p></div>
      <div class="info-box"><h3>5. Debug like an operator</h3><p>Use the Failure Lab to diagnose loop, tool, memory, and data-exposure issues from trace evidence.</p></div>
      <div class="info-box"><h3>6. Trainer usage</h3><p>For a class, use audience framing, 30/60/90-minute plans, presenter mode, and group exercises.</p></div>
    </div>`;
}

function downloadWorksheet() {
  const lines = [];
  lines.push(`# ${CONTENT.meta.title} ${CONTENT.meta.version} Worksheet`);
  lines.push(`\n## Learning Flow\n${CONTENT.meta.corePattern}`);
  lines.push(`\n## Architecture Pattern Review`);
  CONTENT.architecturePatterns.forEach(p => lines.push(`- ${p.name}: best for ${p.bestFor}`));
  lines.push(`\n## Enterprise Case Study Template`);
  ["Business problem", "Selected pattern", "Agents", "Data sources", "Tools", "Risks", "Metrics", "ROI", "Human approval points"].forEach((x, i) => lines.push(`${i + 1}. ${x}:`));
  lines.push(`\n## Build-a-System Checklist`);
  CONTENT.systemBuilder.components.forEach(c => lines.push(`- [ ] ${c.label}`));
  lines.push(`\n## Failure Debugging Checklist`);
  ["Find first trace divergence", "Classify root cause", "Check context freshness", "Check tool permissions", "Check stop criteria", "Add regression scenario", "Update policy or documentation"].forEach(x => lines.push(`- [ ] ${x}`));
  lines.push(`\n## Topic Catalog`);
  CONTENT.topics.forEach(t => lines.push(`- ${t.title} (${t.level}, ${t.path})`));
  downloadText("agentic_ai_systems_lab_v0_2_worksheet.md", lines.join("\n"), "text/markdown");
}



// v0.3 interactive layer: provider landscape, routing simulator, same-agent comparison, stack builder, and provider governance.
state.providerBuilder = state.providerBuilder || {};
state.providerFailures = state.providerFailures || {};
let providerCategoryId = state.providerCategoryId || CONTENT.providers.categories[0].id;
let providerUseCaseId = state.providerUseCaseId || CONTENT.providers.useCases[0].id;
let providerBuildChallengeId = state.providerBuildChallengeId || CONTENT.providers.builder.challenges[0].id;

function currentProviderCategory() {
  return CONTENT.providers.categories.find(c => c.id === providerCategoryId) || CONTENT.providers.categories[0];
}
function currentProviderUseCase() {
  return CONTENT.providers.useCases.find(u => u.id === providerUseCaseId) || CONTENT.providers.useCases[0];
}
function currentProviderChallenge() {
  return CONTENT.providers.builder.challenges.find(c => c.id === providerBuildChallengeId) || CONTENT.providers.builder.challenges[0];
}
function providerComponentLabel(id) {
  const c = CONTENT.providers.builder.components.find(x => x.id === id);
  return c ? `${c.label} — ${c.value}` : id;
}
function scoreProviderStack(challenge, selected) {
  const required = challenge.required || [];
  const bonus = challenge.bonus || [];
  const requiredHits = required.filter(id => selected.includes(id));
  const bonusHits = bonus.filter(id => selected.includes(id));
  const score = Math.min(100, Math.round((requiredHits.length / required.length) * 78 + (bonus.length ? (bonusHits.length / bonus.length) * 22 : 0)));
  const missing = required.filter(id => !selected.includes(id));
  let message = "Prototype only. The stack is missing required control layers.";
  if (score >= 90) message = "Production-candidate blueprint. Review data policy, vendor contracts, eval coverage, and operations ownership before rollout.";
  else if (score >= 70) message = "Strong learning blueprint. Add remaining controls before calling it production-ready.";
  else if (score >= 45) message = "Partial architecture. It has useful parts but lacks enough governance/resilience to be trusted.";
  return { score, missing, requiredHits, bonusHits, message };
}

function renderProviders() {
  if (!$('providersScreen')) return;
  state.providerCategoryId = providerCategoryId;
  state.providerUseCaseId = providerUseCaseId;
  state.providerBuildChallengeId = providerBuildChallengeId;
  saveState();
  const category = currentProviderCategory();
  const useCase = currentProviderUseCase();
  const totalTools = CONTENT.providers.categories.reduce((sum, c) => sum + c.tools.length, 0);
  $('providersScreen').innerHTML = `
    <section class="hero-card provider-hero">
      <p class="eyebrow">v0.4 Provider & Tooling Strategy Lab</p>
      <h2 class="hero-title">Select the <span>right layer</span> before the right logo.</h2>
      <p class="hero-subtitle">This module teaches how to combine model providers, coding agents, orchestration frameworks, workflow automation, RAG/memory, observability, protocols, and enterprise runtimes into one governed agentic system.</p>
      <div class="hero-actions">
        <button class="primary-button" id="providerLandscapeSlides">Present Provider Landscape</button>
        <button class="secondary-button" id="providerUseCaseSlides">Present Selected Use Case</button>
        <button class="ghost-button" id="downloadProviderWorksheet">Download Provider Worksheet</button>
      </div>
    </section>
    <section class="provider-metrics">
      <div class="stat-card"><strong>${CONTENT.providers.categories.length}</strong><span>stack categories</span></div>
      <div class="stat-card"><strong>${totalTools}</strong><span>providers, frameworks, protocols, and tools represented</span></div>
      <div class="stat-card"><strong>${CONTENT.providers.useCases.length}</strong><span>enterprise routing simulations</span></div>
      <div class="stat-card"><strong>${CONTENT.providers.failureLab.length}</strong><span>provider failure drills</span></div>
    </section>

    <section class="panel v2-section">
      <div class="section-head"><div><p class="eyebrow">Provider Landscape Explorer</p><h2>${category.icon} ${category.label}</h2><p class="panel-note">${category.role}</p></div><button class="secondary-button" id="exportProviderCatalog">Export Catalog</button></div>
      <div class="path-strip">${CONTENT.providers.categories.map(c => `<button class="path-chip ${c.id === providerCategoryId ? 'active' : ''}" data-provider-category="${c.id}">${c.icon} ${c.label}</button>`).join('')}</div>
      <div class="provider-category-note"><strong>When to use:</strong> ${category.whenToUse}</div>
      <div class="provider-card-grid">${category.tools.map(t => renderProviderCard(t)).join('')}</div>
    </section>

    <section class="panel v2-section">
      <div class="section-head"><div><p class="eyebrow">Provider Selection Simulator</p><h2>${useCase.title}</h2><p class="panel-note">${useCase.objective}</p></div><button class="secondary-button" id="exportProviderStack">Export Stack Blueprint</button></div>
      <div class="path-strip">${CONTENT.providers.useCases.map(u => `<button class="path-chip ${u.id === providerUseCaseId ? 'active' : ''}" data-provider-use-case="${u.id}">${u.title}</button>`).join('')}</div>
      <div class="provider-simulator-grid">
        <div class="provider-table-card"><h3>Recommended stack</h3><div class="provider-stack-table">${useCase.stack.map(row => `<div class="provider-stack-row"><strong>${row.layer}</strong><span>${row.primary}</span><small>${row.why}</small></div>`).join('')}</div></div>
        <div class="provider-table-card"><h3>Routing simulation</h3><div class="provider-stack-table">${useCase.routes.map((row, i) => `<div class="provider-stack-row"><strong>${i + 1}. ${row[0]}</strong><span>${row[1]}</span><small>Route by capability, risk, context sensitivity, and fallback need.</small></div>`).join('')}</div></div>
        <div class="provider-table-card"><h3>Required controls</h3><div class="component-cloud">${useCase.requiredControls.map(x => `<span class="tag">${x}</span>`).join('')}</div><p class="panel-note">A provider stack is incomplete if it lacks approval, observability, fallback, and policy controls for high-impact actions.</p></div>
      </div>
    </section>

    <section class="panel v2-section" id="providerBuilderBox">${renderProviderBuilder()}</section>

    <section class="panel v2-section">
      <div class="section-head"><div><p class="eyebrow">Same Agent, Different Stack</p><h2>${CONTENT.providers.sameAgent.title}</h2><p class="panel-note">${CONTENT.providers.sameAgent.scenario}</p></div><button class="secondary-button" id="sameAgentSlides">Present Comparison</button></div>
      <div class="same-agent-grid">${CONTENT.providers.sameAgent.options.map(o => `<article class="same-agent-card"><p class="eyebrow">${o.buildStyle}</p><h3>${o.stack}</h3><p>${o.bestFit}</p><div class="component-cloud">${o.strengths.map(s => `<span class="tag">${s}</span>`).join('')}</div></article>`).join('')}</div>
    </section>

    <section class="panel v2-section" id="providerFailureBox">${renderProviderFailureLab()}</section>

    <section class="panel v2-section">
      <p class="eyebrow">Cost / Privacy / Governance Checklist</p>
      <h2>Provider decisions are architecture decisions.</h2>
      <div class="governance-grid">${CONTENT.providers.governanceChecklist.map(g => `<article class="governance-card"><h3>${g.area}</h3>${g.checks.map(c => `<label class="check-row"><input type="checkbox" /> <span>${c}</span></label>`).join('')}</article>`).join('')}</div>
    </section>

    <section class="panel v2-section">
      <p class="eyebrow">Research-backed source notes</p>
      <h2>What the platform content is grounded on</h2>
      <div class="source-note-grid">${CONTENT.providers.sourceNotes.map(s => `<div class="source-note"><strong>${s.label}</strong><p>${s.note}</p></div>`).join('')}</div>
    </section>
  `;
  bindProviderEvents();
}
function renderProviderCard(t) {
  return `<article class="provider-card"><div class="card-tags"><span class="tag">${t.type}</span><span class="tag">role: ${t.agentRole}</span></div><h3>${t.name}</h3><p><strong>Best for:</strong> ${t.bestFor}</p><p><strong>Watch:</strong> ${t.weakness}</p></article>`;
}
function renderProviderBuilder() {
  const challenge = currentProviderChallenge();
  const selected = state.providerBuilder[challenge.id] || [];
  const result = scoreProviderStack(challenge, selected);
  const components = CONTENT.providers.builder.components;
  return `
    <div class="section-head"><div><p class="eyebrow">Multi-Provider Architecture Builder</p><h2>${challenge.title}</h2><p class="panel-note">Select the stack layers required for a production-minded architecture. The score penalizes missing governance, fallback, tracing, and HITL layers.</p></div><div class="score-pill">${result.score}% ready</div></div>
    <div class="path-strip">${CONTENT.providers.builder.challenges.map(c => `<button class="path-chip ${c.id === providerBuildChallengeId ? 'active' : ''}" data-provider-build-challenge="${c.id}">${c.title}</button>`).join('')}</div>
    <div class="builder-grid">${components.map(c => `<label class="choice builder-choice"><input type="checkbox" data-provider-component="${c.id}" ${selected.includes(c.id) ? 'checked' : ''}/><span><strong>${c.label}</strong><small>${c.value}</small></span></label>`).join('')}</div>
    <div class="builder-result-grid">
      <div class="result-box"><strong>Readiness:</strong> ${result.message}<br/><br/><strong>Missing required layers:</strong> ${result.missing.length ? result.missing.map(providerComponentLabel).join('; ') : 'None'}</div>
      <div class="result-box"><strong>Required hits:</strong> ${result.requiredHits.length}/${challenge.required.length}<br/><strong>Bonus hits:</strong> ${result.bonusHits.length}/${challenge.bonus.length}<br/><strong>Interpretation:</strong> ${result.score >= 90 ? 'candidate for design review' : result.score >= 70 ? 'good lab blueprint' : 'needs architecture work'}</div>
    </div>
    <div class="hero-actions"><button class="primary-button" id="exportProviderBuild">Export This Blueprint</button><button class="ghost-button" id="resetProviderBuild">Reset Builder</button></div>
  `;
}
function renderProviderFailureLab() {
  return `
    <div class="section-head"><div><p class="eyebrow">Provider Failure Lab</p><h2>Diagnose bad provider/tool choices</h2><p class="panel-note">The failure point is often not the model. It may be routing, workflow boundaries, missing evals, broad tool access, or absent fallback.</p></div><button class="secondary-button" id="providerFailureSlides">Present Provider Failures</button></div>
    <div class="lab-grid">${CONTENT.providers.failureLab.map(f => {
      const picked = state.providerFailures[f.id];
      return `<article class="lab-card"><p class="eyebrow">Provider Failure</p><h3>${f.title}</h3><p><strong>Symptom:</strong> ${f.symptom}</p><div class="choice-list">${f.choices.map((c, i) => `<button class="quiz-option ${picked === i ? (i === f.answer ? 'correct' : 'wrong') : ''}" data-provider-failure="${f.id}" data-provider-failure-choice="${i}">${c}</button>`).join('')}</div><div class="result-box">${picked === undefined ? 'Choose the first fix.' : picked === f.answer ? `Correct. ${f.correct}` : `Not sufficient. ${f.correct}`}</div></article>`;
    }).join('')}</div>
  `;
}
function bindProviderEvents() {
  document.querySelectorAll('[data-provider-category]').forEach(b => b.addEventListener('click', () => { providerCategoryId = b.dataset.providerCategory; renderProviders(); }));
  document.querySelectorAll('[data-provider-use-case]').forEach(b => b.addEventListener('click', () => { providerUseCaseId = b.dataset.providerUseCase; renderProviders(); }));
  document.querySelectorAll('[data-provider-build-challenge]').forEach(b => b.addEventListener('click', () => { providerBuildChallengeId = b.dataset.providerBuildChallenge; renderProviders(); }));
  document.querySelectorAll('[data-provider-component]').forEach(input => input.addEventListener('change', () => {
    const challenge = currentProviderChallenge();
    const selected = [...document.querySelectorAll('[data-provider-component]:checked')].map(x => x.dataset.providerComponent);
    state.providerBuilder[challenge.id] = selected;
    saveState();
    renderProviders();
  }));
  document.querySelectorAll('[data-provider-failure]').forEach(btn => btn.addEventListener('click', () => {
    state.providerFailures[btn.dataset.providerFailure] = Number(btn.dataset.providerFailureChoice);
    saveState();
    renderProviders();
  }));
  const map = {
    providerLandscapeSlides: startProviderLandscapeSlides,
    providerUseCaseSlides: () => startProviderUseCaseSlides(currentProviderUseCase()),
    sameAgentSlides: startSameAgentSlides,
    providerFailureSlides: startProviderFailureSlides,
    downloadProviderWorksheet: downloadProviderWorksheet,
    exportProviderCatalog: exportProviderCatalog,
    exportProviderStack: () => exportSelectedProviderStack(currentProviderUseCase()),
    exportProviderBuild: exportProviderBuild,
    resetProviderBuild: () => { const c = currentProviderChallenge(); state.providerBuilder[c.id] = []; saveState(); renderProviders(); }
  };
  Object.entries(map).forEach(([id, fn]) => { const el = $(id); if (el) el.addEventListener('click', fn); });
}
function startProviderLandscapeSlides() {
  activeSlides = [
    { title: 'Provider strategy principle', body: 'Do not ask one provider to do everything. Classify the stack layer first: model, coding, orchestration, workflow, RAG, eval, observability, runtime, or protocol.' },
    ...CONTENT.providers.categories.map(c => ({ title: `${c.icon} ${c.label}`, body: `${c.role}\n\nWhen to use: ${c.whenToUse}\n\nExamples: ${c.tools.map(t => t.name).join(', ')}` })),
    { title: 'Production rule', body: 'Every provider boundary needs data policy, cost policy, fallback, traceability, and evaluation coverage.' }
  ];
  activeSlideIndex = 0; renderSlides();
}
function startProviderUseCaseSlides(useCase) {
  activeSlides = [
    { title: useCase.title, body: useCase.objective },
    { title: 'Recommended stack', body: useCase.stack.map(s => `${s.layer}: ${s.primary}\nWhy: ${s.why}`).join('\n\n') },
    { title: 'Routing simulation', body: useCase.routes.map((r, i) => `${i + 1}. ${r[0]} → ${r[1]}`).join('\n') },
    { title: 'Required controls', body: useCase.requiredControls.join('\n') }
  ];
  activeSlideIndex = 0; renderSlides();
}
function startSameAgentSlides() {
  activeSlides = [
    { title: CONTENT.providers.sameAgent.title, body: CONTENT.providers.sameAgent.scenario },
    ...CONTENT.providers.sameAgent.options.map(o => ({ title: o.stack, body: `${o.buildStyle}\n\nBest fit: ${o.bestFit}\n\nStrengths: ${o.strengths.join(', ')}` }))
  ];
  activeSlideIndex = 0; renderSlides();
}
function startProviderFailureSlides() {
  activeSlides = CONTENT.providers.failureLab.map(f => ({ title: f.title, body: `Symptom: ${f.symptom}\n\nCorrect fix: ${f.correct}` }));
  activeSlideIndex = 0; renderSlides();
}
function exportProviderCatalog() {
  const lines = [`# Agentic AI Provider Catalog`, '', `Generated from ${CONTENT.meta.title} ${CONTENT.meta.version}`, ''];
  CONTENT.providers.categories.forEach(c => {
    lines.push(`## ${c.label}`, '', c.role, '', `When to use: ${c.whenToUse}`, '');
    c.tools.forEach(t => lines.push(`- ${t.name} (${t.type}) — Best for: ${t.bestFor}. Watch: ${t.weakness}. Agent role: ${t.agentRole}.`));
    lines.push('');
  });
  downloadText('agentic_provider_catalog_v0_4.md', lines.join('\n'), 'text/markdown');
}
function exportSelectedProviderStack(useCase) {
  const lines = [`# ${useCase.title} Provider Stack`, '', useCase.objective, '', '## Recommended Stack'];
  useCase.stack.forEach(s => lines.push(`- **${s.layer}:** ${s.primary} — ${s.why}`));
  lines.push('', '## Routing Simulation');
  useCase.routes.forEach((r, i) => lines.push(`${i + 1}. ${r[0]} → ${r[1]}`));
  lines.push('', '## Required Controls');
  useCase.requiredControls.forEach(c => lines.push(`- [ ] ${c}`));
  downloadText(`${useCase.id}_provider_stack.md`, lines.join('\n'), 'text/markdown');
}
function exportProviderBuild() {
  const challenge = currentProviderChallenge();
  const selected = state.providerBuilder[challenge.id] || [];
  const result = scoreProviderStack(challenge, selected);
  const lines = [`# ${challenge.title}`, '', `Readiness Score: ${result.score}%`, '', '## Selected Layers'];
  selected.forEach(id => lines.push(`- [x] ${providerComponentLabel(id)}`));
  lines.push('', '## Missing Required Layers');
  (result.missing.length ? result.missing : ['None']).forEach(id => lines.push(id === 'None' ? '- None' : `- [ ] ${providerComponentLabel(id)}`));
  lines.push('', '## Interpretation', result.message);
  downloadText(`${challenge.id}_blueprint_v0_4.md`, lines.join('\n'), 'text/markdown');
}
function downloadProviderWorksheet() {
  const lines = [`# Provider & Tooling Strategy Worksheet`, '', `Platform: ${CONTENT.meta.title} ${CONTENT.meta.version}`, '', '## Provider Selection Questions'];
  ['What is the task category?', 'Which stack layer should own it?', 'Which provider is primary and why?', 'What is the fallback?', 'What data is exposed?', 'What must be logged?', 'Which eval proves safety and quality?', 'Where is human approval required?'].forEach((q, i) => lines.push(`${i + 1}. ${q}`));
  lines.push('', '## Stack Layers');
  CONTENT.providers.categories.forEach(c => lines.push(`- ${c.label}: ${c.role}`));
  lines.push('', '## Governance Checklist');
  CONTENT.providers.governanceChecklist.forEach(g => { lines.push(`\n### ${g.area}`); g.checks.forEach(c => lines.push(`- [ ] ${c}`)); });
  downloadText('provider_strategy_worksheet_v0_4.md', lines.join('\n'), 'text/markdown');
}

function renderAll() {
  renderHome();
  renderLearn();
  renderSimulator();
  renderPractice();
  renderProviders();
  renderProgress();
  renderGuide();
  renderTrainer();
  renderLesson();
}
function navigate(view) {
  currentView = view;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const screen = $(`${view}Screen`);
  if (screen) screen.classList.add('active');
  document.querySelectorAll('.rail-link').forEach(b => b.classList.toggle('active', b.dataset.view === view));
  document.querySelector('.side-rail').classList.remove('open');
  const titles = {
    home: 'Build mental models before building agents',
    learn: 'Explore agentic AI topics',
    simulator: 'Run guided architecture simulations',
    practice: 'Apply the concepts to scenarios',
    providers: 'Choose providers, tools, and runtimes deliberately',
    progress: 'Track learning progress',
    guide: 'Use the platform effectively',
    trainer: 'Run a classroom or workshop session',
    lesson: 'Focused lesson player'
  };
  $('pageTitle').textContent = titles[view] || CONTENT.meta.title;
  if (view === 'learn') renderLearn();
  if (view === 'providers') renderProviders();
  if (view === 'progress') renderProgress();
}

function renderHome() {
  const completed = Object.keys(state.completed).length;
  const total = CONTENT.topics.length;
  const caseCount = CONTENT.caseStudies.length;
  const patternCount = CONTENT.architecturePatterns.length;
  const toolCount = CONTENT.providers.categories.reduce((sum, c) => sum + c.tools.length, 0);
  $('homeScreen').innerHTML = `
    <div class="hero-grid">
      <section class="hero-card">
        <p class="eyebrow">${CONTENT.meta.version} · ${CONTENT.meta.releaseName}</p>
        <h2 class="hero-title">Learn <span>agentic systems</span> as architecture, providers, and operations.</h2>
        <p class="hero-subtitle">${CONTENT.meta.mission}</p>
        <div class="hero-actions">
          <button class="primary-button" id="startPathButton">Start Beginner Path</button>
          <button class="secondary-button" id="openSimulatorButton">Architecture Simulator</button>
          <button class="secondary-button" id="openProvidersButton">Provider Strategy Lab</button>
          <button class="ghost-button" id="downloadWorksheetButton">Download Worksheet</button>
        </div>
      </section>
      <aside class="side-summary">
        <div class="stat-card"><strong>${patternCount}</strong><span>architecture patterns for controlled multi-agent design</span></div>
        <div class="stat-card"><strong>${completed}/${total}</strong><span>topics completed · ${pct(completed, total)}% progress</span><div class="progress-track"><div class="progress-bar" style="width:${pct(completed, total)}%"></div></div></div>
        <div class="stat-card"><strong>${toolCount}</strong><span>provider/tool entries across models, coding agents, frameworks, workflow, RAG, observability, runtime, and protocols</span></div>
        <div class="stat-card"><strong>${caseCount}</strong><span>enterprise case studies mapped to agents, tools, risks, metrics, ROI, and provider stacks</span></div>
      </aside>
    </div>
    <section class="path-strip" aria-label="Learning paths">${CONTENT.paths.filter(p => p.id !== 'all').map(p => `<button class="path-chip" data-home-path="${p.id}">${p.label}</button>`).join('')}</section>
    <section class="grid-3">${CONTENT.roadmap.map((r, i) => `<div class="info-box"><p class="eyebrow">Stage ${i + 1}</p><h3>${r.title}</h3><p>${r.text}</p></div>`).join('')}</section>
    <section class="panel v2-section">
      <p class="eyebrow">v0.3 Upgrade</p>
      <h2>Provider & Tooling Strategy added</h2>
      <div class="upgrade-grid">
        <div class="upgrade-card"><strong>Provider Landscape</strong><p>Explore model providers, coding agents, frameworks, workflow tools, RAG/memory, observability, runtimes, and protocols by category.</p></div>
        <div class="upgrade-card"><strong>Selection Simulator</strong><p>Choose an enterprise use case and see provider-role mapping, routing choices, and required controls.</p></div>
        <div class="upgrade-card"><strong>Stack Builder</strong><p>Assemble a multi-provider architecture and get readiness scoring for missing layers.</p></div>
        <div class="upgrade-card"><strong>Provider Failure Lab</strong><p>Diagnose cost spikes, unsafe code changes, workflow/reasoning confusion, MCP/tool risk, and migration without evals.</p></div>
      </div>
    </section>`;
  $('startPathButton').addEventListener('click', () => { currentPath = 'beginner'; navigate('learn'); });
  $('openSimulatorButton').addEventListener('click', () => navigate('simulator'));
  $('openProvidersButton').addEventListener('click', () => navigate('providers'));
  $('downloadWorksheetButton').addEventListener('click', downloadWorksheet);
  document.querySelectorAll('[data-home-path]').forEach(b => b.addEventListener('click', () => { currentPath = b.dataset.homePath; navigate('learn'); }));
}

function renderGuide() {
  $('guideScreen').innerHTML = `
    <div class="hero-card" style="margin-bottom:1rem;"><p class="eyebrow">Student Guide</p><h2>Recommended learning sequence</h2><p class="hero-subtitle">Use the platform as a guided lab. The strongest path is: learn the boundary, simulate architectures, study provider/tool layers, build a stack, then debug failures.</p></div>
    <div class="guide-list">
      <div class="info-box"><h3>1. Start with Beginner path</h3><p>Complete <strong>What Makes AI Agentic?</strong> and <strong>The Agent Loop</strong> before architecture topics.</p></div>
      <div class="info-box"><h3>2. Open Architecture Simulator</h3><p>Compare single-agent, planner-executor, supervisor-worker, debate, HITL, and hub patterns.</p></div>
      <div class="info-box"><h3>3. Study Provider Strategy</h3><p>Open the Providers page and classify tools by layer: model, coding, framework, workflow, RAG, eval, observability, runtime, or protocol.</p></div>
      <div class="info-box"><h3>4. Run routing simulations</h3><p>For procurement, code review, DevOps, support, and data analyst cases, identify which provider handles which task and why.</p></div>
      <div class="info-box"><h3>5. Build a system blueprint</h3><p>Use both builders: architecture controls and provider stack layers. Missing policy, evaluation, observability, fallback, or HITL means it is not production-ready.</p></div>
      <div class="info-box"><h3>6. Debug like an operator</h3><p>Use the Failure Labs to diagnose loop, tool, memory, data-exposure, provider-routing, and migration failures from trace evidence.</p></div>
      <div class="info-box"><h3>7. Trainer usage</h3><p>For a class, use audience framing, provider strategy workshop, 30/60/90-minute plans, presenter mode, and group exercises.</p></div>
    </div>`;
}

function renderTrainer() {
  $('trainerScreen').innerHTML = `
    <div class="trainer-layout">
      <section class="panel"><p class="eyebrow">Trainer Command Center v0.3</p><h2>Workshop plans</h2><div class="schedule-block">${CONTENT.trainer.workshops.map((w, i) => `<div class="info-box"><h3>${w.title}</h3>${w.blocks.map(b => `<p class="panel-note">${b}</p>`).join('')}<button class="secondary-button" data-workshop="${i}">Present Plan</button></div>`).join('')}</div></section>
      <section class="panel"><p class="eyebrow">Audience Framing</p><h2>Explain at the right abstraction level</h2><div class="schedule-block">${CONTENT.trainer.audienceFrames.map(a => `<div class="worksheet-card"><strong>${a.label}</strong><p>${a.explanation}</p></div>`).join('')}</div><hr class="soft" /><h3>Facilitation script</h3>${CONTENT.trainer.facilitationScript.map((s, i) => `<p class="panel-note"><strong>${i + 1}.</strong> ${s}</p>`).join('')}<div class="hero-actions"><button class="primary-button" id="trainerSlidesButton">Start Trainer Slides</button><button class="secondary-button" id="providerWorkshopSlides">Provider Workshop Slides</button><button class="secondary-button" id="trainerWorksheetButton">Download Trainer Worksheet</button></div></section>
    </div>
    <section class="panel v2-section"><p class="eyebrow">Activity Cards</p><h2>Group exercises</h2><div class="grid-3">${CONTENT.trainer.activityCards.map((a, i) => `<div class="worksheet-card"><strong>Activity ${i + 1}</strong><p>${a}</p></div>`).join('')}<div class="worksheet-card"><strong>Provider activity</strong><p>Give each group one use case. They must classify stack layers, choose primary/fallback providers, name data exposed to each provider, and define evals before rollout.</p></div><div class="worksheet-card"><strong>Migration activity</strong><p>Ask learners to migrate a support agent from one provider to another using regression tests, trace comparison, canary rollout, and rollback.</p></div></div></section>
  `;
  document.querySelectorAll('[data-workshop]').forEach(b => b.addEventListener('click', () => startWorkshopSlides(Number(b.dataset.workshop))));
  $('trainerSlidesButton').addEventListener('click', startTrainerSlides);
  $('providerWorkshopSlides').addEventListener('click', startProviderWorkshopSlides);
  $('trainerWorksheetButton').addEventListener('click', downloadWorksheet);
}
function startProviderWorkshopSlides() {
  activeSlides = [
    { title: 'Provider Strategy Workshop', body: 'Goal: learners should choose a provider/tool stack by architecture layer, not by brand preference.' },
    { title: 'Layer model', body: CONTENT.providers.categories.map(c => `${c.label}: ${c.role}`).join('\n\n') },
    { title: 'Exercise 1: Route the task', body: 'Use Procurement Assistant or DevOps Self-Healing. Route each subtask to model, coding agent, workflow, RAG, observability, runtime, or protocol.' },
    { title: 'Exercise 2: Find the missing control', body: 'Each team receives a flawed stack. Identify missing HITL, eval, observability, fallback, cost policy, or data minimization.' },
    { title: 'Close', body: 'A production agent is not one model. It is a governed stack with task routing, tools, memory, evaluation, traces, fallback, and ownership.' }
  ];
  activeSlideIndex = 0; renderSlides();
}

function getEarnedBadges() {
  const completedIds = Object.keys(state.completed);
  const earned = [];
  if (completedIds.length) earned.push('first-topic');
  if (state.completed['agent-loop']) earned.push('loop-master');
  if (state.completed['tools-function-calling'] || state.completed['policy-guardrails']) earned.push('tool-governor');
  if (state.completed['orchestration-patterns']) earned.push('orchestrator');
  if (['evaluation-agent-systems', 'policy-guardrails', 'failure-modes', 'provider-observability-evals'].some(id => state.completed[id])) earned.push('safety-reviewer');
  if (completedIds.length >= 8) earned.push('platform-architect');
  if (state.completed['provider-strategy-stack'] || Object.keys(state.providerFailures || {}).length || Object.keys(state.providerBuilder || {}).some(k => (state.providerBuilder[k] || []).length)) earned.push('provider-strategist');
  return earned;
}

function downloadWorksheet() {
  const lines = [];
  lines.push(`# ${CONTENT.meta.title} ${CONTENT.meta.version} Worksheet`);
  lines.push(`\n## Learning Flow\n${CONTENT.meta.corePattern}`);
  lines.push(`\n## Architecture Pattern Review`);
  CONTENT.architecturePatterns.forEach(p => lines.push(`- ${p.name}: best for ${p.bestFor}`));
  lines.push(`\n## Provider Stack Review`);
  CONTENT.providers.categories.forEach(c => lines.push(`- ${c.label}: ${c.role}`));
  lines.push(`\n## Enterprise Case Study Template`);
  ['Business problem', 'Selected architecture pattern', 'Primary model provider', 'Coding agent', 'Workflow layer', 'RAG/memory layer', 'Observability/eval layer', 'Enterprise runtime', 'Risks', 'Metrics', 'ROI', 'Human approval points'].forEach((x, i) => lines.push(`${i + 1}. ${x}:`));
  lines.push(`\n## Build-a-System Checklist`);
  CONTENT.systemBuilder.components.forEach(c => lines.push(`- [ ] ${c.label}`));
  lines.push(`\n## Provider Builder Checklist`);
  CONTENT.providers.builder.components.forEach(c => lines.push(`- [ ] ${c.label} — ${c.value}`));
  lines.push(`\n## Provider Governance Checklist`);
  CONTENT.providers.governanceChecklist.forEach(g => { lines.push(`\n### ${g.area}`); g.checks.forEach(c => lines.push(`- [ ] ${c}`)); });
  lines.push(`\n## Failure Debugging Checklist`);
  ['Find first trace divergence', 'Classify root cause', 'Check context freshness', 'Check provider routing', 'Check tool permissions', 'Check stop criteria', 'Check eval coverage', 'Add regression scenario', 'Update policy or documentation'].forEach(x => lines.push(`- [ ] ${x}`));
  lines.push(`\n## Topic Catalog`);
  CONTENT.topics.forEach(t => lines.push(`- ${t.title} (${t.level}, ${t.path})`));
  downloadText('agentic_ai_systems_lab_v0_4_worksheet.md', lines.join('\n'), 'text/markdown');
}

// v0.4 interactive layer: teaching lab, guided flows, decision advisor, rubric scoring, mini-project studio.
state.teachingDecisions = state.teachingDecisions || {};
state.rubricRatings = state.rubricRatings || {};
state.miniProjectControls = state.miniProjectControls || {};
let teachingFlowId = state.teachingFlowId || CONTENT.teaching.guidedFlows[0].id;
let teachingStep = Number(state.teachingStep || 0);
let beforeAfterId = state.beforeAfterId || CONTENT.teaching.beforeAfter[0].id;
let miniProjectId = state.miniProjectId || CONTENT.teaching.miniProjects[0].id;

function currentTeachingFlow() {
  return CONTENT.teaching.guidedFlows.find(f => f.id === teachingFlowId) || CONTENT.teaching.guidedFlows[0];
}
function currentBeforeAfter() {
  return CONTENT.teaching.beforeAfter.find(x => x.id === beforeAfterId) || CONTENT.teaching.beforeAfter[0];
}
function currentMiniProject() {
  return CONTENT.teaching.miniProjects.find(p => p.id === miniProjectId) || CONTENT.teaching.miniProjects[0];
}
function computeDecisionRecommendations() {
  const recs = [];
  CONTENT.teaching.decisionQuestions.forEach(q => {
    const value = state.teachingDecisions[q.id];
    if (value === 'yes') recs.push(...q.yes);
    if (value === 'no') recs.push(...q.no);
  });
  return [...new Set(recs)];
}
function computeRubricScore() {
  const max = CONTENT.teaching.rubric.length * 2;
  const actual = CONTENT.teaching.rubric.reduce((sum, r) => sum + Number(state.rubricRatings[r.id] || 0), 0);
  const pctValue = max ? Math.round((actual / max) * 100) : 0;
  const weak = CONTENT.teaching.rubric.filter(r => Number(state.rubricRatings[r.id] || 0) < 2);
  return { pctValue, actual, max, weak };
}
function computeMiniProjectScore(project) {
  const selected = state.miniProjectControls[project.id] || [];
  const score = project.requiredControls.length ? Math.round((selected.length / project.requiredControls.length) * 100) : 0;
  const missing = project.requiredControls.filter(c => !selected.includes(c));
  return { score, selected, missing };
}
function ratingLabel(value) {
  return value === 2 ? 'Strong' : value === 1 ? 'Partial' : 'Missing';
}

function renderTeaching() {
  if (!$('teachingScreen')) return;
  state.teachingFlowId = teachingFlowId;
  state.teachingStep = teachingStep;
  state.beforeAfterId = beforeAfterId;
  state.miniProjectId = miniProjectId;
  saveState();
  const flow = currentTeachingFlow();
  if (teachingStep >= flow.steps.length) teachingStep = 0;
  const step = flow.steps[teachingStep];
  const architecture = currentBeforeAfter();
  const mini = currentMiniProject();
  const miniResult = computeMiniProjectScore(mini);
  const rubric = computeRubricScore();
  const recommendations = computeDecisionRecommendations();

  $('teachingScreen').innerHTML = `
    <section class="hero-card teaching-hero">
      <p class="eyebrow">v0.4 Guided Teaching Lab</p>
      <h2 class="hero-title">Teach agentic systems through <span>progressive disclosure</span>.</h2>
      <p class="hero-subtitle">This lab converts the platform from a content-heavy prototype into a classroom-ready experience: guided flows, misconceptions, decision advice, before/after architecture, review scoring, and mini-projects.</p>
      <div class="hero-actions">
        <button class="primary-button" id="teachingSlidesButton">Start Teaching Slides</button>
        <button class="secondary-button" id="rubricSlidesButton">Present Rubric</button>
        <button class="ghost-button" id="downloadTeachingWorksheet">Download Teaching Worksheet</button>
      </div>
    </section>

    <section class="teaching-levels">
      ${CONTENT.teaching.levels.map(level => `<article class="level-card"><p class="eyebrow">${level.label}</p><h3>${level.goal}</h3><p>${level.output}</p></article>`).join('')}
    </section>

    <section class="panel v2-section">
      <div class="section-head"><div><p class="eyebrow">Guided Lesson Mode</p><h2>${flow.title}</h2><p class="panel-note">${flow.objective}</p></div><div class="score-pill">Step ${teachingStep + 1}/${flow.steps.length}</div></div>
      <div class="path-strip">${CONTENT.teaching.guidedFlows.map(f => `<button class="path-chip ${f.id === teachingFlowId ? 'active' : ''}" data-teaching-flow="${f.id}">${f.title}</button>`).join('')}</div>
      <div class="guided-progress">${flow.steps.map((s, i) => `<button class="guided-dot ${i === teachingStep ? 'active' : ''} ${i < teachingStep ? 'done' : ''}" data-teaching-step="${i}"><strong>${i + 1}</strong><span>${s.label}</span></button>`).join('')}</div>
      <div class="guided-step-card">
        <div class="step-badge">${step.label}</div>
        <h3>${step.title}</h3>
        <div class="teaching-split">
          <div class="info-box"><p class="eyebrow">Simple explanation</p><p>${step.simple}</p></div>
          <div class="info-box"><p class="eyebrow">Technical explanation</p><p>${step.technical}</p></div>
          <div class="info-box"><p class="eyebrow">Teacher prompt</p><p>${step.prompt}</p></div>
          <div class="info-box"><p class="eyebrow">Learner artifact</p><p>${step.artifact}</p></div>
        </div>
        <div class="hero-actions"><button class="secondary-button" id="prevTeachingStep">Previous</button><button class="primary-button" id="nextTeachingStep">Next Step</button><button class="ghost-button" id="resetTeachingFlow">Reset Flow</button></div>
      </div>
    </section>

    <section class="panel v2-section">
      <p class="eyebrow">Misconception Breakers</p>
      <h2>Correct the wrong mental model before adding more content.</h2>
      <div class="misconception-grid">${CONTENT.teaching.misconceptions.map(m => `<article class="myth-card"><h3>Myth: ${m.myth}</h3><p><strong>Correction:</strong> ${m.correction}</p><p class="panel-note"><strong>Classroom move:</strong> ${m.classroomMove}</p></article>`).join('')}</div>
    </section>

    <section class="panel v2-section">
      <div class="section-head"><div><p class="eyebrow">Decision Tree Advisor</p><h2>Answer design questions and get architecture controls.</h2><p class="panel-note">The advisor does not choose a vendor. It identifies the controls a responsible agentic design needs.</p></div><button class="secondary-button" id="resetDecisionAdvisor">Reset Advisor</button></div>
      <div class="decision-layout">
        <div class="decision-question-list">${CONTENT.teaching.decisionQuestions.map(q => renderDecisionQuestion(q)).join('')}</div>
        <aside class="decision-output"><h3>Recommended controls</h3>${recommendations.length ? recommendations.map(r => `<p class="panel-note">✅ ${r}</p>`).join('') : '<p class="panel-note">Answer the questions to generate a control plan.</p>'}<hr class="soft" /><button class="primary-button" id="exportDecisionPlan">Export Decision Plan</button></aside>
      </div>
    </section>

    <section class="panel v2-section">
      <div class="section-head"><div><p class="eyebrow">Before / After Architecture</p><h2>${architecture.title}</h2><p class="panel-note">Show learners what changes when a simple chatbot is upgraded into a governed agentic workflow.</p></div><button class="secondary-button" id="beforeAfterSlides">Present Before/After</button></div>
      <div class="path-strip">${CONTENT.teaching.beforeAfter.map(x => `<button class="path-chip ${x.id === beforeAfterId ? 'active' : ''}" data-before-after="${x.id}">${x.title}</button>`).join('')}</div>
      <div class="before-after-grid">
        <div class="architecture-column"><h3>Before: basic assistant</h3>${architecture.before.map((x, i) => `<div class="flow-box"><strong>${i + 1}. ${x}</strong><p>Mostly manual or answer-only behavior.</p></div>`).join('')}</div>
        <div class="architecture-column"><h3>After: governed agentic workflow</h3>${architecture.after.map((x, i) => `<div class="flow-box"><strong>${i + 1}. ${x}</strong><p>Controlled action, evidence, or validation layer.</p></div>`).join('')}</div>
        <div class="architecture-column"><h3>What changed</h3><div class="component-cloud">${architecture.addedLayers.map(x => `<span class="tag">${x}</span>`).join('')}</div><hr class="soft" /><p><strong>Value:</strong> ${architecture.value}</p><p><strong>Risk:</strong> ${architecture.risk}</p></div>
      </div>
    </section>

    <section class="panel v2-section">
      <div class="section-head"><div><p class="eyebrow">Architecture Review Rubric</p><h2>${rubric.pctValue}% readiness score</h2><p class="panel-note">Score each dimension as Missing, Partial, or Strong. A production-ready design should not have any Missing dimensions.</p></div><button class="secondary-button" id="resetRubric">Reset Rubric</button></div>
      <div class="rubric-grid">${CONTENT.teaching.rubric.map(r => renderRubricCard(r)).join('')}</div>
      <div class="review-summary"><h3>Review summary</h3>${rubric.weak.length ? rubric.weak.slice(0, 5).map(r => `<p class="panel-note">⚠ <strong>${r.title}:</strong> ${r.improvement}</p>`).join('') : '<p class="panel-note">No weak dimensions. Run scenario evals and a pilot before production rollout.</p>'}<button class="primary-button" id="exportRubricReview">Export Review</button></div>
    </section>

    <section class="panel v2-section">
      <div class="section-head"><div><p class="eyebrow">Mini Project Studio</p><h2>${mini.title}</h2><p class="panel-note">${mini.brief}</p></div><div class="score-pill">${miniResult.score}% controls</div></div>
      <div class="path-strip">${CONTENT.teaching.miniProjects.map(p => `<button class="path-chip ${p.id === miniProjectId ? 'active' : ''}" data-mini-project="${p.id}">${p.title}</button>`).join('')}</div>
      <div class="mini-project-layout">
        <div class="info-box"><p class="eyebrow">Expected outputs</p>${mini.expectedOutputs.map(o => `<p class="panel-note">📌 ${o}</p>`).join('')}</div>
        <div class="info-box"><p class="eyebrow">Starter stack</p><div class="component-cloud">${mini.starterStack.map(s => `<span class="tag">${s}</span>`).join('')}</div></div>
        <div class="info-box"><p class="eyebrow">Controls checklist</p>${mini.requiredControls.map(c => `<label class="check-row"><input type="checkbox" data-mini-control="${escapeHtml(c)}" ${miniResult.selected.includes(c) ? 'checked' : ''}/> <span>${c}</span></label>`).join('')}</div>
        <div class="info-box"><p class="eyebrow">Challenge question</p><h3>${mini.challengeQuestion}</h3><textarea class="note-area" id="miniProjectNotes" placeholder="Write your architecture answer, assumptions, and tradeoffs here...">${escapeHtml(state.notes['mini-' + mini.id] || '')}</textarea><div class="hero-actions"><button class="primary-button" id="saveMiniNotes">Save Notes</button><button class="secondary-button" id="exportMiniProject">Export Mini Project</button></div></div>
      </div>
    </section>

    <section class="panel v2-section">
      <p class="eyebrow">Trainer Script Mode</p>
      <h2>Use the right explanation for the right audience.</h2>
      <div class="script-grid">${CONTENT.teaching.trainerScripts.map(s => `<article class="script-card"><h3>${s.title}</h3><p>${s.script}</p></article>`).join('')}</div>
    </section>
  `;
  bindTeachingEvents();
}
function renderDecisionQuestion(q) {
  const value = state.teachingDecisions[q.id] || '';
  return `<article class="decision-card"><h3>${q.question}</h3><div class="decision-actions"><button class="path-chip ${value === 'yes' ? 'active' : ''}" data-decision="${q.id}" data-decision-value="yes">Yes</button><button class="path-chip ${value === 'no' ? 'active' : ''}" data-decision="${q.id}" data-decision-value="no">No</button></div></article>`;
}
function renderRubricCard(r) {
  const rating = Number(state.rubricRatings[r.id] || 0);
  return `<article class="rubric-card"><div class="section-head"><h3>${r.title}</h3><span class="tag">${ratingLabel(rating)}</span></div><p>${r.question}</p><p class="panel-note"><strong>Weak signal:</strong> ${r.weakSignal}</p><div class="rating-row"><button class="rating-button ${rating === 0 ? 'active' : ''}" data-rubric="${r.id}" data-rating="0">Missing</button><button class="rating-button ${rating === 1 ? 'active' : ''}" data-rubric="${r.id}" data-rating="1">Partial</button><button class="rating-button ${rating === 2 ? 'active' : ''}" data-rubric="${r.id}" data-rating="2">Strong</button></div><p class="panel-note"><strong>Improve:</strong> ${r.improvement}</p></article>`;
}
function bindTeachingEvents() {
  $('teachingSlidesButton').addEventListener('click', startTeachingSlides);
  $('rubricSlidesButton').addEventListener('click', startRubricSlides);
  $('downloadTeachingWorksheet').addEventListener('click', downloadTeachingWorksheet);
  document.querySelectorAll('[data-teaching-flow]').forEach(b => b.addEventListener('click', () => { teachingFlowId = b.dataset.teachingFlow; teachingStep = 0; renderTeaching(); }));
  document.querySelectorAll('[data-teaching-step]').forEach(b => b.addEventListener('click', () => { teachingStep = Number(b.dataset.teachingStep); renderTeaching(); }));
  $('prevTeachingStep').addEventListener('click', () => { teachingStep = Math.max(0, teachingStep - 1); renderTeaching(); });
  $('nextTeachingStep').addEventListener('click', () => { const flow = currentTeachingFlow(); teachingStep = Math.min(flow.steps.length - 1, teachingStep + 1); if (teachingStep === flow.steps.length - 1) state.teachingFlowCompleted = true; saveState(); renderTeaching(); });
  $('resetTeachingFlow').addEventListener('click', () => { teachingStep = 0; renderTeaching(); });
  document.querySelectorAll('[data-decision]').forEach(b => b.addEventListener('click', () => { state.teachingDecisions[b.dataset.decision] = b.dataset.decisionValue; saveState(); renderTeaching(); }));
  $('resetDecisionAdvisor').addEventListener('click', () => { state.teachingDecisions = {}; saveState(); renderTeaching(); });
  $('exportDecisionPlan').addEventListener('click', exportDecisionPlan);
  document.querySelectorAll('[data-before-after]').forEach(b => b.addEventListener('click', () => { beforeAfterId = b.dataset.beforeAfter; renderTeaching(); }));
  $('beforeAfterSlides').addEventListener('click', () => startBeforeAfterSlides(currentBeforeAfter()));
  document.querySelectorAll('[data-rubric]').forEach(b => b.addEventListener('click', () => { state.rubricRatings[b.dataset.rubric] = Number(b.dataset.rating); saveState(); renderTeaching(); }));
  $('resetRubric').addEventListener('click', () => { state.rubricRatings = {}; saveState(); renderTeaching(); });
  $('exportRubricReview').addEventListener('click', exportRubricReview);
  document.querySelectorAll('[data-mini-project]').forEach(b => b.addEventListener('click', () => { miniProjectId = b.dataset.miniProject; renderTeaching(); }));
  document.querySelectorAll('[data-mini-control]').forEach(cb => cb.addEventListener('change', () => {
    const project = currentMiniProject();
    const selected = new Set(state.miniProjectControls[project.id] || []);
    if (cb.checked) selected.add(cb.dataset.miniControl); else selected.delete(cb.dataset.miniControl);
    state.miniProjectControls[project.id] = [...selected];
    saveState(); renderTeaching();
  }));
  $('saveMiniNotes').addEventListener('click', () => { const project = currentMiniProject(); state.notes['mini-' + project.id] = $('miniProjectNotes').value; saveState(); renderTeaching(); });
  $('exportMiniProject').addEventListener('click', exportMiniProject);
}

function startTeachingSlides() {
  const flow = currentTeachingFlow();
  activeSlides = [
    { title: flow.title, body: flow.objective },
    ...flow.steps.map((s, i) => ({ title: `${i + 1}. ${s.title}`, body: `Simple: ${s.simple}\n\nTechnical: ${s.technical}\n\nClassroom prompt: ${s.prompt}\n\nLearner artifact: ${s.artifact}` })),
    { title: 'Close', body: 'Ask learners to produce an architecture decision, a provider stack, a control checklist, and one evaluation scenario.' }
  ];
  activeSlideIndex = 0; renderSlides();
}
function startRubricSlides() {
  activeSlides = [
    { title: 'Architecture Review Rubric', body: 'Use this rubric to review whether an agentic design is merely impressive or actually production-minded.' },
    ...CONTENT.teaching.rubric.map(r => ({ title: r.title, body: `${r.question}\n\nWeak signal: ${r.weakSignal}\n\nImprove: ${r.improvement}` }))
  ];
  activeSlideIndex = 0; renderSlides();
}
function startBeforeAfterSlides(item) {
  activeSlides = [
    { title: item.title, body: 'Before vs after architecture review.' },
    { title: 'Before: basic assistant', body: item.before.map((x, i) => `${i + 1}. ${x}`).join('\n') },
    { title: 'After: governed workflow', body: item.after.map((x, i) => `${i + 1}. ${x}`).join('\n') },
    { title: 'Added layers', body: item.addedLayers.join('\n') },
    { title: 'Value and risk', body: `Value: ${item.value}\n\nRisk: ${item.risk}` }
  ];
  activeSlideIndex = 0; renderSlides();
}
function exportDecisionPlan() {
  const lines = ['# Agentic Architecture Decision Plan', '', '## Answers'];
  CONTENT.teaching.decisionQuestions.forEach(q => lines.push(`- ${q.question}: ${state.teachingDecisions[q.id] || 'unanswered'}`));
  lines.push('', '## Recommended Controls');
  const recs = computeDecisionRecommendations();
  (recs.length ? recs : ['No recommendations generated yet']).forEach(r => lines.push(`- [ ] ${r}`));
  downloadText('agentic_decision_plan_v0_4.md', lines.join('\n'), 'text/markdown');
}
function exportRubricReview() {
  const result = computeRubricScore();
  const lines = ['# Agentic Architecture Rubric Review', '', `Readiness score: ${result.pctValue}%`, ''];
  CONTENT.teaching.rubric.forEach(r => {
    const rating = Number(state.rubricRatings[r.id] || 0);
    lines.push(`## ${r.title}`);
    lines.push(`Rating: ${ratingLabel(rating)}`);
    lines.push(`Question: ${r.question}`);
    if (rating < 2) lines.push(`Recommended improvement: ${r.improvement}`);
    lines.push('');
  });
  downloadText('architecture_rubric_review_v0_4.md', lines.join('\n'), 'text/markdown');
}
function exportMiniProject() {
  const project = currentMiniProject();
  const result = computeMiniProjectScore(project);
  const lines = [`# ${project.title}`, '', `Difficulty: ${project.difficulty}`, '', project.brief, '', `Control score: ${result.score}%`, '', '## Expected Outputs'];
  project.expectedOutputs.forEach(o => lines.push(`- ${o}`));
  lines.push('', '## Starter Stack');
  project.starterStack.forEach(s => lines.push(`- ${s}`));
  lines.push('', '## Required Controls');
  project.requiredControls.forEach(c => lines.push(`- [${result.selected.includes(c) ? 'x' : ' '}] ${c}`));
  lines.push('', '## Challenge Question', project.challengeQuestion, '', '## Learner Notes', state.notes['mini-' + project.id] || '');
  downloadText(`${project.id}_mini_project_v0_4.md`, lines.join('\n'), 'text/markdown');
}
function downloadTeachingWorksheet() {
  const lines = [`# ${CONTENT.meta.title} ${CONTENT.meta.version} Teaching Worksheet`, '', `Release: ${CONTENT.meta.releaseName}`, '', '## Guided Teaching Flows'];
  CONTENT.teaching.guidedFlows.forEach(f => {
    lines.push(`\n### ${f.title}`);
    lines.push(f.objective);
    f.steps.forEach((s, i) => lines.push(`${i + 1}. ${s.title} — Artifact: ${s.artifact}`));
  });
  lines.push('\n## Misconception Breakers');
  CONTENT.teaching.misconceptions.forEach(m => lines.push(`- Myth: ${m.myth}\n  Correction: ${m.correction}`));
  lines.push('\n## Decision Advisor Questions');
  CONTENT.teaching.decisionQuestions.forEach(q => lines.push(`- [ ] ${q.question}`));
  lines.push('\n## Architecture Review Rubric');
  CONTENT.teaching.rubric.forEach(r => lines.push(`- ${r.title}: ${r.question}`));
  lines.push('\n## Mini Projects');
  CONTENT.teaching.miniProjects.forEach(p => lines.push(`- ${p.title}: ${p.challengeQuestion}`));
  downloadText('agentic_ai_teaching_worksheet_v0_4.md', lines.join('\n'), 'text/markdown');
}

function renderHome() {
  const completed = Object.keys(state.completed).length;
  const total = CONTENT.topics.length;
  const caseCount = CONTENT.caseStudies.length;
  const patternCount = CONTENT.architecturePatterns.length;
  const toolCount = CONTENT.providers.categories.reduce((sum, c) => sum + c.tools.length, 0);
  $('homeScreen').innerHTML = `
    <div class="hero-grid">
      <section class="hero-card">
        <p class="eyebrow">${CONTENT.meta.version} · ${CONTENT.meta.releaseName}</p>
        <h2 class="hero-title">Learn agentic systems as <span>architecture, providers, operations, and teaching flow</span>.</h2>
        <p class="hero-subtitle">${CONTENT.meta.mission}</p>
        <div class="hero-actions">
          <button class="primary-button" id="openTeachingButton">Start Teaching Lab</button>
          <button class="secondary-button" id="startPathButton">Learn Topics</button>
          <button class="secondary-button" id="openSimulatorButton">Architecture Simulator</button>
          <button class="secondary-button" id="openProvidersButton">Provider Strategy Lab</button>
          <button class="ghost-button" id="downloadWorksheetButton">Download Worksheet</button>
        </div>
      </section>
      <aside class="side-summary">
        <div class="stat-card"><strong>${CONTENT.teaching.guidedFlows.length}</strong><span>guided teaching flows for progressive classroom delivery</span></div>
        <div class="stat-card"><strong>${completed}/${total}</strong><span>topics completed · ${pct(completed, total)}% progress</span><div class="progress-track"><div class="progress-bar" style="width:${pct(completed, total)}%"></div></div></div>
        <div class="stat-card"><strong>${CONTENT.teaching.rubric.length}</strong><span>architecture review dimensions for production readiness</span></div>
        <div class="stat-card"><strong>${toolCount}</strong><span>provider/tool entries across models, coding agents, frameworks, workflow, RAG, observability, runtime, and protocols</span></div>
      </aside>
    </div>
    <section class="path-strip" aria-label="Learning paths">${CONTENT.paths.filter(p => p.id !== 'all').map(p => `<button class="path-chip" data-home-path="${p.id}">${p.label}</button>`).join('')}</section>
    <section class="grid-3">${CONTENT.roadmap.map((r, i) => `<div class="info-box"><p class="eyebrow">Stage ${i + 1}</p><h3>${r.title}</h3><p>${r.text}</p></div>`).join('')}</section>
    <section class="panel v2-section">
      <p class="eyebrow">v0.4 Upgrade</p>
      <h2>Teaching experience and architecture review added</h2>
      <div class="upgrade-grid">
        <div class="upgrade-card"><strong>Guided Lesson Mode</strong><p>Step-by-step teaching flows reveal problem, pattern, tools, controls, evaluation, and learner artifacts.</p></div>
        <div class="upgrade-card"><strong>Decision Tree Advisor</strong><p>Learners answer design questions and receive recommended controls for safe agentic architecture.</p></div>
        <div class="upgrade-card"><strong>Review Rubric</strong><p>Score architecture readiness across goal clarity, tools, RAG, provider routing, HITL, evals, security, and operations.</p></div>
        <div class="upgrade-card"><strong>Mini Projects</strong><p>Apply the platform to procurement, DevOps, code review, and data analyst agent designs.</p></div>
      </div>
    </section>`;
  $('openTeachingButton').addEventListener('click', () => navigate('teaching'));
  $('startPathButton').addEventListener('click', () => { currentPath = 'beginner'; navigate('learn'); });
  $('openSimulatorButton').addEventListener('click', () => navigate('simulator'));
  $('openProvidersButton').addEventListener('click', () => navigate('providers'));
  $('downloadWorksheetButton').addEventListener('click', downloadWorksheet);
  document.querySelectorAll('[data-home-path]').forEach(b => b.addEventListener('click', () => { currentPath = b.dataset.homePath; navigate('learn'); }));
}

function renderGuide() {
  $('guideScreen').innerHTML = `
    <div class="hero-card" style="margin-bottom:1rem;"><p class="eyebrow">Student Guide</p><h2>Recommended learning sequence</h2><p class="hero-subtitle">Use the platform as a guided lab. The strongest path is: teaching flow, topic lesson, architecture simulation, provider strategy, mini-project, rubric review, then trainer presentation.</p></div>
    <div class="guide-list">
      <div class="info-box"><h3>1. Start with Teaching Lab</h3><p>Use the guided flow to understand what is happening, why it matters, and what learner artifact should be produced.</p></div>
      <div class="info-box"><h3>2. Break misconceptions early</h3><p>Review myths such as chatbot equals agent, more agents equals better system, and RAG equals memory.</p></div>
      <div class="info-box"><h3>3. Complete core lessons</h3><p>Open Learn and complete Agentic AI Basics, Agent Loop, Tools, Memory, Orchestration, and Provider Strategy.</p></div>
      <div class="info-box"><h3>4. Run architecture and provider simulations</h3><p>Compare architecture patterns, then choose provider/tool layers deliberately.</p></div>
      <div class="info-box"><h3>5. Build a mini project</h3><p>Choose procurement, DevOps, code review, or data analyst and produce a full blueprint.</p></div>
      <div class="info-box"><h3>6. Review with rubric</h3><p>Score the design across goal clarity, tool safety, memory, provider routing, HITL, evals, observability, security, and operations.</p></div>
      <div class="info-box"><h3>7. Teach or present</h3><p>Use trainer scripts and slides to explain the same topic to beginners, engineers, architects, or executives.</p></div>
    </div>`;
}

function renderTrainer() {
  $('trainerScreen').innerHTML = `
    <div class="trainer-layout">
      <section class="panel"><p class="eyebrow">Trainer Command Center v0.4</p><h2>Workshop plans</h2><div class="schedule-block">${CONTENT.trainer.workshops.map((w, i) => `<div class="info-box"><h3>${w.title}</h3>${w.blocks.map(b => `<p class="panel-note">${b}</p>`).join('')}<button class="secondary-button" data-workshop="${i}">Present Plan</button></div>`).join('')}</div></section>
      <section class="panel"><p class="eyebrow">Teaching Scripts</p><h2>Explain at the right abstraction level</h2><div class="schedule-block">${CONTENT.teaching.trainerScripts.map(s => `<div class="worksheet-card"><strong>${s.title}</strong><p>${s.script}</p></div>`).join('')}</div><hr class="soft" /><h3>Facilitation sequence</h3><p class="panel-note">Begin with misconception breakers, run one guided teaching flow, use before/after architecture, let learners build a mini-project, then review it with the rubric.</p><div class="hero-actions"><button class="primary-button" id="trainerSlidesButton">Start Trainer Slides</button><button class="secondary-button" id="teachingWorkshopSlides">Teaching Workshop Slides</button><button class="secondary-button" id="providerWorkshopSlides">Provider Workshop Slides</button><button class="secondary-button" id="trainerWorksheetButton">Download Trainer Worksheet</button></div></section>
    </div>
    <section class="panel v2-section"><p class="eyebrow">Activity Cards</p><h2>Group exercises</h2><div class="grid-3">${CONTENT.trainer.activityCards.map((a, i) => `<div class="worksheet-card"><strong>Activity ${i + 1}</strong><p>${a}</p></div>`).join('')}<div class="worksheet-card"><strong>Decision-tree activity</strong><p>Give each group a case and ask them to answer the decision advisor questions before selecting tools.</p></div><div class="worksheet-card"><strong>Rubric review activity</strong><p>Teams exchange mini-project blueprints and score each other across the architecture review rubric.</p></div><div class="worksheet-card"><strong>Misconception activity</strong><p>Ask learners to defend or reject common claims like 'more agents means better system' using examples.</p></div></div></section>
  `;
  document.querySelectorAll('[data-workshop]').forEach(b => b.addEventListener('click', () => startWorkshopSlides(Number(b.dataset.workshop))));
  $('trainerSlidesButton').addEventListener('click', startTrainerSlides);
  $('teachingWorkshopSlides').addEventListener('click', startTeachingWorkshopSlides);
  $('providerWorkshopSlides').addEventListener('click', startProviderWorkshopSlides);
  $('trainerWorksheetButton').addEventListener('click', downloadWorksheet);
}
function startTeachingWorkshopSlides() {
  activeSlides = [
    { title: 'Guided Teaching Workshop', body: 'Goal: teach agentic AI through progressive disclosure, not content dumping.' },
    { title: 'Flow', body: '1. Break misconceptions\n2. Run guided lesson\n3. Show before/after architecture\n4. Build mini-project\n5. Score with rubric\n6. Present tradeoffs' },
    { title: 'Core question', body: 'What must the system do besides generate text?' },
    { title: 'Review standard', body: CONTENT.teaching.rubric.map(r => `${r.title}: ${r.question}`).join('\n') },
    { title: 'Close', body: 'A good learner output is a blueprint: pattern, providers, tools, memory, controls, evals, trace plan, and operational owner.' }
  ];
  activeSlideIndex = 0; renderSlides();
}

function getEarnedBadges() {
  const completedIds = Object.keys(state.completed);
  const earned = [];
  if (completedIds.length) earned.push('first-topic');
  if (state.completed['agent-loop']) earned.push('loop-master');
  if (state.completed['tools-function-calling'] || state.completed['policy-guardrails']) earned.push('tool-governor');
  if (state.completed['orchestration-patterns']) earned.push('orchestrator');
  if (['evaluation-agent-systems', 'policy-guardrails', 'failure-modes', 'provider-observability-evals'].some(id => state.completed[id])) earned.push('safety-reviewer');
  if (completedIds.length >= 8) earned.push('platform-architect');
  if (state.completed['provider-strategy-stack'] || Object.keys(state.providerFailures || {}).length || Object.keys(state.providerBuilder || {}).some(k => (state.providerBuilder[k] || []).length)) earned.push('provider-strategist');
  if (state.teachingFlowCompleted || Object.keys(state.rubricRatings || {}).length || Object.keys(state.miniProjectControls || {}).some(k => (state.miniProjectControls[k] || []).length)) earned.push('teaching-architect');
  return earned;
}

function downloadWorksheet() {
  const lines = [];
  lines.push(`# ${CONTENT.meta.title} ${CONTENT.meta.version} Worksheet`);
  lines.push(`\n## Learning Flow\n${CONTENT.meta.corePattern}`);
  lines.push(`\n## Guided Teaching Flows`);
  CONTENT.teaching.guidedFlows.forEach(f => lines.push(`- ${f.title}: ${f.objective}`));
  lines.push(`\n## Architecture Pattern Review`);
  CONTENT.architecturePatterns.forEach(p => lines.push(`- ${p.name}: best for ${p.bestFor}`));
  lines.push(`\n## Provider Stack Review`);
  CONTENT.providers.categories.forEach(c => lines.push(`- ${c.label}: ${c.role}`));
  lines.push(`\n## Decision Advisor Questions`);
  CONTENT.teaching.decisionQuestions.forEach(q => lines.push(`- [ ] ${q.question}`));
  lines.push(`\n## Architecture Review Rubric`);
  CONTENT.teaching.rubric.forEach(r => lines.push(`- ${r.title}: ${r.question}`));
  lines.push(`\n## Mini Project Template`);
  ['Business problem', 'Why agentic AI is required', 'Selected architecture pattern', 'Primary and fallback provider stack', 'Data sources', 'Tool permissions', 'Memory/RAG policy', 'Human approval points', 'Evaluation scenarios', 'Observability plan', 'ROI metrics', 'Operational owner'].forEach((x, i) => lines.push(`${i + 1}. ${x}:`));
  lines.push(`\n## Failure Debugging Checklist`);
  ['Find first trace divergence', 'Classify root cause', 'Check context freshness', 'Check provider routing', 'Check tool permissions', 'Check stop criteria', 'Check eval coverage', 'Add regression scenario', 'Update policy or documentation'].forEach(x => lines.push(`- [ ] ${x}`));
  lines.push(`\n## Topic Catalog`);
  CONTENT.topics.forEach(t => lines.push(`- ${t.title} (${t.level}, ${t.path})`));
  downloadText('agentic_ai_systems_lab_v0_4_worksheet.md', lines.join('\n'), 'text/markdown');
}

function renderAll() {
  renderHome();
  renderLearn();
  renderTeaching();
  renderSimulator();
  renderPractice();
  renderProviders();
  renderProgress();
  renderGuide();
  renderTrainer();
  renderLesson();
}
function navigate(view) {
  currentView = view;
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const screen = $(`${view}Screen`);
  if (screen) screen.classList.add('active');
  document.querySelectorAll('.rail-link').forEach(b => b.classList.toggle('active', b.dataset.view === view));
  document.querySelector('.side-rail').classList.remove('open');
  const titles = {
    home: 'Build mental models before building agents',
    learn: 'Explore agentic AI topics',
    teaching: 'Teach through guided flow and architecture review',
    simulator: 'Run guided architecture simulations',
    practice: 'Apply the concepts to scenarios',
    providers: 'Choose providers, tools, and runtimes deliberately',
    progress: 'Track learning progress',
    guide: 'Use the platform effectively',
    trainer: 'Run a classroom or workshop session',
    lesson: 'Focused lesson player'
  };
  $('pageTitle').textContent = titles[view] || CONTENT.meta.title;
  if (view === 'learn') renderLearn();
  if (view === 'teaching') renderTeaching();
  if (view === 'providers') renderProviders();
  if (view === 'progress') renderProgress();
}

init();

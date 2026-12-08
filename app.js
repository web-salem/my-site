// مصفوفة المصطلحات التقنية - يمكنك تعديلها أو إضافة كلمات جديدة بسهولة
const FLASHCARDS = [
  {
    term: "Output",
    meaning: "المخرجات (النتيجة التي يظهرها البرنامج أو النظام)"
  },
  {
    term: "Input",
    meaning: "المدخلات (البيانات التي يدخلها المستخدم للبرنامج)"
  },
  {
    term: "Debugging",
    meaning: "تتبع الأخطاء البرمجية وإصلاحها"
  },
  {
    term: "Processing",
    meaning: "المعالجة (تحويل البيانات داخل النظام)"
  },
  {
    term: "Variable",
    meaning: "متغير (مكان في الذاكرة لتخزين قيمة)"
  },
  {
    term: "Loop",
    meaning: "حلقة تكرار (تنفيذ أمر عدة مرات)"
  },
  {
    term: "Condition",
    meaning: "شرط (تنفيذ أمر بناءً على تحقق حالة معينة)"
  },
  {
    term: "Database",
    meaning: "قاعدة بيانات (مكان منظم لحفظ البيانات)"
  },
  {
    term: "Server",
    meaning: "خادم (جهاز أو برنامج يقدم خدمات وبيانات للمستخدمين)"
  },
  {
    term: "Syntax",
    meaning: "صياغة الكود (قواعد كتابة لغة البرمجة)"
  },
  {
    term: "Cloud Computing",
    meaning: "الحوسبة السحابية (حفظ الملفات وتشغيلها عبر الإنترنت)"
  },
  {
    term: "API",
    meaning: "واجهة برمجة التطبيقات (ربط تطبيقين لنقل البيانات بينهما)"
  },
  {
    term: "Encryption",
    meaning: "التشفير (تحويل البيانات لرموز سرية آمنة)"
  },
  {
    term: "Tracking",
    meaning: "التتبع (متابعة الحركة أو النشاط الرقمي)"
  },
  {
    term: "Data Extraction",
    meaning: "استخراج البيانات (أخذ معلومات محددة من مصدر)"
  }
];

const BATCH_SIZE = 5;
const HIDDEN_MEANING_HINT = "المعنى مخفي — اختبر نفسك أولاً ثم اضغط لإظهاره";

const appContainerEl = document.getElementById("app-container");
const phaseBadgeEl = document.getElementById("phase-badge");
const learnedBadgeBtn = document.getElementById("learned-badge-btn");
const learnedCountEl = document.getElementById("learned-count");
const counterEl = document.getElementById("card-counter");

const flashcardsSectionEl = document.getElementById("flashcards-section");
const termTextEl = document.getElementById("term-text");
const meaningCardEl = document.getElementById("meaning-card");
const meaningTextEl = document.getElementById("meaning-text");
const toggleMeaningBtn = document.getElementById("toggle-meaning-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const selftestReviewBtn = document.getElementById("selftest-review-btn");

const matchingSectionEl = document.getElementById("matching-section");
const matchingBoardEl = document.getElementById("matching-board");
const englishListEl = document.getElementById("english-list");
const arabicListEl = document.getElementById("arabic-list");
const matchingFeedbackEl = document.getElementById("matching-feedback");
const matchingCompleteEl = document.getElementById("matching-complete");
const completeTitleEl = document.getElementById("complete-title");
const completeSubtitleEl = document.getElementById("complete-subtitle");
const nextBatchBtn = document.getElementById("next-batch-btn");
const matchingActionsEl = document.getElementById("matching-actions");
const reviewBatchBtn = document.getElementById("review-batch-btn");

const quizSectionEl = document.getElementById("quiz-section");
const quizTermTextEl = document.getElementById("quiz-term-text");
const quizOptionsEl = document.getElementById("quiz-options");
const quizFeedbackEl = document.getElementById("quiz-feedback");
const quizReviewBtn = document.getElementById("quiz-review-btn");

const reviewSectionEl = document.getElementById("review-section");
const reviewTermCardEl = reviewSectionEl.querySelector(".review-term-card");
const reviewDeleteBtn = document.getElementById("review-delete-btn");
const reviewTermTextEl = document.getElementById("review-term-text");
const reviewMeaningTextEl = document.getElementById("review-meaning-text");
const reviewPrevBtn = document.getElementById("review-prev-btn");
const reviewNextBtn = document.getElementById("review-next-btn");
const reviewReturnActionsEl = document.getElementById("review-return-actions");
const reviewReturnBtn = document.getElementById("review-return-btn");

const typingSectionEl = document.getElementById("typing-section");
const typingFeedbackEl = document.getElementById("typing-feedback");
const typingMeaningTextEl = document.getElementById("typing-meaning-text");
const typingHintBtn = document.getElementById("typing-hint-btn");
const typingHintDrawerEl = document.getElementById("typing-hint-drawer");
const typingHintWordEl = document.getElementById("typing-hint-word");
const typingFormEl = document.getElementById("typing-form");
const typingInputEl = document.getElementById("typing-input");
const typingSubmitBtn = document.getElementById("typing-submit-btn");
const typingReviewBtn = document.getElementById("typing-review-btn");

const difficultyOverlayEl = document.getElementById("difficulty-overlay");
const difficultyChoicesEl = document.getElementById("difficulty-choices");
const difficultyButtons = Array.from(
  difficultyChoicesEl.querySelectorAll(".difficulty-btn")
);

const learnedOverlayEl = document.getElementById("learned-overlay");
const learnedModalCountEl = document.getElementById("learned-modal-count");
const learnedCloseBtn = document.getElementById("learned-close-btn");
const learnedEmptyMsgEl = document.getElementById("learned-empty-msg");
const learnedListEl = document.getElementById("learned-list");

let roundNumber = 0;
let unseenIds = [];
let scheduledByRound = new Map();
let currentBatchIds = [];
let latestRating = new Map();
let lastSeenOrder = new Map();
let seenStep = 0;
let dismissedIds = new Set();
let learnedOrder = [];
let returnState = null;

let selfTestItems = [];
let currentIndex = 0;
let isMeaningVisible = false;

let matchingBatchItems = [];
let selectedMatch = null;
let matchedIds = new Set();
let wrongTimer = null;
let activeTimers = [];

let quizQuestions = [];
let quizOptions = [];
let quizIndex = 0;
let quizLocked = false;
let quizWrongTimer = null;

let reviewItems = [];
let reviewIndex = 0;

let typingQuestions = [];
let typingIndex = 0;
let typingStepState = "input";
let typingWrongTimer = null;
let isTypingHintOpen = false;
let activeDifficultyIndex = -1;

function getBatchItems() {
  return currentBatchIds.map((id) => ({
    id,
    term: FLASHCARDS[id].term,
    meaning: FLASHCARDS[id].meaning
  }));
}

function removeFromScheduledRounds(wordId) {
  for (const [round, ids] of scheduledByRound.entries()) {
    const filtered = ids.filter((id) => id !== wordId);
    if (filtered.length > 0) {
      scheduledByRound.set(round, filtered);
    } else {
      scheduledByRound.delete(round);
    }
  }
}

function scheduleForRound(targetRound, wordId, prepend = false) {
  const existing = scheduledByRound.get(targetRound) || [];
  if (existing.includes(wordId)) {
    return;
  }
  if (prepend) {
    existing.unshift(wordId);
  } else {
    existing.push(wordId);
  }
  scheduledByRound.set(targetRound, existing);
}

function getScheduledRoundOf(wordId) {
  for (const [round, ids] of scheduledByRound.entries()) {
    if (ids.includes(wordId)) {
      return round;
    }
  }
  return Infinity;
}

function pickCompanionWord(excludeId) {
  const tiers = ["hard", "medium", "easy"];
  for (const allowDismissed of [false, true]) {
    for (const tier of tiers) {
      const candidates = [];
      for (const [id, rating] of latestRating.entries()) {
        if (
          id !== excludeId &&
          rating === tier &&
          (allowDismissed || !dismissedIds.has(id))
        ) {
          candidates.push(id);
        }
      }
      if (candidates.length > 0) {
        candidates.sort((a, b) => {
          const roundDiff = getScheduledRoundOf(a) - getScheduledRoundOf(b);
          if (roundDiff !== 0) {
            return roundDiff;
          }
          return (lastSeenOrder.get(a) || 0) - (lastSeenOrder.get(b) || 0);
        });
        return candidates[0];
      }
    }
  }

  for (let id = 0; id < FLASHCARDS.length; id += 1) {
    if (id !== excludeId) {
      return id;
    }
  }
  return null;
}

function pickReplacementWordForDeletion() {
  // الأولوية للكلمات الصعبة المجدولة ثم المتوسطة المجدولة ثم بنك الكلمات الجديدة
  for (const tier of ["hard", "medium"]) {
    const candidates = [];
    for (const [round, ids] of scheduledByRound.entries()) {
      ids.forEach((id) => {
        if (
          !currentBatchIds.includes(id) &&
          !dismissedIds.has(id) &&
          latestRating.get(id) === tier
        ) {
          candidates.push({ id, round });
        }
      });
    }
    if (candidates.length > 0) {
      candidates.sort((a, b) => {
        if (a.round !== b.round) {
          return a.round - b.round;
        }
        return (lastSeenOrder.get(a.id) || 0) - (lastSeenOrder.get(b.id) || 0);
      });
      const chosenId = candidates[0].id;
      removeFromScheduledRounds(chosenId);
      return chosenId;
    }
  }

  while (unseenIds.length > 0) {
    const nextUnseenId = unseenIds.shift();
    if (!currentBatchIds.includes(nextUnseenId) && !dismissedIds.has(nextUnseenId)) {
      return nextUnseenId;
    }
  }

  return null;
}

function updateLearnedProgressUI() {
  const countText = `${learnedOrder.length} / ${FLASHCARDS.length}`;
  learnedCountEl.textContent = countText;
  learnedModalCountEl.textContent = countText;
}

function markWordLearned(wordId) {
  if (!learnedOrder.includes(wordId)) {
    learnedOrder.push(wordId);
  }
  updateLearnedProgressUI();
}

function unmarkWordLearned(wordId) {
  const idx = learnedOrder.indexOf(wordId);
  if (idx !== -1) {
    learnedOrder.splice(idx, 1);
  }
  updateLearnedProgressUI();
}

function renderLearnedList() {
  learnedListEl.replaceChildren();
  const hasLearned = learnedOrder.length > 0;
  learnedEmptyMsgEl.hidden = hasLearned;
  learnedListEl.hidden = !hasLearned;

  learnedOrder.forEach((wordId, idx) => {
    const card = FLASHCARDS[wordId];
    if (!card) {
      return;
    }

    const row = document.createElement("li");
    row.className = "learned-row";

    const numBadge = document.createElement("span");
    numBadge.className = "learned-num";
    numBadge.dir = "ltr";
    numBadge.textContent = String(idx + 1);

    const content = document.createElement("div");
    content.className = "learned-row-content";

    const termSpan = document.createElement("span");
    termSpan.className = "learned-row-term";
    termSpan.dir = "ltr";
    termSpan.lang = "en";
    termSpan.textContent = card.term;

    const sepSpan = document.createElement("span");
    sepSpan.className = "learned-row-sep";
    sepSpan.setAttribute("aria-hidden", "true");
    sepSpan.textContent = "—";

    const meaningSpan = document.createElement("span");
    meaningSpan.className = "learned-row-meaning";
    meaningSpan.dir = "rtl";
    meaningSpan.lang = "ar";
    meaningSpan.textContent = card.meaning;

    content.appendChild(termSpan);
    content.appendChild(sepSpan);
    content.appendChild(meaningSpan);

    row.appendChild(numBadge);
    row.appendChild(content);
    learnedListEl.appendChild(row);
  });
}

function setBackgroundModalLock(locked) {
  appContainerEl.classList.toggle("is-blurred", locked);
  appContainerEl.inert = locked;
  if (locked) {
    appContainerEl.setAttribute("aria-hidden", "true");
  } else {
    appContainerEl.removeAttribute("aria-hidden");
  }
}

function openLearnedOverlay() {
  if (!difficultyOverlayEl.hidden) {
    return;
  }
  renderLearnedList();
  learnedOverlayEl.hidden = false;
  learnedBadgeBtn.setAttribute("aria-expanded", "true");
  learnedCloseBtn.focus();
  setBackgroundModalLock(true);
}

function closeLearnedOverlay() {
  if (learnedOverlayEl.hidden) {
    return;
  }
  learnedOverlayEl.hidden = true;
  learnedBadgeBtn.setAttribute("aria-expanded", "false");
  if (difficultyOverlayEl.hidden) {
    setBackgroundModalLock(false);
  }
  learnedBadgeBtn.focus();
}

function recordWordDifficulty(wordId, difficulty) {
  removeFromScheduledRounds(wordId);
  seenStep += 1;
  latestRating.set(wordId, difficulty);
  lastSeenOrder.set(wordId, seenStep);

  if (difficulty === "hard") {
    unmarkWordLearned(wordId);
    scheduleForRound(roundNumber + 1, wordId);
  } else if (difficulty === "medium") {
    unmarkWordLearned(wordId);
    scheduleForRound(roundNumber + 2, wordId);
  } else {
    markWordLearned(wordId);
  }
}

function hasMoreWork() {
  if (unseenIds.length > 0) {
    return true;
  }
  for (const [round, ids] of scheduledByRound.entries()) {
    if (round > roundNumber && ids.length > 0) {
      return true;
    }
  }
  return false;
}

function buildNextBatch(isInitial = false) {
  if (FLASHCARDS.length === 0) {
    currentBatchIds = [];
    return false;
  }

  if (!isInitial) {
    roundNumber += 1;
  }

  // إذا انتهت الكلمات الجديدة وكانت الجولة الحالية فارغة، انتقل لأقرب جولة مجدولة
  if (unseenIds.length === 0 && (scheduledByRound.get(roundNumber) || []).length === 0) {
    const futureRounds = Array.from(scheduledByRound.keys())
      .filter((r) => r >= roundNumber && (scheduledByRound.get(r) || []).length > 0)
      .sort((a, b) => a - b);
    if (futureRounds.length === 0) {
      currentBatchIds = [];
      return false;
    }
    roundNumber = futureRounds[0];
  }

  const dueIds = (scheduledByRound.get(roundNumber) || []).slice();
  scheduledByRound.delete(roundNumber);

  const nextIds = dueIds.slice(0, BATCH_SIZE);
  const overflowIds = dueIds.slice(BATCH_SIZE);
  if (overflowIds.length > 0) {
    for (let i = overflowIds.length - 1; i >= 0; i -= 1) {
      scheduleForRound(roundNumber + 1, overflowIds[i], true);
    }
  }

  while (nextIds.length < BATCH_SIZE && unseenIds.length > 0) {
    const unseenId = unseenIds.shift();
    if (!nextIds.includes(unseenId)) {
      nextIds.push(unseenId);
    }
  }

  if (nextIds.length === 1 && FLASHCARDS.length > 1) {
    const companionId = pickCompanionWord(nextIds[0]);
    if (companionId !== null) {
      removeFromScheduledRounds(companionId);
      nextIds.push(companionId);
    }
  }

  currentBatchIds = nextIds;
  return currentBatchIds.length > 0;
}

function initSession() {
  roundNumber = 0;
  unseenIds = FLASHCARDS.map((_, idx) => idx);
  scheduledByRound = new Map();
  latestRating = new Map();
  lastSeenOrder = new Map();
  seenStep = 0;
  dismissedIds = new Set();
  learnedOrder = [];
  returnState = null;
  currentBatchIds = [];
  updateLearnedProgressUI();
  buildNextBatch(true);
}

function showSection(activeSection) {
  flashcardsSectionEl.hidden = activeSection !== flashcardsSectionEl;
  matchingSectionEl.hidden = activeSection !== matchingSectionEl;
  quizSectionEl.hidden = activeSection !== quizSectionEl;
  reviewSectionEl.hidden = activeSection !== reviewSectionEl;
  typingSectionEl.hidden = activeSection !== typingSectionEl;
  matchingCompleteEl.hidden = activeSection !== matchingCompleteEl;
  appContainerEl.classList.toggle("is-matching", activeSection === matchingSectionEl);
}

function clearAllTimers() {
  if (wrongTimer !== null) {
    clearTimeout(wrongTimer);
    wrongTimer = null;
  }
  if (quizWrongTimer !== null) {
    clearTimeout(quizWrongTimer);
    quizWrongTimer = null;
  }
  if (typingWrongTimer !== null) {
    clearTimeout(typingWrongTimer);
    typingWrongTimer = null;
  }
  activeTimers.forEach((timerId) => clearTimeout(timerId));
  activeTimers = [];
}

function scheduleTimer(callback, delay) {
  const timerId = setTimeout(() => {
    activeTimers = activeTimers.filter((id) => id !== timerId);
    callback();
  }, delay);
  activeTimers.push(timerId);
  return timerId;
}

function shuffleArray(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function setFeedback(targetEl, message = "", tone = "") {
  targetEl.textContent = message;
  targetEl.classList.remove("is-success", "is-error");
  if (tone === "success") {
    targetEl.classList.add("is-success");
  } else if (tone === "error") {
    targetEl.classList.add("is-error");
  }
}

function clearWrongHighlights() {
  if (wrongTimer !== null) {
    clearTimeout(wrongTimer);
    wrongTimer = null;
  }
  const wrongButtons = matchingBoardEl.querySelectorAll(".match-item.is-wrong");
  wrongButtons.forEach((btn) => btn.classList.remove("is-wrong"));
}

function setNextStageButtonState(button, isLast, lastLabel) {
  button.disabled = false;
  if (isLast) {
    button.textContent = lastLabel;
    button.classList.remove("btn-secondary");
    button.classList.add("btn-next-stage");
  } else {
    button.textContent = "التالي";
    button.classList.remove("btn-next-stage");
    button.classList.add("btn-secondary");
  }
}

function renderFlashcards() {
  clearAllTimers();
  closeDifficultyOverlay();
  showSection(flashcardsSectionEl);

  if (FLASHCARDS.length === 0 || selfTestItems.length === 0) {
    phaseBadgeEl.textContent = "لا توجد مصطلحات";
    termTextEl.textContent = "No terms available";
    meaningTextEl.textContent = "لا توجد بطاقات متاحة حالياً";
    counterEl.textContent = "0 / 0";
    toggleMeaningBtn.disabled = true;
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    return;
  }

  const currentCard = selfTestItems[currentIndex];

  // استخدام textContent فقط لمنع ثغرات حقن النصوص (XSS)
  phaseBadgeEl.textContent = `اختبر نفسك • المجموعة ${roundNumber + 1}`;
  termTextEl.textContent = currentCard.term;
  counterEl.textContent = `${currentIndex + 1} / ${selfTestItems.length}`;

  if (isMeaningVisible) {
    meaningTextEl.textContent = currentCard.meaning;
    meaningCardEl.classList.remove("is-hidden");
    toggleMeaningBtn.textContent = "إخفاء المعنى";
    toggleMeaningBtn.setAttribute("aria-expanded", "true");
  } else {
    meaningTextEl.textContent = HIDDEN_MEANING_HINT;
    meaningCardEl.classList.add("is-hidden");
    toggleMeaningBtn.textContent = "إظهار المعنى";
    toggleMeaningBtn.setAttribute("aria-expanded", "false");
  }

  toggleMeaningBtn.disabled = false;
  prevBtn.disabled = currentIndex <= 0;

  const isLastInBatch = currentIndex === selfTestItems.length - 1;
  setNextStageButtonState(nextBtn, isLastInBatch, "ابدأ اختبار الكتابة");
}

function startSelfTestRound() {
  selfTestItems = getBatchItems();
  currentIndex = 0;
  isMeaningVisible = false;
  renderFlashcards();
}

function toggleMeaning() {
  isMeaningVisible = !isMeaningVisible;
  renderFlashcards();
}

function goToPreviousCard() {
  if (currentIndex > 0) {
    currentIndex -= 1;
    isMeaningVisible = false;
    renderFlashcards();
  }
}

function goToNextCard() {
  if (currentIndex < selfTestItems.length - 1) {
    currentIndex += 1;
    isMeaningVisible = false;
    renderFlashcards();
  } else {
    startTypingRound();
  }
}

function createMatchSlot(item, side) {
  const slot = document.createElement("div");
  slot.className = "match-slot";

  const inner = document.createElement("div");
  inner.className = "match-slot-inner";

  const button = document.createElement("button");
  button.type = "button";
  button.className = `match-item ${side === "en" ? "match-item-en" : "match-item-ar"}`;
  button.dataset.side = side;
  button.dataset.id = String(item.id);
  button.setAttribute("aria-pressed", "false");

  if (side === "en") {
    button.dir = "ltr";
    button.lang = "en";
    button.textContent = item.term;
  } else {
    button.dir = "rtl";
    button.lang = "ar";
    button.textContent = item.meaning;
  }

  button.addEventListener("click", () => handleMatchClick(side, item.id, button));

  inner.appendChild(button);
  slot.appendChild(inner);
  return slot;
}

function startMatchingRound() {
  clearAllTimers();
  closeDifficultyOverlay();

  matchingBatchItems = getBatchItems();

  const shuffledEn = shuffleArray(matchingBatchItems);
  let shuffledAr = shuffleArray(matchingBatchItems);

  // تجنب تطابق الترتيب تماماً في العمودين إذا كان هناك أكثر من كلمة
  if (
    matchingBatchItems.length > 1 &&
    shuffledAr.every((item, idx) => item.id === shuffledEn[idx].id)
  ) {
    [shuffledAr[0], shuffledAr[1]] = [shuffledAr[1], shuffledAr[0]];
  }

  selectedMatch = null;
  matchedIds = new Set();

  englishListEl.replaceChildren();
  arabicListEl.replaceChildren();

  shuffledEn.forEach((item) => {
    englishListEl.appendChild(createMatchSlot(item, "en"));
  });

  shuffledAr.forEach((item) => {
    arabicListEl.appendChild(createMatchSlot(item, "ar"));
  });

  showSection(matchingSectionEl);
  matchingBoardEl.hidden = false;
  matchingActionsEl.hidden = false;

  phaseBadgeEl.textContent = `اختبار التوصيل • المجموعة ${roundNumber + 1}`;
  counterEl.textContent = `0 / ${matchingBatchItems.length}`;
  setFeedback(matchingFeedbackEl, "");
}

function handleMatchClick(side, id, button) {
  if (matchedIds.has(id) || button.disabled) {
    return;
  }

  clearWrongHighlights();

  // إلغاء التحديد إذا ضغط المستخدم على نفس البطاقة المحددة
  if (selectedMatch && selectedMatch.side === side && selectedMatch.id === id) {
    button.classList.remove("is-selected");
    button.setAttribute("aria-pressed", "false");
    selectedMatch = null;
    setFeedback(matchingFeedbackEl, "");
    return;
  }

  // تبديل التحديد إذا ضغط المستخدم على بطاقة أخرى في نفس العمود
  if (selectedMatch && selectedMatch.side === side) {
    selectedMatch.button.classList.remove("is-selected");
    selectedMatch.button.setAttribute("aria-pressed", "false");
    button.classList.add("is-selected");
    button.setAttribute("aria-pressed", "true");
    selectedMatch = { side, id, button };
    return;
  }

  // تحديد البطاقة الأولى
  if (!selectedMatch) {
    button.classList.add("is-selected");
    button.setAttribute("aria-pressed", "true");
    selectedMatch = { side, id, button };
    setFeedback(matchingFeedbackEl, "");
    return;
  }

  // مقارنة الاختيارين من الجانبين المتقابلين
  const firstBtn = selectedMatch.button;
  const firstId = selectedMatch.id;
  firstBtn.classList.remove("is-selected");
  firstBtn.setAttribute("aria-pressed", "false");
  selectedMatch = null;

  if (firstId === id) {
    matchedIds.add(id);
    firstBtn.disabled = true;
    button.disabled = true;

    firstBtn.classList.add("is-correct");
    button.classList.add("is-correct");

    counterEl.textContent = `${matchedIds.size} / ${matchingBatchItems.length}`;
    setFeedback(matchingFeedbackEl, "إجابة صحيحة! أحسنت", "success");

    const allMatched = matchedIds.size === matchingBatchItems.length;

    scheduleTimer(() => {
      firstBtn.classList.add("is-vanishing");
      button.classList.add("is-vanishing");

      const firstSlot = firstBtn.closest(".match-slot");
      const secondSlot = button.closest(".match-slot");
      if (firstSlot) firstSlot.classList.add("is-collapsed");
      if (secondSlot) secondSlot.classList.add("is-collapsed");

      if (allMatched) {
        scheduleTimer(() => {
          startQuizRound();
        }, 380);
      }
    }, 420);
  } else {
    firstBtn.classList.add("is-wrong");
    button.classList.add("is-wrong");
    setFeedback(matchingFeedbackEl, "إجابة غير صحيحة، حاول مرة أخرى", "error");

    wrongTimer = setTimeout(() => {
      firstBtn.classList.remove("is-wrong");
      button.classList.remove("is-wrong");
      wrongTimer = null;
    }, 550);
  }
}

function clearQuizWrongHighlights() {
  if (quizWrongTimer !== null) {
    clearTimeout(quizWrongTimer);
    quizWrongTimer = null;
  }
  const wrongButtons = quizOptionsEl.querySelectorAll(".quiz-option-btn.is-wrong");
  wrongButtons.forEach((btn) => btn.classList.remove("is-wrong"));
}

function startQuizRound() {
  clearAllTimers();
  const batchItems = getBatchItems();
  quizQuestions = shuffleArray(batchItems);
  quizOptions = shuffleArray(batchItems);
  quizIndex = 0;
  quizLocked = false;

  showSection(quizSectionEl);
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const currentQuestion = quizQuestions[quizIndex];

  phaseBadgeEl.textContent = `اختبار المعاني • المجموعة ${roundNumber + 1}`;
  counterEl.textContent = `${quizIndex + 1} / ${quizQuestions.length}`;
  quizTermTextEl.textContent = currentQuestion.term;
  setFeedback(quizFeedbackEl, "");

  quizOptionsEl.replaceChildren();
  quizOptions.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "match-item quiz-option-btn";
    button.dir = "rtl";
    button.lang = "ar";
    button.textContent = option.meaning;
    button.addEventListener("click", () => handleQuizChoice(option.id, button));
    quizOptionsEl.appendChild(button);
  });
}

function handleQuizChoice(optionId, button) {
  if (quizLocked) {
    return;
  }

  clearQuizWrongHighlights();
  const currentQuestion = quizQuestions[quizIndex];

  if (optionId === currentQuestion.id) {
    quizLocked = true;
    const optionButtons = quizOptionsEl.querySelectorAll(".quiz-option-btn");
    optionButtons.forEach((btn) => {
      btn.disabled = true;
    });

    button.classList.add("is-correct");
    setFeedback(quizFeedbackEl, "إجابة صحيحة! أحسنت", "success");

    scheduleTimer(() => {
      quizIndex += 1;
      quizLocked = false;
      if (quizIndex < quizQuestions.length) {
        renderQuizQuestion();
      } else {
        startSelfTestRound();
      }
    }, 650);
  } else {
    button.classList.add("is-wrong");
    setFeedback(quizFeedbackEl, "إجابة غير صحيحة، حاول مرة أخرى", "error");

    quizWrongTimer = scheduleTimer(() => {
      button.classList.remove("is-wrong");
      quizWrongTimer = null;
    }, 550);
  }
}

function startReviewRound(options = {}) {
  const { quickReturn = false } = options;
  clearAllTimers();
  closeDifficultyOverlay();
  if (!quickReturn) {
    returnState = null;
  }
  reviewItems = getBatchItems();
  reviewIndex = 0;
  showSection(reviewSectionEl);
  renderReviewCard();
}

function renderReviewCard() {
  if (FLASHCARDS.length === 0 || reviewItems.length === 0) {
    phaseBadgeEl.textContent = "لا توجد مصطلحات";
    reviewTermTextEl.textContent = "No terms available";
    reviewMeaningTextEl.textContent = "لا توجد بطاقات متاحة حالياً";
    counterEl.textContent = "0 / 0";
    reviewDeleteBtn.hidden = true;
    reviewReturnActionsEl.hidden = true;
    reviewPrevBtn.disabled = true;
    reviewNextBtn.disabled = true;
    return;
  }

  const isQuickReview = returnState !== null;
  const currentItem = reviewItems[reviewIndex];

  reviewDeleteBtn.hidden = isQuickReview;
  reviewTermCardEl.classList.toggle("is-quick-review", isQuickReview);
  reviewReturnActionsEl.hidden = !isQuickReview;

  if (!isQuickReview) {
    const canDelete = reviewItems.length > 2;
    reviewDeleteBtn.disabled = !canDelete;
    reviewDeleteBtn.title = canDelete
      ? "حذف هذه الكلمة واستبدالها بأخرى"
      : "الحد الأدنى كلمتان في المجموعة";
  }

  phaseBadgeEl.textContent = `${isQuickReview ? "مراجعة سريعة" : "البطاقات"} • المجموعة ${roundNumber + 1}`;
  counterEl.textContent = `${reviewIndex + 1} / ${reviewItems.length}`;
  reviewTermTextEl.textContent = currentItem.term;
  reviewMeaningTextEl.textContent = currentItem.meaning;

  reviewPrevBtn.disabled = reviewIndex <= 0;

  const isLastReviewCard = reviewIndex === reviewItems.length - 1;
  setNextStageButtonState(
    reviewNextBtn,
    isLastReviewCard,
    isQuickReview ? "العودة للاختبار" : "ابدأ اختبار التوصيل"
  );
}

function deleteCurrentReviewWord() {
  if (returnState !== null || currentBatchIds.length <= 2) {
    return;
  }

  const deletedId = currentBatchIds[reviewIndex];
  dismissedIds.add(deletedId);
  removeFromScheduledRounds(deletedId);
  seenStep += 1;
  latestRating.set(deletedId, "easy");
  lastSeenOrder.set(deletedId, seenStep);
  markWordLearned(deletedId);

  const replacementId = pickReplacementWordForDeletion();
  if (replacementId !== null) {
    currentBatchIds[reviewIndex] = replacementId;
  } else {
    currentBatchIds.splice(reviewIndex, 1);
    if (reviewIndex >= currentBatchIds.length) {
      reviewIndex = currentBatchIds.length - 1;
    }
  }

  reviewItems = getBatchItems();
  renderReviewCard();
}

function goToPreviousReviewCard() {
  if (reviewIndex > 0) {
    reviewIndex -= 1;
    renderReviewCard();
  }
}

function goToNextReviewCard() {
  if (reviewIndex < reviewItems.length - 1) {
    reviewIndex += 1;
    renderReviewCard();
  } else if (returnState !== null) {
    resumeFromQuickReview();
  } else {
    startMatchingRound();
  }
}

function finalizeMatchedCardsVisuals() {
  if (selectedMatch) {
    selectedMatch.button.classList.remove("is-selected");
    selectedMatch.button.setAttribute("aria-pressed", "false");
    selectedMatch = null;
  }
  clearWrongHighlights();
  matchedIds.forEach((id) => {
    const buttons = matchingBoardEl.querySelectorAll(`.match-item[data-id="${id}"]`);
    buttons.forEach((btn) => {
      btn.disabled = true;
      btn.classList.add("is-correct", "is-vanishing");
      const slot = btn.closest(".match-slot");
      if (slot) {
        slot.classList.add("is-collapsed");
      }
    });
  });
}

function enterQuickReview(stage) {
  if (stage === "matching") {
    finalizeMatchedCardsVisuals();
    returnState = { stage: "matching" };
  } else if (stage === "quiz") {
    if (quizLocked) {
      returnState = {
        stage: "quiz",
        advanceAfterLock: true,
        nextQuizIndex: quizIndex + 1
      };
    } else {
      returnState = { stage: "quiz", advanceAfterLock: false };
    }
  } else if (stage === "flashcards") {
    returnState = {
      stage: "flashcards",
      currentIndex,
      isMeaningVisible
    };
  } else if (stage === "typing") {
    returnState = {
      stage: "typing",
      typingIndex,
      typingStepState,
      typingValue: typingInputEl.value
    };
  }

  startReviewRound({ quickReturn: true });
}

function resumeFromQuickReview() {
  clearAllTimers();
  const state = returnState;
  returnState = null;

  if (!state) {
    startMatchingRound();
    return;
  }

  if (state.stage === "matching") {
    if (matchedIds.size >= matchingBatchItems.length) {
      startQuizRound();
      return;
    }
    showSection(matchingSectionEl);
    matchingBoardEl.hidden = false;
    matchingActionsEl.hidden = false;
    finalizeMatchedCardsVisuals();
    phaseBadgeEl.textContent = `اختبار التوصيل • المجموعة ${roundNumber + 1}`;
    counterEl.textContent = `${matchedIds.size} / ${matchingBatchItems.length}`;
    setFeedback(matchingFeedbackEl, "");
  } else if (state.stage === "quiz") {
    if (state.advanceAfterLock) {
      quizIndex = state.nextQuizIndex;
      if (quizIndex >= quizQuestions.length) {
        startSelfTestRound();
        return;
      }
    }
    quizLocked = false;
    showSection(quizSectionEl);
    renderQuizQuestion();
  } else if (state.stage === "flashcards") {
    currentIndex = state.currentIndex;
    isMeaningVisible = state.isMeaningVisible;
    renderFlashcards();
  } else if (state.stage === "typing") {
    typingIndex = state.typingIndex;
    typingStepState = state.typingStepState === "rating" ? "verified" : state.typingStepState;
    showSection(typingSectionEl);
    phaseBadgeEl.textContent = `اختبار الكتابة • المجموعة ${roundNumber + 1}`;
    counterEl.textContent = `${typingIndex + 1} / ${typingQuestions.length}`;
    if (typingStepState === "input") {
      typingInputEl.value = state.typingValue || "";
      typingInputEl.focus();
    } else {
      typingSubmitBtn.focus();
    }
  }
}

function setTypingHintOpen(open) {
  isTypingHintOpen = open;
  typingHintDrawerEl.classList.toggle("is-open", open);
  typingHintDrawerEl.setAttribute("aria-hidden", open ? "false" : "true");
  typingHintBtn.setAttribute("aria-expanded", open ? "true" : "false");
}

function clearTypingWrongHighlight() {
  if (typingWrongTimer !== null) {
    clearTimeout(typingWrongTimer);
    typingWrongTimer = null;
  }
  typingFormEl.classList.remove("is-wrong");
}

function setActiveDifficultyIndex(index) {
  activeDifficultyIndex = index;
  difficultyChoicesEl.classList.toggle("has-active", index >= 0);
  difficultyButtons.forEach((btn, idx) => {
    const isActive = idx === index;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-checked", isActive ? "true" : "false");
  });
}

function openDifficultyOverlay() {
  typingStepState = "rating";
  difficultyOverlayEl.tabIndex = -1;
  difficultyOverlayEl.hidden = false;
  setActiveDifficultyIndex(-1);
  difficultyOverlayEl.focus({ preventScroll: true });
  setBackgroundModalLock(true);
}

function closeDifficultyOverlay() {
  difficultyOverlayEl.hidden = true;
  if (learnedOverlayEl.hidden) {
    setBackgroundModalLock(false);
  }
  setActiveDifficultyIndex(-1);
}

function selectDifficulty(difficulty) {
  if (difficultyOverlayEl.hidden) {
    return;
  }

  const currentQuestion = typingQuestions[typingIndex];
  recordWordDifficulty(currentQuestion.id, difficulty);
  closeDifficultyOverlay();

  typingIndex += 1;
  if (typingIndex < typingQuestions.length) {
    renderTypingQuestion();
  } else {
    showBatchComplete();
  }
}

function handleDifficultyKeydown(event) {
  if (difficultyOverlayEl.hidden) {
    return;
  }

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    const nextIdx =
      activeDifficultyIndex === -1
        ? 0
        : (activeDifficultyIndex + 1) % difficultyButtons.length;
    setActiveDifficultyIndex(nextIdx);
    difficultyButtons[nextIdx].focus({ preventScroll: true });
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    const prevIdx =
      activeDifficultyIndex === -1
        ? difficultyButtons.length - 1
        : (activeDifficultyIndex - 1 + difficultyButtons.length) % difficultyButtons.length;
    setActiveDifficultyIndex(prevIdx);
    difficultyButtons[prevIdx].focus({ preventScroll: true });
  } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    const step = event.key === "ArrowDown" ? 1 : -1;
    const nextIdx =
      activeDifficultyIndex === -1
        ? 0
        : (activeDifficultyIndex + step + difficultyButtons.length) % difficultyButtons.length;
    setActiveDifficultyIndex(nextIdx);
    difficultyButtons[nextIdx].focus({ preventScroll: true });
  } else if (event.key === "Enter" || event.key === " ") {
    if (activeDifficultyIndex >= 0) {
      event.preventDefault();
      const chosen = difficultyButtons[activeDifficultyIndex].dataset.difficulty;
      selectDifficulty(chosen);
    }
  }
}

function startTypingRound() {
  clearAllTimers();
  closeDifficultyOverlay();
  typingQuestions = shuffleArray(getBatchItems());
  typingIndex = 0;
  typingStepState = "input";
  showSection(typingSectionEl);
  renderTypingQuestion();
}

function renderTypingQuestion() {
  const currentQuestion = typingQuestions[typingIndex];

  phaseBadgeEl.textContent = `اختبار الكتابة • المجموعة ${roundNumber + 1}`;
  counterEl.textContent = `${typingIndex + 1} / ${typingQuestions.length}`;
  typingMeaningTextEl.textContent = currentQuestion.meaning;
  typingHintWordEl.textContent = currentQuestion.term;
  setTypingHintOpen(false);

  typingStepState = "input";
  typingFormEl.classList.remove("is-correct", "is-wrong");
  typingInputEl.value = "";
  typingInputEl.disabled = false;
  typingSubmitBtn.disabled = false;
  typingSubmitBtn.textContent = "تحقق من الإجابة";
  typingSubmitBtn.classList.remove("btn-next-stage");
  typingSubmitBtn.classList.add("btn-primary");
  setFeedback(typingFeedbackEl, "");
  typingInputEl.focus();
}

function toggleTypingHint() {
  setTypingHintOpen(!isTypingHintOpen);
  if (typingStepState === "input") {
    typingInputEl.focus();
  }
}

function handleTypingInput() {
  if (typingStepState !== "input") {
    return;
  }
  if (typingFormEl.classList.contains("is-wrong")) {
    clearTypingWrongHighlight();
    setFeedback(typingFeedbackEl, "");
  }
}

function handleTypingSubmit(event) {
  event.preventDefault();
  if (typingStepState === "rating") {
    return;
  }

  if (typingStepState === "verified") {
    openDifficultyOverlay();
    return;
  }

  clearTypingWrongHighlight();
  const userAnswer = typingInputEl.value.trim().toLowerCase();

  if (!userAnswer) {
    setFeedback(typingFeedbackEl, "اكتب المصطلح الإنجليزي أولاً", "error");
    typingInputEl.focus();
    return;
  }

  const expectedAnswer = typingQuestions[typingIndex].term.trim().toLowerCase();

  if (userAnswer === expectedAnswer) {
    typingStepState = "verified";
    typingInputEl.disabled = true;
    typingFormEl.classList.add("is-correct");
    setFeedback(typingFeedbackEl, "إجابة صحيحة! اضغط التالي لتقييم حفظك", "success");
    typingSubmitBtn.textContent = "التالي";
    typingSubmitBtn.classList.remove("btn-primary");
    typingSubmitBtn.classList.add("btn-next-stage");
    typingSubmitBtn.focus();
  } else {
    typingFormEl.classList.add("is-wrong");
    setFeedback(typingFeedbackEl, "إجابة غير صحيحة، حاول مرة أخرى", "error");

    typingWrongTimer = scheduleTimer(() => {
      typingFormEl.classList.remove("is-wrong");
      typingWrongTimer = null;
    }, 550);
    typingInputEl.focus();
  }
}

function showBatchComplete() {
  clearAllTimers();
  closeDifficultyOverlay();
  const moreWork = hasMoreWork();

  showSection(matchingCompleteEl);
  phaseBadgeEl.textContent = `اكتمال المجموعة ${roundNumber + 1}`;

  if (moreWork) {
    completeTitleEl.textContent = `أحسنت! أتممت المجموعة ${roundNumber + 1}`;
    completeSubtitleEl.textContent =
      "تم حفظ اختياراتك لجدولة المراجعة المتباعدة. انتقل الآن للمجموعة التالية.";
    nextBatchBtn.textContent = "الانتقال إلى المجموعة التالية";
  } else {
    completeTitleEl.textContent = "رائع! أتممت جميع المصطلحات";
    completeSubtitleEl.textContent = `لقد أتقنت جميع المصطلحات (${FLASHCARDS.length} مصطلحاً) بنجاح.`;
    nextBatchBtn.textContent = "إعادة المذاكرة من البداية";
  }
}

function proceedToNextBatch() {
  if (hasMoreWork()) {
    buildNextBatch(false);
    startReviewRound();
  } else {
    initSession();
    startReviewRound();
  }
}

difficultyButtons.forEach((btn, idx) => {
  btn.addEventListener("mouseenter", () => {
    setActiveDifficultyIndex(idx);
  });
  btn.addEventListener("mouseleave", () => {
    setActiveDifficultyIndex(-1);
  });
  btn.addEventListener("focus", () => {
    if (activeDifficultyIndex !== idx) {
      setActiveDifficultyIndex(idx);
    }
  });
  btn.addEventListener("click", () => {
    selectDifficulty(btn.dataset.difficulty);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !learnedOverlayEl.hidden) {
    event.preventDefault();
    closeLearnedOverlay();
    return;
  }
  handleDifficultyKeydown(event);
});

learnedBadgeBtn.addEventListener("click", openLearnedOverlay);
learnedCloseBtn.addEventListener("click", closeLearnedOverlay);
learnedOverlayEl.addEventListener("click", (event) => {
  if (event.target === learnedOverlayEl) {
    closeLearnedOverlay();
  }
});

toggleMeaningBtn.addEventListener("click", toggleMeaning);
prevBtn.addEventListener("click", goToPreviousCard);
nextBtn.addEventListener("click", goToNextCard);
selftestReviewBtn.addEventListener("click", () => enterQuickReview("flashcards"));
nextBatchBtn.addEventListener("click", proceedToNextBatch);
reviewBatchBtn.addEventListener("click", () => enterQuickReview("matching"));
quizReviewBtn.addEventListener("click", () => enterQuickReview("quiz"));
reviewDeleteBtn.addEventListener("click", deleteCurrentReviewWord);
reviewReturnBtn.addEventListener("click", resumeFromQuickReview);
reviewPrevBtn.addEventListener("click", goToPreviousReviewCard);
reviewNextBtn.addEventListener("click", goToNextReviewCard);
typingHintBtn.addEventListener("click", toggleTypingHint);
typingInputEl.addEventListener("input", handleTypingInput);
typingFormEl.addEventListener("submit", handleTypingSubmit);
typingReviewBtn.addEventListener("click", () => enterQuickReview("typing"));

initSession();
startReviewRound();

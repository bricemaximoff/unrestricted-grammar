// Unrestricted Grammar educational website interactions.

// Mobile navigation
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  }));
}

// Production-rule derivation demo: S -> xABy; AB -> c.
const derivationSteps = [
  {
    plain: 'S',
    tokens: [{ text: 'S', type: 'nonterminal' }],
    explanation: 'Begin with the start symbol S. Select “Next step” to apply the first production.'
  },
  {
    plain: 'xABy',
    tokens: [
      { text: 'x', type: 'terminal' },
      { text: 'A', type: 'nonterminal' },
      { text: 'B', type: 'nonterminal' },
      { text: 'y', type: 'terminal' }
    ],
    explanation: 'Apply S → xABy. The start symbol is replaced by a sequence containing terminals and nonterminals.'
  },
  {
    plain: 'xcy',
    tokens: [
      { text: 'x', type: 'terminal' },
      { text: 'c', type: 'terminal', highlight: true },
      { text: 'y', type: 'terminal' }
    ],
    explanation: 'Apply AB → c. The two nonterminals are replaced by one terminal, so the derivation is complete.'
  }
];
let derivationIndex = 0;
let autoplayTimer = null;
const derivationDisplay = document.getElementById('derivationDisplay');
const stepExplanation = document.getElementById('stepExplanation');
const stepCount = document.getElementById('stepCount');
const trackFill = document.getElementById('trackFill');
const trackPoints = document.querySelectorAll('.track-point');
const nextStepButton = document.getElementById('nextStep');
const autoPlayButton = document.getElementById('autoPlay');
const resetDerivationButton = document.getElementById('resetDerivation');

function renderDerivation() {
  if (!derivationDisplay) return;
  const step = derivationSteps[derivationIndex];
  derivationDisplay.replaceChildren();
  step.tokens.forEach((token) => {
    const span = document.createElement('span');
    span.className = `token ${token.type}${token.highlight ? ' highlight' : ''}`;
    span.textContent = token.text;
    derivationDisplay.appendChild(span);
  });
  stepExplanation.textContent = step.explanation;
  stepCount.textContent = `STEP ${derivationIndex} / 2`;
  trackFill.style.width = `${derivationIndex * 50}%`;
  trackPoints.forEach((point, index) => point.classList.toggle('active', index <= derivationIndex));
  nextStepButton.disabled = derivationIndex >= derivationSteps.length - 1;
  nextStepButton.innerHTML = derivationIndex >= derivationSteps.length - 1
    ? 'Derivation complete ✓'
    : 'Next step <span aria-hidden="true">→</span>';
}
function stopAutoplay() {
  if (autoplayTimer) window.clearInterval(autoplayTimer);
  autoplayTimer = null;
  if (autoPlayButton) autoPlayButton.innerHTML = 'Auto play <span aria-hidden="true">▷</span>';
}
function advanceDerivation() {
  if (derivationIndex < derivationSteps.length - 1) {
    derivationIndex += 1;
    renderDerivation();
  }
  if (derivationIndex >= derivationSteps.length - 1) stopAutoplay();
}
if (nextStepButton) nextStepButton.addEventListener('click', () => {
  stopAutoplay();
  advanceDerivation();
});
if (autoPlayButton) autoPlayButton.addEventListener('click', () => {
  if (autoplayTimer) {
    stopAutoplay();
    return;
  }
  if (derivationIndex >= derivationSteps.length - 1) {
    derivationIndex = 0;
    renderDerivation();
  }
  autoPlayButton.innerHTML = 'Pause <span aria-hidden="true">Ⅱ</span>';
  autoplayTimer = window.setInterval(advanceDerivation, 1300);
});
if (resetDerivationButton) resetDerivationButton.addEventListener('click', () => {
  stopAutoplay();
  derivationIndex = 0;
  renderDerivation();
});
renderDerivation();

// Small, finite recognizer for the demonstration grammar only.
const tmInput = document.getElementById('tmInput');
const runMachineButton = document.getElementById('runMachine');
const machineSteps = document.getElementById('machineSteps');
const machineResult = document.getElementById('machineResult');
function runSampleRecognizer() {
  if (!tmInput || !machineSteps || !machineResult) return;
  const input = tmInput.value;
  const stepNodes = [...machineSteps.querySelectorAll('.recognizer-step')];
  stepNodes.forEach((node, index) => {
    node.classList.toggle('active', index === 0);
    node.classList.remove('done');
    node.querySelector('.step-status').textContent = index === 0 ? 'ACTIVE' : 'WAITING';
  });
  machineResult.className = 'recognizer-result';
  machineResult.innerHTML = '<span class="result-icon">◎</span><div><strong>Processing input…</strong><p>Following the sample grammar derivation.</p></div>';
  runMachineButton.disabled = true;
  runMachineButton.textContent = 'Running…';

  const messages = [
    'Read the input string from the tape.',
    'The example grammar derives S ⇒ xABy ⇒ xcy.',
    'Compare the generated terminal string xcy with the input.'
  ];
  let current = 0;
  const tick = () => {
    if (current > 0) {
      stepNodes[current - 1].classList.remove('active');
      stepNodes[current - 1].classList.add('done');
      stepNodes[current - 1].querySelector('.step-status').textContent = 'DONE';
    }
    if (current < stepNodes.length) {
      stepNodes[current].classList.add('active');
      stepNodes[current].querySelector('.step-status').textContent = 'ACTIVE';
      stepNodes[current].querySelector('small').textContent = messages[current];
      current += 1;
      window.setTimeout(tick, 650);
      return;
    }
    const accepted = input === 'xcy';
    stepNodes.forEach((node) => {
      node.classList.remove('active');
      node.classList.add('done');
      node.querySelector('.step-status').textContent = 'DONE';
    });
    machineResult.className = `recognizer-result ${accepted ? 'accepted' : 'rejected'}`;
    machineResult.innerHTML = accepted
      ? '<span class="result-icon">✓</span><div><strong>ACCEPTED — xcy belongs to this example language.</strong><p>The grammar derives exactly xcy: S ⇒ xABy ⇒ xcy.</p></div>'
      : `<span class="result-icon">×</span><div><strong>NOT GENERATED — this example grammar does not derive “${escapeHTML(input)}”.</strong><p>Its only terminal output is xcy. This result applies to the sample grammar, not to every Type-0 language.</p></div>`;
    runMachineButton.disabled = false;
    runMachineButton.innerHTML = 'Run machine <span>→</span>';
  };
  window.setTimeout(tick, 350);
}
function escapeHTML(value) {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}
if (runMachineButton) runMachineButton.addEventListener('click', runSampleRecognizer);
if (tmInput) tmInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && !runMachineButton.disabled) runSampleRecognizer();
});

// Four-question knowledge check.
const questions = [
  {
    question: 'What condition must the left-hand side of a Type-0 production rule satisfy?',
    options: [
      'It must be exactly one nonterminal.',
      'It must contain at least one nonterminal.',
      'It must contain only terminals.',
      'It must be longer than the right side.'
    ],
    answer: 1,
    explanation: 'Correct. The left side must be non-empty and contain at least one nonterminal. It may also contain terminals and multiple symbols.'
  },
  {
    question: 'Which computational model recognizes recursively enumerable languages?',
    options: ['Finite Automaton', 'Pushdown Automaton', 'Linear Bounded Automaton', 'Turing Machine'],
    answer: 3,
    explanation: 'Exactly. Type-0 grammars generate the recursively enumerable languages, which are recognized by Turing Machines.'
  },
  {
    question: 'Why is the rule AB → c allowed in an unrestricted grammar?',
    options: [
      'Because the left side contains a nonterminal and the right side may be shorter.',
      'Because all symbols must be terminals.',
      'Because the two sides must have equal length.',
      'Because the left side must be a single nonterminal.'
    ],
    answer: 0,
    explanation: 'Right. A and B are nonterminals, so the left side satisfies the Type-0 condition. Type 0 also allows a shorter right side.'
  },
  {
    question: 'What may happen when a Turing Machine recognizes a string that is not in a Type-0 language?',
    options: [
      'It must always accept.',
      'It must always halt and reject.',
      'It may reject or run forever.',
      'It automatically changes the input.'
    ],
    answer: 2,
    explanation: 'Correct. A recognizer is guaranteed to accept members, but for non-members it may reject or never halt.'
  }
];
let questionIndex = 0;
let score = 0;
let answered = false;
const quizContent = document.getElementById('quizContent');
const quizFinish = document.getElementById('quizFinish');
const quizProgressLabel = document.getElementById('quizProgressLabel');
const quizProgressBar = document.getElementById('quizProgressBar');
const scoreNumber = document.getElementById('scoreNumber');
const nextQuestionButton = document.getElementById('nextQuestion');
const quizFeedback = document.getElementById('quizFeedback');

function renderQuestion() {
  if (!quizContent) return;
  const question = questions[questionIndex];
  answered = false;
  quizProgressLabel.textContent = `QUESTION ${String(questionIndex + 1).padStart(2, '0')} / 04`;
  quizProgressBar.style.width = `${((questionIndex + 1) / questions.length) * 100}%`;
  const heading = quizContent.querySelector('.quiz-question');
  const optionsContainer = quizContent.querySelector('.quiz-options');
  heading.textContent = question.question;
  optionsContainer.replaceChildren();
  question.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'quiz-option';
    button.dataset.answer = String(index);
    const letter = document.createElement('span');
    letter.textContent = String.fromCharCode(65 + index);
    button.append(letter, document.createTextNode(option));
    button.addEventListener('click', () => selectAnswer(index));
    optionsContainer.appendChild(button);
  });
  quizFeedback.textContent = '';
  quizFeedback.className = 'quiz-feedback';
  nextQuestionButton.disabled = true;
  nextQuestionButton.textContent = questionIndex === questions.length - 1 ? 'See results →' : 'Next question →';
}
function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;
  const question = questions[questionIndex];
  const buttons = [...quizContent.querySelectorAll('.quiz-option')];
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === question.answer) button.classList.add('correct');
    if (index === selectedIndex && index !== question.answer) button.classList.add('incorrect');
  });
  const isCorrect = selectedIndex === question.answer;
  if (isCorrect) score += 1;
  scoreNumber.textContent = `${score}/4`;
  quizFeedback.textContent = `${isCorrect ? 'Correct! ' : 'Not quite. '}${question.explanation}`;
  quizFeedback.classList.add(isCorrect ? 'good' : 'bad');
  nextQuestionButton.disabled = false;
}
function showQuizResults() {
  quizContent.classList.add('hidden');
  quizFinish.classList.remove('hidden');
  document.getElementById('finalScoreText').textContent = `You scored ${score} out of ${questions.length}. ${score === 4 ? 'Excellent work!' : score >= 2 ? 'Good effort — review the sections above and try again.' : 'Revisit the guide and give it another try.'}`;
  quizProgressLabel.textContent = 'COMPLETED';
  quizProgressBar.style.width = '100%';
}
if (nextQuestionButton) nextQuestionButton.addEventListener('click', () => {
  if (!answered) return;
  if (questionIndex === questions.length - 1) {
    showQuizResults();
  } else {
    questionIndex += 1;
    renderQuestion();
  }
});
const restartQuizButton = document.getElementById('restartQuiz');
if (restartQuizButton) restartQuizButton.addEventListener('click', () => {
  questionIndex = 0;
  score = 0;
  scoreNumber.textContent = '0/4';
  quizFinish.classList.add('hidden');
  quizContent.classList.remove('hidden');
  renderQuestion();
});
if (quizContent) renderQuestion();

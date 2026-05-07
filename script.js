const questions = [
    "What qualities do you look for in a romantic partner?",
    "Describe your most recent or significant relationship. What initially attracted you to them?",
    "What was the biggest challenge or issue in that relationship?",
    "How do you prefer to give and receive love?",
    "What do you think makes someone emotionally unavailable?",
    "Have you ever felt a strong 'chemistry' with someone who turned out to be emotionally unavailable? If so, what was it about them?",
    "What kind of emotional support do you need from a partner?",
    "What are your strengths when it comes to relationships?",
    "What are your blind spots or weaknesses in relationships?",
    "If you could describe your ideal romantic scenario or lifestyle with a partner, what would it be?"
];

const questionOptions = [
    ["Kind and nurturing", "Adventurous and spontaneous", "Stable and reliable", "Ambitious and driven"],
    ["Their personality and humor", "Physical appearance", "Shared interests", "Emotional connection"],
    ["Lack of communication", "Different life goals", "Trust issues", "Emotional unavailability"],
    ["Words of affirmation", "Acts of service", "Receiving gifts", "Quality time", "Physical touch"],
    ["Fear of commitment", "Past traumas", "Avoidance of vulnerability", "Focus on work/career"],
    ["The mystery and challenge", "Intense passion", "Shared experiences", "None, I haven't experienced that"],
    ["Emotional validation", "Practical help", "Encouragement for goals", "Space and independence"],
    ["Communication", "Empathy", "Loyalty", "Fun and lighthearted"],
    ["Trust issues", "Fear of vulnerability", "Need for control", "Ignoring red flags"],
    ["Romantic dinners and dates", "Traveling together", "Building a home and family", "Intellectual conversations"]
];

const progressMessages = [
    "Getting closer to your patterns…",
    "Understanding your heart…",
    "Almost uncovering the truth…",
    "Feeling the rhythm of your love story…",
    "Revealing what your heart has been hiding…"
];

let currentQuestionIndex = -1;
let answers = [];
let audioContext;
let ambientGain;
let isMuted = false;

const questionEl = document.getElementById('question');
const optionsContainer = document.getElementById('options-container');
const submitBtn = document.getElementById('submit-btn');
const backBtn = document.getElementById('back-btn');
const startBtn = document.getElementById('start-btn');
const resultsDiv = document.getElementById('results');
const heartTransition = document.getElementById('heart-transition');
const popperContainer = document.getElementById('popper-container');
const progressPanel = document.getElementById('progress-panel');
const progressLabel = document.getElementById('progress-label');
const progressFill = document.getElementById('progress-fill');
const muteBtn = document.getElementById('mute-btn');
const memoryNote = document.getElementById('memory-note');
const patternCard = document.getElementById('pattern-card');
const blindspotCard = document.getElementById('blindspot-card');
const truthCard = document.getElementById('truth-card');
const needCard = document.getElementById('need-card');
const warmthPoint = document.getElementById('warmth-point');
const intensityPoint = document.getElementById('intensity-point');
const vulnerabilityPoint = document.getElementById('vulnerability-point');
const avoidancePoint = document.getElementById('avoidance-point');

startBtn.addEventListener('click', startInterview);
submitBtn.addEventListener('click', submitAnswer);
backBtn.addEventListener('click', goBack);
muteBtn.addEventListener('click', toggleMute);

function startInterview() {
    startBtn.style.display = 'none';
    submitBtn.style.display = 'block';
    progressPanel.classList.remove('hidden');
    currentQuestionIndex = 0;
    playAmbientMusic();
    updateProgress();
    nextQuestion();
}

function updateProgress() {
    const messageIndex = Math.min(currentQuestionIndex, progressMessages.length - 1);
    progressLabel.textContent = progressMessages[messageIndex];
    const fillPercent = Math.round((currentQuestionIndex / (questions.length - 1)) * 100);
    progressFill.style.width = `${fillPercent}%`;
}

function nextQuestion() {
    if (currentQuestionIndex < questions.length) {
        questionEl.textContent = questions[currentQuestionIndex];
        optionsContainer.innerHTML = '';
        const options = questionOptions[currentQuestionIndex];
        const previousSelections = answers[currentQuestionIndex] || [];
        options.forEach(option => {
            const label = document.createElement('label');
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.name = 'option';
            checkbox.value = option;
            if (previousSelections.includes(option)) {
                checkbox.checked = true;
            }
            label.appendChild(checkbox);
            label.appendChild(document.createTextNode(' ' + option));
            optionsContainer.appendChild(label);
            optionsContainer.appendChild(document.createElement('br'));
        });
        backBtn.style.display = currentQuestionIndex > 0 ? 'inline-block' : 'none';

        questionEl.closest('#question-container').classList.remove('slide-down');
        void questionEl.closest('#question-container').offsetWidth;
        questionEl.closest('#question-container').classList.add('slide-down');

        const progress = currentQuestionIndex / (questions.length - 1);
        const hue = 330 - progress * 30;
        const sat = 72 + progress * 18;
        const light = 92 - progress * 32;
        document.body.style.background = `linear-gradient(135deg, hsl(${hue}, ${sat}%, ${light}%), hsl(${hue + 10}, ${sat}%, ${light + 6}%))`;
        document.body.style.setProperty('--heart-opacity', 0.08 * (1 - progress));
        updateProgress();
    } else {
        revealResults();
    }
}

function submitAnswer() {
    const checked = document.querySelectorAll('input[name="option"]:checked');
    if (checked.length > 0) {
        const selectedValues = Array.from(checked).map(cb => cb.value);
        answers[currentQuestionIndex] = selectedValues;
        heartTransition.style.display = 'block';
        setTimeout(() => {
            heartTransition.style.display = 'none';
            currentQuestionIndex++;
            nextQuestion();
        }, 900);
    }
}

function goBack() {
    if (currentQuestionIndex > 0) {
        heartTransition.style.display = 'block';
        setTimeout(() => {
            heartTransition.style.display = 'none';
            currentQuestionIndex--;
            nextQuestion();
        }, 900);
    }
}

function firePopper() {
    const colors = ['#ff4fa8', '#fbb7e0', '#ff8ecc', '#b35d9f', '#ffced2'];
    for (let i = 0; i < 28; i++) {
        const confetti = document.createElement('span');
        confetti.className = 'confetti';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = `${50 + Math.random() * 40 - 20}%`;
        confetti.style.top = `${20 + Math.random() * 20}%`;
        confetti.style.setProperty('--x', `${Math.random() * 220 - 110}px`);
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        popperContainer.appendChild(confetti);
        setTimeout(() => confetti.remove(), 1400);
    }
}

function revealResults() {
    firePopper();
    document.getElementById('interview-section').style.display = 'none';
    resultsDiv.style.display = 'block';
    resultsDiv.classList.add('slide-down');
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
    progressLabel.textContent = "Revealing your heart map…";
    progressFill.style.width = '0%';

    const partnerType = determinePartnerType(answers);
    const blindSpot = determineAttractionReason(answers);
    const truth = determineConfusionReason(answers);
    const loveNeed = determineLoveLanguage(answers);
    const partnerCharacter = determineCharacter(answers);
    const memoryText = buildMemoryNote(answers);
    const metrics = buildHeartMetrics(answers);

    setTimeout(() => {
        progressLabel.textContent = "Getting closer to your patterns…";
        progressFill.style.width = '25%';
    }, 200);
    setTimeout(() => {
        progressLabel.textContent = "Understanding your heart…";
        progressFill.style.width = '50%';
        showCard(patternCard, `Your pattern is shaped by the energy you seek and the way you chase it. ${partnerType} Earlier, you mentioned ${memoryText.pattern}...`);
    }, 900);
    setTimeout(() => {
        progressLabel.textContent = "Almost uncovering the truth…";
        progressFill.style.width = '70%';
        showCard(blindspotCard, `Your blind spot is the repeating emotion you keep overlooking. ${blindSpot} ${memoryText.blindspot}`);
    }, 1600);
    setTimeout(() => {
        progressLabel.textContent = "Seeing the truth you avoid…";
        progressFill.style.width = '85%';
        showCard(truthCard, `This is the truth you avoid: the part of love that makes you uncomfortable but is most real. ${truth} ${memoryText.truth}`);
    }, 2300);
    setTimeout(() => {
        progressLabel.textContent = "Revealing the love you actually need…";
        progressFill.style.width = '100%';
        showCard(needCard, `The love you actually need is clear now. ${loveNeed} ${memoryText.need}`);
        document.getElementById('couple').textContent = chooseCoupleIcon(partnerType);
        document.getElementById('memory-note').textContent = memoryText.overall;
        document.getElementById('memory-note').classList.remove('hidden');
        renderHeartMap(metrics);
        addFade(patternCard);
        addFade(blindspotCard);
        addFade(truthCard);
        addFade(needCard);
    }, 3000);
    setTimeout(() => {
        document.getElementById('memory-note').classList.add('fade-in');
    }, 3200);
    setTimeout(() => {
        document.body.style.background = 'linear-gradient(135deg, rgba(96, 17, 86, 0.96), rgba(32, 4, 35, 0.98))';
    }, 2000);
    setTimeout(() => {
        document.getElementById('couple').classList.add('fade-in');
    }, 2800);
    document.getElementById('pattern-text').textContent = '';
    document.getElementById('blindspot-text').textContent = '';
    document.getElementById('truth-text').textContent = '';
    document.getElementById('need-text').textContent = '';
    document.getElementById('character').textContent = `And finally, the movie or TV show character you are in love with is: ${partnerCharacter}`;
}

function showCard(card, text) {
    card.querySelector('p').textContent = text;
    card.classList.remove('hidden');
    setTimeout(() => card.classList.add('fade-in'), 50);
}

function addFade(element) {
    setTimeout(() => {
        element.classList.add('fade-in');
    }, 100);
}

function chooseCoupleIcon(partnerType) {
    if (partnerType.includes('nurturing')) {
        return '👩‍❤️‍👨';
    } else if (partnerType.includes('exciting')) {
        return '👩‍❤️‍👩';
    } else if (partnerType.includes('stable')) {
        return '👨‍❤️‍👩';
    }
    return '💞';
}

function getMemoryReference(answers) {
    const memory = { pattern: '', blindspot: '', truth: '', need: '', overall: '' };
    const attraction = answers[1] || [];
    const challenge = answers[2] || [];
    const chemistry = answers[5] || [];
    const loveExpr = answers[3] || [];

    if (attraction.includes('Personality') || attraction.includes('personality')) {
        memory.overall = 'Earlier, you mentioned feeling ignored when someone becomes distant, and that matters more than spark.';
        memory.pattern = 'how you are drawn to emotional connection over a simple physical spark';
    } else if (attraction.includes('Physical appearance')) {
        memory.overall = 'Earlier, you said physical appearance often catches you first, making it easy to miss deeper signals.';
        memory.pattern = 'the way strong attraction can feel like love before it becomes real';
    } else {
        memory.overall = 'Earlier, you shared that shared interests and emotional connection pull you in, which is a powerful clue.';
        memory.pattern = 'your need for both emotional depth and compatibility';
    }

    if (challenge.some(item => item.includes('communication'))) {
        memory.blindspot = 'You may be repeating a pattern of mismatched communication without realizing it.';
    } else if (challenge.some(item => item.includes('commitment'))) {
        memory.blindspot = 'You may move toward partners who keep you close enough to feel desired but not truly available.';
    } else {
        memory.blindspot = 'You may be overlooking emotional presence in favor of intensity.';
    }

    if (chemistry.includes('mystery') || chemistry.includes('challenge')) {
        memory.truth = 'You confuse drama with chemistry because mystery feels exciting, even when it is withholding intimacy.';
    } else {
        memory.truth = 'You may avoid the calm, steady kind of love because it feels less thrilling.';
    }

    if (loveExpr.includes('Quality time') || loveExpr.includes('Words of affirmation')) {
        memory.need = 'You need a partner who is present and speaks to your heart, not just your chemistry.';
    } else {
        memory.need = 'You need someone who shows up in ways you can actually feel.';
    }

    return memory;
}

function buildMemoryNote(answers) {
    const memory = getMemoryReference(answers);
    return memory;
}

function buildHeartMetrics(answers) {
    const metrics = { warmth: 40, intensity: 40, vulnerability: 40, avoidance: 30 };
    const first = answers[0] || [];
    const loveExpr = answers[3] || [];
    const chemistry = answers[5] || [];
    const support = answers[6] || [];
    const blind = answers[8] || [];

    if (first.includes('Kind and nurturing')) metrics.warmth += 30;
    if (first.includes('Adventurous and spontaneous')) metrics.intensity += 25;
    if (first.includes('Stable and reliable')) metrics.vulnerability += 15;
    if (chemistry.includes('Intense passion')) metrics.intensity += 20;
    if (chemistry.includes('The mystery and challenge')) metrics.avoidance += 25;
    if (loveExpr.includes('Words of affirmation') || loveExpr.includes('Quality time')) metrics.warmth += 20;
    if (support.includes('Space and independence')) metrics.avoidance += 20;
    if (blind.includes('Fear of vulnerability')) metrics.avoidance += 25;
    if (blind.includes('Trust issues')) metrics.vulnerability -= 5;
    if (support.includes('Emotional validation')) metrics.warmth += 15;
    if (first.includes('Ambitious and driven')) metrics.intensity += 10;

    metrics.warmth = Math.min(90, metrics.warmth);
    metrics.intensity = Math.min(90, metrics.intensity);
    metrics.vulnerability = Math.min(90, metrics.vulnerability);
    metrics.avoidance = Math.min(90, metrics.avoidance);

    return metrics;
}

function renderHeartMap(metrics) {
    warmthPoint.style.setProperty('--pulse-size', `${50 + (metrics.warmth / 100) * 40}px`);
    intensityPoint.style.setProperty('--pulse-size', `${50 + (metrics.intensity / 100) * 40}px`);
    vulnerabilityPoint.style.setProperty('--pulse-size', `${50 + (metrics.vulnerability / 100) * 40}px`);
    avoidancePoint.style.setProperty('--pulse-size', `${50 + (metrics.avoidance / 100) * 40}px`);
}

function determinePartnerType(answers) {
    const qualities = answers[0] || [];
    if (qualities.some(q => q.includes('Kind') || q.includes('nurturing'))) {
        return "You need a nurturing, emotionally available partner who values communication and mutual respect.";
    } else if (qualities.some(q => q.includes('Adventurous') || q.includes('spontaneous'))) {
        return "You need an exciting, spontaneous partner who shares your sense of adventure and keeps things lively.";
    } else if (qualities.some(q => q.includes('Ambitious') || q.includes('driven'))) {
        return "You need a confident partner who can match your energy and build with you.";
    } else {
        return "You need a stable, reliable partner who provides security and consistency in the relationship.";
    }
}

function determineAttractionReason(answers) {
    const challenge = answers[2] || [];
    const blindSpots = answers[8] || [];
    if (challenge.some(c => c.includes('communication')) || blindSpots.some(b => b.includes('trust'))) {
        return "You attract partners who mirror your own communication issues or trust problems, creating a cycle of misunderstanding.";
    } else if (challenge.some(c => c.includes('commitment')) || blindSpots.some(b => b.includes('fear'))) {
        return "You attract avoidant types because deep down, you're afraid of true intimacy, and unavailable partners feel 'safe'.";
    } else {
        return "You attract partners who don't meet your needs because you prioritize initial attraction over long-term compatibility.";
    }
}

function determineLoveLanguage(answers) {
    const loveExpr = answers[3] || [];
    if (loveExpr.includes("Words of affirmation")) {
        return "Words of Affirmation - You feel loved through verbal compliments and kind words.";
    } else if (loveExpr.includes("Acts of service")) {
        return "Acts of Service - You feel loved when your partner helps with tasks and shows care through actions.";
    } else if (loveExpr.includes("Receiving gifts")) {
        return "Receiving Gifts - You feel loved through thoughtful presents and gestures.";
    } else if (loveExpr.includes("Quality time")) {
        return "Quality Time - You feel loved when your partner spends undivided attention with you.";
    } else if (loveExpr.includes("Physical touch")) {
        return "Physical Touch - You feel loved through hugs, kisses, and physical closeness.";
    } else {
        return "A mix, but primarily Quality Time - You value deep, meaningful connections.";
    }
}

function determineConfusionReason(answers) {
    const chemistry = answers[5] || [];
    if (chemistry.some(c => c.includes('mystery') || c.includes('challenge'))) {
        return "You confuse emotional unavailability with chemistry because the 'chase' and uncertainty create excitement, mimicking passion.";
    } else if (chemistry.some(c => c.includes('intense') || c.includes('passion'))) {
        return "You mistake drama and intensity for chemistry, as it provides the adrenaline rush you crave.";
    } else {
        return "You confuse unavailability with chemistry because it allows you to avoid vulnerability and true emotional connection.";
    }
}

function determineCharacter(answers) {
    const ideal = answers[9] || [];
    const strengths = answers[7] || [];
    if (ideal.some(i => i.includes('Romantic')) || strengths.some(s => s.includes('loyal'))) {
        return "Elizabeth Bennet from Pride and Prejudice - You're witty, independent, and seek a partner who challenges you intellectually.";
    } else if (ideal.some(i => i.includes('Traveling')) || strengths.some(s => s.includes('fun'))) {
        return "Han Solo from Star Wars - You're adventurous, loyal to those you care about, and value freedom in relationships.";
    } else if (ideal.some(i => i.includes('passionate')) || strengths.some(s => s.includes('intense'))) {
        return "Anakin Skywalker/Darth Vader - You have deep emotions and can be intense, seeking a love that matches your passion.";
    } else {
        return "Samwise Gamgee from Lord of the Rings - You're loyal, supportive, and find love in steadfast companionship.";
    }
}

function toggleMute() {
    isMuted = !isMuted;
    if (ambientGain) {
        ambientGain.gain.setTargetAtTime(isMuted ? 0 : 0.18, audioContext.currentTime, 0.02);
    }
    muteBtn.textContent = isMuted ? 'Unmute' : 'Mute';
}

function playAmbientMusic() {
    if (audioContext) return;
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    ambientGain = audioContext.createGain();
    ambientGain.gain.value = 0.18;
    ambientGain.connect(audioContext.destination);

    const osc1 = audioContext.createOscillator();
    const osc2 = audioContext.createOscillator();
    const filter = audioContext.createBiquadFilter();
    const lfo = audioContext.createOscillator();
    const lfoGain = audioContext.createGain();

    osc1.type = 'sine';
    osc1.frequency.value = 220;
    osc2.type = 'triangle';
    osc2.frequency.value = 176;
    filter.type = 'lowpass';
    filter.frequency.value = 450;
    filter.Q.value = 1.2;

    lfo.type = 'sine';
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 40;

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(ambientGain);
    lfo.connect(lfoGain);
    lfoGain.connect(osc1.frequency);
    lfoGain.connect(osc2.frequency);

    osc1.start();
    osc2.start();
    lfo.start();

    const noiseBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 3, audioContext.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < noiseBuffer.length; i++) {
        output[i] = (Math.random() * 2 - 1) * 0.06;
    }

    const noiseSource = audioContext.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;
    const noiseFilter = audioContext.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.value = 700;
    noiseSource.connect(noiseFilter);
    noiseFilter.connect(ambientGain);
    noiseSource.start(0);
}

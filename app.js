// Data Structure for Subjects and Questions
const subjectsData = {
    matematicas: {
        id: 'matematicas',
        title: 'Matemáticas',
        icon: 'fa-calculator',
        color: 'var(--color-math)',
        topics: [
            { id: 'm1', title: 'Aritmética y Operaciones Básicas', completed: false },
            { id: 'm2', title: 'Álgebra: Ecuaciones de 1er y 2do grado', completed: false },
            { id: 'm3', title: 'Geometría: Perímetros y Áreas', completed: false },
            { id: 'm4', title: 'Estadística y Probabilidad', completed: false }
        ],
        questions: [
            { q: '¿Cuál es el resultado de resolver 3x + 5 = 14?', options: ['x = 2', 'x = 3', 'x = 4', 'x = 5'], answer: 1 },
            { q: '¿Cuál es el área de un triángulo de base 4 y altura 5?', options: ['10', '20', '9', '12'], answer: 0 },
            { q: 'El MCD (Máximo Común Divisor) de 12 y 18 es:', options: ['3', '6', '2', '36'], answer: 1 },
            { q: 'Si a = 2 y b = -3, ¿cuál es el valor de a² - b?', options: ['1', '7', '-5', '5'], answer: 1 },
            { q: '¿Cuál es la probabilidad de obtener un 4 al lanzar un dado regular?', options: ['1/2', '1/4', '1/6', '4/6'], answer: 2 }
        ]
    },
    espanol: {
        id: 'espanol',
        title: 'Español',
        icon: 'fa-book',
        color: 'var(--color-spanish)',
        topics: [
            { id: 'e1', title: 'Comprensión Lectora', completed: false },
            { id: 'e2', title: 'Gramática y Ortografía', completed: false },
            { id: 'e3', title: 'Tipos de Textos', completed: false },
            { id: 'e4', title: 'Funciones de la Lengua', completed: false }
        ],
        questions: [
            { q: 'Palabra esdrújula:', options: ['Corazón', 'Árbol', 'Mágico', 'Reloj'], answer: 2 },
            { q: 'Es un nexo copulativo:', options: ['Pero', 'Y', 'O', 'Porque'], answer: 1 },
            { q: 'Función de la lengua que busca convencer al receptor:', options: ['Referencial', 'Apelativa', 'Poética', 'Metalingüística'], answer: 1 },
            { q: 'Antónimo de "Efímero":', options: ['Breve', 'Duradero', 'Rápido', 'Luminoso'], answer: 1 },
            { q: 'Un texto argumentativo se caracteriza por:', options: ['Contar una historia', 'Describir un paisaje', 'Defender una postura', 'Dar instrucciones'], answer: 2 }
        ]
    },
    biologia: {
        id: 'biologia',
        title: 'Biología',
        icon: 'fa-leaf',
        color: 'var(--color-science)',
        topics: [
            { id: 'b1', title: 'Estructura y Función Celular', completed: false },
            { id: 'b2', title: 'Genética y Herencia', completed: false },
            { id: 'b3', title: 'Evolución y Biodiversidad', completed: false },
            { id: 'b4', title: 'Sistemas del Cuerpo Humano', completed: false }
        ],
        questions: [
            { q: 'Órganelo encargado de la respiración celular:', options: ['Núcleo', 'Ribosoma', 'Mitocondria', 'Aparato de Golgi'], answer: 2 },
            { q: 'Autor de la Teoría de la Evolución por Selección Natural:', options: ['Mendel', 'Pasteur', 'Darwin', 'Lamarck'], answer: 2 },
            { q: 'Células sexuales femeninas:', options: ['Espermatozoides', 'Óvulos', 'Neuronas', 'Leucocitos'], answer: 1 },
            { q: 'Proceso de división celular en células somáticas:', options: ['Meiosis', 'Mitosis', 'Fagocitosis', 'Ósmosis'], answer: 1 },
            { q: 'Sistema que transporta nutrientes y oxígeno:', options: ['Digestivo', 'Respiratorio', 'Circulatorio', 'Nervioso'], answer: 2 }
        ]
    },
    historia: {
        id: 'historia',
        title: 'Historia',
        icon: 'fa-landmark',
        color: 'var(--color-history)',
        topics: [
            { id: 'h1', title: 'Revolución Industrial y Francesa', completed: false },
            { id: 'h2', title: 'Guerras Mundiales', completed: false },
            { id: 'h3', title: 'Independencia de México', completed: false },
            { id: 'h4', title: 'Revolución Mexicana', completed: false }
        ],
        questions: [
            { q: 'Año en que inició la Revolución Mexicana:', options: ['1810', '1910', '1821', '1917'], answer: 1 },
            { q: 'Personaje que dio el Grito de Dolores:', options: ['Morelos', 'Juárez', 'Hidalgo', 'Zapatas'], answer: 2 },
            { q: 'Evento que detonó la Primera Guerra Mundial:', options: ['Ataque a Pearl Harbor', 'Caída del Muro de Berlín', 'Asesinato del Archiduque Francisco Fernando', 'Revolución Rusa'], answer: 2 },
            { q: 'Líder de los nazis durante la Segunda Guerra Mundial:', options: ['Mussolini', 'Stalin', 'Churchill', 'Hitler'], answer: 3 },
            { q: 'Período de tensión entre EE.UU. y la URSS:', options: ['Guerra Fría', 'Guerra de los Cien Años', 'Guerra Civil', 'Guerra del Golfo'], answer: 0 }
        ]
    }
};

// State Variables
let currentSubject = null;
let currentQuiz = [];
let currentQuestionIndex = 0;
let score = 0;

// DOM Elements
const dashboard = document.getElementById('dashboard');
const subjectView = document.getElementById('subject-view');
const backBtn = document.getElementById('back-btn');
const subjectsContainer = document.getElementById('subjects-container');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Init
function init() {
    renderSubjects();
    loadProgress();
    setupEventListeners();
}

function setupEventListeners() {
    backBtn.addEventListener('click', showDashboard);
    
    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            
            // Update active button
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update active content
            tabContents.forEach(content => {
                content.classList.remove('active');
                if(content.id === `tab-${tabId}`) {
                    content.classList.add('active');
                }
            });
        });
    });

    // Quiz Buttons
    document.getElementById('start-quiz-btn').addEventListener('click', startQuiz);
    document.getElementById('next-question-btn').addEventListener('click', showNextQuestion);
    document.getElementById('restart-quiz-btn').addEventListener('click', () => {
        document.getElementById('quiz-results').classList.add('hidden');
        document.getElementById('quiz-setup').classList.remove('hidden');
    });
}

function renderSubjects() {
    subjectsContainer.innerHTML = '';
    Object.values(subjectsData).forEach(subject => {
        const card = document.createElement('div');
        card.className = 'subject-card';
        card.innerHTML = `
            <div class="subject-icon" style="background-color: ${subject.color}">
                <i class="fa-solid ${subject.icon}"></i>
            </div>
            <h3>${subject.title}</h3>
            <p style="font-size: 0.85rem; color: var(--text-secondary)">
                ${subject.topics.length} temas • ${subject.questions.length} preguntas
            </p>
        `;
        card.addEventListener('click', () => showSubject(subject.id));
        subjectsContainer.appendChild(card);
    });
}

function showDashboard() {
    subjectView.classList.add('hidden');
    backBtn.classList.add('hidden');
    dashboard.classList.remove('hidden');
    currentSubject = null;
    
    // Reset tabs to Temario
    tabBtns[0].click();
    
    // Reset Quiz UI
    document.getElementById('quiz-active').classList.add('hidden');
    document.getElementById('quiz-results').classList.add('hidden');
    document.getElementById('quiz-setup').classList.remove('hidden');
}

function showSubject(subjectId) {
    currentSubject = subjectsData[subjectId];
    
    // Update Header
    document.getElementById('subject-title').textContent = currentSubject.title;
    const iconWrapper = document.getElementById('subject-icon');
    iconWrapper.style.backgroundColor = currentSubject.color;
    iconWrapper.innerHTML = `<i class="fa-solid ${currentSubject.icon}"></i>`;
    
    // Render Topics
    renderTopics();
    updateProgressUI();
    
    // Switch Views
    dashboard.classList.add('hidden');
    subjectView.classList.remove('hidden');
    backBtn.classList.remove('hidden');
}

function renderTopics() {
    const container = document.getElementById('topics-container');
    container.innerHTML = '';
    
    currentSubject.topics.forEach((topic, index) => {
        const div = document.createElement('div');
        div.className = `topic-item ${topic.completed ? 'completed' : ''}`;
        
        div.innerHTML = `
            <input type="checkbox" class="custom-checkbox" id="${topic.id}" ${topic.completed ? 'checked' : ''}>
            <p>${index + 1}. ${topic.title}</p>
        `;
        
        const checkbox = div.querySelector('input');
        checkbox.addEventListener('change', (e) => {
            topic.completed = e.target.checked;
            if(e.target.checked) {
                div.classList.add('completed');
            } else {
                div.classList.remove('completed');
            }
            saveProgress();
            updateProgressUI();
        });
        
        container.appendChild(div);
    });
}

function updateProgressUI() {
    const total = currentSubject.topics.length;
    const completed = currentSubject.topics.filter(t => t.completed).length;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    
    document.getElementById('progress-fill').style.width = `${percentage}%`;
    document.getElementById('progress-text').textContent = `${percentage}% Completado`;
}

// LocalStorage Integration
function saveProgress() {
    const progressData = {};
    Object.keys(subjectsData).forEach(key => {
        progressData[key] = subjectsData[key].topics.map(t => t.completed);
    });
    localStorage.setItem('studyAppProgress', JSON.stringify(progressData));
}

function loadProgress() {
    const saved = localStorage.getItem('studyAppProgress');
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            Object.keys(subjectsData).forEach(key => {
                if (parsed[key]) {
                    subjectsData[key].topics.forEach((topic, idx) => {
                        if (parsed[key][idx] !== undefined) {
                            topic.completed = parsed[key][idx];
                        }
                    });
                }
            });
        } catch (e) {
            console.error('Error parsing progress', e);
        }
    }
}

// Quiz Logic
function startQuiz() {
    // Shuffle and pick up to 5 questions
    const shuffled = [...currentSubject.questions].sort(() => 0.5 - Math.random());
    currentQuiz = shuffled.slice(0, 5);
    
    currentQuestionIndex = 0;
    score = 0;
    
    document.getElementById('quiz-setup').classList.add('hidden');
    document.getElementById('quiz-active').classList.remove('hidden');
    
    renderQuestion();
}

function renderQuestion() {
    const qData = currentQuiz[currentQuestionIndex];
    
    document.getElementById('question-counter').textContent = `Pregunta ${currentQuestionIndex + 1} de ${currentQuiz.length}`;
    document.getElementById('score-counter').textContent = `Puntos: ${score}`;
    document.getElementById('question-text').textContent = qData.q;
    
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    qData.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt;
        btn.addEventListener('click', () => handleAnswer(index, btn));
        optionsContainer.appendChild(btn);
    });
    
    document.getElementById('feedback-container').classList.add('hidden');
    document.getElementById('next-question-btn').classList.add('hidden');
}

function handleAnswer(selectedIndex, selectedBtn) {
    const qData = currentQuiz[currentQuestionIndex];
    const isCorrect = selectedIndex === qData.answer;
    
    const allBtns = document.querySelectorAll('.option-btn');
    allBtns.forEach(btn => btn.disabled = true);
    
    if (isCorrect) {
        score++;
        selectedBtn.classList.add('correct');
        showFeedback(true, '¡Correcto! Muy bien hecho.');
    } else {
        selectedBtn.classList.add('incorrect');
        allBtns[qData.answer].classList.add('correct');
        showFeedback(false, 'Incorrecto. La respuesta correcta está resaltada en verde.');
    }
    
    document.getElementById('score-counter').textContent = `Puntos: ${score}`;
    document.getElementById('next-question-btn').classList.remove('hidden');
}

function showFeedback(isCorrect, text) {
    const feedback = document.getElementById('feedback-container');
    feedback.textContent = text;
    feedback.className = `feedback ${isCorrect ? 'correct-text' : 'incorrect-text'}`;
    feedback.classList.remove('hidden');
}

function showNextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuiz.length) {
        renderQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    document.getElementById('quiz-active').classList.add('hidden');
    document.getElementById('quiz-results').classList.remove('hidden');
    
    document.getElementById('final-score').textContent = score;
    const msg = document.getElementById('result-message');
    
    if (score === currentQuiz.length) {
        msg.textContent = '¡Excelente! Eres un genio en esta materia.';
    } else if (score >= currentQuiz.length / 2) {
        msg.textContent = '¡Buen trabajo! Sigue practicando para alcanzar la perfección.';
    } else {
        msg.textContent = 'Hay áreas de oportunidad. ¡Repasa el temario e inténtalo de nuevo!';
    }
}

// Start app
init();

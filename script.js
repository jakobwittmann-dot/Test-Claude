// ==========================================
// Navigation and Scroll Behavior
// ==========================================

// Navbar scroll effect
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section, .hero');

window.addEventListener('scroll', () => {
    // Add shadow on scroll
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Highlight active section in navigation
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==========================================
// Mobile Menu Toggle
// ==========================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // Animate hamburger
    const spans = hamburger.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// ==========================================
// Smooth Scrolling for Anchor Links
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==========================================
// Intersection Observer for Fade-in Animations
// ==========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections for fade-in effect
const elementsToAnimate = document.querySelectorAll(`
    .about-card,
    .usp-card,
    .trinity-card,
    .project-card,
    .client-card,
    .style-card,
    .blog-card,
    .contact-card,
    .coop-card,
    .pub-category,
    .tech-category
`);

elementsToAnimate.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// ==========================================
// Dynamic Year for Footer
// ==========================================
const currentYear = new Date().getFullYear();
const footerYear = document.querySelector('.footer p');
if (footerYear) {
    footerYear.innerHTML = footerYear.innerHTML.replace('2025', currentYear);
}

// ==========================================
// Add hover effect for tags
// ==========================================
const tags = document.querySelectorAll('.tag, .tech-tag');
tags.forEach(tag => {
    tag.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });

    tag.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ==========================================
// Scroll to Top Button (Optional Enhancement)
// ==========================================
const scrollTopButton = document.createElement('button');
scrollTopButton.innerHTML = '↑';
scrollTopButton.setAttribute('id', 'scrollTopBtn');
scrollTopButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #2563eb, #3b82f6);
    color: white;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
`;

document.body.appendChild(scrollTopButton);

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopButton.style.opacity = '1';
        scrollTopButton.style.visibility = 'visible';
    } else {
        scrollTopButton.style.opacity = '0';
        scrollTopButton.style.visibility = 'hidden';
    }
});

scrollTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollTopButton.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-5px)';
    this.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.15)';
});

scrollTopButton.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
    this.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
});

// ==========================================
// Loading Animation
// ==========================================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// ==========================================
// Interactive Simulations
// ==========================================

// Simulation State
const simulations = {
    processMining: document.getElementById('processMiningSimulation'),
    multiAgent: document.getElementById('multiAgentSimulation'),
    piisFlow: document.getElementById('piisFlowSimulation')
};

// Trinity Cards Click Handlers
document.querySelectorAll('.trinity-clickable').forEach(card => {
    card.addEventListener('click', function() {
        const step = this.getAttribute('data-step');

        if (step === '1') {
            openSimulation('processMining');
            initProcessMiningSimulation();
        } else if (step === '2') {
            openSimulation('piisFlow');
            initPIISFlowSimulation();
        } else if (step === '3') {
            openSimulation('multiAgent');
            initMultiAgentSimulation();
        }
    });
});

// Close Simulation Handlers
document.querySelectorAll('.close-simulation').forEach(btn => {
    btn.addEventListener('click', function() {
        Object.values(simulations).forEach(sim => {
            if (sim) sim.style.display = 'none';
        });
    });
});

function openSimulation(name) {
    Object.values(simulations).forEach(sim => {
        if (sim) sim.style.display = 'none';
    });
    if (simulations[name]) {
        simulations[name].style.display = 'block';
    }
}

// ==========================================
// Process Mining Simulation
// ==========================================
function initProcessMiningSimulation() {
    const eventLog = document.getElementById('eventLog');
    const startBtn = document.getElementById('startProcessMining');
    const insights = document.getElementById('processInsights');

    // Sample event log data
    const events = [
        { caseId: 1, activity: 'Bestellung erfasst', timestamp: '09:00:00' },
        { caseId: 1, activity: 'Prüfung gestartet', timestamp: '09:05:00' },
        { caseId: 1, activity: 'Prüfung abgeschlossen', timestamp: '09:15:00' },
        { caseId: 1, activity: 'Versand vorbereitet', timestamp: '09:20:00' },
        { caseId: 2, activity: 'Bestellung erfasst', timestamp: '09:10:00' },
        { caseId: 2, activity: 'Prüfung gestartet', timestamp: '09:15:00' },
        { caseId: 2, activity: 'Prüfung abgeschlossen', timestamp: '09:30:00' },
        { caseId: 2, activity: 'Versand vorbereitet', timestamp: '09:35:00' }
    ];

    // Display event log
    eventLog.innerHTML = '';
    events.forEach((event, index) => {
        setTimeout(() => {
            const div = document.createElement('div');
            div.className = 'event-item';
            div.innerHTML = `<strong>Case ${event.caseId}</strong> | ${event.activity} | ${event.timestamp}`;
            eventLog.appendChild(div);
        }, index * 100);
    });

    // Process Mining Button
    startBtn.onclick = () => {
        drawProcessModel();
        showInsights();
    };
}

function drawProcessModel() {
    const canvas = document.getElementById('processCanvas');
    const ctx = canvas.getContext('2d');

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Define process steps
    const steps = [
        { x: 50, y: 150, label: 'Bestellung' },
        { x: 150, y: 150, label: 'Prüfung' },
        { x: 250, y: 150, label: 'Versand' },
        { x: 350, y: 150, label: 'Ende' }
    ];

    // Draw connections
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 2;

    for (let i = 0; i < steps.length - 1; i++) {
        ctx.beginPath();
        ctx.moveTo(steps[i].x + 40, steps[i].y);
        ctx.lineTo(steps[i + 1].x - 10, steps[i + 1].y);
        ctx.stroke();

        // Draw arrow
        const angle = Math.atan2(steps[i + 1].y - steps[i].y, steps[i + 1].x - steps[i].x);
        ctx.beginPath();
        ctx.moveTo(steps[i + 1].x - 10, steps[i + 1].y);
        ctx.lineTo(steps[i + 1].x - 15, steps[i + 1].y - 5);
        ctx.lineTo(steps[i + 1].x - 15, steps[i + 1].y + 5);
        ctx.closePath();
        ctx.fillStyle = '#2563eb';
        ctx.fill();
    }

    // Draw nodes with animation
    steps.forEach((step, index) => {
        setTimeout(() => {
            // Draw circle
            ctx.beginPath();
            ctx.arc(step.x, step.y, 30, 0, 2 * Math.PI);
            ctx.fillStyle = '#3b82f6';
            ctx.fill();
            ctx.strokeStyle = '#1e40af';
            ctx.lineWidth = 3;
            ctx.stroke();

            // Draw label
            ctx.fillStyle = 'white';
            ctx.font = 'bold 10px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            // Split label into lines if needed
            const words = step.label.split(' ');
            if (words.length > 1) {
                ctx.fillText(words[0], step.x, step.y - 5);
                ctx.fillText(words.slice(1).join(' '), step.x, step.y + 5);
            } else {
                ctx.fillText(step.label, step.x, step.y);
            }
        }, index * 300);
    });
}

function showInsights() {
    const insights = document.getElementById('processInsights');
    const insightData = [
        'Durchschnittliche Durchlaufzeit: 23 Minuten',
        'Engpass identifiziert: Prüfung (10 Min)',
        'Prozessvarianten: 2 erkannt',
        'Automatisierungspotenzial: 35%'
    ];

    insights.innerHTML = '';
    insightData.forEach((insight, index) => {
        setTimeout(() => {
            const div = document.createElement('div');
            div.className = 'insight-item';
            div.textContent = insight;
            insights.appendChild(div);
        }, (index + 4) * 300);
    });
}

// ==========================================
// Multi-Agent System Simulation
// ==========================================
function initMultiAgentSimulation() {
    const startBtn = document.getElementById('startOptimization');
    const agentsContainer = document.getElementById('agentsContainer');
    const optimizationLog = document.getElementById('optimizationLog');
    const totalTime = document.getElementById('totalTime');
    const efficiency = document.getElementById('efficiency');

    // Create agents
    agentsContainer.innerHTML = '';
    const agentColors = ['#2563eb', '#3b82f6', '#60a5fa'];
    const agentNames = ['A1', 'A2', 'A3'];

    agentNames.forEach((name, index) => {
        const agent = document.createElement('div');
        agent.className = 'agent';
        agent.textContent = name;
        agent.style.backgroundColor = agentColors[index];
        agent.style.left = `${index * 100 + 50}px`;
        agent.style.top = '50px';
        agentsContainer.appendChild(agent);
    });

    startBtn.onclick = () => {
        runOptimization();
    };
}

function runOptimization() {
    const agents = document.querySelectorAll('.agent');
    const optimizationLog = document.getElementById('optimizationLog');
    const totalTime = document.getElementById('totalTime');
    const efficiency = document.getElementById('efficiency');

    optimizationLog.innerHTML = '';

    const optimizations = [
        { agent: 'A1', message: 'Analysiere Prüfungsprozess...', step: 2 },
        { agent: 'A2', message: 'Identifiziere Parallelmöglichkeiten...', step: 1 },
        { agent: 'A3', message: 'Berechne optimale Reihenfolge...', step: 3 },
        { agent: 'A1', message: 'Empfehlung: Prüfung auf 7 Min reduzieren', step: 2 },
        { agent: 'A2', message: 'Empfehlung: Bestellung & Versand parallel', step: 1 },
        { agent: 'A3', message: 'Optimierung abgeschlossen!', step: 3 }
    ];

    optimizations.forEach((opt, index) => {
        setTimeout(() => {
            // Move agent
            const agentIndex = opt.agent === 'A1' ? 0 : opt.agent === 'A2' ? 1 : 2;
            agents[agentIndex].classList.add('analyzing');
            agents[agentIndex].style.left = `${opt.step * 200 - 100}px`;
            agents[agentIndex].style.top = `${Math.random() * 100}px`;

            // Add log entry
            const div = document.createElement('div');
            div.className = 'optimization-item';
            div.innerHTML = `<strong>${opt.agent}:</strong> ${opt.message}`;
            optimizationLog.appendChild(div);
            optimizationLog.scrollTop = optimizationLog.scrollHeight;

            // Update metrics
            if (index === optimizations.length - 1) {
                setTimeout(() => {
                    totalTime.textContent = '17 min';
                    efficiency.textContent = '89%';

                    // Update process steps
                    document.querySelectorAll('.process-step').forEach(step => {
                        const stepNum = step.getAttribute('data-step');
                        if (stepNum === '2') {
                            step.querySelector('.step-time').textContent = '7min';
                        }
                    });

                    agents.forEach(agent => agent.classList.remove('analyzing'));
                }, 1000);
            }
        }, index * 1500);
    });
}

// ==========================================
// PIIS Flow Simulation
// ==========================================
function initPIISFlowSimulation() {
    const startBtn = document.getElementById('startPIISFlow');
    const flowDescription = document.getElementById('flowDescription');

    startBtn.onclick = () => {
        runPIISFlow();
    };
}

function runPIISFlow() {
    const stages = ['stage1', 'stage2', 'stage3'];
    const flowDescription = document.getElementById('flowDescription');

    const descriptions = [
        {
            title: 'Discovery Phase',
            text: 'Event Logs werden aus verschiedenen Systemen gesammelt und konsolidiert. Process Mining Algorithmen extrahieren Prozessmodelle und identifizieren Varianten.'
        },
        {
            title: 'Intelligence Phase',
            text: 'KI-Modelle analysieren die entdeckten Prozesse. Machine Learning identifiziert Muster, Anomalien und Optimierungspotenziale. Predictive Analytics erstellt Vorhersagen.'
        },
        {
            title: 'Adaptation Phase',
            text: 'Multi-Agent Systeme generieren Verbesserungsvorschläge. Monte Carlo Tree Search evaluiert verschiedene Optimierungsstrategien. Automatische Anpassungen werden implementiert.'
        }
    ];

    flowDescription.innerHTML = '';

    stages.forEach((stageId, index) => {
        setTimeout(() => {
            // Activate current stage
            const stage = document.getElementById(stageId);
            stage.classList.add('active');

            // Add description
            const div = document.createElement('div');
            div.className = 'flow-description-item';
            div.innerHTML = `<h4>${descriptions[index].title}</h4><p>${descriptions[index].text}</p>`;
            flowDescription.appendChild(div);

            // Deactivate previous stage
            if (index > 0) {
                const prevStage = document.getElementById(stages[index - 1]);
                prevStage.classList.remove('active');
            }

            // Reset on completion
            if (index === stages.length - 1) {
                setTimeout(() => {
                    stages.forEach(id => {
                        document.getElementById(id).classList.remove('active');
                    });
                }, 3000);
            }
        }, index * 3000);
    });
}

// ==========================================
// Console Easter Egg
// ==========================================
console.log('%c👋 Hallo! Schön, dass du den Code inspizierst!', 'font-size: 16px; color: #2563eb; font-weight: bold;');
console.log('%cInteressiert an AI & Process Mining? Lass uns reden!', 'font-size: 14px; color: #64748b;');
console.log('%cKontakt: siehe Website', 'font-size: 12px; color: #94a3b8;');
console.log('%c💡 Tipp: Klicke auf die Trinity Cards für interaktive Demos!', 'font-size: 14px; color: #3b82f6; font-weight: bold;');

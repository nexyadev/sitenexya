/* ==========================================================================
   ENGINE JS - NEXYA (CORE SYSTEMS)
   ========================================================================== */

document.documentElement.classList.add('js-active');
document.body.classList.add('locked'); // Trava o scroll até o sistema bootar

const startBtn = document.getElementById('start-btn');
const loader = document.getElementById('loader');

// ==========================================================================
// 1. EFEITO DE ÁUDIO FUTURISTA (WEB AUDIO API)
// ==========================================================================
function playFuturisticSound() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();

        const osc1 = ctx.createOscillator();
        const gain1 = ctx.createGain();
        osc1.type = 'sine';
        osc1.frequency.setValueAtTime(40, ctx.currentTime);
        osc1.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 1.2);

        gain1.gain.setValueAtTime(0, ctx.currentTime);
        gain1.gain.linearRampToValueAtTime(0.4, ctx.currentTime + 0.3);
        gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);

        osc1.connect(gain1);
        gain1.connect(ctx.destination);
        osc1.start(ctx.currentTime);
        osc1.stop(ctx.currentTime + 1.5);

        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.type = 'square';
        osc2.frequency.setValueAtTime(1200, ctx.currentTime);
        osc2.frequency.setValueAtTime(800, ctx.currentTime + 0.1);

        gain2.gain.setValueAtTime(0, ctx.currentTime);
        gain2.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 0.02);
        gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);

        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.start(ctx.currentTime);
        osc2.stop(ctx.currentTime + 0.2);
    } catch (e) {
        console.warn("Áudio bloqueado pelo navegador. Interação necessária.");
    }
}

// ==========================================================================
// 2. SEQUENCE DO LOADER (BOOT)
// ==========================================================================
const bootText = document.getElementById('boot-text');
const sequence = [
    "ESTABLISHING SECURE CONNECTION...",
    "BYPASSING PROTOCOLS...",
    "LOADING CORE MODULES...",
    "SYSTEM READY."
];
let i = 0;

if (bootText) {
    const interval = setInterval(() => {
        bootText.innerText = sequence[i];
        i++;
        if (i >= sequence.length) {
            clearInterval(interval);
            bootText.style.color = "#fff";
            if (startBtn) {
                startBtn.style.opacity = "1";
                startBtn.style.pointerEvents = "auto";
                startBtn.style.transform = "translateY(0)";
            }
        }
    }, 450);
}

// BOTÃO DE INICIAR SISTEMA (DESTRAVA O SITE)
if (startBtn) {
    startBtn.addEventListener('click', () => {
        playFuturisticSound();

        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
            document.body.classList.remove('locked'); // Libera o Scroll

            // Dispara as animações dos elementos que já estão na tela
            document.querySelectorAll('.reveal').forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight) {
                    el.classList.add('in');
                }
            });
        }, 800);
    });
} else {
    // Failsafe: Se não houver botão, destrava após 3 segundos.
    setTimeout(() => {
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
                document.body.classList.remove('locked');
            }, 800);
        }
    }, 3000);
}

// ==========================================================================
// 3. NAVBAR SCROLL (Fundo preto ao descer)
// ==========================================================================
const nav = document.querySelector('nav'); // Mudado para tag nav pra garantir
window.addEventListener('scroll', () => {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
});

// ==========================================================================
// 4. MENU MOBILE RESPONSIVO (O CÉREBRO DO HAMBURGER)
// ==========================================================================
const hamburger = document.querySelector('.hamburger'); // Mudado para class
const navLinks = document.querySelector('.nav-links'); // Mudado para class
const links = document.querySelectorAll('.nav-links li a');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');

        // Trava o fundo do site para a pessoa não rolar atrás do menu
        if (navLinks.classList.contains('active')) {
            document.body.classList.add('locked');
        } else {
            // Só destrava se o loader já tiver sumido
            if (!loader || loader.style.display === 'none' || loader.style.opacity === '0') {
                document.body.classList.remove('locked');
            }
        }
    });

    // Fecha o menu automaticamente quando clicar em qualquer link
    links.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
            if (!loader || loader.style.display === 'none' || loader.style.opacity === '0') {
                document.body.classList.remove('locked');
            }
        });
    });
}

// BLINDAGEM DE RESPONSIVIDADE (Segurança extra contra bugs de tela)
window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && navLinks && navLinks.classList.contains('active')) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        // Garante que só vai destravar se o loader já tiver sumido
        if (!loader || loader.style.display === 'none' || loader.style.opacity === '0') {
            document.body.classList.remove('locked');
        }
    }
});

// ==========================================================================
// 5. ANIMAÇÕES DE ENTRADA (REVEAL) À PROVA DE FALHAS
// ==========================================================================
const obsOptions = {
    root: null,
    threshold: 0.15, // Espera aparecer 15% do elemento para animar
    rootMargin: "0px 0px -50px 0px" // Aciona um pouco antes de chegar na borda inferior
};

const obs = new IntersectionObserver((entries, observer) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('in');
            observer.unobserve(e.target); // Anima só uma vez e apaga da memória
        }
    });
}, obsOptions);

// Inicia o observador quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
});

// ==========================================================================
// 6. FAQ ACORDEON (NÍVEL APPLE)
// ==========================================================================
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    if (question && answer) {
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Fecha todos os outros antes de abrir o novo
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                const faqAns = faq.querySelector('.faq-answer');
                if (faqAns) faqAns.style.maxHeight = null;
            });

            // Abre o clicado
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px"; // Calcula a altura exata do texto
            }
        });
    }
});

// ==========================================================================
// 7. SCROLL SUAVE NATIVO PARA AS ÂNCORAS
// ==========================================================================
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        const targetId = a.getAttribute('href');
        if (targetId === '#' || targetId === '') return;

        const t = document.querySelector(targetId);
        if (t) {
            e.preventDefault();
            // Calcula um offset para compensar a navbar fixa
            const headerOffset = 80;
            const elementPosition = t.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==========================================================================
// 8. MAGNETIC HOVER EFFECT (EFEITO VERCEL NOS CARDS)
// ==========================================================================
// Rastreia o mouse nos cards e cria uma variável CSS pra fazer um glow (brilho)
document.addEventListener('DOMContentLoaded', () => {
    const magneticCards = document.querySelectorAll('.matrix-card, .plan-card, .m-card, .pipe-card, .data-node');

    magneticCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Injeta variáveis CSS no escopo do card específico (útil se você colocar radial-gradient no CSS depois)
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
});
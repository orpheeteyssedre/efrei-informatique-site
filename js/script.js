// INTERVENANTS 
function filterIntervenants(category) {
    // Mettre à jour les boutons
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Filtrer les cartes
    const cards = document.querySelectorAll('.intervenant-card');
    
    cards.forEach(card => {
        if (category === 'tous') {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.4s ease';
        } else if (card.getAttribute('data-category') === category) {
            card.style.display = 'block';
            card.style.animation = 'fadeInUp 0.4s ease';
        } else {
            card.style.display = 'none';
        }
    });

    // Animation lisse
    cards.forEach(card => {
        if (card.style.display !== 'none') {
            card.classList.add('filtered');
        }
    });
}

// Initialiser 
function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', filterIntervenants);
    });
}

// Compteur
function setupCounters() {
    const counters = document.querySelectorAll('.counter');
    let hasRun = false;
    
    function animateCounters() {
        if (hasRun) return;
        hasRun = true;
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            let count = 0;
            const increment = target / 50; // 50 étapes pour l'animation
            
            const interval = setInterval(() => {
                count += increment;
                if (count >= target) {
                    counter.textContent = target + '+';
                    clearInterval(interval);
                } else {
                    counter.textContent = Math.floor(count);
                }
            }, 30);
        });
    }
    
    // attentif pour pouvoir après déclencher l'animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    });
    
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        observer.observe(statsSection);
    }
}

// CHARGEMENT PAGE

window.addEventListener('scroll', function() {
    const scrollBtn = document.getElementById('scrollTopBtn');
    if (window.scrollY > 300) {
        scrollBtn.classList.add('show');
    } else {
        scrollBtn.classList.remove('show');
    }
});

document.getElementById('scrollTopBtn')?.addEventListener('click', function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.addEventListener('DOMContentLoaded', function() {
    setupMenuToggle();
    setupCarousel();
    setupFormValidation();
    setupFAQ();
    setupFilters();
    setupCounters();
    closeModalsOnClickOutside();
});

// MENU
function setupMenuToggle() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('show');
        });

        // Fermer le menu -  on clique sur un lien
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('show');
            });
        });
    }
}

//  CARROUSEL 
let slideIndex = 1;

function setupCarousel() {
    showSlide(slideIndex);
}

function changeSlide(n) {
    showSlide(slideIndex += n);
}

function showSlide(n) {
    const slides = document.querySelectorAll('.carousel-slide');
    
    if (slides.length === 0) return; // Pas de carrousel sur cette page
    
    if (n > slides.length) {
        slideIndex = 1;
    } else if (n < 1) {
        slideIndex = slides.length;
    }

    // Masquer tous les slides
    slides.forEach(slide => {
        slide.classList.remove('show');
    });

    // Afficher le slide actuel
    slides[slideIndex - 1].classList.add('show');
}

// Auto-rotation 
function autoCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    if (slides.length > 0) {
        changeSlide(1);
        setTimeout(autoCarousel, 5000);
    }
}

// auto-rotation
autoCarousel();


function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
    }
}

// Fermer quand on clique en dehors
function closeModalsOnClickOutside() {
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.classList.remove('show');
        }
    });
}

// ----- Validation ----
function setupFormValidation() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
}

function handleFormSubmit(event) {
    event.preventDefault();

    // Récupérer les champs
    const nom = document.getElementById('nom');
    const email = document.getElementById('email');
    const sujet = document.getElementById('sujet');
    const message = document.getElementById('message');

    // Réinitialiser les messages d'erreur
    resetErrorMessages();

    // Valider les champs
    let isValid = true;

    if (nom.value.trim() === '') {
        showError('error-nom', 'Le nom est requis');
        isValid = false;
    } else if (nom.value.trim().length < 2) {
        showError('error-nom', 'Le nom doit avoir au moins 2 caractères');
        isValid = false;
    }

    if (email.value.trim() === '') {
        showError('error-email', 'L\'email est requis');
        isValid = false;
    } else if (!isValidEmail(email.value)) {
        showError('error-email', 'Email invalide');
        isValid = false;
    }

    if (sujet.value.trim() === '') {
        showError('error-sujet', 'Le sujet est requis');
        isValid = false;
    } else if (sujet.value.trim().length < 3) {
        showError('error-sujet', 'Le sujet doit avoir au moins 3 caractères');
        isValid = false;
    }

    if (message.value.trim() === '') {
        showError('error-message', 'Le message est requis');
        isValid = false;
    } else if (message.value.trim().length < 10) {
        showError('error-message', 'Le message doit avoir au moins 10 caractères');
        isValid = false;
    }

    if (isValid) {
        // Masquer le formulaire
        document.getElementById('contactForm').style.display = 'none';

        // confirmation
        const confirmationMsg = document.getElementById('confirmation-msg');
        confirmationMsg.classList.add('show');

        // Réinitialiser après 3 secondes
        setTimeout(function() {
            document.getElementById('contactForm').reset();
            document.getElementById('contactForm').style.display = 'block';
            confirmationMsg.classList.remove('show');
        }, 3000);
    }
}

function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

function resetErrorMessages() {
    const errorElements = document.querySelectorAll('.error-msg');
    errorElements.forEach(element => {
        element.textContent = '';
        element.classList.remove('show');
    });
}

// ----- FAQ -----
function setupFAQ() {
    const faqTitles = document.querySelectorAll('.faq-title');
    
    faqTitles.forEach(title => {
        title.addEventListener('click', toggleFAQ);
    });
}

function toggleFAQ(event) {
    const title = event.currentTarget || event;
    const faqItem = title.parentElement;
    const answer = faqItem.querySelector('.faq-answer');
    const icon = title.querySelector('span');

    // Fermer les autres réponses
    document.querySelectorAll('.faq-answer.show').forEach(otherAnswer => {
        if (otherAnswer !== answer) {
            otherAnswer.classList.remove('show');
            otherAnswer.parentElement.querySelector('.faq-title span').textContent = '+';
        }
    });

    // Basculer la réponse actuelle
    answer.classList.toggle('show');
    
    // Changer l'icône
    if (answer.classList.contains('show')) {
        icon.textContent = '−';
    } else {
        icon.textContent = '+';
    }
}



// scroll 

function highlightActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.style.color = 'var(--primary-color)';
            link.style.borderBottom = '2px solid var(--primary-color)';
            link.style.paddingBottom = '5px';
        }
    });
}


// Appeler la fonction au chargement
window.addEventListener('load', highlightActiveLink);

function scrollEvents(direction) {
    const container = document.querySelector('.carousel-events');
    if (container) {
        container.scrollBy({
            left: direction * 320,
            behavior: 'smooth'
        });
    }
}

function scrollProjets(direction) {
    const container = document.querySelector('.carousel-projets');
    if (container) {
        container.scrollBy({
            left: direction * 320,
            behavior: 'smooth'
        });
    }
}

function closeWelcomePopup() {
    document.getElementById('welcomePopup').style.display = 'none';
}

window.addEventListener('load', function() {
    document.getElementById('welcomePopup').style.display = 'flex';  // Au chargement
});

document.addEventListener('click', function(event) {
    if (event.target.id === 'welcomePopup') {
        document.getElementById('welcomePopup').style.display = 'none';  // Clic dehors
    }
});
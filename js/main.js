/**
 * Site Web Crèche Les Petits Bambins
 * JavaScript pour l'interactivité et les fonctionnalités dynamiques
 */

// ============================================
// Configuration et Variables Globales
// ============================================
const DOM = {
    menuToggle: document.getElementById('menuToggle'),
    navMenu: document.getElementById('navMenu'),
    navLinks: document.querySelectorAll('.nav-link'),
    scrollToTopBtn: document.getElementById('scrollToTop'),
    contactForm: document.getElementById('contactForm'),
    formMessage: document.getElementById('formMessage'),
    filterButtons: document.querySelectorAll('.filter-btn'),
    galleryItems: document.querySelectorAll('.gallery-item'),
    header: document.querySelector('.header')
};

// ============================================
// Menu Mobile - Toggle Navigation
// ============================================
function initMobileMenu() {
    if (!DOM.menuToggle || !DOM.navMenu) return;

    // Toggle du menu mobile
    DOM.menuToggle.addEventListener('click', () => {
        DOM.menuToggle.classList.toggle('active');
        DOM.navMenu.classList.toggle('active');
        
        // Empêcher le scroll du body quand le menu est ouvert
        document.body.style.overflow = 
            DOM.navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Fermer le menu lors du clic sur un lien
    DOM.navLinks.forEach(link => {
        link.addEventListener('click', () => {
            DOM.menuToggle.classList.remove('active');
            DOM.navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Fermer le menu lors du clic en dehors
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-wrapper') && DOM.navMenu.classList.contains('active')) {
            DOM.menuToggle.classList.remove('active');
            DOM.navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ============================================
// Navigation Active - Smooth Scroll
// ============================================
function initSmoothScroll() {
    // Gestion du lien actif dans la navigation
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveLink() {
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                DOM.navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // Mise à jour au scroll
    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();
}

// ============================================
// Header - Effet Scroll
// ============================================
function initHeaderScroll() {
    if (!DOM.header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            DOM.header.classList.add('scrolled');
        } else {
            DOM.header.classList.remove('scrolled');
        }
    });
}

// ============================================
// Bouton Retour en Haut
// ============================================
function initScrollToTop() {
    if (!DOM.scrollToTopBtn) return;

    // Afficher/masquer le bouton selon le scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            DOM.scrollToTopBtn.classList.add('visible');
        } else {
            DOM.scrollToTopBtn.classList.remove('visible');
        }
    });

    // Action du bouton
    DOM.scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ============================================
// Galerie - Filtrage des Images
// ============================================
function initGalleryFilter() {
    if (!DOM.filterButtons.length || !DOM.galleryItems.length) return;

    DOM.filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Retirer la classe active de tous les boutons
            DOM.filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Ajouter la classe active au bouton cliqué
            button.classList.add('active');

            // Récupérer la catégorie à filtrer
            const filterValue = button.getAttribute('data-filter');

            // Filtrer les éléments de la galerie avec animation
            DOM.galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                
                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // Initialiser l'affichage de tous les éléments
    DOM.galleryItems.forEach(item => {
        item.style.opacity = '1';
        item.style.transform = 'scale(1)';
        item.style.transition = 'all 0.3s ease';
    });
}

// ============================================
// Formulaire de Contact
// ============================================
function initContactForm() {
    if (!DOM.contactForm) return;

    DOM.contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Récupérer les données du formulaire
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value,
            date: new Date().toISOString()
        };

        // Validation basique
        if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
            showFormMessage('Veuillez remplir tous les champs obligatoires.', 'error');
            return;
        }

        // Validation de l'email
        if (!isValidEmail(formData.email)) {
            showFormMessage('Veuillez entrer une adresse email valide.', 'error');
            return;
        }

        try {
            // Simuler l'envoi du formulaire
            // Dans un cas réel, vous enverriez les données à un serveur
            await simulateFormSubmission(formData);
            
            // Afficher le message de succès
            showFormMessage(
                'Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.',
                'success'
            );

            // Réinitialiser le formulaire
            DOM.contactForm.reset();

            // Masquer le message après 5 secondes
            setTimeout(() => {
                hideFormMessage();
            }, 5000);

        } catch (error) {
            showFormMessage(
                'Une erreur est survenue lors de l\'envoi du message. Veuillez réessayer.',
                'error'
            );
        }
    });
}

// Fonction pour valider l'email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Fonction pour afficher un message de formulaire
function showFormMessage(message, type) {
    if (!DOM.formMessage) return;
    
    DOM.formMessage.textContent = message;
    DOM.formMessage.className = `form-message ${type}`;
    DOM.formMessage.style.display = 'block';
    
    // Scroll vers le message
    DOM.formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Fonction pour masquer le message
function hideFormMessage() {
    if (!DOM.formMessage) return;
    
    DOM.formMessage.style.display = 'none';
    DOM.formMessage.className = 'form-message';
}

// Simuler l'envoi du formulaire (à remplacer par une vraie API)
function simulateFormSubmission(data) {
    return new Promise((resolve) => {
        console.log('Données du formulaire:', data);
        
        // Simuler un délai d'envoi
        setTimeout(() => {
            resolve({ success: true });
        }, 1000);
    });
}

// ============================================
// Animations au Scroll (Intersection Observer)
// ============================================
function initScrollAnimations() {
    // Éléments à animer
    const animatedElements = document.querySelectorAll(
        '.service-card, .team-member, .gallery-item, .about-text, .about-image'
    );

    // Configuration de l'observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    // Callback de l'observer
    const observerCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    };

    // Créer l'observer
    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observer tous les éléments
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
}

// ============================================
// Gestion des Placeholders d'Images
// ============================================
function initImagePlaceholders() {
    const placeholders = document.querySelectorAll('.image-placeholder, .gallery-placeholder');
    
    placeholders.forEach(placeholder => {
        placeholder.style.cursor = 'pointer';
        
        placeholder.addEventListener('click', () => {
            const message = placeholder.querySelector('p').textContent;
            console.log(`Clic sur: ${message}`);
            // Ici, vous pourriez ouvrir une modale ou afficher l'image en grand
        });
    });
}

// ============================================
// Gestion du Chargement de la Page
// ============================================
function handlePageLoad() {
    // Masquer le loader si présent
    const loader = document.querySelector('.page-loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 300);
    }

    // Ajouter une classe au body pour indiquer que la page est chargée
    document.body.classList.add('page-loaded');
}

// ============================================
// Gestion des Erreurs Globales
// ============================================
function initErrorHandling() {
    window.addEventListener('error', (e) => {
        console.error('Erreur JavaScript:', e.error);
    });

    window.addEventListener('unhandledrejection', (e) => {
        console.error('Promesse rejetée:', e.reason);
    });
}

// ============================================
// Utilitaires
// ============================================

// Debounce function pour optimiser les événements fréquents
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Fonction pour détecter si l'appareil est mobile
function isMobileDevice() {
    return window.innerWidth <= 768;
}

// Fonction pour obtenir la position d'un élément
function getElementPosition(element) {
    const rect = element.getBoundingClientRect();
    return {
        top: rect.top + window.scrollY,
        left: rect.left + window.scrollX,
        bottom: rect.bottom + window.scrollY,
        right: rect.right + window.scrollX
    };
}

// ============================================
// Initialisation de l'Application
// ============================================
function initApp() {
    console.log('🎈 Initialisation de Crèche Les Petits Bambins...');

    // Initialiser toutes les fonctionnalités
    initMobileMenu();
    initSmoothScroll();
    initHeaderScroll();
    initScrollToTop();
    initGalleryFilter();
    initContactForm();
    initScrollAnimations();
    initImagePlaceholders();
    initErrorHandling();

    console.log('✅ Application initialisée avec succès !');
}

// ============================================
// Démarrage de l'Application
// ============================================

// Attendre que le DOM soit complètement chargé
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

// Gérer le chargement complet de la page (images, etc.)
window.addEventListener('load', handlePageLoad);

// Optimiser le redimensionnement de la fenêtre
const handleResize = debounce(() => {
    console.log('Fenêtre redimensionnée:', {
        width: window.innerWidth,
        height: window.innerHeight,
        isMobile: isMobileDevice()
    });
}, 250);

window.addEventListener('resize', handleResize);

// ============================================
// Export pour utilisation dans d'autres scripts (optionnel)
// ============================================
window.CrecheApp = {
    showFormMessage,
    hideFormMessage,
    isValidEmail,
    isMobileDevice,
    getElementPosition,
    debounce
};
/**
 * HEADER - Menú hamburguesa y dropdown
 */

// Esperar a que el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  
  // ========== MENÚ HAMBURGUESA ==========
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      // Toggle aria-expanded
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', !isExpanded);
      
      // Toggle clase para animación
      mainNav.classList.toggle('header__nav--open');
      
      // Prevenir scroll cuando menú está abierto (solo mobile)
      if (window.innerWidth <= 768) {
        document.body.style.overflow = isExpanded ? '' : 'hidden';
      }
    });
  }
  
  // ========== DROPDOWN ==========
  const dropdownButtons = document.querySelectorAll('.nav__link--dropdown');
  
  dropdownButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Toggle aria-expanded
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', !isExpanded);
    });
  });
  
  // ========== STICKY HEADER CON SOMBRA ==========
  const header = document.querySelector('.header');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Agregar clase cuando hay scroll
    if (currentScroll > 50) {
      header.classList.add('header--scrolled');
    } else {
      header.classList.remove('header--scrolled');
    }
    
    lastScroll = currentScroll;
  });
  
  // ========== CERRAR MENÚ AL HACER CLIC EN UN LINK ==========
  const navLinks = document.querySelectorAll('.nav__link:not(.nav__link--dropdown)');
  
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768 && mainNav.classList.contains('header__nav--open')) {
        menuToggle.click(); // Cerrar menú
      }
    });
  });
  
});

// ========== FAQ ACCORDION ==========
const faqItems = document.querySelectorAll('.faq-item__question');

faqItems.forEach(button => {
  button.addEventListener('click', () => {
    // Toggle aria-expanded
    const isExpanded = button.getAttribute('aria-expanded') === 'true';
    
    // Cerrar todas las demás FAQs (opcional, para accordion exclusivo)
    // Si quieres permitir múltiples abiertas, comenta estas líneas
    faqItems.forEach(otherButton => {
      if (otherButton !== button) {
        otherButton.setAttribute('aria-expanded', 'false');
        const otherAnswer = otherButton.nextElementSibling;
        otherAnswer.style.maxHeight = null;
      }
    });
    
    // Toggle la FAQ actual
    button.setAttribute('aria-expanded', !isExpanded);
    
    // Expandir/colapsar la respuesta
    const answer = button.nextElementSibling;
    
    if (!isExpanded) {
      // Abrir
      answer.style.maxHeight = answer.scrollHeight + 'px';
    } else {
      // Cerrar
      answer.style.maxHeight = null;
    }
  });
});
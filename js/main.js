/**
 * SAMG - Sistema de Atención Médica Guatemalteca
 * Landing Page JavaScript
 * Funcionalidades: Formulario de registro, navegación smooth scroll
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('🏥 [SAMG] Landing page inicializada');
  
  // Inicializar formulario de registro
  initRegistrationForm();
  
  // Inicializar navegación smooth scroll
  initSmoothScroll();
  
  // Inicializar header sticky
  initStickyHeader();
});

/**
 * Inicializa el formulario de registro
 */
function initRegistrationForm() {
  const form = document.getElementById('registration-form');
  
  if (!form) {
    console.warn('⚠️ [SAMG] Formulario de registro no encontrado');
    return;
  }
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = {
      nombre: document.getElementById('nombre').value,
      email: document.getElementById('email').value,
      telefono: document.getElementById('telefono').value,
      departamento: document.getElementById('departamento').value
    };
    
    console.log('📝 [SAMG] Datos de registro:', formData);
    
    // Validación básica
    if (!validateRegistrationData(formData)) {
      return;
    }
    
    // Simular envío (en producción, esto sería una API call)
    simulateRegistration(formData);
  });
}

/**
 * Valida los datos del formulario de registro
 */
function validateRegistrationData(data) {
  if (!data.nombre || data.nombre.length < 3) {
    alert('Por favor, ingresa tu nombre completo (mínimo 3 caracteres)');
    return false;
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(data.email)) {
    alert('Por favor, ingresa un correo electrónico válido');
    return false;
  }
  
  if (!data.telefono || data.telefono.length < 8) {
    alert('Por favor, ingresa un número de teléfono válido');
    return false;
  }
  
  if (!data.departamento) {
    alert('Por favor, selecciona tu departamento');
    return false;
  }
  
  return true;
}

/**
 * Simula el proceso de registro
 */
function simulateRegistration(data) {
  console.log('📤 [SAMG] Enviando datos de registro...');
  
  // Simular delay de red
  setTimeout(() => {
    console.log('✅ [SAMG] Registro exitoso');
    alert(`¡Gracias por registrarte, ${data.nombre}! Te contactaremos pronto.`);
    
    // Limpiar formulario
    document.getElementById('registration-form').reset();
  }, 1000);
}

/**
 * Inicializa smooth scroll para navegación
 */
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      
      if (href === '#') return;
      
      const target = document.querySelector(href);
      
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

/**
 * Inicializa comportamiento del header sticky
 */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  
  if (!header) {
    console.warn('⚠️ [SAMG] Header no encontrado');
    return;
  }
  
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Agregar shadow cuando hay scroll
    if (currentScroll > 0) {
      header.style.boxShadow = 'var(--shadow-md)';
    } else {
      header.style.boxShadow = 'var(--shadow-sm)';
    }
    
    lastScroll = currentScroll;
  });
}

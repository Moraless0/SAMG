/**
 * Sidebar Module
 * Maneja la funcionalidad del sidebar de navegación
 * @module Sidebar
 */
class Sidebar {
  constructor(options = {}) {
    // Elementos DOM
    this.toggle = options.toggle || document.getElementById('sidebarToggle');
    this.sidebar = options.sidebar || document.getElementById('sidebar');
    this.backdrop = options.backdrop || document.getElementById('sidebarBackdrop');
    
    // Estado
    this.isOpen = false;
    
    // Callbacks opcionales
    this.onOpen = options.onOpen || null;
    this.onClose = options.onClose || null;
    
    // Inicializar
    this.init();
  }
  
  /**
   * Inicializa el sidebar
   */
  init() {
    if (!this.toggle || !this.sidebar || !this.backdrop) {
      console.error('Sidebar: Elementos DOM requeridos no encontrados');
      return;
    }
    
    // Event listeners
    this.toggle.addEventListener('click', () => this.toggleSidebar());
    this.backdrop.addEventListener('click', () => this.close());
    
    // Cerrar con ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.isOpen) {
        this.close();
      }
    });
    
    // Cerrar al cambiar tamaño de ventana a desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 1024 && this.isOpen) {
        this.close();
      }
    });
  }
  
  /**
   * Abre el sidebar
   */
  open() {
    this.isOpen = true;
    this.sidebar.hidden = false;
    this.backdrop.hidden = false;
    this.toggle.setAttribute('aria-expanded', 'true');
    this.toggle.setAttribute('aria-label', 'Cerrar menú de navegación');
    
    // Prevenir scroll del body
    document.body.style.overflow = 'hidden';
    
    // Callback
    if (this.onOpen) {
      this.onOpen();
    }
  }
  
  /**
   * Cierra el sidebar
   */
  close() {
    this.isOpen = false;
    this.sidebar.hidden = true;
    this.backdrop.hidden = true;
    this.toggle.setAttribute('aria-expanded', 'false');
    this.toggle.setAttribute('aria-label', 'Abrir menú de navegación');
    
    // Restaurar scroll del body
    document.body.style.overflow = '';
    
    // Callback
    if (this.onClose) {
      this.onClose();
    }
  }
  
  /**
   * Toggle del sidebar (abrir/cerrar)
   */
  toggleSidebar() {
    if (this.isOpen) {
      this.close();
    } else {
      this.open();
    }
  }
  
  /**
   * Destruye el sidebar y limpia event listeners
   */
  destroy() {
    this.toggle.removeEventListener('click', () => this.toggleSidebar());
    this.backdrop.removeEventListener('click', () => this.close());
    document.body.style.overflow = '';
  }
}

// Exportar para uso en módulos
if (typeof module !== 'undefined' && module.exports) {
  module.exports = Sidebar;
}

/**
 * Inicialización del sidebar cuando el DOM está listo
 */
document.addEventListener('DOMContentLoaded', () => {
  // Crear instancia del sidebar
  const sidebar = new Sidebar({
    toggle: document.getElementById('sidebarToggle'),
    sidebar: document.getElementById('sidebar'),
    backdrop: document.getElementById('sidebarBackdrop'),
    onOpen: () => {
      console.log('🧭 [SAMG] Sidebar abierto');
    },
    onClose: () => {
      console.log('🧭 [SAMG] Sidebar cerrado');
    }
  });
  
  // Hacer disponible globalmente si es necesario
  window.sidebar = sidebar;
});

/**
 * SAMG - Sistema de Autenticación
 * Gestión de sesión con sessionStorage
 * @module SAMGAuth
 */

const SAMGAuth = {
  config: {
    sessionKey: 'samg_auth',
    credentials: {
      user: 'admin',
      pass: '1234'
    }
  },

  /**
   * Verifica si hay sesión activa, si no redirige a login
   */
  requireAuth: function() {
    const session = sessionStorage.getItem(this.config.sessionKey);
    if (!session) {
      window.location.href = 'login.html';
      return false;
    }
    return true;
  },

  /**
   * Intenta iniciar sesión
   * @param {string} user - Usuario
   * @param {string} pass - Contraseña
   * @returns {boolean} true si el login es exitoso
   */
  login: function(user, pass) {
    if (user === this.config.credentials.user && pass === this.config.credentials.pass) {
      sessionStorage.setItem(this.config.sessionKey, JSON.stringify({
        user: user,
        time: Date.now()
      }));
      return true;
    }
    return false;
  },

  /**
   * Cierra la sesión y redirige al login
   */
  logout: function() {
    sessionStorage.removeItem(this.config.sessionKey);
    window.location.href = 'login.html';
  },

  /**
   * Obtiene el usuario actual
   * @returns {object|null}
   */
  getCurrentUser: function() {
    const session = sessionStorage.getItem(this.config.sessionKey);
    if (!session) return null;
    try {
      return JSON.parse(session);
    } catch (e) {
      return null;
    }
  }
};

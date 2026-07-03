/**
 * SAMG - Sistema de Atención Médica Guatemalteca
 * Aplicación principal de gestión de pacientes
 * @module SAMGApp
 */

const SAMGApp = {
  // Estado de la aplicación
  state: {
    pacientes: [],
    pacienteEditando: null,
    filtros: {
      busqueda: '',
      ciudad: '',
      especialidad: ''
    }
  },

  // Configuración
  config: {
    localStorageKey: 'samg_pacientes',
    chartColors: {
      primary: '#3968f5',
      secondary: '#1f9a98',
      accent: '#d99a3f',
      neutral: '#6b7488'
    }
  },

  // Dataset inicial (si no hay datos en localStorage)
  datasetInicial: [
    {
      "id": 6,
      "nombre": "María Isabel García López",
      "email": "maria.garcia@email.com",
      "edad": 28,
      "ciudad": "Ciudad de Guatemala",
      "especialidad": "Ginecología",
      "costo": 45,
      "fecha_registro": "2023-03-15",
      "activo": true
    },
    {
      "id": 7,
      "nombre": "Juan Carlos Pérez Martínez",
      "email": "juan.perez@email.com",
      "edad": 45,
      "ciudad": "Ciudad de Guatemala",
      "especialidad": "Cardiología",
      "costo": 45,
      "fecha_registro": "2023-05-20",
      "activo": true
    },
    {
      "id": 8,
      "nombre": "Ana Sofía Rodríguez Hernández",
      "email": "ana.rodriguez@email.com",
      "edad": 22,
      "ciudad": "Mixco",
      "especialidad": "Pediatría",
      "costo": 35,
      "fecha_registro": "2023-07-10",
      "activo": true
    },
    {
      "id": 9,
      "nombre": "Luis Fernando González Sánchez",
      "email": "luis.gonzalez@email.com",
      "edad": 62,
      "ciudad": "Quetzaltenango",
      "especialidad": "Medicina general",
      "costo": 25,
      "fecha_registro": "2023-08-05",
      "activo": true
    },
    {
      "id": 10,
      "nombre": "Carmen Elena Ramírez Castillo",
      "email": "carmen.ramirez@email.com",
      "edad": 35,
      "ciudad": "Villa Nueva",
      "especialidad": "Psicología",
      "costo": 35,
      "fecha_registro": "2023-09-12",
      "activo": true
    },
    {
      "id": 11,
      "nombre": "José Antonio Morales Jiménez",
      "email": "jose.morales@email.com",
      "edad": 52,
      "ciudad": "Escuintla",
      "especialidad": "Endocrinología",
      "costo": 45,
      "fecha_registro": "2023-10-18",
      "activo": true
    },
    {
      "id": 12,
      "nombre": "Rosa María Flores Méndez",
      "email": "rosa.flores@email.com",
      "edad": 41,
      "ciudad": "Ciudad de Guatemala",
      "especialidad": "Ginecología",
      "costo": 45,
      "fecha_registro": "2023-11-22",
      "activo": true
    },
    {
      "id": 13,
      "nombre": "Carlos Alberto López Torres",
      "email": "carlos.lopez@email.com",
      "edad": 58,
      "ciudad": "Mixco",
      "especialidad": "Cardiología",
      "costo": 45,
      "fecha_registro": "2023-12-08",
      "activo": false
    },
    {
      "id": 14,
      "nombre": "Beatriz Elena Cruz García",
      "email": "beatriz.cruz@email.com",
      "edad": 31,
      "ciudad": "Ciudad de Guatemala",
      "especialidad": "Dermatología",
      "costo": 35,
      "fecha_registro": "2024-01-15",
      "activo": true
    },
    {
      "id": 15,
      "nombre": "Miguel Ángel Sánchez Romero",
      "email": "miguel.sanchez@email.com",
      "edad": 67,
      "ciudad": "Quetzaltenango",
      "especialidad": "Medicina general",
      "costo": 25,
      "fecha_registro": "2024-02-20",
      "activo": true
    },
    {
      "id": 16,
      "nombre": "Lucía Irene Ortiz Pérez",
      "email": "lucia.ortiz@email.com",
      "edad": 24,
      "ciudad": "Villa Nueva",
      "especialidad": "Nutrición",
      "costo": 35,
      "fecha_registro": "2024-03-10",
      "activo": true
    },
    {
      "id": 17,
      "nombre": "Francisco Javier Ríos Herrera",
      "email": "francisco.rios@email.com",
      "edad": 73,
      "ciudad": "Escuintla",
      "especialidad": "Cardiología",
      "costo": 45,
      "fecha_registro": "2024-04-05",
      "activo": false
    },
    {
      "id": 18,
      "nombre": "Dolores Guadalupe Vargas Ruiz",
      "email": "dolores.vargas@email.com",
      "edad": 48,
      "ciudad": "Ciudad de Guatemala",
      "especialidad": "Psiquiatría",
      "costo": 45,
      "fecha_registro": "2024-05-12",
      "activo": true
    },
    {
      "id": 19,
      "nombre": "Roberto Carlos Mendoza Castro",
      "email": "roberto.mendoza@email.com",
      "edad": 39,
      "ciudad": "Mixco",
      "especialidad": "Fisioterapia",
      "costo": 35,
      "fecha_registro": "2024-06-18",
      "activo": true
    },
    {
      "id": 20,
      "nombre": "Elena María Reyes Álvarez",
      "email": "elena.reyes@email.com",
      "edad": 55,
      "ciudad": "Ciudad de Guatemala",
      "especialidad": "Ginecología",
      "costo": 45,
      "fecha_registro": "2024-07-22",
      "activo": true
    },
    {
      "id": 21,
      "nombre": "Jorge Luis Navarro Jiménez",
      "email": "jorge.navarro@email.com",
      "edad": 29,
      "ciudad": "Quetzaltenango",
      "especialidad": "Psicología",
      "costo": 35,
      "fecha_registro": "2024-08-08",
      "activo": false
    },
    {
      "id": 22,
      "nombre": "María Teresa Lara Flores",
      "email": "maria.lara@email.com",
      "edad": 33,
      "ciudad": "Villa Nueva",
      "especialidad": "Dermatología",
      "costo": 35,
      "fecha_registro": "2024-09-15",
      "activo": true
    },
    {
      "id": 23,
      "nombre": "Pedro Antonio Soto Méndez",
      "email": "pedro.soto@email.com",
      "edad": 71,
      "ciudad": "Ciudad de Guatemala",
      "especialidad": "Medicina general",
      "costo": 25,
      "fecha_registro": "2024-10-20",
      "activo": true
    },
    {
      "id": 24,
      "nombre": "Sandra Patricia Gutiérrez Ramos",
      "email": "sandra.gutierrez@email.com",
      "edad": 44,
      "ciudad": "Escuintla",
      "especialidad": "Endocrinología",
      "costo": 45,
      "fecha_registro": "2024-11-12",
      "activo": true
    },
    {
      "id": 25,
      "nombre": "Ricardo Adrián Herrera López",
      "email": "ricardo.herrera@email.com",
      "edad": 26,
      "ciudad": "Mixco",
      "especialidad": "Nutrición",
      "costo": 35,
      "fecha_registro": "2024-12-05",
      "activo": true
    },
    {
      "id": 26,
      "nombre": "Silvia Elizabeth Núñez Castillo",
      "email": "silvia.nunez@email.com",
      "edad": 37,
      "ciudad": "Ciudad de Guatemala",
      "especialidad": "Ginecología",
      "costo": 45,
      "fecha_registro": "2025-01-10",
      "activo": true
    },
    {
      "id": 27,
      "nombre": "Andrés Felipe Castro Sánchez",
      "email": "andres.castro@email.com",
      "edad": 51,
      "ciudad": "Quetzaltenango",
      "especialidad": "Cardiología",
      "costo": 45,
      "fecha_registro": "2025-02-18",
      "activo": false
    },
    {
      "id": 28,
      "nombre": "Cecilia Irene Romero Torres",
      "email": "cecilia.romero@email.com",
      "edad": 23,
      "ciudad": "Villa Nueva",
      "especialidad": "Pediatría",
      "costo": 35,
      "fecha_registro": "2025-03-22",
      "activo": true
    },
    {
      "id": 29,
      "nombre": "Oscar Daniel Ortega García",
      "email": "oscar.ortega@email.com",
      "edad": 64,
      "ciudad": "Ciudad de Guatemala",
      "especialidad": "Psiquiatría",
      "costo": 45,
      "fecha_registro": "2025-04-08",
      "activo": true
    },
    {
      "id": 30,
      "nombre": "Laura Victoria Solís Jiménez",
      "email": "laura.solis@email.com",
      "edad": 47,
      "ciudad": "Mixco",
      "especialidad": "Fisioterapia",
      "costo": 35,
      "fecha_registro": "2025-04-15",
      "activo": false
    },
    {
      "id": 31,
      "nombre": "Héctor Manuel Benítez Ruiz",
      "email": "hector.benitez@email.com",
      "edad": 56,
      "ciudad": "Escuintla",
      "especialidad": "Medicina general",
      "costo": 25,
      "fecha_registro": "2025-04-20",
      "activo": true
    },
    {
      "id": 32,
      "nombre": "Margarita Rosa Delgado Méndez",
      "email": "margarita.delgado@email.com",
      "edad": 38,
      "ciudad": "Ciudad de Guatemala",
      "especialidad": "Dermatología",
      "costo": 35,
      "fecha_registro": "2025-04-25",
      "activo": true
    },
    {
      "id": 33,
      "nombre": "Fernando Alejandro Vargas Herrera",
      "email": "fernando.vargas@email.com",
      "edad": 42,
      "ciudad": "Quetzaltenango",
      "especialidad": "Endocrinología",
      "costo": 45,
      "fecha_registro": "2025-04-28",
      "activo": true
    },
    {
      "id": 34,
      "nombre": "Patricia Eugenia Flores López",
      "email": "patricia.flores@email.com",
      "edad": 30,
      "ciudad": "Villa Nueva",
      "especialidad": "Nutrición",
      "costo": 35,
      "fecha_registro": "2025-04-30",
      "activo": true
    },
    {
      "id": 35,
      "nombre": "Gabriel Ernesto Ríos Sánchez",
      "email": "gabriel.rios@email.com",
      "edad": 49,
      "ciudad": "Ciudad de Guatemala",
      "especialidad": "Psicología",
      "costo": 35,
      "fecha_registro": "2025-05-01",
      "activo": false
    }
  ],

  /**
   * Carga datos de pacientes desde localStorage o usa dataset inicial
   * @returns {Array} Array de pacientes
   */
  cargarDatos: function() {
    console.log('📋 [SAMG] Cargando datos de pacientes...');
    
    try {
      const datosGuardados = localStorage.getItem(this.config.localStorageKey);
      
      if (datosGuardados) {
        this.state.pacientes = JSON.parse(datosGuardados);
        console.log(`✅ [SAMG] ${this.state.pacientes.length} pacientes cargados desde localStorage`);
      } else {
        this.state.pacientes = this.datasetInicial;
        this.guardarDatos();
        console.log(`✅ [SAMG] ${this.state.pacientes.length} pacientes iniciales cargados`);
      }
      
      return this.state.pacientes;
    } catch (error) {
      console.error('❌ [SAMG] Error al cargar datos:', error);
      this.state.pacientes = this.datasetInicial;
      return this.state.pacientes;
    }
  },

  /**
   * Guarda datos de pacientes en localStorage
   * @returns {boolean} True si se guardó correctamente
   */
  guardarDatos: function() {
    console.log('💾 [SAMG] Guardando datos en localStorage...');
    
    try {
      const datosJSON = JSON.stringify(this.state.pacientes);
      localStorage.setItem(this.config.localStorageKey, datosJSON);
      console.log('✅ [SAMG] Datos guardados exitosamente');
      return true;
    } catch (error) {
      console.error('❌ [SAMG] Error al guardar datos:', error);
      return false;
    }
  },

  /**
   * Renderiza pacientes como cards médicas en el DOM
   * @param {Array} pacientes - Array de pacientes a renderizar
   */
  renderizarCards: function(pacientes) {
    console.log(`🎨 [SAMG] Renderizando ${pacientes.length} cards de pacientes...`);
    
    const contenedor = document.getElementById('pacientes-container');
    
    if (!contenedor) {
      console.error('❌ [SAMG] Contenedor de pacientes no encontrado');
      return;
    }

    // Limpiar contenedor
    contenedor.innerHTML = '';

    // Mensaje si no hay pacientes
    if (pacientes.length === 0) {
      contenedor.innerHTML = `
        <div class="empty-state">
          <div class="empty-state__icon">📋</div>
          <h3 class="empty-state__title">No se encontraron pacientes</h3>
          <p class="empty-state__text">Intenta ajustar los filtros de búsqueda</p>
        </div>
      `;
      return;
    }

    // Renderizar cada paciente como card
    pacientes.forEach(paciente => {
      const card = this.crearCardPaciente(paciente);
      contenedor.appendChild(card);
    });

    console.log(`✅ [SAMG] ${pacientes.length} cards renderizadas`);
  },

  /**
   * Crea elemento DOM para card de paciente
   * @param {Object} paciente - Datos del paciente
   * @returns {HTMLElement} Elemento DOM de la card
   */
  crearCardPaciente: function(paciente) {
    const card = document.createElement('div');
    card.className = 'patient-card';
    card.dataset.id = paciente.id;

    const estadoClass = paciente.activo ? 'patient-card--active' : 'patient-card--inactive';
    card.classList.add(estadoClass);

    card.innerHTML = `
      <div class="patient-card__header">
        <div class="patient-card__avatar">
          <span class="patient-card__initials">${this.obtenerIniciales(paciente.nombre)}</span>
        </div>
        <div class="patient-card__status">
          <span class="patient-card__badge patient-card__badge--${paciente.activo ? 'active' : 'inactive'}">
            ${paciente.activo ? 'Activo' : 'Inactivo'}
          </span>
        </div>
      </div>
      
      <div class="patient-card__body">
        <h3 class="patient-card__name">${paciente.nombre}</h3>
        <div class="patient-card__info">
          <span class="patient-card__label">ID:</span>
          <span class="patient-card__value">${paciente.id}</span>
        </div>
        <div class="patient-card__info">
          <span class="patient-card__label">Email:</span>
          <span class="patient-card__value">${paciente.email}</span>
        </div>
        <div class="patient-card__info">
          <span class="patient-card__label">Edad:</span>
          <span class="patient-card__value">${paciente.edad} años</span>
        </div>
        <div class="patient-card__info">
          <span class="patient-card__label">Ciudad:</span>
          <span class="patient-card__value">${paciente.ciudad}</span>
        </div>
        <div class="patient-card__info">
          <span class="patient-card__label">Especialidad:</span>
          <span class="patient-card__value">${paciente.especialidad}</span>
        </div>
        <div class="patient-card__info">
          <span class="patient-card__label">Costo:</span>
          <span class="patient-card__value">Q${paciente.costo}</span>
        </div>
        <div class="patient-card__info">
          <span class="patient-card__label">Registro:</span>
          <span class="patient-card__value">${this.formatearFecha(paciente.fecha_registro)}</span>
        </div>
      </div>
      
      <div class="patient-card__footer">
        <button class="patient-card__btn patient-card__btn--edit" onclick="SAMGApp.abrirModal(${paciente.id})">
          ✏️ Editar
        </button>
        <button class="patient-card__btn patient-card__btn--delete" onclick="SAMGApp.eliminarPaciente(${paciente.id})">
          🗑️ Eliminar
        </button>
      </div>
    `;

    return card;
  },

  /**
   * Obtiene iniciales del nombre del paciente
   * @param {string} nombre - Nombre completo
   * @returns {string} Iniciales
   */
  obtenerIniciales: function(nombre) {
    const partes = nombre.split(' ');
    return partes.map(parte => parte[0]).join('').substring(0, 2).toUpperCase();
  },

  /**
   * Formatea fecha a formato legible
   * @param {string} fecha - Fecha en formato YYYY-MM-DD
   * @returns {string} Fecha formateada
   */
  formatearFecha: function(fecha) {
    const opciones = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(fecha).toLocaleDateString('es-GT', opciones);
  },

  /**
   * Filtra pacientes según búsqueda y filtros seleccionados
   * @returns {Array} Pacientes filtrados
   */
  filtrar: function() {
    console.log('🔍 [SAMG] Filtrando pacientes...');
    
    const { busqueda, ciudad, especialidad } = this.state.filtros;
    
    let pacientesFiltrados = this.state.pacientes;

    // Filtrar por búsqueda (nombre o email)
    if (busqueda) {
      const busquedaLower = busqueda.toLowerCase();
      pacientesFiltrados = pacientesFiltrados.filter(paciente =>
        paciente.nombre.toLowerCase().includes(busquedaLower) ||
        paciente.email.toLowerCase().includes(busquedaLower)
      );
    }

    // Filtrar por ciudad
    if (ciudad) {
      pacientesFiltrados = pacientesFiltrados.filter(paciente =>
        paciente.ciudad === ciudad
      );
    }

    // Filtrar por especialidad
    if (especialidad) {
      pacientesFiltrados = pacientesFiltrados.filter(paciente =>
        paciente.especialidad === especialidad
      );
    }

    console.log(`✅ [SAMG] ${pacientesFiltrados.length} pacientes después de filtrar`);
    return pacientesFiltrados;
  },

  /**
   * Abre modal para crear o editar paciente
   * @param {number|null} id - ID del paciente a editar (null para crear)
   */
  abrirModal: function(id = null) {
    console.log(`📝 [SAMG] Abriendo modal para ${id ? 'editar' : 'crear'} paciente...`);
    
    const modal = document.getElementById('paciente-modal');
    const form = document.getElementById('paciente-form');
    const titulo = document.getElementById('modal-title');
    
    if (!modal || !form) {
      console.error('❌ [SAMG] Modal o formulario no encontrado');
      return;
    }

    // Resetear formulario
    form.reset();

    if (id) {
      // Modo edición
      const paciente = this.state.pacientes.find(p => p.id === id);
      if (!paciente) {
        console.error(`❌ [SAMG] Paciente con ID ${id} no encontrado`);
        return;
      }

      this.state.pacienteEditando = paciente;
      titulo.textContent = 'Editar Paciente';
      
      // Llenar formulario con datos del paciente
      document.getElementById('paciente-id').value = paciente.id;
      document.getElementById('paciente-nombre').value = paciente.nombre;
      document.getElementById('paciente-email').value = paciente.email;
      document.getElementById('paciente-edad').value = paciente.edad;
      document.getElementById('paciente-ciudad').value = paciente.ciudad;
      document.getElementById('paciente-especialidad').value = paciente.especialidad;
      document.getElementById('paciente-costo').value = paciente.costo;
      document.getElementById('paciente-fecha').value = paciente.fecha_registro;
      document.getElementById('paciente-activo').checked = paciente.activo;
    } else {
      // Modo creación
      this.state.pacienteEditando = null;
      titulo.textContent = 'Nuevo Paciente';
      
      // Generar nuevo ID
      const maxId = Math.max(...this.state.pacientes.map(p => p.id), 0);
      document.getElementById('paciente-id').value = maxId + 1;
      
      // Fecha actual por defecto
      document.getElementById('paciente-fecha').value = new Date().toISOString().split('T')[0];
      document.getElementById('paciente-activo').checked = true;
    }

    // Mostrar modal
    modal.classList.remove('modal--hidden');
    modal.classList.add('modal--visible');
    
    console.log('✅ [SAMG] Modal abierto');
  },

  /**
   * Cierra modal de paciente
   */
  cerrarModal: function() {
    console.log('📝 [SAMG] Cerrando modal...');
    
    const modal = document.getElementById('paciente-modal');
    
    if (!modal) {
      console.error('❌ [SAMG] Modal no encontrado');
      return;
    }

    modal.classList.remove('modal--visible');
    modal.classList.add('modal--hidden');
    
    this.state.pacienteEditando = null;
    
    console.log('✅ [SAMG] Modal cerrado');
  },

  /**
   * Guarda paciente (crear o editar)
   */
  guardarPaciente: function() {
    console.log('💾 [SAMG] Guardando paciente...');
    
    const form = document.getElementById('paciente-form');
    
    if (!form) {
      console.error('❌ [SAMG] Formulario no encontrado');
      return;
    }

    // Obtener datos del formulario
    const pacienteData = {
      id: parseInt(document.getElementById('paciente-id').value),
      nombre: document.getElementById('paciente-nombre').value.trim(),
      email: document.getElementById('paciente-email').value.trim(),
      edad: parseInt(document.getElementById('paciente-edad').value),
      ciudad: document.getElementById('paciente-ciudad').value,
      especialidad: document.getElementById('paciente-especialidad').value,
      costo: parseInt(document.getElementById('paciente-costo').value),
      fecha_registro: document.getElementById('paciente-fecha').value,
      activo: document.getElementById('paciente-activo').checked
    };

    // Validaciones básicas
    if (!this.validarPaciente(pacienteData)) {
      return;
    }

    if (this.state.pacienteEditando) {
      // Editar paciente existente
      const index = this.state.pacientes.findIndex(p => p.id === pacienteData.id);
      if (index !== -1) {
        this.state.pacientes[index] = pacienteData;
        console.log(`✅ [SAMG] Paciente ID ${pacienteData.id} actualizado`);
      }
    } else {
      // Crear nuevo paciente
      this.state.pacientes.push(pacienteData);
      console.log(`✅ [SAMG] Nuevo paciente ID ${pacienteData.id} creado`);
    }

    // Guardar en localStorage
    this.guardarDatos();

    // Actualizar UI
    this.actualizarUI();

    // Cerrar modal
    this.cerrarModal();
  },

  /**
   * Valida datos de paciente
   * @param {Object} paciente - Datos del paciente
   * @returns {boolean} True si válido
   */
  validarPaciente: function(paciente) {
    // Validar nombre
    if (!paciente.nombre || paciente.nombre.length < 3) {
      alert('El nombre debe tener al menos 3 caracteres');
      return false;
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(paciente.email)) {
      alert('Email inválido');
      return false;
    }

    // Validar edad
    if (paciente.edad < 18 || paciente.edad > 90) {
      alert('La edad debe estar entre 18 y 90');
      return false;
    }

    // Validar unicidad de email (solo para nuevos pacientes)
    if (!this.state.pacienteEditando) {
      const emailExiste = this.state.pacientes.some(p => p.email === paciente.email);
      if (emailExiste) {
        alert('El email ya está registrado');
        return false;
      }
    }

    return true;
  },

  /**
   * Elimina paciente por ID
   * @param {number} id - ID del paciente a eliminar
   */
  eliminarPaciente: function(id) {
    console.log(`🗑️ [SAMG] Eliminando paciente ID ${id}...`);
    
    // Confirmar eliminación
    if (!confirm('¿Está seguro de eliminar este paciente? Esta acción no se puede deshacer.')) {
      console.log('❌ [SAMG] Eliminación cancelada por usuario');
      return;
    }

    const index = this.state.pacientes.findIndex(p => p.id === id);
    
    if (index === -1) {
      console.error(`❌ [SAMG] Paciente con ID ${id} no encontrado`);
      return;
    }

    this.state.pacientes.splice(index, 1);
    
    // Guardar en localStorage
    this.guardarDatos();
    
    // Actualizar UI
    this.actualizarUI();
    
    console.log(`✅ [SAMG] Paciente ID ${id} eliminado`);
  },

  /**
   * Actualiza gráfico de pacientes por especialidad usando Chart.js
   */
  actualizarGrafico: function() {
    console.log('📊 [SAMG] Actualizando gráfico de especialidades...');
    
    const canvas = document.getElementById('especialidades-chart');
    
    if (!canvas) {
      console.error('❌ [SAMG] Canvas del gráfico no encontrado');
      return;
    }

    // Contar pacientes por especialidad
    const conteoPorEspecialidad = {};
    this.state.pacientes.forEach(paciente => {
      conteoPorEspecialidad[paciente.especialidad] = 
        (conteoPorEspecialidad[paciente.especialidad] || 0) + 1;
    });

    const labels = Object.keys(conteoPorEspecialidad);
    const datos = Object.values(conteoPorEspecialidad);

    // Destruir gráfico existente si hay
    if (this.chartInstance) {
      this.chartInstance.destroy();
    }

    // Crear nuevo gráfico
    this.chartInstance = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Pacientes por Especialidad',
          data: datos,
          backgroundColor: [
            this.config.chartColors.primary,
            this.config.chartColors.accent,
            '#5fd1cd',
            '#8bb0ff',
            '#d99a3f',
            '#e0616b',
            '#3968f5',
            '#1f9a98',
            '#a8b2c7',
            '#6b7488'
          ],
          borderRadius: 6,
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false
          },
          title: {
            display: true,
            text: 'Distribución de Pacientes por Especialidad',
            font: {
              size: 16,
              family: "'Space Grotesk', 'Inter', sans-serif"
            },
            color: '#eef1f8'
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              stepSize: 1,
              color: '#a8b2c7'
            },
            grid: {
              color: 'rgba(148, 163, 184, 0.12)'
            }
          },
          x: {
            ticks: {
              color: '#a8b2c7'
            },
            grid: {
              display: false
            }
          }
        }
      }
    });

    console.log('✅ [SAMG] Gráfico actualizado');
  },

  /**
   * Actualiza toda la interfaz de usuario
   */
  actualizarUI: function() {
    console.log('🔄 [SAMG] Actualizando interfaz de usuario...');
    
    // Filtrar pacientes
    const pacientesFiltrados = this.filtrar();
    
    // Renderizar cards
    this.renderizarCards(pacientesFiltrados);
    
    // Actualizar gráfico
    this.actualizarGrafico();
    
    // Actualizar contador
    this.actualizarContador(pacientesFiltrados.length);

    // Actualizar KPIs
    this.actualizarKPIs();
    
    console.log('✅ [SAMG] Interfaz actualizada');
  },

  /**
   * Actualiza contador de pacientes
   * @param {number} cantidad - Cantidad de pacientes
   */
  actualizarContador: function(cantidad) {
    const contador = document.getElementById('pacientes-count');
    if (contador) {
      contador.textContent = cantidad;
    }
  },

  /**
   * Actualiza las KPI cards del dashboard (activos, total, costo promedio)
   */
  actualizarKPIs: function() {
    const kpiActivos = document.getElementById('kpi-activos');
    const kpiTotal = document.getElementById('kpi-total');
    const kpiCosto = document.getElementById('kpi-costo');

    if (!kpiActivos && !kpiTotal && !kpiCosto) {
      return;
    }

    const total = this.state.pacientes.length;
    const activos = this.state.pacientes.filter(p => p.activo).length;
    const costoPromedio = total > 0
      ? Math.round(this.state.pacientes.reduce((sum, p) => sum + p.costo, 0) / total)
      : 0;

    if (kpiActivos) kpiActivos.textContent = activos;
    if (kpiTotal) kpiTotal.textContent = total;
    if (kpiCosto) kpiCosto.textContent = `Q${costoPromedio}`;
  },

  /**
   * Inicializa event listeners
   */
  inicializarEventListeners: function() {
    console.log('🎧 [SAMG] Inicializando event listeners...');
    
    // Búsqueda en tiempo real
    const busquedaInput = document.getElementById('busqueda-input');
    if (busquedaInput) {
      busquedaInput.addEventListener('input', (e) => {
        this.state.filtros.busqueda = e.target.value;
        this.actualizarUI();
      });
    }

    // Filtro por ciudad
    const ciudadSelect = document.getElementById('ciudad-filter');
    if (ciudadSelect) {
      ciudadSelect.addEventListener('change', (e) => {
        this.state.filtros.ciudad = e.target.value;
        this.actualizarUI();
      });
    }

    // Filtro por especialidad
    const especialidadSelect = document.getElementById('especialidad-filter');
    if (especialidadSelect) {
      especialidadSelect.addEventListener('change', (e) => {
        this.state.filtros.especialidad = e.target.value;
        this.actualizarUI();
      });
    }

    // Botón nuevo paciente
    const nuevoBtn = document.getElementById('nuevo-paciente-btn');
    if (nuevoBtn) {
      nuevoBtn.addEventListener('click', () => this.abrirModal());
    }

    // Formulario de paciente
    const form = document.getElementById('paciente-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        this.guardarPaciente();
      });
    }

    // Botón cerrar modal
    const cerrarBtn = document.getElementById('cerrar-modal-btn');
    if (cerrarBtn) {
      cerrarBtn.addEventListener('click', () => this.cerrarModal());
    }

    // Botón cancelar modal
    const cancelarBtn = document.getElementById('cancelar-modal-btn');
    if (cancelarBtn) {
      cancelarBtn.addEventListener('click', () => this.cerrarModal());
    }

    // Autocompletar costo según especialidad seleccionada
    const especialidadSelectModal = document.getElementById('paciente-especialidad');
    if (especialidadSelectModal) {
      especialidadSelectModal.addEventListener('change', (e) => {
        const costosPorEspecialidad = {
          'Medicina general': 25,
          'Pediatría': 35,
          'Psicología': 35,
          'Dermatología': 35,
          'Nutrición': 35,
          'Fisioterapia': 35,
          'Ginecología': 45,
          'Cardiología': 45,
          'Psiquiatría': 45,
          'Endocrinología': 45
        };
        const costoInput = document.getElementById('paciente-costo');
        if (costoInput && costosPorEspecialidad[e.target.value]) {
          costoInput.value = costosPorEspecialidad[e.target.value];
        }
      });
    }

    // Cerrar modal al hacer click fuera
    const modal = document.getElementById('paciente-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          this.cerrarModal();
        }
      });
    }

    console.log('✅ [SAMG] Event listeners inicializados');
  },

  /**
   * Inicializa la aplicación
   */
  inicializar: function() {
    console.log('🚀 [SAMG] Inicializando aplicación...');
    console.log('═══════════════════════════════════════════════════════════════');
    
    // Cargar datos
    this.cargarDatos();
    
    // Inicializar event listeners
    this.inicializarEventListeners();
    
    // Actualizar UI inicial
    this.actualizarUI();
    
    console.log('═══════════════════════════════════════════════════════════════');
    console.log('✅ [SAMG] Aplicación inicializada exitosamente');
  }
};

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  SAMGApp.inicializar();
});

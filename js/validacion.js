/**
 * SAMG Patient Data Validation Module
 * Sistema de validación de datos de pacientes para SAMG
 * @module SAMGValidation
 */

const SAMGValidation = {
  // Configuración de reglas de negocio
  config: {
    edad: {
      min: 18,
      max: 90
    },
    fechas: {
      inicio: '2023-01-01',
      fin: '2025-05-01'
    },
    costos: {
      medicina_general: 25,
      basicas: 35,
      avanzadas: 45
    }
  },

  // Listas de valores válidos
  ciudadesValidas: [
    'Ciudad de Guatemala',
    'Mixco',
    'Villa Nueva',
    'Quetzaltenango',
    'Escuintla'
  ],

  especialidadesValidas: [
    'Medicina general',
    'Pediatría',
    'Psicología',
    'Dermatología',
    'Nutrición',
    'Ginecología',
    'Cardiología',
    'Fisioterapia',
    'Psiquiatría',
    'Endocrinología'
  ],

  // Mapeo de especialidades a costos
  costosPorEspecialidad: {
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
  },

  // Sistema de logging tipo médico
  logger: {
    levels: {
      INFO: '📋 INFO',
      WARNING: '⚠️  WARNING',
      ERROR: '❌ ERROR',
      SUCCESS: '✅ SUCCESS'
    },

    log(level, message, data = null) {
      const timestamp = new Date().toISOString();
      const prefix = `[${timestamp}] [SAMG-VALIDATION] ${level}`;
      
      if (data) {
        console.log(`${prefix}: ${message}`, data);
      } else {
        console.log(`${prefix}: ${message}`);
      }
    },

    info(message, data) {
      this.log(this.levels.INFO, message, data);
    },

    warning(message, data) {
      this.log(this.levels.WARNING, message, data);
    },

    error(message, data) {
      this.log(this.levels.ERROR, message, data);
    },

    success(message, data) {
      this.log(this.levels.SUCCESS, message, data);
    }
  }
};

// Extender el módulo con funciones de validación
Object.assign(SAMGValidation, {
  /**
   * Valida que los IDs sean únicos y consecutivos
   * @param {Array} pacientes - Array de pacientes a validar
   * @returns {Object} Resultado de validación
   */
  validarIDs(pacientes) {
    this.logger.info('Iniciando validación de IDs...');
    
    const resultado = {
      valido: true,
      errores: [],
      advertencias: []
    };

    // Verificar que sea un array
    if (!Array.isArray(pacientes)) {
      resultado.valido = false;
      resultado.errores.push({
        tipo: 'ESTRUCTURA',
        mensaje: 'El dataset no es un array válido',
        severidad: 'CRÍTICO'
      });
      this.logger.error('Dataset no es un array válido');
      return resultado;
    }

    // Extraer IDs
    const ids = pacientes.map(p => p.id);
    
    // Verificar IDs únicos
    const idsUnicos = new Set(ids);
    if (idsUnicos.size !== ids.length) {
      resultado.valido = false;
      const duplicados = ids.filter((id, index) => ids.indexOf(id) !== index);
      resultado.errores.push({
        tipo: 'ID_DUPLICADO',
        mensaje: `IDs duplicados encontrados: ${duplicados.join(', ')}`,
        severidad: 'CRÍTICO',
        datos: { duplicados }
      });
      this.logger.error(`IDs duplicados encontrados: ${duplicados.join(', ')}`, { duplicados });
    }

    // Verificar IDs consecutivos
    const idsOrdenados = [...ids].sort((a, b) => a - b);
    for (let i = 0; i < idsOrdenados.length - 1; i++) {
      if (idsOrdenados[i + 1] - idsOrdenados[i] !== 1) {
        resultado.valido = false;
        resultado.errores.push({
          tipo: 'ID_NO_CONSECUTIVO',
          mensaje: `IDs no consecutivos: ${idsOrdenados[i]} → ${idsOrdenados[i + 1]}`,
          severidad: 'CRÍTICO',
          datos: { gap: [idsOrdenados[i], idsOrdenados[i + 1]] }
        });
        this.logger.error(`IDs no consecutivos: ${idsOrdenados[i]} → ${idsOrdenados[i + 1]}`);
      }
    }

    if (resultado.valido) {
      this.logger.success('Validación de IDs completada exitosamente', { 
        total: ids.length, 
        rango: `${Math.min(...ids)} - ${Math.max(...ids)}` 
      });
    }

    return resultado;
  },

  /**
   * Valida que los emails sean válidos y únicos
   * @param {Array} pacientes - Array de pacientes a validar
   * @returns {Object} Resultado de validación
   */
  validarEmails(pacientes) {
    this.logger.info('Iniciando validación de emails...');
    
    const resultado = {
      valido: true,
      errores: [],
      advertencias: []
    };

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emails = pacientes.map(p => p.email);
    
    // Verificar emails únicos
    const emailsUnicos = new Set(emails);
    if (emailsUnicos.size !== emails.length) {
      resultado.valido = false;
      const duplicados = emails.filter((email, index) => emails.indexOf(email) !== index);
      resultado.errores.push({
        tipo: 'EMAIL_DUPLICADO',
        mensaje: `Emails duplicados encontrados: ${duplicados.join(', ')}`,
        severidad: 'CRÍTICO',
        datos: { duplicados }
      });
      this.logger.error(`Emails duplicados encontrados: ${duplicados.join(', ')}`, { duplicados });
    }

    // Verificar formato válido
    pacientes.forEach((paciente, index) => {
      if (!regexEmail.test(paciente.email)) {
        resultado.valido = false;
        resultado.errores.push({
          tipo: 'EMAIL_INVALIDO',
          mensaje: `Email inválido para paciente ID ${paciente.id}: ${paciente.email}`,
          severidad: 'CRÍTICO',
          datos: { id: paciente.id, email: paciente.email }
        });
        this.logger.error(`Email inválido para paciente ID ${paciente.id}: ${paciente.email}`);
      }
    });

    if (resultado.valido) {
      this.logger.success('Validación de emails completada exitosamente', { 
        total: emails.length 
      });
    }

    return resultado;
  },

  /**
   * Valida que la edad esté entre 18 y 90
   * @param {Array} pacientes - Array de pacientes a validar
   * @returns {Object} Resultado de validación
   */
  validarEdad(pacientes) {
    this.logger.info('Iniciando validación de edades...');
    
    const resultado = {
      valido: true,
      errores: [],
      advertencias: []
    };

    pacientes.forEach(paciente => {
      if (paciente.edad < this.config.edad.min || paciente.edad > this.config.edad.max) {
        resultado.valido = false;
        resultado.errores.push({
          tipo: 'EDAD_FUERA_RANGO',
          mensaje: `Edad fuera de rango para paciente ID ${paciente.id}: ${paciente.edad} (rango: ${this.config.edad.min}-${this.config.edad.max})`,
          severidad: 'CRÍTICO',
          datos: { id: paciente.id, edad: paciente.edad }
        });
        this.logger.error(`Edad fuera de rango para paciente ID ${paciente.id}: ${paciente.edad}`);
      }
    });

    if (resultado.valido) {
      const edades = pacientes.map(p => p.edad);
      this.logger.success('Validación de edades completada exitosamente', { 
        total: edades.length,
        rango: `${Math.min(...edades)} - ${Math.max(...edades)}`,
        promedio: (edades.reduce((a, b) => a + b, 0) / edades.length).toFixed(1)
      });
    }

    return resultado;
  },

  /**
   * Valida que las fechas estén entre 2023-01-01 y 2025-05-01
   * @param {Array} pacientes - Array de pacientes a validar
   * @returns {Object} Resultado de validación
   */
  validarFechas(pacientes) {
    this.logger.info('Iniciando validación de fechas...');
    
    const resultado = {
      valido: true,
      errores: [],
      advertencias: []
    };

    const fechaInicio = new Date(this.config.fechas.inicio);
    const fechaFin = new Date(this.config.fechas.fin);

    pacientes.forEach(paciente => {
      const fechaRegistro = new Date(paciente.fecha_registro);
      
      if (isNaN(fechaRegistro.getTime())) {
        resultado.valido = false;
        resultado.errores.push({
          tipo: 'FECHA_INVALIDA',
          mensaje: `Fecha inválida para paciente ID ${paciente.id}: ${paciente.fecha_registro}`,
          severidad: 'CRÍTICO',
          datos: { id: paciente.id, fecha: paciente.fecha_registro }
        });
        this.logger.error(`Fecha inválida para paciente ID ${paciente.id}: ${paciente.fecha_registro}`);
        return;
      }

      if (fechaRegistro < fechaInicio || fechaRegistro > fechaFin) {
        resultado.valido = false;
        resultado.errores.push({
          tipo: 'FECHA_FUERA_RANGO',
          mensaje: `Fecha fuera de rango para paciente ID ${paciente.id}: ${paciente.fecha_registro} (rango: ${this.config.fechas.inicio} - ${this.config.fechas.fin})`,
          severidad: 'CRÍTICO',
          datos: { id: paciente.id, fecha: paciente.fecha_registro }
        });
        this.logger.error(`Fecha fuera de rango para paciente ID ${paciente.id}: ${paciente.fecha_registro}`);
      }
    });

    if (resultado.valido) {
      this.logger.success('Validación de fechas completada exitosamente', { 
        total: pacientes.length,
        rango: `${this.config.fechas.inicio} - ${this.config.fechas.fin}`
      });
    }

    return resultado;
  },

  /**
   * Valida que el costo sea coherente con la especialidad
   * @param {Array} pacientes - Array de pacientes a validar
   * @returns {Object} Resultado de validación
   */
  validarCostos(pacientes) {
    this.logger.info('Iniciando validación de costos por especialidad...');
    
    const resultado = {
      valido: true,
      errores: [],
      advertencias: []
    };

    pacientes.forEach(paciente => {
      const costoEsperado = this.costosPorEspecialidad[paciente.especialidad];
      
      if (!costoEsperado) {
        resultado.valido = false;
        resultado.errores.push({
          tipo: 'ESPECIALIDAD_INVALIDA',
          mensaje: `Especialidad no reconocida para paciente ID ${paciente.id}: ${paciente.especialidad}`,
          severidad: 'CRÍTICO',
          datos: { id: paciente.id, especialidad: paciente.especialidad }
        });
        this.logger.error(`Especialidad no reconocida para paciente ID ${paciente.id}: ${paciente.especialidad}`);
        return;
      }

      if (paciente.costo !== costoEsperado) {
        resultado.valido = false;
        resultado.errores.push({
          tipo: 'COSTO_INCOHERENTE',
          mensaje: `Costo incoherente para paciente ID ${paciente.id}: Q${paciente.costo} (esperado: Q${costoEsperado} para ${paciente.especialidad})`,
          severidad: 'CRÍTICO',
          datos: { 
            id: paciente.id, 
            especialidad: paciente.especialidad, 
            costoActual: paciente.costo, 
            costoEsperado 
          }
        });
        this.logger.error(`Costo incoherente para paciente ID ${paciente.id}: Q${paciente.costo} (esperado: Q${costoEsperado})`);
      }
    });

    if (resultado.valido) {
      const distribucionCostos = {};
      pacientes.forEach(p => {
        distribucionCostos[p.costo] = (distribucionCostos[p.costo] || 0) + 1;
      });
      this.logger.success('Validación de costos completada exitosamente', { 
        total: pacientes.length,
        distribucion: distribucionCostos
      });
    }

    return resultado;
  },

  /**
   * Valida que las ciudades sean válidas de Guatemala
   * @param {Array} pacientes - Array de pacientes a validar
   * @returns {Object} Resultado de validación
   */
  validarCiudades(pacientes) {
    this.logger.info('Iniciando validación de ciudades...');
    
    const resultado = {
      valido: true,
      errores: [],
      advertencias: []
    };

    pacientes.forEach(paciente => {
      if (!this.ciudadesValidas.includes(paciente.ciudad)) {
        resultado.valido = false;
        resultado.errores.push({
          tipo: 'CIUDAD_INVALIDA',
          mensaje: `Ciudad no válida para paciente ID ${paciente.id}: ${paciente.ciudad}`,
          severidad: 'CRÍTICO',
          datos: { id: paciente.id, ciudad: paciente.ciudad, ciudadesValidas: this.ciudadesValidas }
        });
        this.logger.error(`Ciudad no válida para paciente ID ${paciente.id}: ${paciente.ciudad}`);
      }
    });

    if (resultado.valido) {
      const distribucionCiudades = {};
      pacientes.forEach(p => {
        distribucionCiudades[p.ciudad] = (distribucionCiudades[p.ciudad] || 0) + 1;
      });
      this.logger.success('Validación de ciudades completada exitosamente', { 
        total: pacientes.length,
        distribucion: distribucionCiudades
      });
    }

    return resultado;
  },

  /**
   * Valida que las especialidades sean permitidas
   * @param {Array} pacientes - Array de pacientes a validar
   * @returns {Object} Resultado de validación
   */
  validarEspecialidades(pacientes) {
    this.logger.info('Iniciando validación de especialidades...');
    
    const resultado = {
      valido: true,
      errores: [],
      advertencias: []
    };

    pacientes.forEach(paciente => {
      if (!this.especialidadesValidas.includes(paciente.especialidad)) {
        resultado.valido = false;
        resultado.errores.push({
          tipo: 'ESPECIALIDAD_NO_PERMITIDA',
          mensaje: `Especialidad no permitida para paciente ID ${paciente.id}: ${paciente.especialidad}`,
          severidad: 'CRÍTICO',
          datos: { id: paciente.id, especialidad: paciente.especialidad, especialidadesValidas: this.especialidadesValidas }
        });
        this.logger.error(`Especialidad no permitida para paciente ID ${paciente.id}: ${paciente.especialidad}`);
      }
    });

    if (resultado.valido) {
      const distribucionEspecialidades = {};
      pacientes.forEach(p => {
        distribucionEspecialidades[p.especialidad] = (distribucionEspecialidades[p.especialidad] || 0) + 1;
      });
      this.logger.success('Validación de especialidades completada exitosamente', { 
        total: pacientes.length,
        distribucion: distribucionEspecialidades
      });
    }

    return resultado;
  }
});

/**
 * Función principal que ejecuta todas las validaciones
 * @param {Array} pacientes - Array de pacientes a validar
 * @returns {Object} Resultado completo de validación
 */
SAMGValidation.validarDataset = function(pacientes) {
  this.logger.info('═══════════════════════════════════════════════════════════════');
  this.logger.info('INICIANDO VALIDACIÓN COMPLETA DE DATASET SAMG');
  this.logger.info('═══════════════════════════════════════════════════════════════');
  
  const resultadoGeneral = {
    valido: true,
    validaciones: {},
    resumen: {
      totalPacientes: pacientes.length,
      totalErrores: 0,
      totalAdvertencias: 0
    }
  };

  // Ejecutar todas las validaciones
  const validaciones = [
    { nombre: 'IDs', funcion: this.validarIDs.bind(this) },
    { nombre: 'Emails', funcion: this.validarEmails.bind(this) },
    { nombre: 'Edades', funcion: this.validarEdad.bind(this) },
    { nombre: 'Fechas', funcion: this.validarFechas.bind(this) },
    { nombre: 'Costos', funcion: this.validarCostos.bind(this) },
    { nombre: 'Ciudades', funcion: this.validarCiudades.bind(this) },
    { nombre: 'Especialidades', funcion: this.validarEspecialidades.bind(this) }
  ];

  validaciones.forEach(validacion => {
    const resultado = validacion.funcion(pacientes);
    resultadoGeneral.validaciones[validacion.nombre] = resultado;
    
    if (!resultado.valido) {
      resultadoGeneral.valido = false;
    }
    
    resultadoGeneral.resumen.totalErrores += resultado.errores.length;
    resultadoGeneral.resumen.totalAdvertencias += resultado.advertencias.length;
  });

  // Resumen final
  this.logger.info('═══════════════════════════════════════════════════════════════');
  this.logger.info('RESUMEN DE VALIDACIÓN');
  this.logger.info('═══════════════════════════════════════════════════════════════');
  
  if (resultadoGeneral.valido) {
    this.logger.success('✅ DATASET VALIDADO EXITOSAMENTE', resultadoGeneral.resumen);
  } else {
    this.logger.error('❌ DATASET CON ERRORES DETECTADOS', resultadoGeneral.resumen);
    
    // Mostrar resumen de errores por tipo
    Object.keys(resultadoGeneral.validaciones).forEach(nombre => {
      const validacion = resultadoGeneral.validaciones[nombre];
      if (!validacion.valido) {
        this.logger.warning(`Errores en ${nombre}: ${validacion.errores.length}`);
        validacion.errores.forEach(error => {
          this.logger.error(`  - ${error.mensaje}`, error.datos);
        });
      }
    });
  }

  this.logger.info('═══════════════════════════════════════════════════════════════');

  return resultadoGeneral;
};

// Exportar para uso en módulos
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SAMGValidation;
}

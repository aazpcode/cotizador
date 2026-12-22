const MODALIDADES = [
  { key: 'online', label: 'Online' },
  { key: 'diurno', label: 'Diurno' },
  { key: 'vespertino', label: 'Vespertino' },
  { key: 'semipresencial', label: 'Semipresencial' },
];

const DISPONIBILIDAD_SEDES = {
  'ADMINISTRACION PUBLICA': ['Online'],
  'AUDITORIA': ['Online'],
  'CONTABILIDAD GENERAL': ['Online'],
  'INGENIERIA EN COMERCIO EXTERIOR': ['Online'],
  'TECNICO EN COMERCIO EXTERIOR': ['Online'],
  'TECNICO EN ADMINISTRACION DE EMPRESAS': ['Online', 'Santiago · Vespertino'],
  'INGENIERIA EN ADMINISTRACION DE EMPRESAS': ['Online', 'Santiago · Vespertino'],
  'TECNICO EN MARKETING DIGITAL': ['Online'],
  'TECNICO EN LOGISTICA': ['Online'],
  'INGENIERIA EN LOGISTICA': ['Online'],
  'INGENIERIA EN MARKETING DIGITAL': ['Online'],
  'TECNICO EN RECURSOS HUMANOS': ['Online'],
  'TECNICO EN RRHH': ['Online'],
  'INGENIERIA EN RECURSOS HUMANOS': ['Online'],
  'INGENIERIA EN RRHH': ['Online'],
  'INGENIERIA EN FINANZAS': ['Online'],
  'TECNICO EN FINANZAS': ['Online'],
  'INGENIERIA EN SEGURIDAD PRIVADA': ['Online'],
  'TECNICO EN ADMINISTRACION PUBLICA': ['Online'],
  'TECNICO VETERINARIO': ['Santiago · Semipresencial', 'Concepción · Semipresencial'],
  'TECNICO VETERINARIO (ANIMALES DE COMPANIA)': ['Santiago · Semipresencial', 'Concepción · Semipresencial'],
  'TECNICO EN ODONTOLOGIA': ['Concepción · Semipresencial'],
  'TECNICO EN IMAGENOLOGIA': ['Santiago · Semipresencial', 'Concepción · Semipresencial'],
  'TECNICO EN FARMACIA': ['Santiago · Semipresencial','Santiago · Vespertino', 'Concepción · Semipresencial','Concepción · Vespertino', 'Patagonia · Vespertino','Patagonia · Semipresencial'],
  'TECNICO EN ENFERMERIA': ['Santiago · Diurna', 'Santiago · Vespertino', 'Santiago · Semipresencial', 'Concepción · Diurna', 'Concepción · Vespertino', 'Concepción · Semipresencial', 'Patagonia · Vespertino'],
  'TECNICO EN ENFERMERIA E INSTRUMENTACION QUIRURGICA': ['Santiago · Diurna', 'Santiago · Vespertino', 'Concepción · Diurna', 'Concepción · Vespertino', 'Concepción · Semipresencial', 'Patagonia · Vespertino'],
  'NATUROPATIA': ['Santiago · Vespertino'],
  'INGENIERIA EN CONSTRUCCION': ['Santiago · Semipresencial', 'Concepción · Semipresencial'],
  'TECNICO EN CONSTRUCCION': ['Santiago · Semipresencial', 'Concepción · Semipresencial'],
  'INGENIERIA EN INTELIGENCIA ARTIFICIAL': ['Online'],
  'TECNICO EN INTELIGENCIA ARTIFICIAL': ['Online'],
  'INGENIERIA EN OPERACIONES MINERAS': ['Online'],
  'TECNICO EN OPERACIONES MINERAS': ['Online'],
  'INGENIERIA EN ARQUITECTURA CLOUD': ['Online'],
  'INGENIERIA EN ELECTRICIDAD': ['Santiago · Semipresencial', 'Concepción · Semipresencial'],
  'TECNICO EN ELECTRICIDAD': ['Santiago · Semipresencial', 'Concepción · Semipresencial'],
  'TECNICO EN MANTENIMIENTO INDUSTRIAL': ['Santiago · Semipresencial'],
  'INGENIERIA EN AUTOMATIZACION INDUSTRIAL': ['Online'],
  'TECNICO EN AUTOMATIZACION INDUSTRIAL': ['Online'],
  'TECNICO EN GESTION INDUSTRIAL': ['Online'],
  'TECNICO EN INSTALACIONES ELECTRICAS': ['Santiago · Semipresencial', 'Concepción · Semipresencial'],
  'TECNICO EN CONTROL INDUSTRIAL': ['Online'],
  'INGENIERIA EN CIBERSEGURIDAD': ['Online', 'Santiago · Vespertino'],
  'INGENIERIA EN INFORMATICA': ['Online'],
  'TECNICO EN PROGRAMACION Y ANALISIS DE SISTEMAS': ['Online'],
  'TECNICO EN PROGRAMACION / ANALISIS DE SISTEMAS': ['Online'],
  'TECNICO EN CIBERSEGURIDAD': ['Online'],
  'INGENIERIA INDUSTRIAL': ['Online'],
  'INGENIERIA EN CONECTIVIDAD Y REDES': ['Online'],
  'INGENIERIA EN PREVENCION DE RIESGOS': ['Online'],
  'INGENIERIA EN CIENCIA DE DATOS': ['Online'],
  'TECNICO EN PREVENCION DE RIESGOS': ['Online'],
  'TECNICO EN CIENCIA DE DATOS': ['Online'],
  'TECNICO EN INFRAESTRUCTURA CLOUD': ['Online'],
  'TECNICO EN CONECTIVIDAD Y REDES': ['Online'],
};

function normalizarNombreCarrera(nombre) {
  return nombre
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .trim();
}

function obtenerSedesDisponibles(carrera, modalidad) {
  if (!carrera || !modalidad) return [];

  const modalidadEtiqueta = {
    online: 'Online',
    diurno: 'Diurna',
    vespertino: 'Vespertino',
    semipresencial: 'Semipresencial',
  }[modalidad];
  const disponibilidades = DISPONIBILIDAD_SEDES[normalizarNombreCarrera(carrera.n)] || [];

  return disponibilidades
    .filter((disponibilidad) => disponibilidad === 'Online'
      ? modalidad === 'online'
      : disponibilidad.endsWith(` · ${modalidadEtiqueta}`));
}

function obtenerUbicacionesDisponibles(carrera, modalidad) {
  return [...new Set(
    obtenerSedesDisponibles(carrera, modalidad)
      .filter((sede) => sede !== 'Online')
      .map((sede) => sede.split(' · ')[0])
  )];
}

function renderSedesDisponibles(carrera, modalidad) {
  if (!carrera) return '<span class="t-availability-empty">Selecciona una carrera</span>';
  if (!modalidad) return '<span class="t-availability-empty">Selecciona una modalidad</span>';
  if (modalidad === 'online') return '<span class="t-availability-empty">Disponible online</span>';

  const claveCarrera = normalizarNombreCarrera(carrera.n);
  if (!DISPONIBILIDAD_SEDES[claveCarrera]) {
    return '<span class="t-availability-empty">Disponibilidad no informada</span>';
  }

  const ubicaciones = obtenerUbicacionesDisponibles(carrera, modalidad);
  if (ubicaciones.length === 0) {
    const etiqueta = MODALIDADES.find((item) => item.key === modalidad)?.label || modalidad;
    return `<span class="t-availability-empty">Sin sedes informadas para ${etiqueta}</span>`;
  }

  return `📍 ${ubicaciones.map((ubicacion) => `<strong>${ubicacion}</strong>`).join(', ')}`;
}

const CARRERAS_2027 = [
  { n: 'ADMINISTRACIÓN PÚBLICA', modalidades: { online: 2106000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'AUDITORÍA', modalidades: { online: 2214000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'INGENIERÍA EN ADMINISTRACIÓN DE EMPRESAS', modalidades: { online: 2169000, diurno: null, vespertino: 2204000, semipresencial: null } },
  { n: 'INGENIERÍA EN COMERCIO EXTERIOR', modalidades: { online: 2198000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'INGENIERÍA EN FINANZAS', modalidades: { online: 2085000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'INGENIERÍA EN LOGÍSTICA', modalidades: { online: 2169000, diurno: null, vespertino: 2101000, semipresencial: null } },
  { n: 'INGENIERÍA EN MARKETING DIGITAL', modalidades: { online: 2085000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'INGENIERÍA EN RRHH', modalidades: { online: 2237000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'INGENIERÍA EN SEGURIDAD PRIVADA', modalidades: { online: 2060000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'CONTABILIDAD GENERAL', modalidades: { online: 2214000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'TÉCNICO EN ADMINISTRACIÓN DE EMPRESAS', modalidades: { online: 2169000, diurno: null, vespertino: 2204000, semipresencial: null } },
  { n: 'TÉCNICO EN ADMINISTRACIÓN PÚBLICA', modalidades: { online: 2106000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'TÉCNICO EN COMERCIO EXTERIOR', modalidades: { online: 2198000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'TÉCNICO EN FINANZAS', modalidades: { online: 2085000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'TÉCNICO EN LOGÍSTICA', modalidades: { online: 2169000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'TÉCNICO EN MARKETING DIGITAL', modalidades: { online: 2085000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'TÉCNICO EN RRHH', modalidades: { online: 2237000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'NATUROPATÍA', modalidades: { online: null, diurno: null, vespertino: 2085000, semipresencial: null } },
  { n: 'TÉCNICO EN ENFERMERÍA', modalidades: { online: null, diurno: 2404000, vespertino: 2427000, semipresencial: 2427000 } },
  { n: 'TÉCNICO EN ENFERMERÍA E INSTRUMENTACIÓN QUIRÚRGICA', modalidades: { online: null, diurno: 2174000, vespertino: 2174000, semipresencial: null } },
  { n: 'TÉCNICO EN FARMACIA', modalidades: { online: null, diurno: null, vespertino: 2277000, semipresencial: 2277000 } },
  { n: 'TÉCNICO EN IMAGENOLOGÍA', modalidades: { online: null, diurno: null, vespertino: null, semipresencial: 2524000 } },
  { n: 'TÉCNICO EN ODONTOLOGÍA', modalidades: { online: null, diurno: null, vespertino: null, semipresencial: 2524000 } },
  { n: 'TÉCNICO VETERINARIO (ANIMALES DE COMPAÑÍA)', modalidades: { online: null, diurno: null, vespertino: null, semipresencial: 2353000 } },
  { n: 'INGENIERÍA EN ARQUITECTURA CLOUD', modalidades: { online: 2395000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'INGENIERÍA EN CIBERSEGURIDAD', modalidades: { online: 2464000, diurno: null, vespertino: 2517000, semipresencial: null } },
  { n: 'INGENIERÍA EN CIENCIA DE DATOS', modalidades: { online: 2298000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'INGENIERÍA EN CONECTIVIDAD Y REDES', modalidades: { online: 2290000, diurno: null, vespertino: 2601000, semipresencial: null } },
  { n: 'INGENIERÍA EN CONSTRUCCIÓN', modalidades: { online: null, diurno: null, vespertino: null, semipresencial: 2524000 } },
  { n: 'INGENIERÍA EN ELECTRICIDAD', modalidades: { online: null, diurno: null, vespertino: null, semipresencial: 2461000 } },
  { n: 'INGENIERÍA EN INFORMÁTICA', modalidades: { online: 2359000, diurno: 2338000, vespertino: 2430000, semipresencial: null } },
  { n: 'INGENIERÍA EN AUTOMATIZACIÓN INDUSTRIAL', modalidades: { online: 2248000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'INGENIERÍA EN INTELIGENCIA ARTIFICIAL', modalidades: { online: 2237000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'INGENIERÍA EN OPERACIONES MINERAS', modalidades: { online: 2396000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'INGENIERÍA EN PREVENCIÓN DE RIESGOS', modalidades: { online: 2198000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'INGENIERÍA INDUSTRIAL', modalidades: { online: 2085000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'TÉCNICO EN CIBERSEGURIDAD', modalidades: { online: 2464000, diurno: 2338000, vespertino: 2517000, semipresencial: null } },
  { n: 'TÉCNICO EN CIENCIA DE DATOS', modalidades: { online: 2298000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'TÉCNICO EN CONECTIVIDAD Y REDES', modalidades: { online: 2290000, diurno: null, vespertino: 2601000, semipresencial: null } },
  { n: 'TÉCNICO EN CONSTRUCCIÓN', modalidades: { online: null, diurno: null, vespertino: null, semipresencial: 2524000 } },
  { n: 'TÉCNICO EN CONTROL INDUSTRIAL', modalidades: { online: 2248000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'TÉCNICO EN ELECTRICIDAD', modalidades: { online: null, diurno: null, vespertino: null, semipresencial: 2461000 } },
  { n: 'TÉCNICO EN GESTIÓN INDUSTRIAL', modalidades: { online: 2248000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'TÉCNICO EN MANTENIMIENTO INDUSTRIAL', modalidades: { online: null, diurno: null, vespertino: null, semipresencial: 2461000 } },
  { n: 'TÉCNICO EN AUTOMATIZACIÓN INDUSTRIAL', modalidades: { online: 2248000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'TÉCNICO EN INFRAESTRUCTURA CLOUD', modalidades: { online: 2190000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'TÉCNICO EN INSTALACIONES ELÉCTRICAS', modalidades: { online: null, diurno: null, vespertino: null, semipresencial: 2397000 } },
  { n: 'TÉCNICO EN INTELIGENCIA ARTIFICIAL', modalidades: { online: 2237000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'TÉCNICO EN OPERACIONES MINERAS', modalidades: { online: 2396000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'TÉCNICO EN PREVENCIÓN DE RIESGOS', modalidades: { online: 2198000, diurno: null, vespertino: null, semipresencial: null } },
  { n: 'TÉCNICO EN PROGRAMACIÓN / ANÁLISIS DE SISTEMAS', modalidades: { online: 2307000, diurno: 2338000, vespertino: 2559000, semipresencial: null } },
];

const INFO_CARRERAS = {
  'ADMINISTRACION PUBLICA': { duracion: '4 años', salidaIntermedia: 'Técnico en Administración Pública' },
  'AUDITORIA': { duracion: '4 años', salidaIntermedia: 'Contabilidad General' },
  'CONTABILIDAD GENERAL': { duracion: '2 años y medio', salidaIntermedia: null },
  'INGENIERIA EN ADMINISTRACION DE EMPRESAS': { duracion: '4 años', salidaIntermedia: 'Técnico en Administración de Empresas' },
  'INGENIERIA EN ARQUITECTURA CLOUD': { duracion: '4 años', salidaIntermedia: 'Técnico en Infraestructura Cloud' },
  'INGENIERIA EN AUTOMATIZACION INDUSTRIAL': { duracion: '4 años', salidaIntermedia: 'Técnico en Automatización Industrial' },
  'INGENIERIA EN CIBERSEGURIDAD': { duracion: '4 años', salidaIntermedia: 'Técnico en Ciberseguridad' },
  'INGENIERIA EN CIENCIA DE DATOS': { duracion: '4 años', salidaIntermedia: 'Técnico en Ciencia de Datos' },
  'INGENIERIA EN COMERCIO EXTERIOR': { duracion: '4 años', salidaIntermedia: 'Técnico en Comercio Exterior' },
  'INGENIERIA EN CONECTIVIDAD Y REDES': { duracion: '4 años', salidaIntermedia: 'Técnico en Conectividad y Redes' },
  'INGENIERIA EN CONSTRUCCION': { duracion: '4 años', salidaIntermedia: 'Técnico en Construcción' },
  'INGENIERIA EN ELECTRICIDAD': { duracion: '4 años', salidaIntermedia: 'Técnico en Electricidad' },
  'INGENIERIA EN FINANZAS': { duracion: '4 años', salidaIntermedia: 'Técnico en Finanzas' },
  'INGENIERIA EN INFORMATICA': { duracion: '4 años', salidaIntermedia: 'Técnico en Programación y Análisis de Sistemas' },
  'INGENIERIA EN INTELIGENCIA ARTIFICIAL': { duracion: '4 años', salidaIntermedia: 'Técnico en Inteligencia Artificial' },
  'INGENIERIA EN LOGISTICA': { duracion: '4 años', salidaIntermedia: 'Técnico en Logística' },
  'INGENIERIA EN MARKETING DIGITAL': { duracion: '4 años', salidaIntermedia: 'Técnico en Marketing Digital' },
  'INGENIERIA EN OPERACIONES MINERAS': { duracion: '4 años', salidaIntermedia: 'Técnico en Operaciones Mineras' },
  'INGENIERIA EN PREVENCION DE RIESGOS': { duracion: '4 años', salidaIntermedia: 'Técnico en Prevención de Riesgos' },
  'INGENIERIA EN RRHH': { duracion: '4 años', salidaIntermedia: 'Técnico en Recursos Humanos' },
  'INGENIERIA EN SEGURIDAD PRIVADA': { duracion: '4 años', salidaIntermedia: 'Técnico en Seguridad Privada' },
  'INGENIERIA INDUSTRIAL': { duracion: '4 años', salidaIntermedia: 'Técnico en Gestión Industrial' },
  'NATUROPATIA': { duracion: '4 años', salidaIntermedia: 'Técnico en Salud Natural y Terapias Complementarias' },
  'TECNICO EN ADMINISTRACION DE EMPRESAS': { duracion: '2 años', salidaIntermedia: null },
  'TECNICO EN ADMINISTRACION PUBLICA': { duracion: '2 años y medio', salidaIntermedia: null },
  'TECNICO EN AUTOMATIZACION INDUSTRIAL': { duracion: '2 años', salidaIntermedia: null },
  'TECNICO EN CIBERSEGURIDAD': { duracion: '2 años', salidaIntermedia: null },
  'TECNICO EN CIENCIA DE DATOS': { duracion: '2 años y medio', salidaIntermedia: null },
  'TECNICO EN COMERCIO EXTERIOR': { duracion: '2 años y medio', salidaIntermedia: null },
  'TECNICO EN CONECTIVIDAD Y REDES': { duracion: '2 años', salidaIntermedia: null },
  'TECNICO EN CONSTRUCCION': { duracion: '2 años', salidaIntermedia: null },
  'TECNICO EN CONTROL INDUSTRIAL': { duracion: '2 años', salidaIntermedia: null },
  'TECNICO EN ELECTRICIDAD': { duracion: '2 años', salidaIntermedia: null },
  'TECNICO EN ENFERMERIA': { duracion: '2 años y medio', salidaIntermedia: null },
  'TECNICO EN ENFERMERIA E INSTRUMENTACION QUIRURGICA': { duracion: '2 años y medio', salidaIntermedia: null },
  'TECNICO EN FARMACIA': { duracion: '2 años y medio', salidaIntermedia: null },
  'TECNICO EN FINANZAS': { duracion: '2 años y medio', salidaIntermedia: null },
  'TECNICO EN GESTION INDUSTRIAL': { duracion: '2 años y medio', salidaIntermedia: null },
  'TECNICO EN IMAGENOLOGIA': { duracion: '2 años', salidaIntermedia: null },
  'TECNICO EN INFRAESTRUCTURA CLOUD': { duracion: '2 años y medio', salidaIntermedia: null },
  'TECNICO EN INSTALACIONES ELECTRICAS': { duracion: '2 años', salidaIntermedia: null },
  'TECNICO EN INTELIGENCIA ARTIFICIAL': { duracion: '2 años', salidaIntermedia: null },
  'TECNICO EN LOGISTICA': { duracion: '2 años', salidaIntermedia: null },
  'TECNICO EN MANTENIMIENTO INDUSTRIAL': { duracion: '2 años', salidaIntermedia: null },
  'TECNICO EN MARKETING DIGITAL': { duracion: '2 años y medio', salidaIntermedia: null },
  'TECNICO EN ODONTOLOGIA': { duracion: '2 años y medio', salidaIntermedia: null },
  'TECNICO EN OPERACIONES MINERAS': { duracion: '2 años', salidaIntermedia: null },
  'TECNICO EN PREVENCION DE RIESGOS': { duracion: '2 años y medio', salidaIntermedia: null },
  'TECNICO EN PROGRAMACION / ANALISIS DE SISTEMAS': { duracion: '2 años', salidaIntermedia: null },
  'TECNICO EN RRHH': { duracion: '2 años y medio', salidaIntermedia: null },
  'TECNICO VETERINARIO (ANIMALES DE COMPANIA)': { duracion: '2 años y medio', salidaIntermedia: null },
};

// Salida intermedia (a los 2 años) de las carreras profesionales.
// Claves escritas como en CARRERAS_2027 y normalizadas con normalizarNombreCarrera().
const SALIDAS_INTERMEDIAS = Object.fromEntries(Object.entries({
  'ADMINISTRACIÓN PÚBLICA': 'Técnico en Administración Pública',
  'AUDITORÍA': 'Contabilidad General',
  'INGENIERÍA INDUSTRIAL': 'Técnico en Gestión Industrial',
  'INGENIERÍA EN ADMINISTRACIÓN DE EMPRESAS': 'Técnico en Administración de Empresas',
  'INGENIERÍA EN ARQUITECTURA CLOUD': 'Técnico en Infraestructura Cloud',
  'INGENIERÍA EN AUTOMATIZACIÓN INDUSTRIAL': 'Técnico en Automatización Industrial',
  'INGENIERÍA EN CIBERSEGURIDAD': 'Técnico en Ciberseguridad',
  'INGENIERÍA EN CIENCIA DE DATOS': 'Técnico en Ciencia de Datos',
  'INGENIERÍA EN COMERCIO EXTERIOR': 'Técnico en Comercio Exterior',
  'INGENIERÍA EN CONECTIVIDAD Y REDES': 'Técnico en Conectividad y Redes',
  'INGENIERÍA EN CONSTRUCCIÓN': 'Técnico en Construcción',
  'INGENIERÍA EN ELECTRICIDAD': 'Técnico en Electricidad',
  'INGENIERÍA EN FINANZAS': 'Técnico en Finanzas',
  'INGENIERÍA EN INFORMÁTICA': 'Técnico en Programación y Análisis de Sistemas',
  'INGENIERÍA EN INTELIGENCIA ARTIFICIAL': 'Técnico en Inteligencia Artificial',
  'INGENIERÍA EN LOGÍSTICA': 'Técnico en Logística',
  'INGENIERÍA EN MARKETING DIGITAL': 'Técnico en Marketing Digital',
  'INGENIERÍA EN OPERACIONES MINERAS': 'Técnico en Operaciones Mineras',
  'INGENIERÍA EN PREVENCIÓN DE RIESGOS': 'Técnico en Prevención de Riesgos',
  'INGENIERÍA EN RRHH': 'Técnico en Recursos Humanos',
  'INGENIERÍA EN SEGURIDAD PRIVADA': 'Técnico en Seguridad Privada',
  'NATUROPATÍA': 'Técnico en Salud Natural y Terapias Complementarias',
}).map(([carrera, salida]) => [normalizarNombreCarrera(carrera), salida]));

// Continuidad de estudios de las carreras técnicas (lo inverso de la salida intermedia).
// Claves escritas como en CARRERAS_2027 y normalizadas con normalizarNombreCarrera().
const CONTINUIDADES = Object.fromEntries(Object.entries({
  'TÉCNICO EN ADMINISTRACIÓN PÚBLICA': 'Administración Pública',
  'CONTABILIDAD GENERAL': 'Auditoría',
  'TÉCNICO EN ADMINISTRACIÓN DE EMPRESAS': 'Ingeniería en Administración de Empresas',
  'TÉCNICO EN COMERCIO EXTERIOR': 'Ingeniería en Comercio Exterior',
  'TÉCNICO EN FINANZAS': 'Ingeniería en Finanzas',
  'TÉCNICO EN LOGÍSTICA': 'Ingeniería en Logística',
  'TÉCNICO EN MARKETING DIGITAL': 'Ingeniería en Marketing Digital',
  'TÉCNICO EN RRHH': 'Ingeniería en Recursos Humanos',
  'TÉCNICO EN CONSTRUCCIÓN': 'Ingeniería en Construcción',
  'TÉCNICO EN ELECTRICIDAD': 'Ingeniería en Electricidad',
  'TÉCNICO EN OPERACIONES MINERAS': 'Ingeniería en Operaciones Mineras',
  'TÉCNICO EN PREVENCIÓN DE RIESGOS': 'Ingeniería en Prevención de Riesgos',
  'TÉCNICO EN GESTIÓN INDUSTRIAL': 'Ingeniería Industrial',
  'TÉCNICO EN CONTROL INDUSTRIAL': 'Ingeniería Industrial',
  'TÉCNICO EN AUTOMATIZACIÓN INDUSTRIAL': 'Ingeniería en Automatización Industrial',
  'TÉCNICO EN INFRAESTRUCTURA CLOUD': 'Ingeniería en Arquitectura Cloud',
  'TÉCNICO EN CIBERSEGURIDAD': 'Ingeniería en Ciberseguridad',
  'TÉCNICO EN CIENCIA DE DATOS': 'Ingeniería en Ciencia de Datos',
  'TÉCNICO EN CONECTIVIDAD Y REDES': 'Ingeniería en Conectividad y Redes',
  'TÉCNICO EN PROGRAMACIÓN / ANÁLISIS DE SISTEMAS': 'Ingeniería en Informática',
  'TÉCNICO EN INTELIGENCIA ARTIFICIAL': 'Ingeniería en Inteligencia Artificial',
}).map(([carrera, continuidad]) => [normalizarNombreCarrera(carrera), continuidad]));

const MATRICULA_REFERENCIAL = 184000;
const FECHA_PRIMERA_CUOTA = '5 de marzo de 2027';
const FECHA_INICIO_CLASES = '29 de marzo de 2027';
const ACREDITACION = 'Acreditado 4 años · Nivel Avanzado (CNA)';

const CATALOGOS = {
  '2027': { label: 'Nuevas carreras 2027', items: CARRERAS_2027 },
};

const elements = {
  categoria: document.getElementById('selCategoria'),
  vigencia: document.getElementById('inpVigencia'),
  carrera: document.getElementById('selCarrera'),
  carrerasList: document.getElementById('carrerasList'),
  sedesDisponibles: document.getElementById('sedesDisponibles'),
  preview: document.getElementById('previewSection'),
  tarjetaContainer: document.getElementById('tarjetaContainer'),
  notif: document.getElementById('notif'),
  descuento: document.getElementById('selDescuento'),
  cierre: document.getElementById('selCierre'),
  btnWhatsapp: document.getElementById('btnWhatsapp'),
  textoWhatsapp: document.getElementById('txtWhatsapp'),
  botonesCatalogo: {
    2027: document.getElementById('catalog-2027'),
  },
  botonesModalidad: MODALIDADES.map(({ key }) => document.getElementById(`btn-${key}`)),
  botonesCuotas: {
    10: document.getElementById('cq-10'),
    12: document.getElementById('cq-12'),
  },
};

let modSel = null;
let cuotasSel = 12;
let notifTimer = null;

function getCuotasDisponibles() {
  return [10, 12];
}

function actualizarCuotasDisponibles() {
  Object.entries(elements.botonesCuotas).forEach(([valor, boton]) => {
    boton.classList.toggle('active', Number(valor) === cuotasSel);
  });
}

function formatMoney(value) {
  return value == null ? '—' : `$${Math.round(value).toLocaleString('es-CL')}`;
}

// Calendario de "Beneficios válidos hasta" (Flatpickr). null si el CDN no cargó.
let vigenciaPicker = null;

// Date de Flatpickr → "viernes 18 de diciembre" (sin año).
// Flatpickr entrega la fecha en hora local a medianoche, así que no hay corrimiento
// por zona horaria. Devuelve null si no hay fecha.
function formatearVigencia(fecha) {
  if (!(fecha instanceof Date)) return null;
  return fecha
    .toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long' })
    .replace(',', '');
}

function iniciarCalendarioVigencia() {
  const input = elements.vigencia;
  const botonQuitar = document.getElementById('btnVigenciaClear');
  if (!input) return;

  const actualizarBotonQuitar = () => {
    botonQuitar?.classList.toggle('visible', Boolean(input.value));
  };

  if (typeof window.flatpickr !== 'function') {
    input.disabled = true;
    input.placeholder = 'Calendario no disponible';
    return;
  }

  vigenciaPicker = window.flatpickr(input, {
    locale: 'es',
    dateFormat: 'd/m/Y',
    minDate: 'today',
    allowInput: false,
    // Usa el calendario de Flatpickr también en celular (no el selector nativo),
    // para que el formato y el estilo sean iguales en todos lados.
    disableMobile: true,
    onChange: () => {
      actualizarBotonQuitar();
      refrescarSalidas();
    },
  });

  botonQuitar?.addEventListener('click', () => {
    vigenciaPicker.clear(); // dispara onChange
  });
}

function getCatalogoActual() {
  return CATALOGOS[elements.categoria.value] || CATALOGOS['2027'];
}

function getCarrera() {
  const catalogo = getCatalogoActual();
  const texto = (elements.carrera.value || '').trim();

  if (!texto) return null;

  const textoNormalizado = normalizarNombreCarrera(texto);
  return catalogo.items.find((item) => normalizarNombreCarrera(item.n) === textoNormalizado) || null;
}

function resetModalidades() {
  modSel = null;
  elements.botonesModalidad.forEach((btn) => btn.classList.remove('active', 'disabled'));
}

function setCarrerasListVisible(visible) {
  elements.carrerasList.classList.toggle('visible', visible);
}

function seleccionarCarrera(nombre) {
  elements.carrera.value = nombre;
  setCarrerasListVisible(false);
  actualizarModalidades();
}

function fillCarreras() {
  const catalogo = getCatalogoActual();
  const query = normalizarNombreCarrera(elements.carrera.value || '');

  const opciones = catalogo.items.filter((carrera) => {
    if (!query) return true;
    return normalizarNombreCarrera(carrera.n).includes(query);
  });

  elements.carrerasList.innerHTML = '';

  opciones.forEach((carrera) => {
    const option = document.createElement('button');
    option.type = 'button';
    option.className = 'carrera-option';
    option.textContent = carrera.n;
    option.setAttribute('role', 'option');

    if (query && normalizarNombreCarrera(carrera.n) === query) {
      option.classList.add('is-selected');
    }

    option.addEventListener('mousedown', (event) => {
      event.preventDefault();
      seleccionarCarrera(carrera.n);
    });

    elements.carrerasList.appendChild(option);
  });

  if (opciones.length === 0) {
    elements.carrera.setAttribute('placeholder', 'Sin resultados');
  } else {
    elements.carrera.setAttribute('placeholder', 'Busca o selecciona una carrera...');
  }

  if (query || opciones.length > 0) {
    setCarrerasListVisible(true);
  }
}

function actualizarCatalogo() {
  const catalogoActual = getCatalogoActual();
  Object.entries(elements.botonesCatalogo).forEach(([valor, boton]) => {
    boton.classList.toggle('active', valor === elements.categoria.value);
  });
  fillCarreras();
  resetModalidades();
  actualizarSedesDisponibles();
  actualizarCuotasDisponibles();
  elements.preview.classList.remove('visible');
  elements.tarjetaContainer.innerHTML = '';
  ocultarTextoWhatsapp();
}

function seleccionarCatalogo(catalogo) {
  elements.categoria.value = catalogo;
  actualizarCatalogo();
}

function actualizarModalidades() {
  resetModalidades();
  elements.preview.classList.remove('visible');
  ocultarTextoWhatsapp();
  const carrera = getCarrera();
  if (!carrera) {
    actualizarSedesDisponibles();
    return;
  }
  elements.botonesModalidad.forEach((boton) => {
    const key = boton.id.replace('btn-', '');
    if (carrera.modalidades[key] == null) {
      boton.classList.add('disabled');
    }
  });
  actualizarSedesDisponibles();
}

function actualizarSedesDisponibles() {
  elements.sedesDisponibles.innerHTML = renderSedesDisponibles(getCarrera(), modSel);
}

function seleccionarModalidad(key) {
  const carrera = getCarrera();
  if (!carrera || !MODALIDADES.some((m) => m.key === key)) return;
  if (carrera.modalidades[key] == null) return;

  modSel = key;
  elements.botonesModalidad.forEach((boton) => {
    boton.classList.toggle('active', boton.id === `btn-${key}`);
  });
  actualizarSedesDisponibles();
  refrescarSalidas();
}

function seleccionarCuotas(cuotas) {
  const cuotasDisponibles = getCuotasDisponibles();
  if (!cuotasDisponibles.includes(cuotas)) return;

  cuotasSel = cuotas;
  Object.entries(elements.botonesCuotas).forEach(([valor, boton]) => {
    boton.classList.toggle('active', Number(valor) === cuotas);
  });
  refrescarSalidas();
}

// Cálculos comunes de la tarjeta y del texto de WhatsApp.
// Devuelve { error } si falta la carrera o la modalidad.
function calcularCotizacion() {
  const carrera = getCarrera();
  if (!carrera) return { error: '⚠️ Selecciona una carrera' };
  if (!modSel) return { error: '⚠️ Selecciona una modalidad' };

  const arancelBase = carrera.modalidades[modSel];
  const descuentoPct = Number(elements.descuento?.value || 0);
  const arancelFinal = Math.round(arancelBase * (1 - descuentoPct / 100));
  const cuotasAlt = cuotasSel === 12 ? 10 : 12;
  const clave = normalizarNombreCarrera(carrera.n);
  const info = INFO_CARRERAS[clave];
  const tipoCarrera = info?.duracion === '4 años' ? 'Carrera profesional' : 'Carrera técnica';

  return {
    carrera,
    arancelBase,
    descuentoPct,
    arancelFinal,
    mensual: Math.round(arancelFinal / cuotasSel),
    cuotasAlt,
    mensualAlt: Math.round(arancelFinal / cuotasAlt),
    mensual12: Math.round(arancelFinal / 12),
    mensual10: Math.round(arancelFinal / 10),
    ahorroPrimerAnio: (arancelBase - arancelFinal) + MATRICULA_REFERENCIAL,
    // "Carrera profesional · 4 años" (null si la carrera no tiene duración informada)
    tipoDuracion: info ? `${tipoCarrera} · ${info.duracion}` : null,
    salidaIntermedia: SALIDAS_INTERMEDIAS[clave] || null,
    // Nunca ambas líneas a la vez: si hay salida intermedia, no se muestra continuidad.
    continuidad: SALIDAS_INTERMEDIAS[clave] ? null : (CONTINUIDADES[clave] || null),
    vigencia: formatearVigencia(vigenciaPicker?.selectedDates[0]),
    modalidad: MODALIDADES.find((item) => item.key === modSel)?.label || modSel,
  };
}

const PALABRAS_MINUSCULA = new Set(['a', 'al', 'con', 'de', 'del', 'e', 'el', 'en', 'la', 'las', 'los', 'para', 'por', 'y']);

// "TÉCNICO EN RRHH" → "Técnico en RRHH": conectores en minúscula, siglas sin vocales intactas.
function formatoTitulo(nombre) {
  return nombre
    .split(' ')
    .map((palabra, i) => {
      const minuscula = palabra.toLocaleLowerCase('es');
      if (i > 0 && PALABRAS_MINUSCULA.has(minuscula)) return minuscula;
      if (!/[AEIOUÁÉÍÓÚ]/i.test(palabra)) return palabra;
      return minuscula.replace(/\p{L}/u, (letra) => letra.toLocaleUpperCase('es'));
    })
    .join(' ');
}

function armarTextoWhatsapp(c) {
  const primeraCuota = FECHA_PRIMERA_CUOTA.replace(/ de \d{4}$/, '');
  const cierre = elements.cierre?.value || '';
  const ubicaciones = c.modalidad === 'Online'
    ? []
    : obtenerUbicacionesDisponibles(c.carrera, modSel);

  const lineas = [
    `📋 *Aranceles 2027 · ${formatoTitulo(c.carrera.n)}*`,
    [c.modalidad, c.tipoDuracion].filter(Boolean).join(' · '),
  ];
  if (ubicaciones.length) lineas.push(`📍 *${ubicaciones.join(', ')}*`);
  if (c.salidaIntermedia) lineas.push(`🎓 *Salida intermedia:* ${c.salidaIntermedia} a los 2 años`);
  if (c.continuidad) lineas.push(`⏩ *Continuidad:* ${c.continuidad}`);
  lineas.push(
    '',
    `💰 *Arancel anual:* ~${formatMoney(c.arancelBase)}~ → *${formatMoney(c.arancelFinal)}*`,
    `(${c.descuentoPct}% de beca por la duración formal de la carrera)`,
    `🎓 *Matrícula 2027:* ~${formatMoney(MATRICULA_REFERENCIAL)}~ *$0* (solo primer año)`,
    '',
    `💳 12 cuotas de *${formatMoney(c.mensual12)}* o 10 cuotas de *${formatMoney(c.mensual10)}*`,
    `📅 *Primera cuota:* ${primeraCuota} · *Clases:* ${FECHA_INICIO_CLASES}`,
  );
  if (c.vigencia) lineas.push('', `⏳ *Beneficios válidos hasta el ${c.vigencia}*`);
  if (cierre) lineas.push('', cierre);
  return lineas.join('\n');
}

function actualizarTextoWhatsapp() {
  const c = calcularCotizacion();
  if (c.error) {
    ocultarTextoWhatsapp();
    return null;
  }
  const texto = armarTextoWhatsapp(c);
  elements.textoWhatsapp.value = texto;
  elements.textoWhatsapp.classList.add('visible');
  return texto;
}

function ocultarTextoWhatsapp() {
  elements.textoWhatsapp.value = '';
  elements.textoWhatsapp.classList.remove('visible');
}

async function copiarWhatsapp() {
  const c = calcularCotizacion();
  if (c.error) return mostrarNotif(c.error);

  const texto = actualizarTextoWhatsapp();
  try {
    await navigator.clipboard.writeText(texto);
  } catch {
    // Respaldo si el navegador bloquea la API del portapapeles.
    elements.textoWhatsapp.select();
    if (!document.execCommand('copy')) {
      return mostrarNotif('⚠️ No se pudo copiar: selecciona el texto y cópialo a mano');
    }
  }
  mostrarNotif('✅ Copiado, pégalo en WhatsApp');
}

// Mantiene al día la tarjeta y el texto si ya están a la vista.
function refrescarSalidas() {
  if (elements.preview.classList.contains('visible')) generarTarjeta(false);
  if (elements.textoWhatsapp.classList.contains('visible')) actualizarTextoWhatsapp();
}

function generarTarjeta(desplazar = true) {
  const c = calcularCotizacion();
  if (c.error) return mostrarNotif(c.error);

  const {
    carrera, arancelBase, descuentoPct, arancelFinal, mensual,
    cuotasAlt, mensualAlt, ahorroPrimerAnio, tipoDuracion, salidaIntermedia, continuidad, vigencia, modalidad,
  } = c;

  const metaHtml = tipoDuracion
    ? `<div class="t-course-meta">${tipoDuracion}</div>`
    : '';
  const salidaHtml = salidaIntermedia
    ? `<div class="t-course-exit">🎓 Salida intermedia: ${salidaIntermedia} a los 2 años</div>`
    : '';
  const continuidadHtml = continuidad
    ? `<div class="t-course-exit">⏩ Continuidad: ${continuidad}</div>`
    : '';
  const vigenciaHtml = vigencia
    ? `<div class="quote-deadline">⏳ Beneficios válidos hasta el ${vigencia}</div>`
    : '';
  const sedesHtml = modSel === 'online'
    ? ''
    : `<span class="t-course-locations">${renderSedesDisponibles(carrera, modSel)}</span>`;

  const ahorroArancel = arancelBase - arancelFinal;
  const mensualidadBase = Math.round(arancelBase / cuotasSel);
  const mensualidadBeneficio = Math.round(arancelFinal / cuotasSel);
  elements.tarjetaContainer.innerHTML = `
    <div class="tarjeta">
      <div class="t-header-banner">
        <img src="img/header-admision.png" alt="Banner de admisión IPSS">
      </div>
      <div class="t-coursebar">
        <span class="t-course-name">${carrera.n}</span>
        <div class="quote-tags">
          <span class="quote-tag">${modalidad}</span>
          ${sedesHtml}
        </div>
        ${metaHtml}
        ${salidaHtml}
        ${continuidadHtml}
      </div>
      <div class="t-body">
        <div class="quote-monthly">
          <span class="quote-label">Mensualidad</span>
          <strong>${formatMoney(mensual)}</strong>
          <span class="quote-installments">en ${cuotasSel} cuotas</span>
          <span class="quote-alt">o ${formatMoney(mensualAlt)} en ${cuotasAlt} cuotas</span>
        </div>
        <div class="quote-prices">
          <div class="quote-price">
            <span class="quote-price-label">Arancel anual 2027</span>
            <s class="quote-price-old quote-price-old-full">${formatMoney(arancelBase)}</s>
            <strong>${formatMoney(arancelFinal)}</strong>
          </div>
          <div class="quote-price">
            <span class="quote-price-label">Matrícula 2027</span>
            <s class="quote-price-old quote-price-old-full">${formatMoney(MATRICULA_REFERENCIAL)}</s>
            <strong class="quote-price-free">$0</strong>
            <span class="quote-price-note">Solo primer año</span>
          </div>
        </div>
        <div class="quote-savings">
          <strong class="quote-savings-title">Beca ${descuentoPct}% por la duración formal de la carrera</strong>
          <span class="quote-savings-amount">Ahorro total del primer año: <b>${formatMoney(ahorroPrimerAnio)}</b></span>
        </div>
        ${vigenciaHtml}
        <div class="quote-footer">${ACREDITACION}</div>
      </div>
    </div>
    <div class="tarjeta-comparativa" aria-label="Comparación de aranceles">
      <div class="comparativa-header">
        <span>Comparativa 2027</span>
        <strong>Ahorro ${formatMoney(ahorroArancel)}</strong>
      </div>
      <div class="comparativa-valores">
        <div>
          <span>Sin beneficios</span>
          <strong>${formatMoney(arancelBase)}</strong>
          <small>${formatMoney(mensualidadBase)}<b> / mes (${cuotasSel} cuotas)</b></small>
        </div>
        <div class="comparativa-beneficios">
          <span>Con beneficios</span>
          <strong>${formatMoney(arancelFinal)}</strong>
          <small>${formatMoney(mensualidadBeneficio)}<b> / mes (${cuotasSel} cuotas)</b></small>
        </div>
      </div>
    </div>`;

  elements.preview.classList.add('visible');
  if (desplazar) elements.preview.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function mostrarCaptura() {
  mostrarNotif('📸 Windows: Win+Shift+S → selecciona la tarjeta | Mac: Cmd+Shift+4');
}

function mostrarNotif(text) {
  clearTimeout(notifTimer);
  elements.notif.textContent = text;
  elements.notif.style.display = 'block';
  notifTimer = setTimeout(() => {
    elements.notif.style.display = 'none';
  }, 4000);
}

function init() {
  fillCarreras();
  setCarrerasListVisible(false);
  actualizarCuotasDisponibles();

  elements.categoria.addEventListener('change', actualizarCatalogo);
  Object.entries(elements.botonesCatalogo).forEach(([catalogo, boton]) => {
    boton.addEventListener('click', () => seleccionarCatalogo(catalogo));
  });
  elements.carrera.addEventListener('input', fillCarreras);
  elements.carrera.addEventListener('focus', () => {
    fillCarreras();
    setCarrerasListVisible(true);
  });
  elements.carrera.addEventListener('click', () => {
    fillCarreras();
    setCarrerasListVisible(true);
  });
  elements.carrera.addEventListener('change', () => {
    const carrera = getCarrera();
    if (!carrera) {
      mostrarNotif('⚠️ No se encontró una carrera coincidente');
      setCarrerasListVisible(false);
      actualizarModalidades();
      return;
    }
    setCarrerasListVisible(false);
    actualizarModalidades();
  });

  document.addEventListener('click', (event) => {
    const target = event.target;
    const inputWrap = elements.carrera.closest('.career-search-wrap');
    if (!inputWrap || !inputWrap.contains(target)) {
      setCarrerasListVisible(false);
    }
  });

  elements.botonesModalidad.forEach((boton) => {
    boton.addEventListener('click', () => seleccionarModalidad(boton.id.replace('btn-', '')));
  });
  elements.botonesCuotas[10].addEventListener('click', () => seleccionarCuotas(10));
  elements.botonesCuotas[12].addEventListener('click', () => seleccionarCuotas(12));
  if (elements.descuento) {
    elements.descuento.addEventListener('change', () => {
      const value = Number(elements.descuento.value || 0);
      mostrarNotif(`💸 Descuento activo: ${value}%`);
      refrescarSalidas();
    });
  }
  iniciarCalendarioVigencia();
  if (elements.cierre) {
    elements.cierre.addEventListener('change', refrescarSalidas);
  }
  elements.btnWhatsapp.addEventListener('click', copiarWhatsapp);
  elements.notif.addEventListener('click', () => {
    clearTimeout(notifTimer);
    elements.notif.style.display = 'none';
  });
  document.querySelector('.btn-gen').addEventListener('click', generarTarjeta);
}

init();

// ============================================================
// DATOS DEL SITIO (fuente: https://cyteclaplata.com.ar)
// Separar contenido de presentación permite editar textos sin
// tocar componentes. En producción podría venir de un CMS/API.
// ============================================================
//Datos de contacto
export const WHATSAPP_TURNOS_LA_PLATA = 'https://api.whatsapp.com/send?phone=5492216139002';
export const WHATSAPP_TURNOS_VARELA = 'https://api.whatsapp.com/send?phone=5491153388292';
export const WHATSAPP_CONSULTAS_LAPLATA = 'https://api.whatsapp.com/send?phone=5492216151566';
export const PORTAL_WEB = "https://pacientes.cytec.ar/login"
export const EMAIL_CONTACTO = 'info@cytec.com.ar'

//Tipos de ECOGRAFIAS
export const DOPPLER = {titulo: 'Doppler:', subtipos:[
      'Doppler color cardíaco.', 'Doppler color carotídeo.','Doppler color periférico arterial y venoso.','Doppler color transesofágico.',
      'Doppler color en la evaluación de la circulación de la mano (art./ven.).', 'Doppler color en la evaluación de la circulación del pie (art./ven.).',
      'Doppler color en la evaluación de tumores de mama.', 'Doppler color ginecológico endovaginal (descarte de C.A. ovárico, etc.).', 'Doppler color obstétrico endovaginal.',
      'Doppler color prostático endorrectal.', 'Doppler color en la evaluación de procesos musculoesqueléticos.', 'Doppler color peneano.'
    ]};
export const GENERAL ={ titulo: 'General:', subtipos:[
      'Completa de Abdomen.', 'Hepática Biliar.', 'Renal Bilateral.',
      'Pancreática.', 'Vesical Prostática.', 'Testicular Tocoginecológica.',
      'De Tiroides.', 'Mamaria Bilateral.'
      ]};
export const ESPECIALES = {titulo: 'Especiales:', subtipos:[
        'Ecocardiagrafía bidimensional.', 'Ultrasonido transvaginal o endovaginal.', 'Ultrasonido transrectal.', 'Tendón de Aquiles.', 
        'Tendón patelar.', 'Cerebral.', 'Caderas.','Glándulas Submaxilares.',
        'De Pene y testículos.', 'De Músculos.', '4D - 5D fetal'
      ]};



// Menú multinivel: un ítem con "hijos" se muestra como dropdown
export const menu = [
  { texto: 'Home', href: '/' },
  { texto: 'Nosotros', hijos: [
      { texto: 'Qué hacemos', href: '/#que-hacemos' },
      { texto: 'Staff', href: '/#staff' },
      {texto: 'Nuestra calidad', href: '/#calidad' },
      { texto: 'Convenios y Formacion', href: '/#formacion' },
      { texto: 'PACS', href: '/#pacs' },
      { texto: 'Contacto', href: '/#contacto' } 
    ] 
  },
  { texto: 'Servicios', hijos: [
      { texto: 'PET CT Multislice', href: '/servicios/pet-ct-multislice' }, 
      { texto: 'Tomografía', href: '/servicios/tomografia' },
      { texto: 'Resonancia Magnética', href: '/servicios/resonancia-magnetica' },
      { texto: 'Radiología Digital', href: '/servicios/radiologia-digital' },
      { texto: 'Medicina Nuclear', href: '/servicios/medicina-nuclear' },
      { texto: 'Mamografía Digital', href: '/servicios/mamografia-digital' },
      { texto: 'Espirometria Computada', href: '/servicios/espirometria-computada' },
      { texto: 'Ecografía', href: '/servicios/ecografia' },
      { texto: 'Densitometría Ósea', href: '/servicios/densitometria-osea' } 
    ] 
  },
  { texto: 'Cytec Bebé', href: '/bebe' },
  { texto: 'Deportes', href: '/deportes' },
  { texto: 'Novedades', href: '/novedades' },
  { texto: 'Coberturas', href: '/coberturas' }
];

// Slides del carrusel. "imagen" apunta a /static/img (reemplazar por fotos reales del equipamiento)
export const slides = [
  { titulo: 'Diagnóstico por imágenes de alta complejidad', texto: 'Tecnología de avanzada al servicio de tu salud.', imagen: '/img/diagnostico.jpg', color: '#0a7fb5' },
  { titulo: 'PET CT Multislice y PET CT + RM', texto: 'Estudios de cuerpo entero con equipamiento de última generación.', imagen: '/img/pet.jpg', color: '#075f87' },
  { titulo: 'Cytec Bebé', texto: 'Espacios amables y respetuosos para nuestros héroes del futuro.', imagen: '/img/bebe.jpg', color: '#0d93a8' }
];

//Seccion VALORES INSTITUCIONALES
export const valores = [
  { icono: 'responsabilidad', titulo: 'Responsabilidad', texto: 'Contamos con equipos profesionales comprometidos.' },
  { icono: 'formacion', titulo: 'Formación', texto: 'Creemos en la formación científica permanente.' },
  { icono: 'tecnologia', titulo: 'Tecnología', texto: 'Contamos con tecnología de avanzada.' },
  { icono: 'atencion', titulo: 'Atención', texto: 'Nos caracteriza la calidad de atención de nuestro personal.' }
];

//Seccion SERVICIOS
export const servicios = [
  'Espirometría computada', 'PET CT Multislice y PET CT+RM', 'Resonancia magnética', 'Tomografía',
  'Mamografía digital', 'Ecografía', 'Medicina nuclear', 'Radiología digital', 'Densitometría ósea digital'
];

//Seccion TESTIMONIOS
export const testimonios = [
  { autor: 'Mirta del Carmen Lopez', texto: 'El lugar es muy agradable. Todos muy respetuosos. Me gustó mucho.' },
  { autor: 'Sonia Varela', texto: 'Excelente atención desde que entré. Me hicieron un PET CT de cuerpo entero y me sentí muy bien.' },
  { autor: 'Pablo Tejero', texto: 'Excelente atención y amabilidad de sus empleados.' }
];

//Seccion NOVEDADES - Si se modifica afecta a src/routes/novedades/+page.svelte y src/lib/componentes/novedades.svelte
export const novedades = [
  {
    slug: 'heroes-cytec-pediatria',
    fecha: '30 May',
    categoria: 'Institucional',
    titulo: 'Héroes Cytec: Espacios amables para los más chicos',
    resumen: 'Madres y padres confían en CYTEC para el diagnóstico de sus hijos. Diseñamos espacios amables, cálidos y adaptados a la atención pediátrica.',
    imagen: '/img/heroes.png',
    cuerpo: [
      'En CYTEC entendemos que la realización de un estudio médico en la infancia puede ser un momento de inquietud tanto para los niños como para sus familias. Por esta razón, creamos el programa Héroes CYTEC.',
      'A través de salas ambientadas, personal especialmente capacitado en pedagogía y contención neonatal y pediátrica, y equipamiento de baja dosis de radiación ionizante, garantizamos una experiencia respetuosa y de máximo confort.',
      'Invitamos a los padres a ingresar a las salas y acompañar a sus hijos durante los exámenes de radiología, ecografía y resonancia silenciosa, haciendo de la salud un camino seguro y sin temores.'
    ]
  },
  {
    slug: 'feliz-dia-del-trabajador-salud',
    fecha: '01 May',
    categoria: 'Comunidad',
    titulo: '¡Feliz día a nuestro staff de profesionales!',
    resumen: 'Saludamos a toda nuestra comunidad y agradecemos a nuestro staff médico, técnico y administrativo por su dedicación permanente.',
    imagen: '/img/trabajador.png',
    cuerpo: [
      'En este día especial, desde la Dirección de CYTEC queremos expresar nuestro más sincero agradecimiento a cada una de las personas que integran nuestra institución: médicos especialistas, licenciados en bioimágenes, enfermeros, personal administrativo y de maestranza.',
      'Su incansable labor diaria, calidez humana y compromiso constante con la excelencia científica y la norma de calidad ISO 9001:2015 son el auténtico motor que nos posiciona como referentes en la región de La Plata.',
      'Reafirmamos nuestro compromiso de seguir creciendo, incorporando innovación y fomentando la docencia y formación continua de nuestros equipos.'
    ]
  },
  {
    slug: 'encuentro-dos-campeones-deporte',
    fecha: '30 Abr',
    categoria: 'Deporte & Salud',
    titulo: 'El encuentro de dos campeones: Diagnóstico en deportistas',
    resumen: 'Compartimos el encuentro con atletas y deportistas de alto rendimiento que eligen a CYTEC para el seguimiento de sus lesiones.',
    imagen: '/img/campeones.png',
    cuerpo: [
      'La medicina del deporte y el diagnóstico por imágenes de alta resolución son aliados fundamentales para el rendimiento y la pronta recuperación de los deportistas de élite.',
      'Recibimos en nuestra sede de Calle 8 a destacados deportistas de la región para la realización de resonancias articulares de alto campo y ecografías musculoesqueléticas dinámicas.',
      'La precisión en el diagnóstico de desgarros musculares, lesiones de ligamentos cruzados y meniscopatías permite a los cuerpos médicos de los clubes diseñar programas de rehabilitación personalizados con tiempos exactos de retorno a la competencia.'
    ]
  },
  {
    slug: 'atencion-por-pami',
    fecha: '14 Feb',
    categoria: 'Convenios',
    titulo: 'Atendemos por PAMI',
    resumen: '👉🏼 𝐒𝐢 𝐬𝐨𝐬 𝐣𝐮𝐛𝐢𝐥𝐚𝐝𝐨/𝐚 𝐨 𝐩𝐞𝐧𝐬𝐢𝐨𝐧𝐚𝐝𝐨/𝐚, 𝐩𝐨𝐝é𝐬 𝐯𝐞𝐧𝐢𝐫 𝐚 CYTEC!! 😊',
    imagen: '/img/pami.png',
    cuerpo: [
      '𝐂𝐨𝐛𝐞𝐫𝐭𝐮𝐫𝐚 𝐝𝐞𝐥 𝟏𝟎𝟎% 𝐞𝐧:⁣',
      '✔️ Resonancias Magnéticas.',
      '⁣✔️ Tomografías.⁣',
      '✔️ PET – CT Multislice.',
      'Comunicarte con nosotros, podés sacar turno por WhatsApp, La Plata 📲 54 9 (221) 613-9002⁣⁣⁣, Florencio Varela 📲＋54 9 (11) 5338-8292.⁣',
      'Además atendemos a través de otras obras sociales, ingresa a 🌐 𝗵𝘁𝘁𝗽𝘀://𝗰𝘆𝘁𝗲𝗰𝗹𝗮𝗽𝗹𝗮𝘁𝗮.𝗰𝗼𝗺.𝗮𝗿/ y en el área de cobertura médica enterate todas las disponibles.⁣'
    ]
  },
  {
    slug: 'prevencion-cancer-de-mama',
    fecha: '20 Oct ',
    categoria: 'Prevención',
    titulo: 'NO DEJES DE LADO TU SALUD',
    resumen: 'El diagnóstico precoz es la clave para vencer al cáncer de mama.⁣ 👉Ya te hiciste tu chequeo anual?⁣',
    imagen: '/img/mamas.png',
    cuerpo: [
      'En Cytec podes realizarte todos!⁣','💟 Mamografía.',
      '💟 Ecografía.⁣',
      '💟 RX.⁣',
      '💟 Laboratorio.⁣',
      '💟 Densitometría',
      'Los estudios a realizar dependerán de lo indicado por el médico a cada paciente. Solicitá un turno por Whatsapp 👉 ＋54 9 221 613-9002',
      'Cytec Diagnóstico por Imágenes de alta complejidad 📍 Calle 8 n° 607 entre 44 y 45, La Plata, Buenos Aires.⁣',
      '⏰ Lunes a Viernes: 8:00 a 20:00 hs.',
      'Teléfono: (0221) 421-1067 425-7412⁣'
    ]
  },
  {
    slug: 'lucha-cancer-de-mama',
    fecha: '19 Oct',
    categoria: 'Prevención',
    titulo: 'Día internacional de la lucha contra el cáncer de mama',
    resumen: '19 de octubre día internacional de la lucha contra el cáncer de mama.',
    imagen: '/img/lucha.png',
    cuerpo: [
      'El día 19 de octubre se celebra mundialmente el día internacional de la lucha contra el cáncer de mama con el objetivo de crear conciencia y promover que cada vez más mujeres accedan a controles, diagnósticos y tratamientos oportunos y efectivos.⁣',
      'Cuidate! Solicitá un turno por Whatsapp 👉 ＋54 9 221 613-9002',
      'Cytec Diagnóstico por Imágenes de alta complejidad',
      '📍 Calle 8 n° 607 entre 44 y 45, La Plata, Buenos Aires.',
      '⏰ Lunes a Viernes: 8:00 a 20:00 hs.',
      'Teléfono: (0221) 421-1067 425-7412'
    ]
  }
];

//Seccion SEDES
export const sedes = [
  { nombre: 'La Plata', direccion: 'Calle 8 nº 607 e/ 44 y 45', telefonos: '+54 221 425-7412 | 421-1067', wsp:'+54 9 221 613-9002',
    whatsapp: 'https://api.whatsapp.com/send?phone=5492216139002', horario: 'Lunes a Viernes: 8:00 a 20:00 hs. Sábados: 8:00 a 12:00 hs.', mapa: 'https://www.google.com/maps/search/?api=1&query=CYTEC+La+Plata+Calle+8+607', },
  { nombre: 'Florencio Varela', direccion: 'Bartolomé Mitre Nº 40', telefonos: '(011) 4237-5458 | 4355-2957 | 4355-4833', wsp:'+54 9 11 5338-8292',
    whatsapp: 'https://api.whatsapp.com/send?phone=5491153388292', horario: 'Lunes a Viernes: 9:00 a 15:00 hs.', mapa: 'https://www.google.com/maps/search/?api=1&query=CYTEC+Bartolomé+Mitre+40+Florencio+Varela' }
];

//Seccion NOSOTROS - DATA
export const queHacemosData = {
	titulo: "Quienes somos",
	subtitulo: "Centro de Diagnóstico por Imágenes de Alta Complejidad",
	descripcion: [
		"Somos un grupo profesional, técnico y administrativo capacitado para la atención y contención del paciente.",
		"Nuestro staff médico integra un equipo multidisciplinario en diagnóstico por imágenes y medicina nuclear con permanente actualización científica, lo que permite la interpretación de imágenes médicas de los sistemas integrados entre sí para obtener diagnósticos de máxima precisión.",
		"De esta manera, los médicos derivadores con quienes trabajamos en conjunto, indicarán un tratamiento correcto para cada paciente.",
    "La responsabilidad y la calidad de la atención son los valores fundamentales de nuestra institución."
	],
	pilares: [
		{
			id: "calidad",
			titulo: "Gestión de Calidad ISO 9001:2015",
			detalle: "Sistema certificado para garantizar la satisfacción del paciente y la mejora continua en todos los procesos."
		},
		{
			id: "tecnologia",
			titulo: "Tecnología de Vanguardia",
			detalle: "Segundo centro en el país equipado con dos equipos PET CT dedicados a diagnósticos oncológicos."
		},
		{
			id: "docencia",
			titulo: "Residencias Médicas y Convenios",
			detalle: "Convenio con la Sociedad Argentina de Radiología (S.A.R.), UBA y Fundación Centro Diagnóstico Nuclear para formación de especialistas."
		}
	],
	cta: {
		texto: "Conocé nuestros servicios",
		enlace: "#servicios"
	}
};
//Seccion STAFF - DATA
export const staffData = {
  titulo: "Nuestro Staff",
  subtitulo: "Equipo médico multidisciplinario de excelencia y permanente actualización científica",
  direccion: [
    { cargo: "Director", nombre: "Dr. Carlos De Pierris" },
    { cargo: "Subdirector", nombre: "Dr. Francisco De Pierris" }
  ],
  departamentos: [
    {
      area: "PET-CT + RM",
      profesionales: ["Dr. Gabriel Bruno", "Dr. Christian González", "Dr. Victor Mártire"]
    },
    {
      area: "RMN (Resonancia Magnética)",
      profesionales: [
        "Dr. Agustín Marrero",
        "Dr. Leandro Mazza",
        "Dr. Nicolás Cédola",
        "Dr. Enrique Mc Guire",
        "Dr. Simon Mendoza",
        "Dra. Florencia Polichella",
        "Dra. Florencia Neville",
      ]
    },
    {
      area: "TAC (Tomografía Computada)",
      profesionales: [
        "Dr. Agustín Marrero",
        "Dr. Leandro Mazza",
        "Dr. Nicolás Cédola",
        "Dra. Florencia Polichella",
      ]
    },
    {
      area: "Medicina Nuclear",
      profesionales: ["Dr. Lucio Oscar Cendoya", "Dr. Victor Mártire"]
    },
    {
      area: "Ecografía y Radiología Digital (ECO / RX)",
      profesionales: [
        "Dr. Luciano Melita",
        "Dr. Agustín Marrero",
        "Dr. Leandro Mazza",
        "Dr. Nicolás Cédola",
        "Dr. Simon Mendoza",
        "Dra. Laura Martínez",
        "Dra. Laura Ivankovic",
        "Dra. Ana Pievani",
        "Dra. Victoria Mártire",
        "Dra. Florencia Polichella",
        "Dra. Silvia Ortiz"
      ]
    },
    {
      area: "Cardiología",
      profesionales: ["Dr. Víctor Mártire"]
    },
    {
      area: "Clínica Médica",
      profesionales: ["Dr. Fernando Guenaga"]
    },
    {
      area: "Especialista en Neurología en RM y TAC",
      profesionales: ["Dr. Enrique Mc Guire"]
    }
  ]
};
//Seccion CALIDAD - DATA
export const calidadData = {
  titulo: 'Nuestra Calidad',
  subtitulo: 'Sistema de Gestión de la Calidad según lineamientos de la Norma ISO 9001:2015',
  // 📸 Imagen institucional de Calidad y Certificación
  imagen: {
    src: '/img/calidad-iso.jpg', // Podés usar una imagen de static/img/ (ej. /img/heroes.png o el logo de IRAM/ISO)
    alt: 'Certificación de Calidad Internacional ISO 9001:2015 en CYTEC'
  },
  declaracion: [
    'Con el propósito de dar satisfacción a sus pacientes y médicos derivadores, desde la recepción previa a la práctica hasta la medición final de la conformidad, CYTEC S.A. mantiene un Sistema de Gestión de la Calidad según lineamientos de la norma ISO 9001:2015.',
    'Esta política es entendida, implantada y mantenida en todos los niveles de la organización, contando con el total compromiso y apoyo de la Dirección.'
  ],
  certificacion: {
    norma: 'ISO 9001:2015',
    organismo: 'Sistema de Gestión Certificado',
    // 📄 Enlaces directos a los PDFs de certificación para abrir en nueva pestaña (sin descarga forzada)
    sedes: [
      {
        nombre: 'Sede Central La Plata',
        pdf: '/pdf/certificado-iso-central.pdf'
      },
      {
        nombre: 'Anexo Florencio Varela',
        pdf: '/pdf/certificado-iso-varela.pdf'
      }
    ]
  },
  politicas: [
    {
      titulo: 'Satisfacción y Requisitos',
      descripcion: 'Prioridad absoluta en dar cumplimiento estricto a las expectativas y necesidades de los pacientes.'
    },
    {
      titulo: 'Marco Regulatorio',
      descripcion: 'Ajuste continuo a las normativas sanitarias y regulaciones legales vigentes.'
    },
    {
      titulo: 'Capacitación Permanente',
      descripcion: 'Actualización y entrenamiento continuo del personal médico, técnico y administrativo.'
    },
    {
      titulo: 'Tecnología e Innovación',
      descripcion: 'Incorporación permanente de tecnología avanzada. Segundo centro en el país con dos equipos PET CT dedicados a oncología.'
    },
    {
      titulo: 'Control y Eficiencia',
      descripcion: 'Identificación temprana y eliminación de errores, reduciendo no conformidades y tiempos de respuesta.'
    },
    {
      titulo: 'Mejora Continua',
      descripcion: 'Recepción activa de sugerencias de pacientes y médicos para la optimización de procesos y servicios.'
    }
  ]
};
//Seccion FORMACION - DATA
export const formacionData = {
  titulo: 'Docencia e Investigación',
  subtitulo: 'Compromiso con la formación médica continua y la excelencia académica',
  bloques: [
    {
      id: 'residencias',
      badge: 'Formación Médica',
      titulo: 'Residencias Médicas',
      cuerpo: 'Ciencia y Tecnología en Imágenes (CYTEC) suscribió en el año 2000 un convenio de enseñanza con la Sociedad Argentina de Radiología (S.A.R.) y la Universidad de Buenos Aires (U.B.A.), por el cual está reconocido por el Ministerio de Salud Pública y Medio Ambiente con Resolución Nº 2631, Art. 21, Ley Nº 17132 para la formación de médicos residentes en el área de diagnóstico por imágenes.',
      datosClave: [
        { etiqueta: 'Título obtenido', valor: 'Especialista en Diagnóstico por Imágenes' },
        { etiqueta: 'Duración', valor: '4 años' }
      ]
    },
    {
      id: 'convenios',
      badge: 'Alianza Estratégica',
      titulo: 'Convenio Centro Diagnóstico Nuclear',
      cuerpo: 'CYTEC mantiene un convenio de reciprocidad con la Fundación Centro Diagnóstico Nuclear para la formación de recursos humanos altamente especializados en el campo del diagnóstico y tratamiento, como así también para el desarrollo de la ciencia y el impulso de aplicaciones avanzadas en Medicina Nuclear, Diagnóstico por Imágenes y disciplinas afines.',
      datosClave: [
        { etiqueta: 'Áreas de trabajo', valor: 'Medicina Nuclear y Teranóstica' },
        { etiqueta: 'Propósito', valor: 'Desarrollo científico e innovación' }
      ]
    }
  ]
};
//Seccion PACS - DATA
export const pacsData = {
  titulo: 'Sistema PACS',
  subtitulo: 'Picture Archiving and Communication System — Archivo y visualización digital de estudios médicos',
  introduccion: 'CYTEC cuenta con una moderna plataforma digital PACS que permite a pacientes y profesionales médicos acceder a las imágenes diagnósticas e informes de manera remota, ágil y segura desde cualquier dispositivo.',
  caracteristicas: [
    {
      titulo: 'Disponibilidad 24/7',
      descripcion: 'Acceso inmediato a los estudios médicos digitalizados en cualquier momento y desde cualquier lugar.'
    },
    {
      titulo: 'Formato DICOM Estándar',
      descripcion: 'Visualización de imágenes diagnósticas en máxima resolución y calidad para evaluación médica especializada.'
    },
    {
      titulo: 'Seguridad y Privacidad',
      descripcion: 'Entorno protegido para resguardar la confidencialidad de los historiales e informes de cada paciente.'
    }
  ],
  acceso: {
    mensaje: 'Ingrese al Portal Web para visualizar y descargar sus estudios médicos:',
    url: PORTAL_WEB,
    textoBoton: 'Acceder al Portal PACS'
  }
};
//Seccion SERVICIO - DATA
export const serviciosDetalle = {
  'pet-ct-multislice': {
    slug: 'pet-ct-multislice',
    titulo: 'PET-CT Multislice',
    subtitulo: 'Tomografía por Emisión de Positrones fusionada con Tomografía Computada Multicorte',
    // 📸 Propiedad de imagen del equipamiento
    equipoImagen: {
      src: '/img/pet.jpg',
      alt: 'Sistema PET-CT Multislice de Cuerpo Entero en Sede Central',
      modelo: 'Sistema Híbrido PET-CT Multislice de Alta Complejidad',
      descripcion: 'Doble sistema de detección molecular y tomografía computada de alta sensibilidad oncológica. Permite exploraciones integrales de cuerpo entero con tiempos reducidos y óptima administración del trazador.'
    },
    descripcion: [
      'El PET-CT es uno de los métodos diagnósticos más avanzados de la medicina moderna. Integra en una única exploración la información metabólica y biológica molecular que aporta el PET con el detalle anatómico milimétrico que brinda la tomografía multicorte de alta resolución.',
      'Esta correlación anatomofuncional permite evaluar la actividad biológica de los tejidos antes de que se produzcan alteraciones morfológicas estructurales detectables por métodos convencionales.'
    ],
    // 1. Aplicaciones Principales
    aplicacionesPrincipales: [
      'Detección precoz y caracterización de lesiones.',
      'Diferenciación certera entre tejidos tumorales viables y fibrosis o necrosis postratamiento.',
      'Estadificación inicial precisa y reestadificación tras cirugía, quimioterapia o radioterapia.',
      'Monitorización temprana de la eficacia terapéutica en ciclos oncológicos.',
      'Detección precoz de recurrencias o recidivas ante elevación de marcadores tumorales.',
      'Localización y selección óptima del sitio de biopsia en masas heterogéneas.',
      'Planificación tridimensional guiada de volúmenes biológicos en radioterapia.'
    ],
    // 2. Aplicaciones Clínicas por Especialidad
    aplicacionesClinicas: [
      {
        area: 'Oncología',
        descripcion: 'Es el campo de mayor impacto. Proporciona información determinante en el manejo y pronóstico de patologías como:',
        items: [
          'Linfomas (Hodgkin y No Hodgkin): estadificación y control posquimioterapia.',
          'Cáncer de pulmón y caracterización de nódulo pulmonar solitario.',
          'Cáncer colorrectal, esofágico, gástrico y de páncreas.',
          'Melanoma maligno y tumores de cabeza y cuello.',
          'Cáncer de mama, tumores ginecológicos (cérvix, ovario) y urológicos.'
        ]
      },
      {
        area: 'Neurodiagnóstico',
        descripcion: 'Evaluación no invasiva de la actividad metabólica cerebral y el consumo regional de glucosa:',
        items: [
          'Detección y diagnóstico diferencial de demencias (Enfermedad de Alzheimer vs. Demencia Frontotemporal).',
          'Localización precisa del foco epileptógeno refractario para evaluación prequirúrgica.',
          'Diferenciación entre radionecrosis y recidiva en tumores cerebrales primarios.'
        ]
      },
      {
        area: 'Cardiología',
        descripcion: 'Estudio funcional de precisión miocárdica:',
        items: [
          'Evaluación de viabilidad miocárdica en miocardiopatías isquémicas.',
          'Determinación de tejido hibernado antes de procedimientos de revascularización coronaria (angioplastia o bypass).'
        ]
      }
    ],
    // 3. Fusión Tecnológica Avanzada: PET-CT + RM
    fusionPETRM: {
      titulo: 'Tecnología Avanzada: PET-CT + RM',
      descripcion: 'En CYTEC integramos la información metabólica del PET-CT con imágenes morfológicas de Resonancia Magnética (RM). Este protocolo combinado de corregistro híbrido proporciona un contraste insuperable en tejidos blandos, fundamental en la evaluación de patologías del sistema nervioso central, tumores pélvicos, patología musculoesquelética y lesiones hepáticas complejas, minimizando la exposición y maximizando la exactitud diagnóstica.'
    },
    // 4. Preparación Previa
    preparacion: [
      'Presentarse 15 minutos antes del horario del turno otorgado.',
      'AYUNO Y SIN FUMAR: 6 horas antes de realizar el estudio. Puede durante ese lapso beber agua no saborizada, té con edulcorante (NO café).',
      '24 horas antes de realizar el estudio, hacer una dieta liviana y no realizar actividad física.',
      'No realizar actividad física intensa el día anterior, ni tampoco el día del estudio.',
      'Tomar medicación habitual, excepto patología relacionada con diabetes y tiroides (en estos dos casos, consultar al administrativo, quien le dará la indicación correcta).',
      'ASISTENCIA el día pactado para la realización de la práctica.',
      'Asistir con ropa cómoda, sin cierres, tachas, botones metálicos ni joyas.',
      'Disponer de una permanencia aproximada en el centro de 2 a 3 horas (incluye tiempo de reposo, incorporación del trazador y escaneo).',
      'Presentar orden médica autorizada y todos los estudios diagnósticos previos relacionados (TAC, RMN, informes de biopsia o PET previos). Le serán devueltos el mismo día.',
      'Evitar el contacto con embarazadas y niños menores de 12 años seis horas posteriores a la realización del estudio.'
    ],
    // 5. Requisitos
    requisito:[
      'coordinación de radiofármaco, carnet de obra social y orden médica'
    ],
    // 6. Localidad donde se realiza
    localidad:{
      nombre: 'La Plata - Calle 8 nº 607 e/ 44 y 45.',
      numero: '+54 9 221 613-9002'
    },
    numero:[
      WHATSAPP_TURNOS_LA_PLATA
    ]
  },
  'tomografia': {
    slug: 'tomografia',
    titulo: 'Tomografía Computada Multislice',
    subtitulo: 'Diagnóstico anatómico rápido de alta resolución y reconstrucción tridimensional (3D)',
    // 📸 Propiedad de imagen del equipamiento
    equipoImagen: {
      src: '/img/tomografo.jpg',
      alt: 'Tomógrafo Computado Multislice Volumétrico',
      modelo: 'Tomógrafo Computado Multislice de Adquisición Volumétrica',
      descripcion: 'Equipo multidetector de última generación con capacidad de adquisición submilimétrica en escasos segundos. Incorpora algoritmos inteligentes de modulación de dosis que reducen la radiación ionizante y optimizan la precisión en reconstrucciones 3D.'
    },
    descripcion: [
      'La Tomografía Computada Multislice (TAC) es una técnica diagnóstica no invasiva que emplea rayos X combinados con detectores digitales de alta sensibilidad para obtener imágenes axiales transversales del cuerpo.',
      'El sistema multidetector de CYTEC permite adquisiciones volumétricas en escasos segundos, generando reconstrucciones multiplanares (coronal, sagital, oblicuas) y representaciones tridimensionales de vasos sanguíneos, huesos y órganos blandos con una nitidez milimétrica.'
    ],
    // 1. Aplicaciones Principales
    aplicacionesPrincipales: [
      'Estudio integral de traumatismos agudos, fracturas complejas y evaluación de politraumatizados.',
      'Diagnóstico de patología respiratoria y pulmonar mediante Tomografía de Alta Resolución (TACAR).',
      'Evaluación de dolor abdominal agudo (apendicitis, diverticulitis, litiasis renal, obstrucción intestinal).',
      'Detección y control de procesos oncológicos, adenopatías y estadificación de tumores abdominales y torácicos.',
      'Angiotomografía computada (Angio-TAC) para mapeo vascular cerebral, aórtico, pulmonar y periférico.',
      'Planificación prequirúrgica mediante navegación y renderizado 3D de estructuras anatómicas.'
    ],
    // 2. Aplicaciones Clínicas por Área
    aplicacionesClinicas: [
      {
        area: 'Neurología y Cabeza / Cuello',
        descripcion: 'Exploración veloz del sistema nervioso central y macizo facial:',
        items: [
          'Accidente Cerebrovascular (ACV) isquémico o hemorrágico agudo.',
          'Traumatismo encefalocraneano (TEC) y evaluación de hematomas intracraneales.',
          'Senos paranasales, órbitas, peñascos y mastoides en cortes ultrafinos.'
        ]
      },
      {
        area: 'Tórax, Abdomen y Pelvis',
        descripcion: 'Estudio exhaustivo de cavidades y órganos internos:',
        items: [
          'Evaluación de parénquima pulmonar, nódulos, tromboembolismo pulmonar (TEP) e infecciones.',
          'Hígado, vías biliares, páncreas, bazo, glándulas suprarrenales y riñones.',
          'Patología ginecológica y urológica en pelvis menor.'
        ]
      },
      {
        area: 'Vascular y Osteoarticular',
        descripcion: 'Resolución de alta fidelidad para vasos y huesos:',
        items: [
          'Aneurismas y disecciones de la arteria aorta torácica y abdominal.',
          'Estudio de columna vertebral, articulaciones y reconstrucciones óseas 3D en fracturas.'
        ]
      }
    ],
    // 3. Tecnología y Equipamiento
    fusionPETRM: {
      titulo: 'Tecnología Multislice con Reducción de Dosis',
      descripcion: 'Nuestros tomógrafos multidetector incorporan algoritmos avanzados de modulación de dosis (Dose Reduction), permitiendo adquirir estudios de máxima calidad diagnóstica con la menor exposición a radiación posible para el paciente, además de tiempos de apnea respiratoria sustancialmente más cortos.'
    },
    // 4. Preparación Previa
    preparacion: [
      'Presentarse 15 minutos antes del horario del turno otorgado.',
      'Las Tomografías Computadas sin contraste no requieren ninguna preparación.',
      '6 horas de ayuno de sólidos si el estudio es con contraste.',
      'En caso de EMBARAZO, informe al personal técnico y administrativo sin excepción.',
      'Llevar estudios anteriores (si tuviere) relacionados con el estudio actual.',
      'Concurrir con el cabello seco, evitar maquillaje, bijouterie y objetos de valor.',
      'Concurrir con ropa y calzado cómodo.'
    ],
    // 5. Requisitos
    requisito:[
      'carnet de obra social y orden médica'
    ],
    // 6. Tipo de TC
    tipo:[
      'Tomografía Computada de cuerpo entero.', 'Tomografía computada con filtros de imágenes para la exquisita valoración de parénquima pulmonar.', 
      'TC con Filtros especiales para la valoración de la arquitectura trabecular ósea.','Estudios tomográficos de abdomen de gran utilidad en el estudio angiodinámico de lesiones focales hepáticas y pancreáticas.',
      'Programa de Reconstrucción 3D.', 'Reconstrucción de imágenes 3D color (Workstation).'
    ],
    // 7. Localidad donde se realiza
    localidad:{
      nombre: 'La Plata - Calle 8 nº 607 e/ 44 y 45.',
      numero: '+54 9 221 613-9002'
    },
    numero:[
      WHATSAPP_TURNOS_LA_PLATA
    ]
  },
  'resonancia-magnetica': {
    slug: 'resonancia-magnetica',
    titulo: 'Resonancia Magnética (RMN)',
    subtitulo: 'Diagnóstico de máxima resolución en tejidos blandos sin radiación ionizante',
    // 📸 Propiedad de imagen del equipamiento
    equipoImagen: {
      src: '/img/resonador.jpg', // o la foto del resonador
      alt: 'Resonador Magnético de Alto Campo en Sede Central',
      modelo: 'Resonador Magnético de Alto Campo (1.5 Tesla)',
      descripcion: 'Sistema de alto campo magnético equipado con bobinas multicanal dedicadas a cada región anatómica. Posee protocolos acústicos silenciosos y diseño ergonómico de túnel amplio que incrementa el confort del paciente durante la adquisición tridimensional.'
    },
    descripcion: [
      'La Resonancia Magnética Nuclear (RMN) es un procedimiento no invasivo y altamente avanzado que utiliza potentes campos magnéticos y ondas de radiofrecuencia para generar imágenes anatómicas y funcionales tridimensionales del interior del cuerpo humano.',
      'Al no emplear radiaciones ionizantes (rayos X), es el método de elección para la evaluación del sistema nervioso central, columna vertebral, articulaciones, estructuras osteomusculares, patología mamaria y órganos de la pelvis menor, ofreciendo un contraste insuperable en partes blandas.'
    ],
    // 1. Aplicaciones Principales
    aplicacionesPrincipales: [
      'Evaluación exhaustiva del Sistema Nervioso Central (encéfalo, tronco cerebral, médula espinal).',
      'Diagnóstico de patología articular y muscular (ligamentos, meniscos, tendones y cartílagos).',
      'Estudio anatómico y funcional de la columna vertebral en toda su extensión (cervical, dorsal, lumbosacra).',
      'Caracterización avanzada de lesiones tumorales y diferenciación tisular de alta precisión.',
      'Angiorresonancia (Angio-RM): estudio detallado de la circulación arterial y venosa sin necesidad de cateterismo ni contraste iodado.',
      'Resonancia de mamas: screening en pacientes de alto riesgo y evaluación de implantes mamarios (ruptura intra/extracapsular).'
    ],
    // 2. Aplicaciones Clínicas por Especialidad
    aplicacionesClinicas: [
      {
        area: 'Neurorradiología y Columna',
        descripcion: 'Estudio de referencia absoluta para enfermedades neurológicas y del eje espinal:',
        items: [
          'Accidente Cerebrovascular (ACV) en etapa hiperaguda mediante secuencias de Difusión (DWI).',
          'Enfermedades desmielinizantes (Esclerosis Múltiple), neurodegenerativas e infecciosas.',
          'Hernias discales, compresiones radiculares, estenosis del canal raquídeo y espondilodiscitis.',
          'Tumores primarios y secundarios del encéfalo y de la médula espinal.'
        ]
      },
      {
        area: 'Musculoesquelético (Traumatología)',
        descripcion: 'Resolución de máxima nitidez en articulaciones complejas:',
        items: [
          'Rodilla: roturas meniscales, lesiones del ligamento cruzado anterior (LCA) y lesiones condrales.',
          'Hombro: roturas del manguito rotador, inestabilidad glenohumeral y lesiones de labrum (SLAP).',
          'Tobillo, muñeca, cadera y codo: tendinitis, edema óseo, fracturas por estrés y osteonecrosis.'
        ]
      },
      {
        area: 'Abdomen, Pelvis y Patología Femenina',
        descripcion: 'Caracterización tisular profunda de órganos abdominales y pélvicos:',
        items: [
          'Colangiorresonancia: visualización no invasiva de la vía biliar y conducto pancreático sin contraste.',
          'Pelvis femenina y masculina: estadificación de neoplasias de próstata (RM Multiparamétrica), endometrio, cuello uterino y endometriosis profunda.',
          'Hígado: caracterización de nódulos hepáticos benignos y malignos mediante agentes hepatobiliares.'
        ]
      }
    ],
    // 3. Equipamiento y Bioseguridad en Alto Campo
    fusionPETRM: {
      titulo: 'Equipamiento de Alto Campo y Protocolos Silenciosos',
      descripcion: 'En CYTEC contamos con resonadores de alto campo magnético (1.5 Tesla) equipados con bobinas multicanal dedicadas a cada región anatómica. Esta tecnología minimiza los tiempos de exploración, cuenta con secuencias diseñadas para reducir el ruido acústico ambiental y dispone de túneles más amplios para brindar mayor confort y reducir la sensación de claustrofobia en el paciente.'
    },
    // 4. Preparación Previa y Protocolo de Bioseguridad
    preparacion: [
      'CUESTIONARIO DE SEGURIDAD OBLIGATORIO: Por favor, dé aviso a nuestro staff si posee marcapasos cardíacos no compatibles, implantes cocleares, clips metálicos cerebrales ferromagnéticos o esquirlas metálicas.',
      'Presentarse 15 minutos antes del horario del turno otorgado.',
      'Estudios con Contraste (Gadolinio): 6 horas de ayuno de sólidos.',
      'Llevar estudios anteriores (si tuviere) relacionados con el estudio actual.',
      'Claustrofobia o Ansiedad: Si el paciente presenta dificultad para permanecer en espacios cerrados, consultar con su médico tratante la indicación de una premedicación sedante suave.',
      'Vestimenta y Metales: Concurrir con prendas confortables, sin cierres metálicos, botones a presión ni estampados con purpurina.',
      'Concurrir con el cabello seco, evitar maquillaje, bijouterie y objetos de valor.'
    ],
    // 5. Requisitos
    requisito:[
      'carnet de obra social y orden médica sellada y firmada por el profesional'
    ],
    // 6. Tipo de RMN
    tipo:[
      'Resonancia Magnética convencional.', 'RM con técnica Difusión-Perfusión.', 'RM Dinámica.','Artrorresonancia.','Resonancia de ATM.', 'RM con espectroscopía.'
    ],
    // 7. Localidad donde se realiza
    localidad:{
      nombre: ['La Plata - Calle 8 nº 607 e/ 44 y 45.',
          'Florencio Varela - Bartolomé Mitre Nº 40.'
      ],  
      numero: ['La Plata - 221 613-9002', 'Florencio Varela - 11 5338-8292']
    },
    numero:[
      WHATSAPP_TURNOS_LA_PLATA
    ]
  },
  'radiologia-digital': {
    slug: 'radiologia-digital',
    titulo: 'Radiología Digital Directa (RX)',
    subtitulo: 'Diagnóstico radiológico de alta definición con mínima dosis de exposición',
    // 📸 Propiedad de imagen del equipamiento

    descripcion: [
      'La Radiología Digital es la evolución tecnológica de la radiografía convencional. Emplea detectores digitales de captura directa de última generación que sustituyen a las placas radiográficas analógicas y a los químicos de revelado.',
      'Este sistema permite adquirir imágenes de máxima definición en fracciones de segundo, optimizando el contraste de tejidos óseos y blandos, reduciendo sensiblemente la dosis de radiación recibida por el paciente y posibilitando el almacenamiento y distribución inmediata a través de la red digital PACS.'
    ],
    // 1. Aplicaciones Principales
    aplicacionesPrincipales: [
      'Evaluación primaria y de urgencia en traumatismos óseos, fisuras y fracturas articulares.',
      'Estudio del tórax para diagnóstico de infecciones respiratorias (neumonía, bronquitis), derrames pleurales y cardiomegalia.',
      'Exploración de la columna vertebral (cervical, dorsal, lumbosacra y sacrocóccix) con mediciones posturales.',
      'Radiología abdominal simple para detección de niveles hidroaéreos (obstrucción intestinal), cálculos renales o cuerpos extraños.',
      'Evaluación de senos paranasales y macizo craneofacial en patologías como sinusitis o desviación de tabique.',
      'Seguimiento posquirúrgico y control evolutivo de material de osteosíntesis (prótesis, placas y clavos).'
    ],
    // 2. Aplicaciones Clínicas por Región Anatómica
    aplicacionesClinicas: [
      {
        area: 'Tórax y Vías Respiratorias',
        descripcion: 'Estudio de primera línea cardiorrespiratorio:',
        items: [
          'Radiografía de Tórax (Frente y Perfil) para screening prequirúrgico y valoración pulmonar.',
          'Detección precoz de condensaciones neumónicas, atelectasias y nódulos.',
          'Evaluación del índice cardiotorácico y redistribución de flujo vascular.'
        ]
      },
      {
        area: 'Sistema Óseo y Articular',
        descripcion: 'Resolución de máxima nitidez cortical y trabecular:',
        items: [
          'Hombro, codo, muñeca y manos: estudio de artritis, artrosis y traumatismos deportivos.',
          'Pelvis, caderas, rodillas, tobillos y pies (con y sin carga / apoyo monopodal).',
          'Detección de anomalías congénitas, luxaciones articulares y microfisuras.'
        ]
      },
      {
        area: 'Columna y Estudios Especiales',
        descripcion: 'Visualización integral de la alineación raquídea:',
        items: [
          'Radiografías de columna con maniobras funcionales dinámicas (máxima flexión y extensión).',
          'Detección de escoliosis, lordosis, rectificaciones cervicales y espondilolistesis.',
          'Estudios radiológicos de cavum faríngeo en pediatría para hipertrofia adenoidea.'
        ]
      }
    ],
    // 3. Tecnología de Captura y Bioseguridad
    fusionPETRM: {
      titulo: 'Tecnología Directa y Protocolo ALARA de Baja Radiación',
      descripcion: 'Nuestros equipos de radiología digital cuentan con colimadores automáticos y algoritmos inteligentes de compensación de exposición bajo el criterio ALARA (As Low As Reasonably Achievable). Esto asegura que niños, adultos y adultos mayores reciban la menor dosis de radiación físicamente necesaria para un diagnóstico inequívoco, con disponibilidad instantánea en nuestro portal de estudios online.'
    },
    // 4. Preparación Previa y Pautas para el Paciente
    preparacion: [
      'Generalidades: La inmensa mayoría de los estudios radiológicos simples NO requieren ayuno ni preparación farmacológica previa.',
      'Vestimenta y Metales: Se debe concurrir con ropa cómoda sin elementos metálicos en la zona a estudiar (sin cierres metálicos, ganchos de corpiño, botones a presión o aplicaciones brillantes).',
      'Accesorios personales: Antes del disparo radiológico, se solicitará retirar collares, cadenas, aros, piercings corporales, cinturones o prótesis dentales removibles que puedan superponerse al área anatómica de interés.',
      'Precaución por Embarazo: En caso de sospecha o certeza de embarazo, la paciente debe informar indefectiblemente al personal técnico antes de la práctica para evaluar la justificación clínica y colocar los elementos de protección plomada pertinentes.',
      'Documentación requerida: Concurrir con la orden médica física o digital debidamente autorizada, DNI y estudios radiológicos previos para valoración comparativa.'
    ],
    // 5. Requisitos
    requisito:[
      'carnet de obra social y orden médica'
    ],
    // 6. Tipo de RX
    tipo:[
      'Rx Cráneo, Cara, Senos Paranasales.', 'Rx Hueso Temporal - Agujeros ópticos.', 'Rx Panorámica de Cráneo.','Rx Raquis-Columna.','Rx Hombro, Húmero, Pelvis, Cadera.',
      'Rx Codo, Mano, Pie, etc.','Rx de Tórax.', 'Medición Comparativa de Miembros Inferiores.', 'Espinografía digital.'
    ],
    // 7. Localidad donde se realiza
    localidad:{
      nombre: ['La Plata - Calle 8 nº 607 e/ 44 y 45.',
          'Florencio Varela - Bartolomé Mitre Nº 40.'
      ],  
      numero: ['La Plata - 221 613-9002', 'Florencio Varela - 11 5338-8292']
    },
    numero:[
      WHATSAPP_TURNOS_LA_PLATA
    ]
  },
  'medicina-nuclear': {
    slug: 'medicina-nuclear',
    titulo: 'Medicina Nuclear (Cámara Gamma / SPECT)',
    subtitulo: 'Diagnóstico funcional, metabólico y molecular de órganos y sistemas',
    // 📸 Propiedad de imagen del equipamiento

    descripcion: [
      'La Medicina Nuclear es una rama médica que utiliza cantidades seguras y controladas de sustancias denominadas radiofármacos para evaluar el funcionamiento y la fisiología de órganos vitales, detectando alteraciones a nivel celular mucho antes de que se manifiesten cambios estructurales anatómicos.',
      'Mediante el uso de Cámaras Gamma y tecnología tomográfica SPECT (Single Photon Emission Computed Tomography), en CYTEC obtenemos imágenes dinámicas y tridimensionales de alta sensibilidad clínica para cardiología, oncología, endocrinología, nefrología y traumatología.'
    ],
    // 1. Aplicaciones Principales
    aplicacionesPrincipales: [
      'Detección precoz de metástasis óseas en patologías oncológicas (próstata, mama, pulmón) mediante Centellograma Óseo Corporal Total.',
      'Evaluación de viabilidad y perfusión miocárdica (SPECT Cardíaco con esfuerzo y reposo) para detección de isquemia coronaria.',
      'Estudio funcional de nódulos tiroideos, bocio y desórdenes del eje tiroidal (Centellograma Tiroideo y Captación de Iodo-131).',
      'Análisis funcional renal y urodinámico (Centellograma Renal con DMSA y Radiorrenograma con DTPA).',
      'Localización precisa del Ganglio Centinela en biopsias de mama y melanoma antes de la cirugía.',
      'Detección de reflujo vesicoureteral, divertículo de Meckel y vaciamiento gástrico en gastroenterología.'
    ],
    // 2. Aplicaciones Clínicas por Especialidad
    aplicacionesClinicas: [
      {
        area: 'Oncología y Osteoarticular',
        descripcion: 'Máxima sensibilidad en el metabolismo del esqueleto:',
        items: [
          'Centellograma Óseo Total: detección temprana de secundarismo neoplásico y microfisuras por estrés.',
          'Evaluación de aflojamiento o infección en prótesis de cadera y rodilla.',
          'Diagnóstico de patología osteomielítica, necrosis avascular y osteocondritis.'
        ]
      },
      {
        area: 'Cardiología Nuclear',
        descripcion: 'Estudio de perfusión y contractilidad miocárdica (SPECT):',
        items: [
          'Evaluación de cardiopatía isquémica en esfuerzo (cicloergómetro / cinta) y en reposo.',
          'Determinación de isquemia inducible, extensión de infartos previos y cálculo de Fracción de Eyección (FEVI).',
          'Protocolos con apremio farmacológico (Dipiridamol) en pacientes con dificultad motriz.'
        ]
      },
      {
        area: 'Nefrourología y Endocrinología',
        descripcion: 'Valoración funcional dividida por órgano:',
        items: [
          'Centellograma Renal con DMSA: cuantificación del parénquima funcionante y cicatrices pospielonefritis.',
          'Radiorrenograma con DTPA/MAG3: análisis de permeabilidad de vías urinarias y patrones obstructivos.',
          'Centellograma de Paratiroides con MIBI para localización de adenomas en hiperparatiroidismo.'
        ]
      }
    ],
    // 3. Equipamiento y Radioprotección
    fusionPETRM: {
      titulo: 'Tecnología SPECT y Protección al Paciente',
      descripcion: 'Nuestras Cámaras Gamma con detectores de alta sensibilidad permiten disminuir notablemente la dosis de radiofármaco administrada al paciente, asegurando una mínima radiación biológica efectiva. Los radiofármacos utilizados tienen una vida media física de escasas horas y son eliminados rápidamente por vías naturales sin producir efectos adversos ni reacciones alérgicas.'
    },
    // 4. Preparación Previa y Pautas para el Paciente
    preparacion: [
      'Presentarse 15 minutos antes del horario del turno otorgado.',
      'Embarazo y Lactancia: Examen estrictamente contraindicado en mujeres embarazadas. En caso de lactancia, informar al momento de solicitar el turno.',
      'Centellograma Óseo: No requiere ayuno. Tras la inyección del trazador, el paciente debe aguardar de 2 a 3 horas antes de la captura de imágenes, debiendo beber entre 1 y 1.5 litros de agua para favorecer la fijación ósea y la eliminación urinaria.',
      'SPECT Cardíaco: Requiere ayuno de 4 a 6 horas y suspensión de cafeína, café descafeinado, mate, té, chocolate y bebidas cola durante las 24 horas previas. Consultar con su cardiólogo sobre la suspensión temporal de medicaciones como betabloqueantes.',
      'Centellograma Tiroideo: Suspender medicamentos tiroideos (Levotiroxina, Danantizol), suplementos multivitamínicos con iodo o estudios contrastados recientes según indicación del médico.',
      'Pauta Posterior al Estudio: Se recomienda mantener abundante hidratación el resto del día para acelerar la eliminación y evitar el contacto físico estrecho y prolongado con niños pequeños o embarazadas durante las primeras 12 a 24 horas.'
    ],
    // 5. Requisitos
    requisito:[
      'carnet de obra social y orden médica'
    ],
    // 6. Tipo de MEDICINA NUCLEAR
    tipo:[
      'Centellograma óseo total.', 'Posibilidad de realizar estudios estáticos y dinámicos.', 'Perfusión miocárdica en esfuerzo y redistribución con SPECT.','Centellograma renal y radiorrenograma.','Estudios tiroideos para diagnóstico y tratamiento.',
      'Estudios Cardiológicos.', 'Cortes Tomográficos mediante el uso del SPECT.', 'Linfografía radioisotópica.'
    ],
    // 7. Localidad donde se realiza
    localidad:{
      nombre: 'Florencio Varela - Bartolomé Mitre Nº 40.', 
      numero: 'Florencio Varela - 11 5338-8292'
    },
    numero:[
      WHATSAPP_TURNOS_VARELA
    ]
  },
  'mamografia-digital': {
    slug: 'mamografia-digital',
    titulo: 'Mamografía Digital Directa',
    subtitulo: 'Detección precoz de lesiones mamarias con alta definición y mínima compresión',
    // 📸 Propiedad de imagen del equipamiento

    descripcion: [
      'La Mamografía Digital Directa es el método de exploración por excelencia para el tamizaje, diagnóstico y seguimiento de las patologías de la glándula mamaria. Utiliza detectores digitales de alta sensibilidad que convierten los rayos X directamente en señales electrónicas, brindando imágenes con una resolución espacial y contraste superiores a los sistemas analógicos convencionales.',
      'Su máxima ventaja radica en la detección temprana de anomalías microscópicas y microcalcificaciones agrupadas antes de que se manifiesten síntomas clínicos o nódulos palpables, incrementando sustancialmente las tasas de curación y permitiendo tratamientos conservadores de mínima invasión.'
    ],
    // 1. Aplicaciones Principales
    aplicacionesPrincipales: [
      'Screening o tamizaje anual preventivo en mujeres a partir de los 40 años (o antes según antecedentes familiares).',
      'Identificación y caracterización de microcalcificaciones pleomórficas, distorsiones de la arquitectura tisular y asimetrías focales.',
      'Diferenciación entre lesiones benignas (quistes, fibroadenomas) y sospechas de malignidad según categorización internacional BI-RADS.',
      'Evaluación mamográfica en pacientes portadoras de prótesis mamarias mediante técnica de desplazamiento de Eklund.',
      'Monitoreo y control posquirúrgico, cicatrizal o posradioterapia en pacientes con antecedentes oncológicos.',
      'Guía y correlación para procedimientos intervencionistas de punción, biopsia y marcación previa con arpón.'
    ],
    // 2. Aplicaciones Clínicas y Modalidades
    aplicacionesClinicas: [
      {
        area: 'Mamografía Preventiva y Diagnóstica',
        descripcion: 'Estudio protocolizado en proyecciones estándar y focalizadas:',
        items: [
          'Proyecciones Cráneo-Caudal (CC) y Medio-Lateral Oblicua (MLO) de ambas mamas.',
          'Magnificaciones focalizadas y compresiones localizadas para aclarar zonas de sospecha o superposición glandular.',
          'Complementariedad con Ecografía Mamaria en patrones de mama densa (categorías C y D de la clasificación ACR).'
        ]
      },
      {
        area: 'Pacientes con Implantes Mamarios',
        descripcion: 'Protocolo especializado de maniobras específicas:',
        items: [
          'Técnica de Eklund: maniobra cuidadosa que desplaza el implante protésico hacia la pared torácica para maximizar la visualización del parénquima mamario remanente.',
          'Inspección de la indemnidad del implante y detección temprana de cambios en el tejido adyacente a la cápsula fibrosa.'
        ]
      },
      {
        area: 'Clasificación Estandarizada BI-RADS',
        descripcion: 'Informe estructurado bajo norma internacional:',
        items: [
          'BI-RADS 1 y 2: Estudios normales y hallazgos típicamente benignos (control periódico habitual).',
          'BI-RADS 3: Hallazgos con alta probabilidad de benignidad (control semestral sugerido).',
          'BI-RADS 4 y 5: Lesiones con sospecha de malignidad moderada a alta que requieren confirmación histopatológica.'
        ]
      }
    ],
    // 3. Equipamiento y Confort del Paciente
    fusionPETRM: {
      titulo: 'Mamógrafos Digitales con Optimización de Dosis y Confort',
      descripcion: 'Nuestros equipos de mamografía digital disponen de paletas de compresión anatómicas y curvadas que adaptan la fuerza ejercida a la tolerancia de cada paciente, reduciendo notablemente las molestias durante el examen. Adicionalmente, el sistema de control automático de exposición (AEC) dosifica de manera precisa la mínima cantidad de radiación requerida en función del espesor y la densidad de la mama.'
    },
    // 4. Preparación Previa y Recomendaciones
    preparacion: [
      'Presentarse 15 minutos antes del horario del turno otorgado.',
      'Cosméticos y Desodorantes: NO colocarse talco, desodorante, antitranspirante, perfumes ni cremas corporales en mamas, escote o axilas el día del estudio (los residuos metálicos cosméticos pueden generar falsas microcalcificaciones en la imagen).',
      'Momento Óptimo del Ciclo: En pacientes premenopáusicas, se aconseja realizar el estudio entre el día 7 y 10 después de iniciado el ciclo menstrual, período en el cual la mama presenta menor retención de líquidos y sensibilidad a la compresión.',
      'Vestimenta recomendada: Concurrir con vestimenta de dos piezas (blusa o remera y pantalón/falda) para facilitar desvestir únicamente el torso sin necesidad de quitarse toda la ropa.',
      'Implantes y Prótesis: Informar al personal técnico la presencia de prótesis o implantes mamarios antes de dar inicio a la exploración.',
      'Estudios Anteriores: Es de vital importancia traer los estudios mamográficos y ecográficos previos para que el médico radiólogo pueda efectuar un análisis comparativo evolutivo.'
    ],
    // 5. Requisitos
    requisito:[
      'carnet de obra social y orden médica'
    ],
    // 6. Tipo de MAMOGRAFIA
    tipo:[
      'Mamografía bilateral con Proyección Axilar.', 'Mamografía de Alta Resolución.', 'Mamografía con magnificación.','Marcación prebiopsia quirúrgica.',
      'Biopsia con aguja gruesa con pistola automática.'
    ],
    // 7. Localidad donde se realiza
    localidad:{
      nombre: 'La Plata - Calle 8 nº 607 e/ 44 y 45.',
      numero: '+54 9 221 613-9002'
    },
    numero:[
      WHATSAPP_TURNOS_LA_PLATA
    ]
  },
  'ecografia': {
    slug: 'ecografia',
    titulo: 'Ecografía General, 4D-5D y Doppler Color',
    subtitulo: 'Exploración no invasiva en tiempo real mediante ultrasonido de alta resolución',
    // 📸 Propiedad de imagen del equipamiento

    descripcion: [
      'La Ecografía o Ultrasonografía es un método diagnóstico por imágenes seguro, inocuo y en tiempo real que emplea ondas sonoras de alta frecuencia para generar imágenes anatómicas y funcionales del interior del cuerpo humano.',
      'Al no utilizar radiaciones ionizantes, es el estudio de primera elección en obstetricia, pediatría y evaluación de órganos abdominales, pélvicos, vasculares y partes blandas superficiales. En CYTEC contamos con ecógrafos digitales con tecnología Doppler Color.'
    ],
    // 1. Aplicaciones Principales
    aplicacionesPrincipales: [
      'Evaluación estructural de órganos abdominales (hígado, vesícula biliar, páncreas, bazo y riñones).',
      'Diagnóstico de patología vesicular: litiasis (cálculos biliares), pólipos y colecistitis aguda.',
      'Exploración ginecológica y urológica (útero, ovarios, vejiga y glándula prostática).',
      'Ecografía musculoesquelética y articular: tendinitis, desgarros fibrilares, derrames y lesiones ligamentarias.',
      'Estudio de glándula tiroides, glándulas salivales, ganglios cervicales y partes blandas superficiales.',
      'Eco-Doppler Vascular: evaluación de estenosis carotídea, trombosis venosa profunda e insuficiencia venosa periférica.'
    ],
    // 2. Aplicaciones Clínicas por Especialidad
    aplicacionesClinicas: [
      {
        area: 'Ecografía Abdominal y Renovesicoprostática',
        descripcion: 'Estudio morfológico detallado del abdomen y vías urinarias:',
        items: [
          'Hígado y vías biliares: esteatosis hepática (hígado graso), quistes, nódulos y dilatación de vía biliar.',
          'Riñones y vías urinarias: cólico renal, litiasis, quistes renales e hidronefrosis.',
          'Próstata y residuo posmiccional: medición del volumen prostático y control de vaciamiento vesical.'
        ]
      },
      {
        area: 'Eco-Doppler Color y Vascular',
        descripcion: 'Análisis hemodinámico no invasivo del flujo sanguíneo:',
        items: [
          'Doppler de Vasos de Cuello (Carotídeo y Vertebral): detección de placas de ateroma y riesgo cardiovascular.',
          'Doppler Venoso de Miembros Inferiores: diagnóstico de várices, trombosis venosa profunda (TVP) e insuficiencia valvular.',
          'Doppler Arterial de Miembros Inferiores: claudicación intermitente y arteriopatía periférica.'
        ]
      },
      {
        area: 'Tiroides, Músculo y Partes Blandas',
        descripcion: 'Transductores lineales de alta frecuencia para estructuras superficiales:',
        items: [
          'Tiroides: medición volumétrica, caracterización de nódulos (clasificación TI-RADS) y tiroiditis.',
          'Músculo y tendón: hombro (manguito rotador), tendón de Aquiles, fascia plantar y articulaciones.',
          'Gineco-mamaria y testicular: diferenciación de masas quísticas vs. sólidas y control escrotal.'
        ]
      }
    ],
    // 3. Tecnología de Imagen y Confort
    fusionPETRM: {
      titulo: 'Equipamiento Digital con Doppler Multifrecuencia',
      descripcion: 'Nuestros ecógrafos cuentan con tecnología de procesamiento armónico tisular, elastografía y software de reducción de ruido granular (speckle reduction). Esto permite una diferenciación nítida de interfases tisulares, optimizando el confort del paciente mediante exploraciones dinámicas, rápidas e indoloras.'
    },
    // 4. Preparación Previa según el Tipo de Estudio
    preparacion: [
      'Presentarse 15 minutos antes del horario del turno otorgado.',
      'Ecografía Abdominal / Hepatobiliopancreática: Ayuno estricto de sólidos de 6 a 8 horas previas al turno. DIABÉTICOS: si fuera necesario, consultar con su médico acerca del ayuno.',
      'Ecografía Ginecológica, Ginecológica endovaginal y Obstétrica: Debe beber 1 litro de agua sin gas 1 hora antes del turno y retener la orina hasta la realización del estudio. EMBARAZADAS: hasta el 3.er mes misma preparación. Del 3.º al 6.º mes terminar de tomar ½ litro de líquido sin gas ½ hora antes del estudio y retener la orina.',
      'Ecografía Renal / Prostática combinada: Finalizar la ingesta de 1 litro de agua 1 hora antes y retener la orina. NIÑOS de 0 a 24 meses: tomar algo de líquido sin gas. De 2 a 8 años: terminar de tomar medio litro de líquido sin gas media hora antes de realizar el estudio y retener la orina.',
      'Ecografías de Tiroides: Consultar a su médico en caso de consumir medicación para la tiroides.',
      'Ecografías Mamarias, Partes Blandas, Muscular o Testicular: NO requieren ayuno ni retención de orina.',
      'Eco-Doppler de Vasos de Cuello o Miembros: Generalmente no requieren preparación, excepto Doppler de Arterias Renales o Abdominal (requiere ayuno de 8 horas).',
      'Documentación: Concurrir con ropa cómoda de dos piezas, orden médica autorizada y estudios ecográficos previos para evaluación comparativa.'
    ],
    // 5. Requisitos
    requisito:[
      'carnet de obra social y orden médica'
    ],
    // 6. Tipos de ECOGRAFIA
    tipo:[
      DOPPLER, GENERAL, ESPECIALES
    ],
    // 8. Localidad donde se realiza
    localidad:{
      nombre: 'La Plata - Calle 8 nº 607 e/ 44 y 45.',
      numero: '+54 9 221 613-9002'
    },
    numero:[
      WHATSAPP_TURNOS_LA_PLATA
    ]
  },
  'densitometria-osea': {
    slug: 'densitometria-osea',
    titulo: 'Densitometría Ósea Digital (DEXA)',
    subtitulo: 'Evaluación de densidad mineral ósea y diagnóstico precoz de osteopenia y osteoporosis',
    // 📸 Propiedad de imagen del equipamiento

    descripcion: [
      'La Densitometría Ósea por absorciometría de rayos X de doble energía (DEXA / DXA) es el estudio de referencia internacional para cuantificar de manera no invasiva, indolora y precisa la masa mineral de los huesos.',
      'Permite determinar con exactitud el nivel de desmineralización ósea, predecir el riesgo futuro de fracturas por fragilidad y monitorizar la eficacia clínica de tratamientos médicos farmacológicos contra la osteoporosis en pacientes posmenopáusicas o con factores de riesgo asociados.'
    ],
    // 1. Aplicaciones Principales
    aplicacionesPrincipales: [
      'Diagnóstico certero y temprano de osteopenia y osteoporosis antes de la aparición de fracturas espontáneas.',
      'Detección de pérdida de masa ósea en mujeres en etapa peri y posmenopáusica o tras menopausia quirúrgica.',
      'Evaluación del riesgo de fractura osteoporótica en columna lumbar y cadera (cuello femoral).',
      'Monitoreo periódico y control evolutivo en pacientes bajo tratamiento con fijadores de calcio, bifosfonatos o terapia hormonal.',
      'Control de pacientes bajo tratamientos prolongados con corticoides, inmunosupresores, quimioterapia o fármacos antiepilépticos.',
      'Estudio óseo en trastornos endocrinos y metabólicos (hiperparatiroidismo, hipotiroidismo, celiaquía o insuficiencia renal crónica).'
    ],
    // 2. Regiones Anatómicas y Evaluación Clínica
    aplicacionesClinicas: [
      {
        area: 'Columna Lumbar y Fémur Proximal (Cadera)',
        descripcion: 'Sitios anatómicos estándar de referencia clínica:',
        items: [
          'Columna Lumbar (L1 a L4): evalúa el hueso trabecular, el más activo metabólicamente y el primero en perder calcio.',
          'Cadera y Cuello Femoral: evalúa el hueso cortical y trabecular, crucial para calcular el riesgo de fractura de cadera.',
          'Antebrazo (Radio 33%): región complementaria indicada en pacientes con prótesis de cadera bilateral, artrosis severa de columna o hiperparatiroidismo.'
        ]
      },
      {
        area: 'Escala y Clasificación Estandarizada OMS',
        descripcion: 'Parámetros cuantitativos de diagnóstico médico:',
        items: [
          'T-Score Normal: valores de densidad mineral mayores a -1.0 desviaciones estándar.',
          'Osteopenia: T-Score entre -1.0 y -2.5 (pérdida moderada de densidad ósea que requiere prevención y control).',
          'Osteoporosis: T-Score inferior a -2.5 (alto riesgo de fractura que requiere tratamiento médico específico).',
          'Z-Score: comparativa ajustada por edad, peso y sexo biológico (utilizada en pediatría y premenopausia).'
        ]
      },
      {
        area: 'Composición Corporal Total',
        descripcion: 'Análisis complementario opcional de alta precisión:',
        items: [
          'Cuantificación porcentual y en gramos de masa magra (músculo), tejido adiposo (grasa) y contenido mineral óseo.',
          'Detección y seguimiento de sarcopenia (pérdida de masa muscular) en adultos mayores y valoración en medicina deportiva.'
        ]
      }
    ],
    // 3. Tecnología de Dosis Ultrabaja
    fusionPETRM: {
      titulo: 'Tecnología Digital DEXA de Mínima Dosis',
      descripcion: 'Nuestros densitómetros óseos de última generación operan con emisiones de radiación extremadamente bajas, equivalentes a una fracción de la exposición ambiental diaria. La exploración es totalmente indolora, rápida y confortable, completándose en pocos minutos sin necesidad de confinamiento ni inyecciones.'
    },
    // 4. Preparación Previa y Pautas para el Paciente
    preparacion: [
      'SUPLEMENTOS DE CALCIO: Consultar con su médico al ingerir suplementos de calcio, tabletas vitamínicas con calcio o antiácidos que contengan calcio para la realización del estudio.',
      'Estudios Contrastados Recientes: Si se realizó un estudio con contraste iodado o baritado (tomografía con contraste, seriada esofagogástrica) o estudios de medicina nuclear, debe aguardar al menos 24 horas antes de realizar la densitometría.',
      'Alimentación y Ayuno: NO requiere ayuno; el paciente puede ingerir comidas y líquidos habituales con normalidad.',
      'Vestimenta recomendada: Concurrir con ropa cómoda sin elementos metálicos en la zona pélvica y lumbar (evitar cinturones con hebillas, cierres metálicos, botones a presión de jean o apliques metálicos).',
      'Embarazo: Como todo estudio que emplea radiación, se encuentra contraindicado en caso de sospecha o certeza de embarazo.',
      'Documentación: Concurrir con la orden médica autorizada, DNI y traer informes de densitometrías anteriores para evaluar la curva comparativa de evolución de la masa ósea.'
    ],
    // 5. Requisitos
    requisito:[
      'carnet de obra social y orden médica'
    ],
    // 6. Tipos de DENSITOMETRIAS
    tipo:[
      'Densitometría de cuerpo entero.', 'Análisis vertebral.', 'Software pediátrico.', 'Cadera periprotésica.', 'Antebrazo distal (muñeca).'
    ],
    // 8. Localidad donde se realiza
    localidad:{
      nombre: 'La Plata - Calle 8 nº 607 e/ 44 y 45.',
      numero: '+54 9 221 613-9002'
    },
    numero:[
      WHATSAPP_TURNOS_LA_PLATA
    ]
  },
  'espirometria-computada': {
    slug: 'espirometria-computada',
    titulo: 'Espirometría Computada con Curva Flujo-Volumen',
    subtitulo: 'Evaluación funcional respiratoria pre y posbroncodilatador (PBD)',
    // 📸 Propiedad de imagen del equipamiento

    descripcion: [
      'La Espirometría Computada es el estudio funcional respiratorio estándar de oro para medir la capacidad ventilatoria y los volúmenes pulmonares en movimiento. Evalúa la cantidad total de aire que los pulmones son capaces de inhalar y exhalar, así como la velocidad de los flujos aéreos.',
      'El test con curva Flujo-Volumen pre y posbroncodilatador (PBD) permite diagnosticar patrones obstructivos y restrictivos, determinar si la limitación al flujo aéreo es reversible tras la administración de un aerosol broncodilatador, y evaluar la respuesta terapéutica en patologías de la vía aérea.'
    ],
    // 1. Aplicaciones Principales
    aplicacionesPrincipales: [
      'Diagnóstico certero y diferencial entre Asma Bronquial y Enfermedad Pulmonar Obstructiva Crónica (EPOC).',
      'Test de Respuesta Broncodilatadora (PBD): evaluación de la reversibilidad del calibre bronquial tras inhalación de salbutamol.',
      'Detección precoz del compromiso pulmonar en pacientes fumadores activos o extabaquistas.',
      'Evaluación del riesgo quirúrgico preoperatorio en cirugías torácicas, abdominales mayores o pacientes con antecedentes respiratorios.',
      'Estudio de síntomas respiratorios persistentes no filiados: tos crónica, disnea (falta de aire) y sibilancias.',
      'Monitoreo funcional en enfermedades restrictivas (fibrosis pulmonar, cifoescoliosis o patologías neuromusculares).'
    ],
    // 2. Parámetros Técnicos y Evaluación Clínica
    aplicacionesClinicas: [
      {
        area: 'Patologías Obstructivas y Reversibilidad',
        descripcion: 'Diferenciación funcional de la limitación al flujo aéreo:',
        items: [
          'Asma: obstrucción variable con prueba broncodilatadora positiva (aumento significativo del FEV1 ≥ 12% y 200 ml).',
          'EPOC: obstrucción bronquial persistente poco o nada reversible con índice FEV1/FVC pos-BD menor al límite inferior normal (LIN).',
          'Seguimiento y ajuste de dosis en tratamientos con corticoides inhalados y broncodilatadores LABA/LAMA.'
        ]
      },
      {
        area: 'Parámetros Espirométricos Estandarizados (GLI / ATS / ERS)',
        descripcion: 'Comparación computarizada contra valores de referencia poblacionales:',
        items: [
          'FVC (Capacidad Vital Forzada): volumen máximo de aire exhalado con esfuerzo extremo.',
          'FEV1 (Volumen Espiratorio Forzado en el primer segundo): indicador clave de permeabilidad de la vía aérea central.',
          'Relación FEV1/FVC (Índice de Tiffeneau): parámetro principal para definir presencia o ausencia de obstrucción.',
          'Z-Score (Global Lung Initiative): estadificación estandarizada de severidad (leve, moderada o severa) sin sesgo de edad o género.'
        ]
      },
      {
        area: 'Salud Ocupacional y Toxicidad Pulmonar',
        descripcion: 'Vigilancia epidemiológica y laboral preventiva:',
        items: [
          'Exámenes periódicos en trabajadores expuestos a polvos minerales, químicos, humos, gases o solventes industriales.',
          'Monitoreo de toxicidad pulmonar secundaria a fármacos (amiodarona, metotrexato, bleomicina).'
        ]
      }
    ],
    // 3. Tecnología del Espirómetro
    fusionPETRM: {
      titulo: 'Espirómetros Computarizados con Neumotacógrafo de Precisión',
      descripcion: 'Nuestros equipos cuentan con sensores de flujo digital calibrados diariamente con jeringa de 3 litros según normas internacionales ATS/ERS (American Thoracic Society / European Respiratory Society). Incorporan boquillas antibacterianas descartables con filtro biológico de un solo uso para total seguridad e higiene, y curvas en tiempo real con incentivos visuales que aseguran maniobras técnicamente reproducibles y aceptables.'
    },
    // 4. Preparación Previa y Pautas para el Paciente
    preparacion: [
      'SUSPENSIÓN DE BRONCODILATADORES (Previa consulta médica): CONSULTAR con su médico si debe suspender inhaladores de rescate de acción corta (ej. Salbutamol, Bromuro de Ipratropio) 6 horas antes; y los de acción prolongada (ej. Formoterol, Salmeterol) 24 horas antes.',
      'Tabaco y Vapeo: NO fumar cigarrillos tradicionales ni usar vapeadores/cigarrillos electrónicos durante al menos 24 horas antes de la prueba.',
      'Estimulantes y Cafeína: Abstenerse de bebidas estimulantes (café, té, gaseosas, energizantes).',
      'Alimentación: No realizar comidas copiosas o pesadas en las 2 horas anteriores para permitir la expansión diafragmática completa.',
      'Prendas y Actividad: Asistir con ropa holgada que no comprima el tórax ni el abdomen. Evitar ejercicio físico intenso 1 hora antes.',
      'Concurrir con el último hemograma realizado.',
      'Paciente con embarazo avanzado (+7 meses) solo se le realiza el estudio si es de riesgo.'
    ],
    // 5. Requisitos
    requisito:[
      'carnet de obra social y orden médica'
    ],
    // 6. Tipos de ESPIROMETRIAS-COMPUTADAS
    tipo:[
      
    ],
    // 8. Localidad donde se realiza
    localidad:{
      nombre: 'La Plata - Calle 8 nº 607 e/ 44 y 45.',
      numero: '+54 9 221 613-9002'
    },
    numero:[
      WHATSAPP_TURNOS_LA_PLATA
    ]
  }

};

//Seccion CYTEC BEBE - DATA
export const bebeData = {
  titulo: 'CYTEC Bebé & Pediatría',
  subtitulo: 'Espacios amables, seguros y respetuosos pensados especialmente para nuestros pequeños héroes',
  mision: [
    'En CYTEC entendemos que la atención diagnóstica en bebés y niños requiere una mirada humana, afectuosa y de máxima contención. Contamos con una atención y profesionales que transforman la experiencia médica en un espacio libre de miedos y tensiones tanto para el niño como para su familia.',
    'Contamos con equipamiento tecnológico adaptado a la anatomía pediátrica, protocolos de reducción drástica de dosis de radiación y profesionales especializados en el trato con pacientes neonatales y pediátricos.'
  ],
  pilares: [
    {
      titulo: 'Atención Especializada',
      detalle: 'Un equipo de profesionales expertos en el cuidado y diagnóstico por imágenes de pacientes prenatales, neonatales y pediátricos.'
    },
    {
      titulo: 'Mínima Dosis (Protocolos ALARA Pediátricos)',
      detalle: 'Ajuste milimétrico de la radiación ionizante al peso y talla de cada niño, garantizando la máxima bioseguridad.'
    },
    {
      titulo: 'Contención Familiar Permanente',
      detalle: 'Acompañamiento cercano de los padres durante toda la realización de los estudios para brindar calma y seguridad.'
    }
  ],
  estudiosPediatricos: [
    {
      nombre: 'Ecografía 4D / 5D - SEMANAS 24 a 32',
      descripcion: 'Las ecografías 5D ofrecen la experiencia inolvidable de ver a tu hijo no sólo en la forma tridimensional sino en tiempo real y en movimiento.'
    },
    {
      nombre: 'Ecografía de translucencia nucal - SEMANAS 11 a 14',
      descripcion: 'Estudio no invasivo para medir por ultrasonido de alta resolución un espacio líquido que se encuentra en la zona posterior de la nuca del bebé, con el fin de la detección de riesgos de anomalías cromosómicas. También se pueden detectar problemas estructurales, especialmente cardíacos.'
    },
    {
      nombre: 'Scan morfológico Fetal - SEMANAS 20 a 24',
      descripcion: 'Ecografía morfológica detallada con screening de parto pretérmino y disfunción placentaria.'
    },
    {
      nombre: 'Doppler Fetal - SEMANAS 30 a 32',
      descripcion: 'Es un estudio de salud fetal. Basado en el efecto Doppler nos permite evaluar velocidad y caudal de sangre que pasa por las distintas arterias y venas fetales y maternas.'
    }
  ],
  recomendacionesFamilia: [
    'Explicar al niño con palabras sencillas y positivas en qué consistirá el examen antes de asistir.',
    'Traer su juguete, manta o chupete favorito para brindar confort y familiaridad durante el estudio.',
    'Vestirlo con prendas cómodas, fáciles de retirar y sin botones metálicos.',
  ]
};

//Secion DEPORTES - DATA
export const deportesData = {
  titulo: 'Diagnóstico en Lesiones Deportivas',
  subtitulo: 'Tecnología médica avanzada para deportistas de alto rendimiento y actividad física recreativa',
  introduccion: [
    'En CYTEC contamos con un área especializada en Medicina y Traumatología del Deporte, enfocada en la detección precoz, caracterización milimétrica y seguimiento evolutivo de lesiones musculares, tendinosas, articulares y óseas.',
    'La rapidez y precisión diagnóstica son determinantes para definir los tiempos biológicos de cicatrización, planificar la rehabilitación kinesiológica y garantizar un retorno seguro a la competencia (Return to Play), minimizando el riesgo de recidivas.'
  ],
  pilares: [
    {
      titulo: 'Atención Prioritaria para Atletas',
      detalle: 'Turnos y protocolos ágiles para brindar un diagnóstico inmediato a cuerpos médicos, clubes y deportistas federados.'
    },
    {
      titulo: 'Equipamiento de Alto Campo',
      detalle: 'Resonancia Magnética 1.5T con bobinas dedicadas para articulaciones complejas y Ecografía con Doppler Color.'
    },
    {
      titulo: 'Enfoque Interdisciplinario',
      detalle: 'Trabajo conjunto entre médicos radiólogos subespecialistas en músculo-esquelético, traumatólogos y kinesiólogos deportivos.'
    }
  ],
  estudiosDeportivos: [
    {
      nombre: 'Resonancia Magnética Articular y Muscular',
      descripcion: 'Estudio de referencia para evaluar ligamentos (cruzados, colaterales), roturas de meniscos, labrum de cadera y hombro, desgarros fibrilares y edema óseo por estrés.'
    },
    {
      nombre: 'Ecografía Musculoesquelética',
      descripcion: 'Exploración en tiempo real con contracción y estiramiento muscular activo. Permite evaluar tendinitis (rotuliana, aquiliana), bursitis, hematomas y evolución de cicatrices.'
    },
    {
      nombre: 'Radiología Digital en Apoyo y Estrés',
      descripcion: 'Placas radiográficas directas con maniobras funcionales y de carga bipodal/monopodal para diagnosticar inestabilidades articulares y microfisuras óseas.'
    },
    {
      nombre: 'Tomografía Multislice 3D',
      descripcion: 'Reconstrucciones volumétricas tridimensionales para fracturas articulares complejas, luxaciones y planificación prequirúrgica traumatológica.'
    }
  ],
  lesionesFrecuentes: [
    {
      categoria: 'Agustín Marrero - MP: 117.783',
      items: [
        'Parte del staff médico del club Estudiantes de La Plata. Miembro del capítulo músculo esquelético de la Sociedad Argentina de Radiología. Especialista en diagnóstico por imágenes, sub especializado en el diagnóstico de lesiones deportivas y traumatológicas.'
      ]
    },
    {
      categoria: 'Leandro Ariel Mazza - MP: 117.599',
      items: [
        'Especialista en diagnóstico por imágenes, sub especializado en el diagnóstico de lesiones deportivas y traumatológicas. Docente de la facultad de medicina UNLP.'
      ]
    },
    {
      categoria: 'Nicolas Cédola - MP: 117.511',
      items: [
        'Miembro del capítulo músculo esquelético de la sociedad argentina de radiología SAR. Especialista en diagnóstico por imágenes, sub especializado en el diagnóstico de lesiones deportivas y traumatológicas.'
      ]
    }
  ]
};

//Seccion COBERTURAS - DATA
export const coberturasData = {
  titulo: 'Obras Sociales y Prepagas',
  subtitulo: 'Trabajamos con las principales coberturas de salud para brindarte la mejor atención',
  informacionGeneral: [
    'En CYTEC mantenemos convenios activos con una amplia red de entidades de medicina prepaga, obras sociales nacionales, provinciales y mutuales de profesionales.',
    'Dado que los requisitos de autorización (bonos, copagos, órdenes electrónicas o auditorías médicas previas) varían según el tipo de estudio (baja, media o alta complejidad) y el plan particular de cada afiliado, sugerimos enviar la prescripción médica por WhatsApp para su verificación previa al turno.'
  ],
  requisitosIngreso: [
    'Documento Nacional de Identidad (DNI) físico o en app Mi Argentina.',
    'Carnet o credencial de afiliación (física o credencial digital con token activo).',
    'Orden médica original física o impresa debidamente autorizada por la obra social o prepaga (cuando la práctica lo requiera).',
    'Estudios diagnósticos previos relacionados con la patología a evaluar.'
  ],
  entidades: [
    { nombre: 'IOMA', tipo: 'Obra Social Provincial', detalle: 'Realizamos estudios PET-CT, RMN, TAC, RX, MX, DMO, ESPIROMETRIA y CONSULTORIO.' },
    { nombre: 'PAMI', tipo: 'Obra Social Nacional', detalle: 'Realizamos estudios PET-CT, RMN y TAC.' },
    { nombre: 'OSDE', tipo: 'Medicina Prepaga', detalle: 'Realizamos estudios RX de baja complejidad, ECO de baja complejidad y CONSULTORIO.' },
    { nombre: 'Swiss Medical', tipo: 'Medicina Prepaga', detalle: 'Realizamos estudios TAC, RMN, TAC, RX, DMO, ESPIROMETRIA y CONSULTORIO.' },
    { nombre: 'Galeno', tipo: 'Medicina Prepaga', detalle: 'Realizamos estudios TAC, RMN, TAC, RX, DMO, ESPIROMETRIA y CONSULTORIO.' },
    { nombre: 'Medifé', tipo: 'Medicina Prepaga', detalle: 'Realizamos estudios TAC, RMN, TAC, RX, DMO, ESPIROMETRIA y CONSULTORIO.' },
    { nombre: 'Sancor Salud', tipo: 'Medicina Prepaga', detalle: 'Realizamos estudios TAC, RMN, TAC, RX, DMO, ESPIROMETRIA y CONSULTORIO.' },
    { nombre: 'OMINT', tipo: 'Medicina Prepaga', detalle: 'Realizamos estudios TAC, RMN, TAC, RX, DMO, ESPIROMETRIA y CONSULTORIO.' },
    { nombre: 'APRES', tipo: 'Medicina Prepaga / O.S.', detalle: 'Realizamos estudios TAC, RMN, TAC, RX, DMO, ESPIROMETRIA y CONSULTORIO.' },
    { nombre: 'OSDEPYM', tipo: 'Obra Social Empresarial', detalle: 'Realizamos estudios TAC, RMN, TAC, RX, DMO, ESPIROMETRIA y CONSULTORIO.' },
    { nombre: 'OSPE (Petroleros)', tipo: 'Obra Social', detalle: 'Realizamos estudios TAC, RMN, TAC, RX, DMO, ESPIROMETRIA y CONSULTORIO.' },
    { nombre: 'UTA (Unión Tranviarios Automotor)', tipo: 'Obra Social Sindical', detalle: 'Realizamos estudios TAC, RMN, TAC, RX, DMO, ESPIROMETRIA y CONSULTORIO.' },
    { nombre: 'OSDOP (Docentes Privados)', tipo: 'Obra Social', detalle: 'Realizamos estudios TAC, RMN, TAC, RX, DMO, ESPIROMETRIA y CONSULTORIO.' },
    { nombre: 'DASUTeN (UTN)', tipo: 'Obra Social Universitaria', detalle: 'Realizamos estudios TAC, RMN, TAC, RX, DMO, ESPIROMETRIA y CONSULTORIO..' },
    { nombre: 'AMFFA (Farmacéuticos)', tipo: 'Mutual Profesional', detalle: 'Realizamos estudios TAC, RMN, TAC, RX, DMO, ESPIROMETRIA y CONSULTORIO.' },
    { nombre: 'Caja / Colegio Abogados', tipo: 'Caja Profesional', detalle: 'Realizamos estudios TAC, RMN, TAC, RX, DMO, ESPIROMETRIA y CONSULTORIO.' },
    { nombre: 'Caja de Médicos (Comei)', tipo: 'Caja Profesional', detalle: 'Realizamos estudios TAC, RMN, TAC, RX, DMO, ESPIROMETRIA y CONSULTORIO.' },
    { nombre: 'Colonia Suiza', tipo: 'Medicina Prepaga', detalle: 'Realizamos estudios TAC, RMN, TAC, RX, DMO, ESPIROMETRIA y CONSULTORIO..' }
  ]
};
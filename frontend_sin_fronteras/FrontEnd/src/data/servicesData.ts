import type { ServiceDetail, ServiceCategory } from '../types/services'

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'proteccion',
    name: 'Protección Humanitaria',
    description: 'Orientación informativa y apoyo documental para solicitudes de protección humanitaria.',
    icon: 'shield',
  },
  {
    id: 'estatus-trabajo',
    name: 'Estatus y Empleo',
    description: 'Preparación documental para permisos de trabajo, residencia y naturalización en EE.UU.',
    icon: 'briefcase',
  },
  {
    id: 'familia-alivio',
    name: 'Familia y Alivio Migratorio',
    description: 'Apoyo administrativo en peticiones familiares y organización de expedientes de perdón migratorio.',
    icon: 'people',
  },
  {
    id: 'procesos-corte',
    name: 'Procesos en Corte',
    description: 'Organización documental, control de avisos y apoyo administrativo para trámites vinculados a EOIR.',
    icon: 'scale',
  },
]

export const servicesData: ServiceDetail[] = [
  {
    id: 'asilo',
    slug: 'asilo',
    title: 'Asilo y Protección Migratoria',
    shortTitle: 'Asilo',
    category: 'Protección Humanitaria',
    categorySlug: 'proteccion',
    badge: 'Formulario I-589 · USCIS y Corte EOIR',
    icon: 'shield',
    estimatedTime: '6 meses a 2+ años',
    targetAudience: 'Personas que temen persecución en su país de origen por causales contempladas en la ley.',
    summary: 'Orientación informativa y apoyo documental para personas y familias que preparan su solicitud de asilo y documentación relacionada.',
    description: 'Te apoyamos en la organización cronológica de tu historia, compilación documental y preparación administrativa de formularios bajo tu dirección para tu trámite ante USCIS o la corte.',
    keyForm: 'Formulario I-589',
    whatIsIt: [
      'El asilo es una protección humanitaria contemplada por la ley de inmigración de EE.UU. para personas que no pueden o no desean regresar a su país debido a persecución pasada o a un temor bien fundado de persecución futura.',
      'La normativa distingue dos vías: el Asilo Afirmativo (presentado ante USCIS cuando no existe proceso abierto en corte) y el Asilo Defensivo (planteado dentro de un procedimiento ante un juez de inmigración).',
      'Nuestro equipo ofrece apoyo administrativo para ordenar tu expediente, coordinar traducciones, compilar documentos de respaldo y preparar tus formularios siguiendo tus instrucciones; no sustituimos la representación de un abogado de inmigración licenciado.',
    ],
    eligibility: [
      'Estar físicamente en territorio estadounidense o en un puerto de entrada.',
      'Acreditar persecución pasada o temor fundado basado en una de las 5 causales reconocidas: raza, religión, nacionalidad, pertenencia a un grupo social particular u opinión política.',
      'Presentar la solicitud dentro de 1 año posterior al ingreso a EE.UU. (salvo excepciones previstas por circunstancias extraordinarias o cambios de país).',
      'No haber participado en la persecución de otros ni contar con antecedentes penales descalificantes.',
    ],
    benefits: [
      'Información clara sobre el estatus de la solicitud mientras permanece en trámite ante la autoridad competente.',
      'Posibilidad de solicitar un Permiso de Trabajo (EAD) y Número de Seguro Social (SSN) al cumplir 150 días en el reloj de asilo del Formulario I-589.',
      'Inclusión de familiares directos elegibles (cónyuge e hijos solteros menores de 21 años) en la solicitud.',
      'Posibilidad de gestionar la Residencia Permanente (Green Card) al cumplirse 1 año desde la concesión del asilo.',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Orientación Inicial y Revisión Documental',
        description: 'Revisamos contigo la información general de tu situación, fechas clave y documentos disponibles para organizar los pasos administrativos.',
      },
      {
        step: 2,
        title: 'Preparación Documental del Formulario I-589',
        description: 'Asistimos en el llenado administrativo del formulario bajo tus instrucciones, organizamos traducciones y ordenamos los soportes documentales.',
      },
      {
        step: 3,
        title: 'Organización para Envío y Control de Huellas',
        description: 'Preparamos el paquete documental completo para que puedas presentarlo ante USCIS o la corte correspondiente, y te ayudamos a llevar control de tus citas biométricas.',
      },
      {
        step: 4,
        title: 'Apoyo en Permiso de Trabajo y Orden Previo',
        description: 'Te asistimos en la preparación administrativa de tu solicitud de empleo cuando corresponda y en la organización de documentos antes de tu entrevista o cita.',
      },
    ],
    requiredDocuments: [
      'Pasaporte original y documento de identidad nacional vigente.',
      'Registro de entrada I-94 o comprobante de fecha de ingreso.',
      'Documentos de respaldo disponibles: denuncias, fotos, cartas, mensajes o informes médicos.',
      'Partidas de nacimiento y matrimonio de cónyuge e hijos (con traducción certificada al inglés).',
      'Reportes informativos públicos o notas de prensa sobre las condiciones de tu país de origen.',
    ],
    faqs: [
      {
        question: '¿Cuándo puedo solicitar mi permiso de trabajo si pedí asilo?',
        answer: 'Por norma general, puede solicitarse el Documento de Autorización de Empleo (EAD) trascurridos 150 días desde que USCIS o la corte registró la recepción del Formulario I-589. Una vez cumplidos 180 días en el reloj de asilo, USCIS puede aprobar y emitir la tarjeta.',
      },
      {
        question: '¿Qué sucede si ya pasó más de un año desde que llegué a EE.UU.?',
        answer: 'La regla general exige presentar el asilo dentro del primer año, aunque existen excepciones previstas por cambios significativos en el país de origen, mantenimiento de otro estatus previo o circunstancias extraordinarias. Un abogado de inmigración licenciado debe evaluar si alguna excepción aplica a tu caso particular.',
      },
      {
        question: '¿Puedo viajar fuera de Estados Unidos mientras tengo asilo pendiente?',
        answer: 'No debes salir del país sin contar previamente con un permiso de viaje especial (Advance Parole). Además, regresar al país respecto del cual se solicita protección puede ocasionar que USCIS considere abandonada la solicitud.',
      },
    ],
    whatsappMessage: 'Hola Servicios Sin Fronteras, quiero recibir orientación informativa y apoyo documental sobre el Formulario I-589 de Asilo.',
    relatedSlugs: ['permiso-de-trabajo', 'apoyo-en-corte', 'ajuste-de-estatus'],
  },
  {
    id: 'permiso-de-trabajo',
    slug: 'permiso-de-trabajo',
    title: 'Permiso de Trabajo (EAD)',
    shortTitle: 'Permiso de trabajo',
    category: 'Estatus y Empleo',
    categorySlug: 'estatus-trabajo',
    badge: 'Formulario I-765 · USCIS',
    icon: 'briefcase',
    estimatedTime: '2 a 5 meses',
    targetAudience: 'Personas con trámites migratorios pendientes (asilo, ajuste, TPS, DACA, parole) que desean solicitar autorización de empleo.',
    summary: 'Apoyo administrativo y preparación documental del Formulario I-765 para gestionar tu tarjeta de autorización de empleo (EAD).',
    description: 'Te apoyamos en la compilación documental, revisión informativa de requisitos y preparación administrativa del Formulario I-765 bajo tus instrucciones.',
    keyForm: 'Formulario I-765',
    whatIsIt: [
      'El Documento de Autorización de Empleo (EAD por sus siglas en inglés) es la credencial emitida por el gobierno de Estados Unidos que autoriza a una persona no ciudadana elegible a desempeñar labores remuneradas en el país.',
      'Contar con un permiso de trabajo vigente facilita el acceso a empleos formales, la emisión de una tarjeta de Seguro Social oficial y la posibilidad de tramitar licencia de conducir en la mayoría de los estados.',
      'No es un estatus migratorio independiente, sino un beneficio derivado de un trámite principal abierto o un alivio concedido.',
    ],
    eligibility: [
      'Contar con un trámite migratorio base elegible (asilo pendiente con reloj activo, solicitud de ajuste I-485, TPS, DACA, parole elegible, etc.).',
      'No contar con antecedentes penales que impidan la autorización laboral según las reglas de USCIS.',
      'Cumplir los tiempos mínimos de espera establecidos para la categoría correspondiente.',
    ],
    benefits: [
      'Autorización formal para laborar en empleadores o negocios dentro de Estados Unidos.',
      'Posibilidad de solicitar el Número de Seguro Social (SSN) válido para empleo.',
      'Acceso a trámites estatales como licencias de conducir y servicios bancarios.',
      'Mayor estabilidad económica y organización administrativa para tu hogar.',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Revisión Informativa de Categoría',
        description: 'Revisamos contigo los recibos de tu trámite base para organizar los datos administrativos correspondientes a tu solicitud (c(8), c(9), a(12), entre otras).',
      },
      {
        step: 2,
        title: 'Compilación Documental y Fotos Reglamentarias',
        description: 'Verificamos tu recibo de caso base, revisamos especificaciones de fotografías tipo pasaporte y asistimos en el llenado administrativo del Formulario I-765.',
      },
      {
        step: 3,
        title: 'Preparación para Envío Digital o Físico',
        description: 'Organizamos tu paquete documental listo para su presentación ante USCIS y te orientamos sobre cómo rastrear tu número de recibo oficial.',
      },
      {
        step: 4,
        title: 'Seguimiento Informativo de Tarjeta y SSN',
        description: 'Te orientamos para verificar el estado de envío de tu tarjeta EAD en USCIS y los pasos administrativos para tramitar tu Seguro Social.',
      },
    ],
    requiredDocuments: [
      'Copia de pasaporte vigente o documento de identidad oficial con foto.',
      'Copia del aviso de recibo (Notice of Action I-797C) de tu trámite migratorio principal.',
      'Registro I-94 o comprobante de ingreso, si aplica.',
      'Dos fotos idénticas a color tipo pasaporte estadounidense (2x2 pulgadas).',
      'Copia de permiso de trabajo anterior (en casos de renovación).',
    ],
    faqs: [
      {
        question: '¿Cuándo debo renovar mi permiso de trabajo si está por vencer?',
        answer: 'Suele recomendarse iniciar la preparación de renovación hasta 180 días antes de la fecha de vencimiento para aprovechar las extensiones automáticas vigentes en las categorías elegibles según USCIS.',
      },
      {
        question: '¿Si me aprueban el permiso de trabajo ya tengo residencia?',
        answer: 'No. El permiso de trabajo es una autorización temporal para laborar mientras se resuelve el trámite principal. La residencia (Green Card) depende de la decisión sobre el proceso de fondo.',
      },
    ],
    whatsappMessage: 'Hola Servicios Sin Fronteras, quiero apoyo administrativo para preparar o renovar mi Permiso de Trabajo.',
    relatedSlugs: ['asilo', 'ajuste-de-estatus', 'peticion-familiar'],
  },
  {
    id: 'peticion-familiar',
    slug: 'peticion-familiar',
    title: 'Petición Familiar',
    shortTitle: 'Petición Familiar',
    category: 'Familia y Alivio Migratorio',
    categorySlug: 'familia-alivio',
    badge: 'Formulario I-130 · USCIS',
    icon: 'people',
    estimatedTime: '8 meses a varios años',
    targetAudience: 'Ciudadanos y residentes permanentes que desean presentar una petición familiar para cónyuges, hijos, padres o hermanos.',
    summary: 'Apoyo informativo y preparación documental para ciudadanos y residentes que desean presentar una petición familiar ante USCIS.',
    description: 'Asistimos a ciudadanos estadounidenses y residentes permanentes en la organización de documentos, traducciones y llenado administrativo para sus peticiones familiares bajo su dirección.',
    keyForm: 'Formulario I-130 / I-130A',
    whatIsIt: [
      'La petición familiar es uno de los pilares del sistema migratorio de EE.UU. Permite que un ciudadano estadounidense o residente permanente actúe como peticionario ante USCIS para un familiar calificado.',
      'Existen dos grandes grupos: Familiares Inmediatos de ciudadanos (cónyuges, hijos menores solteros y padres, sin límite de cupo anual) y Categorías de Preferencia Familiar (hijos mayores, casados o hermanos, sujetos al Boletín de Visas).',
      'Un expediente bien organizado desde el inicio ayuda a reducir errores formales y posibles solicitudes de evidencia adicional (RFE).',
    ],
    eligibility: [
      'Peticionario ciudadano de EE.UU.: Puede presentar petición para cónyuge, hijos solteros o casados, padres (si tiene 21+ años) y hermanos.',
      'Peticionario residente permanente (LPR): Puede presentar petición para cónyuge e hijos solteros.',
      'Acreditar el vínculo familiar real mediante actas civiles válidas y documentación de soporte.',
      'Cumplir con los requisitos de patrocinio económico (Affidavit of Support I-864) en la etapa correspondiente.',
    ],
    benefits: [
      'Avance estructurado hacia la visa de inmigrante o residencia permanente para familiares elegibles.',
      'Expediente civil y financiero ordenado con traducciones certificadas al inglés.',
      'Posibilidad de preparar documentación conjunta cuando el beneficiario califica para ajuste en EE.UU.',
      'Mayor claridad administrativa sobre cada etapa del proceso familiar.',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Revisión Informativa de Categoría y Tiempos',
        description: 'Revisamos contigo la información pública del Boletín de Visas y los requisitos documentales según el vínculo familiar.',
      },
      {
        step: 2,
        title: 'Organización del Expediente Documental',
        description: 'Recopilamos y ordenamos actas de nacimiento, matrimonio, traducciones y documentos financieros del peticionario.',
      },
      {
        step: 3,
        title: 'Preparación Administrativa del Formulario I-130',
        description: 'Preparamos el formulario y el paquete documental bajo tus instrucciones para su envío a USCIS y posterior seguimiento del recibo.',
      },
      {
        step: 4,
        title: 'Apoyo Documental para NVC o Cita de Residencia',
        description: 'Te asistimos en la organización administrativa de los pasos del Centro Nacional de Visas (NVC) o de la carpeta para tu cita.',
      },
    ],
    requiredDocuments: [
      'Prueba de estatus del peticionario: Pasaporte estadounidense, certificado de naturalización o Green Card.',
      'Partidas de nacimiento de peticionario y beneficiario con traducciones certificadas.',
      'Actas de matrimonio y sentencias de divorcio de uniones previas, si aplican.',
      'Documentos de respaldo del vínculo conyugal (fotos familiares, cuentas conjuntas, contratos de arrendamiento).',
      'Declaraciones de impuestos recientes (Formulario 1040 y W-2) del patrocinador.',
    ],
    faqs: [
      {
        question: '¿Qué es un matrimonio de buena fe para USCIS?',
        answer: 'USCIS solicita evidencia de que el matrimonio corresponde a una relación real y no fue contraído únicamente con fines migratorios. Suele respaldarse con documentación financiera conjunta, comprobantes de domicilio y declaraciones organizadas en el expediente.',
      },
      {
        question: '¿Puede un residente permanente pedir a sus padres?',
        answer: 'No. La normativa establece que únicamente los ciudadanos estadounidenses mayores de 21 años pueden presentar una petición familiar para sus padres.',
      },
    ],
    whatsappMessage: 'Hola Servicios Sin Fronteras, deseo orientación informativa y apoyo documental para una Petición Familiar.',
    relatedSlugs: ['ajuste-de-estatus', 'waiver-perdon-migratorio', 'naturalizacion'],
  },
  {
    id: 'cancelacion-de-remocion',
    slug: 'cancelacion-de-remocion',
    title: 'Cancelación de Remoción',
    shortTitle: 'Cancelación de remoción',
    category: 'Procesos en Corte',
    categorySlug: 'procesos-corte',
    badge: 'Formulario EOIR-42B / EOIR-42A',
    icon: 'columns',
    estimatedTime: '1 a 3+ años',
    targetAudience: 'Personas con procesos abiertos ante la corte de inmigración que necesitan organizar su documentación de presencia y arraigo.',
    summary: 'Información general y apoyo en la recopilación documental para expedientes de cancelación de remoción que se revisan con un abogado licenciado.',
    description: 'Te ayudamos a recopilar, traducir y organizar tu historial de presencia física de 10 años, registros y documentos de respaldo para que los evalúes junto a un abogado de inmigración licenciado.',
    keyForm: 'Formulario EOIR-42B / EOIR-42A',
    whatIsIt: [
      'La Cancelación de Remoción es un alivio contemplado únicamente dentro de procedimientos ante un juez de la Corte de Inmigración (EOIR).',
      'Si un juez de inmigración otorga este alivio bajo la sección 240A(b), cancela el procedimiento de remoción y permite acceder al estatus de Residente Permanente (Green Card).',
      'Por tratarse de un procedimiento judicial exigente, su evaluación jurídica y presentación ante el juez corresponden exclusivamente a un abogado de inmigración licenciado; nuestro rol se limita al apoyo administrativo y organización documental.',
    ],
    eligibility: [
      'Haber mantenido presencia física continua en EE.UU. durante al menos 10 años previos a la notificación correspondiente.',
      'Tener un familiar calificado: cónyuge, padre o hijo menor de 21 años ciudadano estadounidense o residente permanente.',
      'Demostrar ante el juez que la remoción causaría "sufrimiento excepcional y extremadamente inusual" a dicho familiar.',
      'Acreditar buen carácter moral durante el período exigido y no contar con condenas descalificantes.',
    ],
    benefits: [
      'Claridad informativa sobre los requisitos generales y el tipo de evidencia documental solicitada.',
      'Carpeta cronológica de 10 años de presencia física ordenada, traducida y lista para revisión legal.',
      'Información sobre la autorización de empleo (EAD) mientras el procedimiento permanece activo.',
      'Ahorro de tiempo al llegar con la documentación organizada ante tu abogado licenciado.',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Organización del Historial de 10 Años',
        description: 'Te ayudamos a recopilar y ordenar recibos, declaraciones de impuestos y registros que documenten tu presencia física continua.',
      },
      {
        step: 2,
        title: 'Recopilación de Informes y Soportes',
        description: 'Organizamos documentos médicos, escolares y cartas de respaldo solicitados por ti o indicados por tu abogado licenciado.',
      },
      {
        step: 3,
        title: 'Preparación Documental del Formulario EOIR-42B',
        description: 'Asistimos en la transcripción administrativa de datos en el formulario bajo tus instrucciones para su revisión legal previa.',
      },
      {
        step: 4,
        title: 'Carpeta Organizada para Representación Legal',
        description: 'Dejamos tu expediente foliado, traducido y ordenado para que un abogado de inmigración licenciado te represente en tu audiencia.',
      },
    ],
    requiredDocuments: [
      'Comprobantes continuos de presencia por 10 años: declaraciones de impuestos, contratos de alquiler, facturas de servicios y registros escolares.',
      'Certificados de nacimiento de hijos nacidos en EE.UU. o actas de matrimonio con ciudadano/residente.',
      'Informes médicos o psicológicos del familiar calificado, cuando correspondan.',
      'Cartas de recomendación de iglesias, empleadores y líderes comunitarios.',
      'Registros de antecedentes o disposiciones certificadas, si aplica.',
    ],
    faqs: [
      {
        question: '¿Qué es el "sufrimiento excepcional y extremadamente inusual"?',
        answer: 'Es un estándar legal estricto evaluado por un juez de inmigración, superior a la dificultad habitual de una separación familiar. Su valoración jurídica debe realizarla un abogado de inmigración licenciado con base en pruebas médicas, educativas o familiares.',
      },
      {
        question: '¿Puedo solicitar la cancelación de remoción si no tengo corte?',
        answer: 'No. Este alivio no se solicita ante USCIS; únicamente existe dentro de procedimientos activos ante la Corte de Inmigración (EOIR).',
      },
    ],
    whatsappMessage: 'Hola Servicios Sin Fronteras, tengo un proceso en corte y necesito apoyo administrativo y organización de documentos para Cancelación de Remoción.',
    relatedSlugs: ['apoyo-en-corte', 'fianza', 'asilo'],
  },
  {
    id: 'visa-vawa',
    slug: 'visa-vawa',
    title: 'Visa VAWA (Ley de Violencia contra las Mujeres)',
    shortTitle: 'Visa VAWA',
    category: 'Protección Humanitaria',
    categorySlug: 'proteccion',
    badge: 'Formulario I-360 Confidencial · USCIS',
    icon: 'heart',
    estimatedTime: '1.5 a 3 años',
    targetAudience: 'Personas de cualquier género que sufrieron maltrato por parte de cónyuge, padre o hijo ciudadano/residente.',
    summary: 'Orientación informativa y apoyo documental confidencial para auto-peticiones bajo VAWA, sin requerir la participación del agresor.',
    description: 'Te brindamos un espacio seguro, humano y confidencial para organizar tu documentación y preparar administrativamente tu paquete bajo tu dirección.',
    keyForm: 'Formulario I-360',
    whatIsIt: [
      'VAWA (Violence Against Women Act) es un programa federal que permite a personas que sufrieron violencia doméstica o crueldad extrema presentar una auto-petición ante USCIS sin el conocimiento ni el consentimiento del familiar agresor.',
      'A pesar de su nombre histórico, el programa contempla la misma protección para mujeres y hombres elegibles.',
      'La información de los trámites VAWA cuenta con protecciones federales de confidencialidad (8 U.S.C. § 1367), y nuestro apoyo administrativo se enfoca en ayudarte a organizar tu documentación de forma segura.',
    ],
    eligibility: [
      'Estar o haber estado casado(a) con ciudadano o residente, o ser hijo/padre de un familiar ciudadano o residente.',
      'Haber residido con dicho familiar en algún momento.',
      'Acreditar abuso físico, violencia psicológica o crueldad extrema.',
      'Haber contraído el matrimonio de buena fe (en el caso de cónyuges) y demostrar buen carácter moral.',
    ],
    benefits: [
      'Proceso confidencial sin notificación ni participación de la persona agresora.',
      'Auto-petición independiente sin requerir firmas ni patrocinio económico del agresor.',
      'Posibilidad de solicitar autorización de empleo (EAD) y Seguro Social durante el proceso.',
      'Vía contemplada hacia la Residencia Permanente (Green Card) para solicitantes aprobados.',
      'Acceso a información sobre programas comunitarios y de apoyo protegidos.',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Orientación Inicial en Entorno Seguro',
        description: 'Escuchamos tu consulta con estricta confidencialidad y te ayudamos a definir una dirección postal segura para tu correspondencia.',
      },
      {
        step: 2,
        title: 'Recopilación Confidencial de Documentación',
        description: 'Organizamos tu relato escrito, comprobantes de convivencia, traducciones y documentos de respaldo.',
      },
      {
        step: 3,
        title: 'Preparación del Paquete I-360',
        description: 'Estructuramos el formulario y los anexos bajo tus instrucciones para que puedas enviarlos a USCIS o compartirlos con un abogado licenciado.',
      },
      {
        step: 4,
        title: 'Seguimiento Informativo y Próximos Pasos',
        description: 'Te orientamos sobre el significado de los avisos oficiales recibidos (como Prima Facie) y el orden documental de etapas posteriores.',
      },
    ],
    requiredDocuments: [
      'Declaración personal detallada escrita por el solicitante sobre las situaciones vividas.',
      'Copias que acrediten ciudadanía o residencia del familiar (si están disponibles).',
      'Acta de matrimonio y documentos de convivencia conjunta (cartas, recibos, fotos).',
      'Evaluaciones psicológicas o reportes policiales/médicos, si existen.',
      'Certificados de antecedentes que respalden buen carácter moral.',
    ],
    faqs: [
      {
        question: '¿Si nunca llamé a la policía, puedo informarme sobre VAWA?',
        answer: 'Sí. La normativa contempla distintas formas de documentación de respaldo además de reportes policiales, como evaluaciones profesionales, testimonios y declaraciones personales. Para confirmar elegibilidad legal, conviene consultar con un abogado licenciado.',
      },
      {
        question: '¿Los hombres maltratados pueden aplicar a VAWA?',
        answer: 'Sí. La ley federal ampara sin distinción de género a cónyuges, padres o hijos que cumplan los requisitos del programa.',
      },
    ],
    whatsappMessage: 'Hola Servicios Sin Fronteras, deseo orientación confidencial y apoyo documental sobre el Formulario I-360 (VAWA).',
    relatedSlugs: ['visa-u', 'ajuste-de-estatus', 'permiso-de-trabajo'],
  },
  {
    id: 'visa-u',
    slug: 'visa-u',
    title: 'Visa U para Víctimas de Delitos',
    shortTitle: 'Visa U',
    category: 'Protección Humanitaria',
    categorySlug: 'proteccion',
    badge: 'Formulario I-918 · USCIS',
    icon: 'shield',
    estimatedTime: '4 a 5+ años (con etapas intermedias)',
    targetAudience: 'Personas que fueron víctimas de delitos calificados en EE.UU. y cooperaron con las autoridades.',
    summary: 'Orientación informativa y organización documental del Formulario I-918 para víctimas de delitos que cooperaron con las autoridades.',
    description: 'Te apoyamos en la organización de documentos, preparación administrativa de anexos para certificación policial y estructuración del Formulario I-918 bajo tu dirección.',
    keyForm: 'Formulario I-918 / Suplemento B',
    whatIsIt: [
      'La Visa U es un programa federal diseñado para fortalecer la cooperación con las autoridades policiales y brindar protección a víctimas de ciertos delitos cometidos en Estados Unidos.',
      'La normativa contempla solicitudes de dispensa (Formulario I-192) para determinadas causales de inadmisibilidad, las cuales conviene revisar con un abogado de inmigración licenciado.',
      'Permite incluir como derivados elegibles a cónyuges e hijos menores de edad (y a padres o hermanos menores si el solicitante principal tiene menos de 21 años).',
    ],
    eligibility: [
      'Haber sido víctima directa o indirecta de un delito incluido en la lista federal aplicable.',
      'Acreditar daño físico o mental sustancial derivado del incidente.',
      'Poseer información sobre el hecho y haber cooperado con la policía, fiscalía o tribunal.',
      'Contar con la certificación oficial firmada por la agencia competente (Formulario I-918 Suplemento B).',
    ],
    benefits: [
      'Estatus de no inmigrante por un período inicial de 4 años en caso de aprobación.',
      'Posibilidad de recibir permiso de trabajo (EAD) bajo la Determinación de Buena Fe (BFD) según criterios de USCIS.',
      'Inclusión de familiares derivados elegibles en la solicitud.',
      'Posibilidad de solicitar la Residencia Permanente (Green Card) tras 3 años continuos con estatus Visa U.',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Revisión Documental del Reporte Policial',
        description: 'Organizamos la copia del informe policial y la documentación base para facilitar la evaluación de elegibilidad.',
      },
      {
        step: 2,
        title: 'Apoyo Administrativo para Certificación I-918B',
        description: 'Ordenamos los documentos y anexos informativos necesarios para solicitar la firma de la certificación ante la agencia correspondiente.',
      },
      {
        step: 3,
        title: 'Organización del Expediente y Formularios',
        description: 'Compilamos reportes médicos, traducciones y formularios administrativos bajo tus instrucciones para revisión legal previa si aplica.',
      },
      {
        step: 4,
        title: 'Control de Envío y Seguimiento de Recibos',
        description: 'Preparamos tu expediente para envío a USCIS y te orientamos para consultar el seguimiento de tus recibos oficiales.',
      },
    ],
    requiredDocuments: [
      'Reporte policial completo del incidente.',
      'Formulario de Certificación I-918 Suplemento B firmado por la autoridad competente.',
      'Declaración personal del solicitante describiendo los hechos y sus efectos.',
      'Registros médicos, comprobantes hospitalarios o evaluaciones psicológicas.',
      'Actas de nacimiento y matrimonio de los familiares derivados incluidos.',
    ],
    faqs: [
      {
        question: '¿Cuánto tiempo dura la certificación policial antes de vencer?',
        answer: 'El Formulario I-918 Suplemento B tiene una vigencia de 6 meses desde la fecha de firma del oficial certificador y debe presentarse ante USCIS dentro de ese plazo.',
      },
      {
        question: '¿Si el delito ocurrió hace varios años aún puedo informarme sobre esta opción?',
        answer: 'Sí. La normativa no establece un límite fijo de antigüedad del incidente, siempre que la agencia certificadora correspondiente confirme la cooperación y firme el Suplemento B.',
      },
    ],
    whatsappMessage: 'Hola Servicios Sin Fronteras, quiero orientación informativa y apoyo documental sobre la Visa U.',
    relatedSlugs: ['visa-vawa', 'permiso-de-trabajo', 'ajuste-de-estatus'],
  },
  {
    id: 'naturalizacion',
    slug: 'naturalizacion',
    title: 'Naturalización y Ciudadanía',
    shortTitle: 'Naturalización',
    category: 'Estatus y Empleo',
    categorySlug: 'estatus-trabajo',
    badge: 'Formulario N-400 · USCIS',
    icon: 'card',
    estimatedTime: '5 a 10 meses',
    targetAudience: 'Residentes permanentes que cumplen el tiempo requerido para solicitar la ciudadanía estadounidense.',
    summary: 'Apoyo administrativo en la preparación del Formulario N-400, organización documental y material de estudio para el examen cívico y de inglés.',
    description: 'Te acompañamos en la organización de tus documentos, llenado administrativo del formulario bajo tus instrucciones y práctica informativa para el examen de ciudadanía.',
    keyForm: 'Formulario N-400',
    whatIsIt: [
      'La naturalización es el proceso mediante el cual un residente permanente (titular de Green Card) solicita convertirse en ciudadano de los Estados Unidos.',
      'Obtener la ciudadanía otorga derechos plenos como el pasaporte estadounidense, el derecho al voto y estabilidad permanente sin renovaciones de tarjeta de residencia.',
      'Te ayudamos a ordenar tu historial de viajes, declaraciones de impuestos y documentos requeridos; si existen viajes prolongados o antecedentes complejos, recomendamos consultar previamente con un abogado de inmigración licenciado.',
    ],
    eligibility: [
      'Tener al menos 18 años de edad.',
      'Haber sido residente permanente durante 5 años (o 3 años si estás casado y convives con un ciudadano estadounidense).',
      'Cumplir con los requisitos de presencia física continua en EE.UU. (30 meses en 5 años o 18 meses bajo la regla de 3 años).',
      'Demostrar buen carácter moral y cumplimiento tributario.',
      'Acreditar conocimientos básicos de inglés e historia/cívica de EE.UU. (salvo exenciones por edad o médicas).',
    ],
    benefits: [
      'Acceso al pasaporte estadounidense y protección consular en el exterior.',
      'Estatus definitivo sin necesidad de renovaciones periódicas de tarjeta.',
      'Derecho al voto en elecciones locales, estatales y federales.',
      'Posibilidad de presentar peticiones familiares en categorías prioritarias.',
      'Acceso a becas federales y empleos reservados para ciudadanos estadounidenses.',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Revisión Documental de Fechas y Requisitos',
        description: 'Organizamos tu historial de viajes al exterior, comprobantes de impuestos y documentación general para verificar que esté completa.',
      },
      {
        step: 2,
        title: 'Preparación Administrativa del Formulario N-400',
        description: 'Asistimos en el llenado ordenado del formulario con base en tus datos y en la recopilación de los documentos de respaldo.',
      },
      {
        step: 3,
        title: 'Orientación de Estudio para Examen Cívico e Inglés',
        description: 'Te compartimos material oficial de estudio y practicamos contigo las preguntas cívicas públicas de USCIS.',
      },
      {
        step: 4,
        title: 'Organización para Entrevista y Juramentación',
        description: 'Te ayudamos a ordenar tu carpeta de documentos originales y copias para el día de tu entrevista y te orientamos sobre la ceremonia.',
      },
    ],
    requiredDocuments: [
      'Copia de tu Tarjeta de Residencia Permanente (Green Card) por ambos lados.',
      'Pasaportes vigentes y pasaportes anteriores con registro de viajes.',
      'Declaraciones de impuestos (Tax Transcripts del IRS) de los últimos 3 o 5 años.',
      'Acta de matrimonio y comprobantes de vida en común (si aplica la regla de 3 años).',
      'Disposiciones judiciales certificadas en caso de cualquier infracción previa.',
    ],
    faqs: [
      {
        question: '¿Puedo presentar el examen de ciudadanía en español?',
        answer: 'Sí, si cumples con la regla 50/20 (50 años de edad y 20 años como residente) o la regla 55/15 (55 años de edad y 15 como residente), o si cuentas con una exención médica certificada en el Formulario N-648.',
      },
      {
        question: '¿Con cuánta anticipación puedo enviar el Formulario N-400?',
        answer: 'USCIS permite presentar la solicitud hasta 90 días calendario antes de cumplir el aniversario de 3 o 5 años como residente permanente.',
      },
    ],
    whatsappMessage: 'Hola Servicios Sin Fronteras, quiero apoyo administrativo y documental para mi proceso de Naturalización.',
    relatedSlugs: ['ajuste-de-estatus', 'peticion-familiar', 'permiso-de-trabajo'],
  },
  {
    id: 'waiver-perdon-migratorio',
    slug: 'waiver-perdon-migratorio',
    title: 'Waiver / Perdón Migratorio',
    shortTitle: 'Waiver / Perdón Migratorio',
    category: 'Familia y Alivio Migratorio',
    categorySlug: 'familia-alivio',
    badge: 'Formularios I-601 / I-601A / I-212 · USCIS',
    icon: 'columns',
    estimatedTime: '12 a 24 meses',
    targetAudience: 'Personas con causales de inadmisibilidad que necesitan reunir y organizar documentación para solicitar un perdón migratorio.',
    summary: 'Orientación informativa y organización de documentos de respaldo para solicitudes de perdón migratorio ante USCIS.',
    description: 'Te ayudamos a recopilar, traducir y estructurar documentación médica, financiera y familiar para acompañar tu solicitud bajo revisión de un abogado de inmigración licenciado.',
    keyForm: 'Formularios I-601 e I-601A',
    whatIsIt: [
      'Un Waiver o Perdón Migratorio es una dispensa evaluada por USCIS para determinadas causales de inadmisibilidad que impedirían recibir una visa de inmigrante o la residencia.',
      'El perdón provisional I-601A permite a solicitantes elegibles gestionar la dispensa por presencia indocumentada antes de salir a su entrevista consular.',
      'Dado que demostrar "dificultad extrema" (extreme hardship) implica argumentos jurídicos complejos, recomendamos que un abogado de inmigración licenciado revise la estrategia legal mientras nuestro equipo apoya en la organización documental.',
    ],
    eligibility: [
      'Contar con un familiar calificado (cónyuge o padre/madre ciudadano estadounidense o residente permanente, según el formulario).',
      'Documentar la dificultad extrema que enfrentaría el familiar calificado ante la separación o reubicación.',
      'Contar con una petición base aprobada (como el Formulario I-130) y verificar la ausencia de otras causales no dispensables.',
    ],
    benefits: [
      'Información clara sobre los tipos de evidencia médica, financiera y familiar habitualmente solicitados.',
      'Documentación y traducciones ordenadas y listas para evaluación con un abogado licenciado.',
      'Mayor control administrativo de recibos y plazos durante la fase previa al proceso consular.',
      'Claridad en el seguimiento documental para tu núcleo familiar.',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Revisión Preliminar de Documentos',
        description: 'Recopilamos recibos y antecedentes administrativos para facilitar la evaluación legal de inadmisibilidad con un abogado licenciado.',
      },
      {
        step: 2,
        title: 'Recopilación de Soportes Documentales',
        description: 'Organizamos historiales médicos, comprobantes financieros, traducciones y documentos familiares de respaldo.',
      },
      {
        step: 3,
        title: 'Organización y Ensamblaje Documental',
        description: 'Estructuramos y foliamos los formularios y anexos bajo tus instrucciones para revisión legal previa a su presentación.',
      },
      {
        step: 4,
        title: 'Seguimiento de Recibos y Fase Consular',
        description: 'Te apoyamos en el control administrativo de recibos y en el orden de documentos para la etapa consular.',
      },
    ],
    requiredDocuments: [
      'Prueba de ciudadanía o residencia de tu cónyuge o padre/madre calificado.',
      'Historiales clínicos y recetas médicas del familiar calificado, si aplican.',
      'Evaluaciones profesionales que documenten el impacto familiar.',
      'Declaraciones de impuestos, hipotecas, estados de cuenta y obligaciones financieras.',
      'Aviso de aprobación de la petición familiar I-130.',
    ],
    faqs: [
      {
        question: '¿Los hijos ciudadanos califican como familiares para el perdón I-601A por presencia indocumentada?',
        answer: 'Para el perdón provisional I-601A por presencia indocumentada, la normativa requiere que el familiar calificado sea un cónyuge o padre ciudadano o residente, aunque la situación de los hijos puede considerarse como factor que impacta al familiar calificado.',
      },
      {
        question: '¿Qué es el perdón provisional I-601A?',
        answer: 'Es un trámite que permite solicitar ante USCIS la aprobación provisional del perdón por presencia indocumentada antes de viajar al consulado en el país de origen para la entrevista de visa de inmigrante.',
      },
    ],
    whatsappMessage: 'Hola Servicios Sin Fronteras, necesito apoyo administrativo para organizar documentos de un Waiver / Perdón Migratorio.',
    relatedSlugs: ['peticion-familiar', 'ajuste-de-estatus', 'cancelacion-de-remocion'],
  },
  {
    id: 'apoyo-en-corte',
    slug: 'apoyo-en-corte',
    title: 'Apoyo Administrativo en Corte Migratoria',
    shortTitle: 'Apoyo en Corte',
    category: 'Procesos en Corte',
    categorySlug: 'procesos-corte',
    badge: 'Orientación Documental · Sistema EOIR',
    icon: 'columns',
    estimatedTime: 'Según calendario de la corte (EOIR)',
    targetAudience: 'Personas con citaciones o procedimientos abiertos en la Corte de Inmigración que necesitan organizar su documentación y avisos.',
    summary: 'Organización de expedientes, seguimiento informativo de fechas y apoyo administrativo para personas con procesos ante la Corte de Inmigración (EOIR).',
    description: 'Te ayudamos a organizar tu Notificación de Comparecencia (NTA), llevar control de tus fechas, preparar documentos administrativos bajo tu dirección y ordenar tu carpeta para revisión de un abogado licenciado.',
    keyForm: 'Notificación NTA / Formulario EOIR-33',
    whatIsIt: [
      'La Corte de Inmigración (EOIR) es un tribunal administrativo del Departamento de Justicia donde se tramitan procedimientos de remoción y solicitudes de alivio.',
      'En audiencias judiciales únicamente un abogado de inmigración licenciado o un representante acreditado por el DOJ puede representarte frente al juez. Servicios Sin Fronteras LLC no ofrece representación en corte, sino apoyo administrativo, organización documental y orientación informativa.',
      'Nunca debes ignorar una citación de corte, ya que no presentarse puede derivar en una orden de remoción en ausencia.',
    ],
    eligibility: [
      'Haber recibido una Notificación de Comparecencia (Notice to Appear - NTA) o aviso de audiencia.',
      'Contar con un Número de Extranjero (A-Number) activo en el sistema público de la EOIR.',
      'Necesitar apoyo para organizar documentación, traducciones, control de fechas o actualización administrativa de dirección.',
    ],
    benefits: [
      'Control ordenado de fechas de audiencia y avisos oficiales para ayudarte a no perder citaciones.',
      'Expediente foliado, traducido y listo para entregar a un abogado de inmigración licenciado.',
      'Apoyo administrativo en el llenado del Formulario EOIR-33 de cambio de dirección bajo tus instrucciones.',
      'Orientación informativa sobre el uso de los canales oficiales de consulta de la EOIR.',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Revisión Administrativa de tu Notificación (NTA)',
        description: 'Revisamos contigo tus datos generales, Número A y las fechas publicadas en el sistema oficial de información de la EOIR.',
      },
      {
        step: 2,
        title: 'Control de Avisos y Actualización de Dirección',
        description: 'Te ayudamos a mantener ordenadas tus notificaciones de audiencia y a preparar el formulario administrativo EOIR-33 si cambiaste de domicilio.',
      },
      {
        step: 3,
        title: 'Compilación y Traducción de Documentos',
        description: 'Ordenamos, indexamos y coordinamos traducciones de tus documentos de respaldo bajo tus instrucciones.',
      },
      {
        step: 4,
        title: 'Carpeta Lista para tu Abogado Licenciado',
        description: 'Entregamos tu expediente organizado para que un abogado de inmigración licenciado pueda evaluarlo y representarte en audiencia.',
      },
    ],
    requiredDocuments: [
      'Copia completa de tu Notificación de Comparecencia (Notice to Appear - NTA).',
      'Notificaciones de fecha y hora emitidas por la corte de inmigración (Hearing Notices).',
      'Tu A-Number (número de 9 dígitos que empieza con la letra A).',
      'Copia de solicitudes migratorias presentadas previamente ante USCIS o la corte.',
      'Comprobantes de tu dirección actual para mantener actualizado el Formulario EOIR-33.',
    ],
    faqs: [
      {
        question: '¿Qué pasa si no puedo asistir a mi fecha de corte programada?',
        answer: 'Faltar a una audiencia programada puede resultar en una orden de remoción en ausencia emitida por el juez. Ante cualquier emergencia, contacta de inmediato a un abogado de inmigración licenciado para evaluar los recursos legales disponibles.',
      },
      {
        question: '¿Puedo solicitar el cambio de corte a otra ciudad si me mudé de estado?',
        answer: 'La normativa contempla la Moción de Cambio de Sede (Motion for Change of Venue) respaldada con pruebas del nuevo domicilio. Para redactar y presentar dicha moción ante el juez, se recomienda contar con un abogado licenciado; nosotros podemos ayudarte a reunir tus comprobantes y preparar tu actualización de dirección.',
      },
    ],
    whatsappMessage: 'Hola Servicios Sin Fronteras, tengo una fecha en corte y necesito apoyo administrativo y organización de documentos.',
    relatedSlugs: ['cancelacion-de-remocion', 'asilo', 'fianza'],
  },
  {
    id: 'apelacion',
    slug: 'apelacion',
    title: 'Apelación Migratoria',
    shortTitle: 'Apelación',
    category: 'Procesos en Corte',
    categorySlug: 'procesos-corte',
    badge: 'EOIR-26 (BIA) · Formulario I-290B (AAO)',
    icon: 'shield',
    estimatedTime: '6 a 18 meses',
    targetAudience: 'Personas que recibieron una decisión adversa y necesitan reunir su expediente con urgencia dentro del plazo de 30 días.',
    summary: 'Información general sobre plazos y apoyo en la recopilación documental urgente para procesos de apelación ante el BIA o la AAO.',
    description: 'Te ayudamos a reunir copias de la decisión, recibos y expedientes previos dentro del plazo crítico de 30 días para que un abogado de inmigración licenciado evalúe y presente tu apelación.',
    keyForm: 'EOIR-26 (BIA) e I-290B (AAO / USCIS)',
    whatIsIt: [
      'Una apelación es un recurso formal ante una instancia superior (la Junta de Apelaciones de Inmigración - BIA o la Oficina de Apelaciones Administrativas - AAO) para solicitar la revisión de una decisión adversa.',
      'Los plazos son estrictos: habitualmente existen solo 30 días calendario desde la fecha de la decisión para presentar la notificación correspondiente.',
      'Debido a que las apelaciones exigen análisis jurídico y redacción de alegatos legales (briefs), deben ser evaluadas y presentadas por un abogado de inmigración licenciado; nuestro apoyo se enfoca en reunir y organizar tu documentación con rapidez.',
    ],
    eligibility: [
      'Haber recibido recientemente una decisión desfavorable emitida por un juez de la EOIR o por USCIS.',
      'Actuar dentro del plazo límite de 30 días calendario desde la emisión o notificación.',
      'Contar con valoración de un abogado licenciado sobre posibles errores de hecho, derecho o procedimiento.',
    ],
    benefits: [
      'Información clara sobre los plazos críticos para no perder la ventana de apelación.',
      'Recopilación rápida del expediente previo y copias íntegras de la decisión.',
      'Organización documental y traducciones listas para revisión inmediata por un abogado licenciado.',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Verificación Urgente de Fechas y Avisos',
        description: 'Revisamos contigo la fecha de emisión de la decisión para organizar tu documentación dentro del margen de 30 días.',
      },
      {
        step: 2,
        title: 'Compilación del Expediente Previo',
        description: 'Reunimos copias completas de la orden, recibos oficiales y documentos presentados en primera instancia.',
      },
      {
        step: 3,
        title: 'Organización de Anexos y Traducciones',
        description: 'Ordenamos y coordinamos traducciones de cualquier documento adicional que necesites integrar a tu carpeta.',
      },
      {
        step: 4,
        title: 'Entrega Organizada para Revisión Legal',
        description: 'Dejamos tu expediente estructurado y listo para que un abogado de inmigración licenciado redacte y presente el recurso legal correspondiente.',
      },
    ],
    requiredDocuments: [
      'Copia íntegra de la orden o decisión emitida por el juez o por USCIS.',
      'Sobre o aviso de notificación para confirmar el cómputo de los 30 días.',
      'Copia de las solicitudes iniciales y documentos presentados anteriormente.',
      'Documentación adicional de respaldo que desees compartir con tu abogado licenciado.',
    ],
    faqs: [
      {
        question: '¿Cuánto tiempo tengo para apelar una decisión de un juez de inmigración?',
        answer: 'El plazo general es de 30 días calendario a partir de la fecha en que se emitió o envió la decisión. Consulta de inmediato con un abogado de inmigración licenciado para evaluar si procede presentar una apelación.',
      },
      {
        question: '¿Qué sucede con la orden mientras el BIA revisa una apelación presentada a tiempo?',
        answer: 'En numerosos casos de apelación oportuna de una orden de remoción ante el BIA, la normativa contempla una suspensión automática (Automatic Stay of Removal) mientras se resuelve el recurso; confirma siempre el alcance en tu caso con un abogado licenciado.',
      },
    ],
    whatsappMessage: 'Hola Servicios Sin Fronteras, recibí una decisión adversa y necesito apoyo urgente para organizar mis documentos de apelación.',
    relatedSlugs: ['apoyo-en-corte', 'cancelacion-de-remocion', 'fianza'],
  },
  {
    id: 'fianza',
    slug: 'fianza',
    title: 'Fianza de Inmigración (Bond Hearing)',
    shortTitle: 'Fianza',
    category: 'Procesos en Corte',
    categorySlug: 'procesos-corte',
    badge: 'Orientación Prioritaria · ICE ERO / EOIR',
    icon: 'shield',
    estimatedTime: 'Gestión documental prioritaria (días)',
    targetAudience: 'Familiares de personas bajo custodia de ICE que necesitan reunir rápidamente pruebas de arraigo y orientación informativa.',
    summary: 'Orientación informativa prioritaria y apoyo rápido en la recopilación de cartas de arraigo y documentos para solicitudes de fianza.',
    description: 'Te apoyamos con rapidez para ubicar información de custodia en canales oficiales, recopilar cartas de arraigo y organizar la documentación que tu abogado licenciado necesitará para solicitar la fianza.',
    keyForm: 'Documentación de Arraigo / Bond Packet',
    whatIsIt: [
      'Una audiencia de fianza (Bond Hearing) es un procedimiento ante un juez de inmigración para determinar si una persona detenida por ICE puede quedar en libertad mediante un depósito monetario.',
      'El juez evalúa principalmente los vínculos comunitarios, el arraigo familiar y que la persona no represente un riesgo de fuga ni peligro para la comunidad.',
      'La solicitud y comparecencia ante el juez corresponden a un abogado de inmigración licenciado; Servicios Sin Fronteras LLC brinda apoyo urgente a la familia para reunir, traducir y estructurar el paquete documental de arraigo.',
    ],
    eligibility: [
      'Persona detenida bajo custodia de ICE que no se encuentre sujeta a detención obligatoria por ley.',
      'Contar con documentos que acrediten arraigo familiar y comunitario en Estados Unidos.',
      'Disponer de un patrocinador con estatus legal en EE.UU. en caso de que el juez fije el monto de la fianza.',
    ],
    benefits: [
      'Orientación rápida para localizar el centro de detención en el sistema oficial de ICE.',
      'Recopilación y traducción ágil de cartas de apoyo y comprobantes de arraigo.',
      'Carpeta documental lista para entregar sin demoras a un abogado de inmigración licenciado.',
      'Guía informativa sobre el procedimiento oficial de pago y reembolso de fianzas en ICE ERO.',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Orientación para Localización de Custodia',
        description: 'Te guiamos en el uso del localizador oficial de ICE para confirmar centro de detención y Número A de tu familiar.',
      },
      {
        step: 2,
        title: 'Recopilación Rápida de Pruebas de Arraigo',
        description: 'Reunimos con prioridad cartas de apoyo familiar, constancias laborales, comprobantes de domicilio e impuestos.',
      },
      {
        step: 3,
        title: 'Preparación del Paquete Documental',
        description: 'Estructuramos y traducimos la carpeta de respaldo para entrega inmediata a un abogado de inmigración licenciado.',
      },
      {
        step: 4,
        title: 'Orientación Informativa sobre Pago en ICE ERO',
        description: 'Una vez que la autoridad fija una fianza, orientamos al patrocinador sobre los pasos administrativos oficiales para realizar el pago.',
      },
    ],
    requiredDocuments: [
      'Cartas de respaldo moral y comunitario de familiares, empleadores o líderes comunitarios.',
      'Pruebas de lazos familiares (actas de nacimiento de hijos en EE.UU., acta de matrimonio).',
      'Declaraciones de impuestos y comprobantes laborales disponibles.',
      'Contrato de arrendamiento o facturas que acrediten domicilio estable en EE.UU.',
      'Identificación oficial y comprobante de estatus del patrocinador (obligor).',
    ],
    faqs: [
      {
        question: '¿Cuál es el monto mínimo legal para una fianza de inmigración?',
        answer: 'El mínimo establecido por la ley federal es de $1,500 dólares, aunque el juez fija el monto final según los antecedentes y el arraigo acreditado en cada caso.',
      },
      {
        question: '¿El dinero de la fianza se devuelve?',
        answer: 'Sí. La fianza actúa como depósito de garantía. Si la persona cumple con todas las comparecencias requeridas y al concluir el proceso conforme a las reglas de ICE, el monto depositado es reembolsable al patrocinador que efectuó el pago.',
      },
    ],
    whatsappMessage: 'Hola Servicios Sin Fronteras, tengo un familiar detenido por ICE y necesito apoyo urgente para organizar documentos de fianza.',
    relatedSlugs: ['apoyo-en-corte', 'cancelacion-de-remocion', 'apelacion'],
  },
  {
    id: 'ajuste-de-estatus',
    slug: 'ajuste-de-estatus',
    title: 'Ajuste de Estatus (Residencia / Green Card)',
    shortTitle: 'Ajuste de estatus',
    category: 'Estatus y Empleo',
    categorySlug: 'estatus-trabajo',
    badge: 'Formulario I-485 · USCIS',
    icon: 'card',
    estimatedTime: '8 a 18 meses',
    targetAudience: 'Personas físicamente en EE.UU. que preparan su solicitud de Residencia Permanente sin salir del país.',
    summary: 'Apoyo administrativo y preparación documental del Formulario I-485 para gestionar tu solicitud de residencia dentro de Estados Unidos.',
    description: 'Te apoyamos en la organización de tu paquete documental, traducciones y llenado administrativo de formularios bajo tus instrucciones para tu trámite de residencia.',
    keyForm: 'Formulario I-485',
    whatIsIt: [
      'El Ajuste de Estatus es el procedimiento mediante el cual una persona no ciudadana elegible solicita la Residencia Permanente (Green Card) mientras permanece físicamente dentro de Estados Unidos.',
      'Cuando se cumplen los requisitos normativos, permite tramitar la residencia sin necesidad de acudir a una entrevista consular fuera del país.',
      'Junto con el Formulario I-485 suele prepararse documentación complementaria como el permiso de trabajo (I-765) y el permiso de viaje (I-131), según corresponda.',
    ],
    eligibility: [
      'Estar físicamente presente en Estados Unidos.',
      'Contar con una base elegible (petición familiar inmediata, asilo concedido hace 1 año, VAWA o Visa U aprobada, entre otras).',
      'Haber ingresado con inspección o parole, o encontrarse dentro de una excepción prevista en la normativa.',
      'Tener una visa de inmigrante disponible según el Boletín de Visas de USCIS y cumplir los requisitos de admisibilidad.',
    ],
    benefits: [
      'Obtención de la Tarjeta de Residencia Permanente (Green Card) tras aprobación de USCIS.',
      'Tramitación completa dentro de EE.UU. para personas elegibles.',
      'Posibilidad de solicitar autorización de empleo (EAD) y permiso de viaje (Advance Parole) durante el proceso.',
      'Vía futura hacia la naturalización estadounidense al cumplir los años requeridos.',
      'Orden administrativo integral de formularios, traducciones y soportes civiles.',
    ],
    processSteps: [
      {
        step: 1,
        title: 'Revisión Documental de Entrada y Soportes',
        description: 'Organizamos sellos de pasaporte, registro I-94 y comprobantes; ante dudas de admisibilidad recomendamos consulta previa con un abogado licenciado.',
      },
      {
        step: 2,
        title: 'Preparación Documental del Paquete',
        description: 'Asistimos en el llenado administrativo de los formularios I-485, I-130 (si aplica), I-765, I-131 e I-864 bajo tus instrucciones.',
      },
      {
        step: 3,
        title: 'Orientación sobre Examen Médico y Huellas',
        description: 'Te orientamos para ubicar un médico civil autorizado para el Formulario I-693 y llevar control de tu cita biométrica.',
      },
      {
        step: 4,
        title: 'Organización de Carpeta para la Entrevista',
        description: 'Te ayudamos a ordenar originales, copias y traducciones para que asistas con tu documentación organizada a tu cita ante USCIS.',
      },
    ],
    requiredDocuments: [
      'Copia de pasaporte vigente y visa estadounidense, si aplica.',
      'Registro oficial de entrada I-94 o documento de parole.',
      'Certificado de nacimiento de tu país de origen con traducción certificada al inglés.',
      'Dos fotos tamaño pasaporte recientes.',
      'Informe médico sellado del examen de inmigración (Formulario I-693).',
      'Declaración de patrocinio económico (I-864) con impuestos y comprobantes del patrocinador.',
    ],
    faqs: [
      {
        question: '¿Puedo salir de EE.UU. mientras mi solicitud de residencia está en proceso?',
        answer: 'No debes salir de Estados Unidos sin contar previamente con un Permiso Adelantado de Viaje aprobado (Advance Parole - Formulario I-131), ya que salir sin autorización puede causar que USCIS considere abandonada la solicitud.',
      },
      {
        question: '¿Qué es el examen médico Formulario I-693?',
        answer: 'Es un examen médico obligatorio realizado por un médico civil designado por USCIS (civil surgeon) para verificar el esquema de vacunación y el estado de salud conforme a las normas de inmigración.',
      },
    ],
    whatsappMessage: 'Hola Servicios Sin Fronteras, quiero apoyo administrativo y documental para mi trámite de Ajuste de Estatus.',
    relatedSlugs: ['peticion-familiar', 'permiso-de-trabajo', 'naturalizacion'],
  },
]

// Helper functions
export function getAllServices(): ServiceDetail[] {
  return servicesData
}

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  const normalized = slug.trim().toLowerCase()
  return (
    servicesData.find(s => s.slug === normalized || s.id === normalized) ||
    // Aliases (incluyendo compatibilidad hacia atrás)
    (normalized === 'trabajo' ? servicesData.find(s => s.slug === 'permiso-de-trabajo') : undefined) ||
    (normalized === 'familia' ? servicesData.find(s => s.slug === 'peticion-familiar') : undefined) ||
    (normalized === 'corte' || normalized === 'representante-en-corte'
      ? servicesData.find(s => s.slug === 'apoyo-en-corte')
      : undefined) ||
    (normalized === 'vawa' ? servicesData.find(s => s.slug === 'visa-vawa') : undefined) ||
    (normalized === 'visau' ? servicesData.find(s => s.slug === 'visa-u') : undefined) ||
    (normalized === 'estatus' ? servicesData.find(s => s.slug === 'ajuste-de-estatus') : undefined) ||
    (normalized === 'perdon' || normalized === 'waiver' ? servicesData.find(s => s.slug === 'waiver-perdon-migratorio') : undefined)
  )
}

export function getServicesByCategory(categorySlug: string): ServiceDetail[] {
  return servicesData.filter(s => s.categorySlug === categorySlug)
}

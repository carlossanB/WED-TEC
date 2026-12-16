export type FaqCategory =
  | "Sobre el servicio"
  | "Documentación y procesos"
  | "Corte y plazos"
  | "Atención y privacidad"

export interface FaqItem {
  id: string
  category: FaqCategory
  question: string
  answer: string
  featuredOnHome?: boolean
}

export const FAQ_CATEGORIES: readonly FaqCategory[] = [
  "Sobre el servicio",
  "Documentación y procesos",
  "Corte y plazos",
  "Atención y privacidad",
] as const

export const faq: readonly FaqItem[] = [
  {
    id: "firma-de-abogados",
    category: "Sobre el servicio",
    question: "¿Servicios Sin Fronteras es una firma de abogados o brinda asesoría legal?",
    answer:
      "No. SERVICIOS SIN FRONTERAS LLC no es una firma de abogados ni presta asesoría ni representación legal. Brindamos asistencia administrativa, organización documental, preparación de formularios bajo tu dirección y orientación informativa general. Si necesitas asesoría jurídica o representación ante un juez o USCIS, debes consultar con un abogado de inmigración licenciado.",
    featuredOnHome: true,
  },
  {
    id: "orientacion-inicial",
    category: "Atención y privacidad",
    question: "¿Cómo solicito una orientación inicial y qué necesito tener a mano?",
    answer:
      "Puedes solicitarla desde el botón de evaluación del sitio, llamándonos o escribiéndonos por WhatsApp. Para ese primer contacto solo necesitas una descripción general del trámite que deseas organizar y cualquier fecha importante; no hace falta enviar documentos sensibles en esta etapa.",
    featuredOnHome: true,
  },
  {
    id: "opciones-de-pago",
    category: "Sobre el servicio",
    question: "¿Qué opciones de pago están disponibles?",
    answer:
      "Las opciones de pago dependen del trámite que necesites. En la evaluación inicial te explicamos con claridad el costo del servicio y las opciones de pago disponibles antes de que decidas cómo avanzar.",
  },
  {
    id: "alcance-apoyo-documental",
    category: "Sobre el servicio",
    question: "¿Qué incluye exactamente el apoyo administrativo y documental?",
    answer:
      "Te asistimos en la recopilación y orden cronológico de documentos, revisión formal de formularios según la información que tú proporcionas, coordinación de traducciones al inglés y organización de tu expediente para que avances con claridad.",
  },
  {
    id: "garantia-aprobacion",
    category: "Sobre el servicio",
    question: "¿Servicios Sin Fronteras puede garantizar la aprobación de un trámite?",
    answer:
      "No. Ninguna entidad privada puede garantizar resultados favorables. Todas las decisiones sobre visas, permisos, estatus migratorios o procesos en corte dependen exclusivamente de las leyes vigentes y del criterio de las autoridades competentes (USCIS, EOIR o Departamento de Estado).",
  },
  {
    id: "atencion-todo-eeuu",
    category: "Atención y privacidad",
    question: "¿Atienden a personas que viven fuera de Florida?",
    answer:
      "Sí. Ofrecemos atención telefónica y digital a personas en todo Estados Unidos desde nuestra sede en Sarasota, FL. Contáctanos para conocer las modalidades de apoyo administrativo disponibles para tu trámite.",
  },
  {
    id: "fecha-proxima-corte",
    category: "Corte y plazos",
    question: "¿Qué hago si tengo una fecha próxima en la Corte de Inmigración (EOIR)?",
    answer:
      "Contacta directamente y cuanto antes a un abogado de inmigración licenciado e indica la fecha exacta de tu audiencia. Servicios Sin Fronteras LLC no ofrece representación en corte, pero una vez cuentes con orientación legal podemos apoyarte a ordenar y traducir tu carpeta documental.",
  },
  {
    id: "consultar-recibo-uscis",
    category: "Documentación y procesos",
    question: "¿Cómo puedo verificar el estado oficial de mi trámite en USCIS?",
    answer:
      "Puedes utilizar nuestra sección de Consulta USCIS ingresando tu número de recibo de 13 caracteres (por ejemplo, los que aparecen en tu aviso I-797C). La consulta es informativa, se obtiene directamente de USCIS.gov y no almacena tus datos.",
  },
  {
    id: "documentos-sensibles",
    category: "Atención y privacidad",
    question: "¿Qué información debo evitar enviar en el primer formulario de contacto?",
    answer:
      "En formularios iniciales evita compartir números de Seguro Social (SSN), contraseñas, números de cuentas bancarias o copias completas de documentos confidenciales. Solo proporciona tus datos básicos de contacto y un breve resumen general de lo que buscas.",
  },
  {
    id: "tiempos-de-proceso",
    category: "Corte y plazos",
    question: "¿Por qué varían tanto los tiempos estimados de cada trámite?",
    answer:
      "Los tiempos dependen de la carga operativa de cada centro de procesamiento de USCIS, el calendario judicial de la EOIR, tu categoría y si se solicitan evidencias adicionales (RFE). Los plazos mostrados en el sitio son referencias informativas aproximadas.",
  },
  {
    id: "traducciones-y-carpetas",
    category: "Documentación y procesos",
    question: "¿Qué pasa si mis documentos están en español o me falta algún certificado?",
    answer:
      "Los documentos civiles en español presentados ante autoridades de Estados Unidos suelen requerir traducción certificada al inglés. Podemos orientarte sobre cómo obtener copias de respaldo y organizar las traducciones para mantener tu expediente completo.",
  },
] as const

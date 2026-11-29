/*
 * CONTENIDO DEL SITIO — ElLeon Clima
 * ------------------------------------------------------------------
 * Todo el texto, los datos de contacto, las zonas, las preguntas
 * frecuentes y la galería se editan aquí. Los componentes solo lo pintan.
 *
 * Los campos vacíos ("" o []) ocultan su parte de la página: no los
 * rellenes con datos inventados.
 */
import heroImage from "@/assets/hero.jpg";
import aboutImage from "@/assets/about.jpg";
import proyectoConductos from "@/assets/proyecto-conductos.jpg";
import proyectoZonas from "@/assets/proyecto-zonas.jpg";
import proyectoSplit from "@/assets/proyecto-split.jpg";
import proyectoExterior from "@/assets/proyecto-exterior.jpg";
import proyectoOficina from "@/assets/proyecto-oficina.jpg";
import proyectoMantenimiento from "@/assets/proyecto-mantenimiento.jpg";

export const brand = {
  name: "ElLeon Clima",
  tagline: "Aire acondicionado y climatización",
  /*
   * LOGO ORIGINAL (recortes exactos del archivo subido, con el fondo blanco retirado).
   * symbol: el león, sin texto. wordmark: el texto "ElLeon Clima".
   */
  symbolSrc: "/images/el-leon-clima-simbolo.png.png",
wordmarkSrc: "/images/el-leon-clima-texto.png.png",
  /*
   * Punto de salida del aire (la boca del león, que mira a la izquierda) dentro del símbolo,
   * en porcentaje, y dirección del soplo en grados (180 = hacia la izquierda).
   */
  airflow: { mouthX: "6%", mouthY: "62%", angle: "172deg" },
};

export const contact = {
  /* Formato teléfono: "+34 600 000 000". WhatsApp: solo dígitos con prefijo, "34600000000". */
  phone: "+34 663 35 59 44",
  whatsapp: "34663355944",
  email: "elleonclima@gmail.com",
  address: "",
  hours: "",
};

export const social = {
  instagram: "https://www.instagram.com/elleonclima/",
  facebook: "",
};

export const nav = [
  { label: "Servicios", href: "#servicios" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Proceso", href: "#proceso" },
  { label: "Zonas", href: "#zonas" },
  { label: "Preguntas", href: "#preguntas" },
];

export const hero = {
  eyebrow: "Climatización profesional · Málaga",
  title: "Más de 20 años climatizando hogares y espacios.",
  lead: "Especialistas en aire acondicionado por conductos, sistemas Airzone e instalaciones de climatización. Realizamos instalaciones, mantenimiento y reparación de equipos de aire acondicionado.",
  primaryCta: "Solicitar presupuesto",
  secondaryCta: "Ver servicios",
  image: heroImage,
  imageAlt: "Salón luminoso con una rejilla lineal de climatización integrada en el techo",
};

export type ServiceIcon = "conductos" | "zonas" | "split" | "mantenimiento" | "reparaciones";

export const servicesIntro = {
  eyebrow: "Especialidades",
  title: "Especialistas en conductos, Airzone y todo tipo de instalaciones.",
};

export const services: {
  icon: ServiceIcon;
  title: string;
  description: string;
  points: string[];
}[] = [
  {
    icon: "conductos",
    title: "Especialistas en conductos y Airzone",
    description:
      "Instalación de sistemas de climatización por conductos y soluciones de zonificación Airzone para controlar la temperatura de cada estancia.",
    points: ["Climatización por conductos", "Zonificación Airzone", "Temperatura por estancia"],
  },
  {
    icon: "split",
    title: "Instalaciones de aire acondicionado",
    description:
      "Instalación de equipos split, multisplit, conductos y diferentes soluciones de climatización adaptadas a cada espacio.",
    points: ["Equipos split", "Equipos multisplit", "Soluciones a medida de cada espacio"],
  },
  {
    icon: "reparaciones",
    title: "Mantenimiento y reparación",
    description:
      "Mantenimiento preventivo, revisión, diagnóstico y reparación de sistemas de aire acondicionado.",
    points: ["Mantenimiento preventivo", "Revisión y diagnóstico", "Reparación de equipos"],
  },
];

/*
 * ELEMENTOS DE CONFIANZA. Aparecen en la portada y en la sección Nosotros.
 * No amplíes el alcance de la certificación más allá de lo que la empresa pueda acreditar.
 */
export type TrustIcon = "experiencia" | "rite";

export const trust: { icon: TrustIcon; headline: string; text: string }[] = [
  {
    icon: "experiencia",
    headline: "+20 años de experiencia",
    text: "Más de dos décadas de experiencia en el sector de la climatización y el aire acondicionado.",
  },
  {
    icon: "rite",
    headline: "Certificación RITE",
    text: "Profesionales con la certificación RITE correspondiente: formación y habilitación en instalaciones térmicas.",
  },
];

export const about = {
  eyebrow: "Nosotros",
  title: "Una forma de trabajar cuidada, de principio a fin.",
  /* Sustituye estos párrafos por la presentación real de la empresa. */
  paragraphs: [
    "En ElLeon Clima llevamos más de 20 años dedicados a la climatización: instalación, mantenimiento y reparación de aire acondicionado en hogares y espacios de todo tipo.",
    "Creemos que una buena instalación empieza por escuchar. Por eso vemos el espacio, entendemos cómo se usa y proponemos la solución que encaja, sin complicarla más de lo necesario.",
  ],
  values: [
    { title: "Presupuesto claro", text: "Sabes qué se va a hacer y por qué antes de empezar." },
    { title: "Trabajo limpio", text: "Protegemos el espacio y lo dejamos recogido al terminar." },
    { title: "Trato directo", text: "Hablas con quien conoce tu instalación." },
  ],
  image: aboutImage,
  imageAlt: "Técnico colocando una rejilla de aire en el techo de una vivienda",
};

export const gallery = {
  eyebrow: "Proyectos",
  title: "Instalaciones que se integran en el espacio.",
  lead: "Una muestra del tipo de trabajos que realizamos.",
  /*
   * Mientras sea true, se avisa de que las fotos son ilustrativas.
   * Cuando subas fotos de proyectos propios, cámbialas abajo y pon false.
   */
  isSample: true,
  sampleNote:
    "Imágenes ilustrativas, pendientes de sustituir por fotografías de proyectos propios.",
  items: [
    {
      image: proyectoConductos,
      alt: "Rejillas de impulsión en el techo de un pasillo",
      title: "Conductos en vivienda",
      tag: "Conductos",
      description: "Distribución de aire integrada en el techo para climatizar la vivienda de forma uniforme.",
    },
    {
      image: proyectoZonas,
      alt: "Termostato de zona en la pared de un dormitorio",
      title: "Control por estancias",
      tag: "Zonificación",
      description: "Control independiente de la temperatura para adaptar el confort a cada estancia.",
    },
    {
      image: proyectoSplit,
      alt: "Equipo split en la pared de un dormitorio",
      title: "Split en dormitorio",
      tag: "Split",
      description: "Equipo mural instalado y preparado para climatizar el dormitorio.",
    },
    {
      image: proyectoExterior,
      alt: "Unidad exterior instalada en una terraza",
      title: "Unidad exterior en terraza",
      tag: "Instalación",
      description: "Unidad exterior colocada y conectada para un funcionamiento seguro y eficiente.",
    },
    {
      image: proyectoOficina,
      alt: "Equipos de cassette en el techo de una oficina",
      title: "Climatización de oficina",
      tag: "Locales",
      description: "Climatización de espacios de trabajo mediante equipos integrados en el techo.",
    },
    {
      image: proyectoMantenimiento,
      alt: "Limpieza del filtro de un equipo split",
      title: "Limpieza de filtros",
      tag: "Mantenimiento",
      description: "Limpieza y revisión de filtros para mantener el rendimiento del equipo.",
    },
  ],
};

export const process = {
  eyebrow: "Proceso",
  title: "Cuatro pasos, sin sorpresas.",
  steps: [
    {
      title: "Nos cuentas qué necesitas",
      text: "Escríbenos con el tipo de espacio y lo que quieres resolver.",
    },
    {
      title: "Vemos la instalación",
      text: "Valoramos el espacio y las opciones que mejor encajan.",
    },
    {
      title: "Presupuesto detallado",
      text: "Recibes una propuesta clara, con los equipos y los trabajos incluidos.",
    },
    {
      title: "Instalación y puesta en marcha",
      text: "Hacemos el trabajo, comprobamos el funcionamiento y te explicamos el uso.",
    },
  ],
};

export const areas = {
  eyebrow: "Zonas de servicio",
  title: "Dónde trabajamos.",
  /* Añade aquí las localidades reales: ["Localidad 1", "Localidad 2"]. Vacío = se muestra el texto de abajo. */
  list: ["Costa del Sol", "Málaga y alrededores"] as string[],
  emptyText:
    "Cuéntanos dónde está tu vivienda o local y te confirmamos si podemos atenderte y en qué plazo.",
  listText:
    "Trabajamos en toda la Costa del Sol y alrededores, en la provincia de Málaga. Si tienes dudas sobre tu localidad, consúltanos.",
  cta: "Consultar mi zona",
};

export const faqs = {
  eyebrow: "Preguntas frecuentes",
  title: "Dudas habituales antes de instalar.",
  items: [
    {
      q: "¿Qué sistema me conviene: conductos o split?",
      a: "Depende de la vivienda. Los conductos climatizan varias estancias con un solo equipo oculto en el techo y requieren falso techo. Los split son más sencillos de instalar y funcionan bien para una o pocas estancias. Lo valoramos contigo viendo el espacio.",
    },
    {
      q: "¿Qué aporta la zonificación Airzone?",
      a: "Permite fijar una temperatura distinta en cada habitación y apagar las zonas que no se usan, en lugar de climatizar toda la casa a la vez. Se controla desde los termostatos de cada estancia o desde el móvil.",
    },
    {
      q: "¿Se puede añadir zonificación a una instalación de conductos que ya existe?",
      a: "En muchos casos sí, pero depende del equipo y de cómo estén hechos los conductos. Lo comprobamos antes de proponerte nada.",
    },
    {
      q: "¿Cada cuánto conviene hacer el mantenimiento?",
      a: "Como referencia, una revisión al año, y limpiar los filtros con más frecuencia en temporada de uso. El fabricante de cada equipo indica sus propias recomendaciones.",
    },
    {
      q: "Mi equipo no enfría o gotea, ¿qué hago?",
      a: "Apágalo si pierde agua y escríbenos indicando qué ocurre y, si lo sabes, la marca y el modelo. Con esa información podemos orientar mejor la visita.",
    },
    {
      q: "¿Cómo pido un presupuesto?",
      a: "Rellena el formulario de contacto con el tipo de espacio y lo que necesitas. Cuantos más detalles nos des, más ajustada será la propuesta.",
    },
  ],
};

export const quote = {
  eyebrow: "Contacto",
  title: "¿Hablamos de tu instalación?",
  lead: "Cuéntanos qué necesitas y te preparamos un presupuesto sin compromiso.",
  serviceOptions: [
    "Aire acondicionado por conductos",
    "Zonificación Airzone",
    "Equipos split",
    "Mantenimiento",
    "Reparación",
    "Otro",
  ],
  submit: "Enviar solicitud",
  /* Se muestra si aún no hay teléfono, WhatsApp ni email configurados arriba. */
  notConfigured:
    "El formulario todavía no está conectado a un canal de contacto. Añade un WhatsApp o un email en el contenido del sitio.",
  opened: "Hemos preparado tu mensaje. Revísalo y envíalo desde la aplicación que se ha abierto.",
};

export const footer = {
  note: "Instalación, mantenimiento y reparación de aire acondicionado.",
};

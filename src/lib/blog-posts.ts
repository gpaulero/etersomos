export interface BlogSection { h: string; p: string[]; list?: string[] }
export interface BlogPost {
  slug: string; title: string; description: string; date: string; readMin: number;
  kicker: string; sections: BlogSection[]; faq: { q: string; a: string }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "que-son-los-registros-akashicos",
    title: "Qué son los Registros Akáshicos y cómo pueden ayudarte hoy",
    description: "Una guía clara y cercana sobre el Campo Akáshico: qué es, qué información guarda y cómo una lectura puede darte claridad en tu momento presente.",
    date: "2026-12-21", readMin: 6, kicker: "Guía esencial",
    sections: [
      { h: "El archivo del alma, explicado sin misticismos", p: [
        "Los Registros Akáshicos son, en palabras simples, el campo de información donde queda registrada la experiencia de tu alma: lo que viviste, lo que aprendiste, lo que repetís y lo que todavía no te animás a mirar. No es un libro físico ni una base de datos en la nube: es un campo de consciencia al que se accede en un estado específico de apertura y presencia.",
        "Cuando alguien dice \"abrí tus Registros\", lo que hace es sintonizar ese campo con una intención clara —una pregunta, un tema, un momento de tu vida— y traducir lo que percibe a un lenguaje humano: audio, palabra, imagen. Por eso una lectura bien hecha no suena a predicción: suena a alguien describiendo con precisión algo que vos ya sabías pero no podías ordenar."
      ]},
      { h: "Qué información guarda el Campo Akáshico", p: [
        "No guarda \"el futuro\" como una película cerrada. Guarda patrones, acuerdos, memorias y potenciales. Eso significa que una lectura puede mostrarte:"
      ], list: [
        "El origen de un patrón que repetís en vínculos, trabajo o dinero.",
        "El aprendizaje que está detrás de una situación que hoy te duele o te confunde.",
        "Dones y capacidades que trajiste y que todavía no estás usando.",
        "Acuerdos o lealtades familiares que seguís sosteniendo sin darte cuenta.",
        "El siguiente paso concreto que tu proceso está pidiendo."
      ]},
      { h: "Qué NO es una lectura akáshica", p: [
        "No es adivinación, no es diagnóstico médico ni psicológico, y no reemplaza ningún tratamiento. Tampoco es una sentencia: lo que se lee es información al servicio de tu libertad, no una orden. Una lectura ética nunca te dice qué hacer con tu vida; te devuelve claridad para que decidas vos."
      ]},
      { h: "Cómo se siente una lectura por dentro", p: [
        "La mayoría de las personas describe algo muy parecido: alivio. No porque la lectura diga cosas lindas, sino porque nombra con precisión lo que estaba desordenado. Cuando el caos se vuelve relato, el cuerpo se calma.",
        "Por eso el formato importa: una lectura grabada en audio, que podés escuchar más de una vez, en tu propio tiempo, integra mucho mejor que una sesión en vivo donde tenés que recordar todo. El audio se vuelve un compañero de proceso, no un evento que pasa y se olvida."
      ]},
      { h: "Por dónde empezar", p: [
        "Si nunca te hiciste una lectura, el mejor primer paso es una lectura individual con dos preguntas concretas sobre tu momento presente. Si en cambio querés aprender a abrir tus propios Registros, el camino es la formación: primero conectar con tu propio campo, después aprender a consultar para otros."
      ]},
    ],
    faq: [
      { q: "¿Necesito creer en algo para que funcione?", a: "No. Solo necesitás apertura y una pregunta honesta. La lectura no requiere fe previa; requiere disposición a escucharte." },
      { q: "¿Una lectura puede decirme qué hacer?", a: "No debería. Una lectura ética devuelve claridad y opciones, no órdenes. La decisión siempre es tuya." },
      { q: "¿Cuánto dura el efecto de una lectura?", a: "La información queda disponible siempre; lo que cambia es cuánto la integrás. Por eso el audio se puede re-escuchar durante meses." },
    ],
  },
  {
    slug: "como-funciona-una-lectura-akashica",
    title: "Cómo funciona una lectura de Registros Akáshicos, paso a paso",
    description: "Del formulario al audio en tu Aula Virtual: qué pasa en cada etapa de una lectura akáshica personalizada y cómo prepararte para aprovecharla al máximo.",
    date: "2026-12-21", readMin: 5, kicker: "Proceso",
    sections: [
      { h: "1. La solicitud: dos preguntas que ordenan todo", p: [
        "Una lectura empieza mucho antes del audio: empieza en el formulario. Ahí elegís dos temas o preguntas sobre vos. No hace falta que sean perfectas; hace falta que sean honestas. \"¿Por qué repito este tipo de vínculo?\" funciona mejor que \"quiero saber mi futuro\"."
      ]},
      { h: "2. La apertura del Campo", p: [
        "Con tus preguntas, se abre el Campo Akáshico en un espacio de calma y se registra la información disponible para tu momento presente. No se fuerza nada: se lee lo que está listo para ser visto."
      ]},
      { h: "3. La grabación en audio", p: [
        "La lectura se graba en audio, con tu nombre y tus preguntas como hilo conductor. El audio permite que la información llegue en capas: lo que entendés hoy y lo que vas a entender dentro de tres semanas al re-escucharlo."
      ]},
      { h: "4. La entrega en tu Aula Virtual", p: [
        "Cuando la lectura está lista, recibís un aviso y la encontrás en tu Aula Virtual, protegida y disponible para vos durante un período definido. Podés escucharla online o descargarla para tenerla siempre. Nadie más accede a ese contenido."
      ]},
      { h: "5. La integración: la parte que nadie cuenta", p: [
        "Una lectura no termina cuando termina el audio. Termina cuando algo de lo escuchado se vuelve una decisión concreta. Por eso conviene escucharla una vez completa sin hacer nada más, y volver a ella días después con un cuaderno al lado."
      ]},
    ],
    faq: [
      { q: "¿Cuánto demora la entrega?", a: "El plazo estimado se informa al solicitar la lectura y se cuenta en días hábiles desde la solicitud." },
      { q: "¿Puedo pedir más de dos preguntas?", a: "La lectura individual trabaja dos temas para profundizar de verdad. Más temas diluyen la lectura; para procesos largos existe la mentoría." },
      { q: "¿La lectura es confidencial?", a: "Sí. El audio vive en tu Aula Virtual con acceso protegido; no se comparte ni se publica." },
    ],
  },
  {
    slug: "lectura-akashica-vs-tarot",
    title: "Lectura akáshica vs tarot: diferencias reales y cuándo elegir cada uno",
    description: "Tarot y Registros Akáshicos no compiten: miran capas distintas. Te explico qué mira cada herramienta y cómo elegir según lo que necesitás hoy.",
    date: "2026-12-21", readMin: 5, kicker: "Comparativa",
    sections: [
      { h: "Dos herramientas, dos capas", p: [
        "El tarot trabaja con arquetipos y con el momento presente: muestra fuerzas en juego, tendencias y espejos emocionales. Es excelente para decidir, para ver una situación desde afuera y para nombrar lo que sentís pero no podés decir.",
        "Los Registros Akáshicos trabajan con la memoria del alma: patrones de fondo, acuerdos, aprendizajes y potenciales. Es excelente para entender por qué algo se repite y qué aprendizaje hay detrás."
      ]},
      { h: "Cuándo elegir tarot", p: [
        "Elegí tarot cuando necesitás una foto clara de una situación concreta y de las fuerzas que la sostienen: una decisión laboral, un vínculo ambiguo, un bloqueo emocional puntual. El tarot devuelve imágenes rápidas y accionables."
      ]},
      { h: "Cuándo elegir una lectura akáshica", p: [
        "Elegí Registros Akáshicos cuando la pregunta es de fondo: \"¿por qué me pasa esto siempre?\", \"¿qué vine a aprender con esta familia?\", \"¿qué don estoy postergando?\". Ahí el Campo da contexto y origen, no solo foto."
      ]},
      { h: "Se pueden combinar", p: [
        "Muchas personas usan tarot para el día a día y una lectura akáshica una o dos veces al año como mapa de fondo. No es contradicción: es escalera. Una herramienta mira el clima de hoy; la otra mira el clima de tu vida."
      ]},
    ],
    faq: [
      { q: "¿Cuál es más \"precisa\"?", a: "Depende de la pregunta. Para una decisión concreta, tarot; para un patrón de fondo, Registros. La precisión la da la pregunta, no la herramienta." },
      { q: "¿Puedo hacerme las dos en el mismo mes?", a: "Sí, siempre que cada una tenga su pregunta clara. Mezclarlas en una sola sesión diluye ambas." },
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

const STORAGE_KEY = "miguel-miguelo-save-v2";

const CHARACTER_DATA = {
  detective: {
    name: "Detective Joven",
    accent: "#ef8d32",
    side: "right",
    hair: "#53382f",
    skin: "#ffd9b6",
    outfit: "#ffd25e",
    hat: true
  },
  archivist: {
    name: "Archivista Vega",
    accent: "#279bb4",
    side: "left",
    hair: "#405a78",
    skin: "#ffd7b2",
    outfit: "#80d5e3"
  },
  miguel: {
    name: "Miguel Miguelo",
    accent: "#cf4d54",
    side: "left",
    hair: "#6e4737",
    skin: "#ffd6bb",
    outfit: "#5db4ca",
    bag: true
  },
  galicia: {
    name: "Uxía",
    accent: "#6dbb7b",
    side: "left",
    hair: "#2c4b5d",
    skin: "#ffdab9",
    outfit: "#6dbb7b"
  },
  vasco: {
    name: "Iker",
    accent: "#58b7cf",
    side: "left",
    hair: "#2d2b38",
    skin: "#ffd6b2",
    outfit: "#58b7cf"
  },
  catalan: {
    name: "Neus",
    accent: "#f0a248",
    side: "left",
    hair: "#725046",
    skin: "#ffd7b7",
    outfit: "#f0a248"
  },
  sur: {
    name: "Sara",
    accent: "#e56d68",
    side: "left",
    hair: "#573d37",
    skin: "#ffd4b3",
    outfit: "#e56d68"
  },
  norte: {
    name: "Ada",
    accent: "#9979d8",
    side: "left",
    hair: "#3f3e63",
    skin: "#ffd8bb",
    outfit: "#9979d8"
  },
  america: {
    name: "Camila",
    accent: "#3fb19e",
    side: "left",
    hair: "#3f362f",
    skin: "#ffd7b6",
    outfit: "#3fb19e"
  },
  witness: {
    name: "Testigo",
    accent: "#7f93af",
    side: "left",
    hair: "#4d5768",
    skin: "#ffd8b9",
    outfit: "#b0bfd3"
  }
};

const GAME_DATA = {
  title: "Miguel Miguelo y el misterio de las lenguas",
  subtitle: "Aventura detectivesca local para recorrer lenguas, variedades y pistas por España y América.",
  intro: [
    {
      speaker: "Archivista Vega",
      text: "Detective, ha desaparecido el Archivo Secreto de las Lenguas. Miguel Miguelo se ha llevado fichas, mapas y expresiones de media biblioteca."
    },
    {
      speaker: "Detective Joven",
      text: "Entonces no basta con correr detrás de él: tendré que entender sus pistas lingüísticas para alcanzarlo."
    },
    {
      speaker: "Miguel Miguelo",
      text: "Exacto. He escondido mis huellas entre lenguas oficiales, variedades del español, meses latinos y palabras viajeras."
    },
    {
      speaker: "Archivista Vega",
      text: "Empieza por las rutas de España, sigue luego el viaje del español por América y reúne los seis fragmentos del mapa."
    },
    {
      speaker: "Detective Joven",
      text: "Acepto el caso. Haré de cada prueba una pista y de cada pista una parada del viaje."
    }
  ],
  chapterLeads: {
    start: "La primera nota apunta al Atlántico. Empieza en Galicia y busca una forma especial de dar las gracias.",
    galicia: "La brújula marca el noreste: ahora toca seguir una pista sobre una lengua que no viene del latín.",
    "vasco-navarra": "La siguiente huella cruza el Mediterráneo y repite una palabra que suena a 'gràcies'.",
    catalan: "Miguel ha mezclado vocabulario sureño con papeles del laboratorio del latín.",
    "sur-islas": "La siguiente parada no busca lenguas oficiales nuevas, sino variedades y palabras regionales del norte.",
    norte: "El último salto del mapa cruza el Atlántico para seguir el español de América.",
    america: "Con los seis sellos reunidos, el mapa señala una cámara escondida bajo la biblioteca vieja."
  },
  zoneOrder: [
    "galicia",
    "vasco-navarra",
    "catalan",
    "sur-islas",
    "norte",
    "america"
  ],
  finalMission: {
    title: "La cámara del atlas",
    intro:
      "Con los seis fragmentos del mapa unidos, el suelo de la biblioteca revela una trampilla. Miguel Miguelo espera en una sala llena de atlas, carteles y sellos recuperados.",
    hideout: "La cámara del atlas bajo la biblioteca vieja",
    questions: [
      {
        question: "¿Cuál de estas lenguas no es romance?",
        options: [
          { text: "Gallego", correct: false, feedback: "El gallego sí es una lengua romance." },
          { text: "Euskera", correct: true, feedback: "Correcto. El euskera no procede del latín." },
          { text: "Catalán", correct: false, feedback: "El catalán sí procede del latín." }
        ]
      },
      {
        question: "¿Qué territorios se trabajan en la ruta del catalán?",
        options: [
          { text: "Cataluña, Comunidad Valenciana e Illes Balears", correct: true, feedback: "Exacto. Esa era la ruta mediterránea." },
          { text: "Galicia, Asturias y Cantabria", correct: false, feedback: "Esos territorios no forman la ruta del catalán en este juego." },
          { text: "Solo Cataluña", correct: false, feedback: "En el juego también aparece la Comunidad Valenciana y las Illes Balears." }
        ]
      },
      {
        question: "¿Qué relación con el latín está bien hecha?",
        options: [
          { text: "januarius → enero", correct: true, feedback: "Muy bien. Esa correspondencia era una pista del laboratorio." },
          { text: "veneris dies → lunes", correct: false, feedback: "No. veneris dies se relaciona con viernes." },
          { text: "novembris → junio", correct: false, feedback: "No. novembris se relaciona con noviembre." }
        ]
      },
      {
        question: "¿Qué pareja une una palabra frecuente en América con otra habitual en España?",
        options: [
          { text: "celular → móvil", correct: true, feedback: "Sí. Son equivalentes de distintas variedades del español." },
          { text: "moitas grazas → móvil", correct: false, feedback: "Eso mezcla una expresión gallega con otra pista distinta." },
          { text: "guagua → euskera", correct: false, feedback: "Eso mezcla una palabra regional con una lengua." }
        ]
      },
      {
        question: "¿Qué afirmación resume mejor la diversidad lingüística estudiada?",
        options: [
          { text: "Toda palabra regional pertenece a una lengua oficial distinta.", correct: false, feedback: "No. También existen dialectos y variedades del español." },
          { text: "El español cambia según los lugares y convive con otras lenguas oficiales en algunas comunidades.", correct: true, feedback: "Exacto. Esa es una idea central del caso." },
          { text: "El euskera procede del latín como el gallego.", correct: false, feedback: "No. El euskera no procede del latín." }
        ]
      },
      {
        question: "¿Dónde escondió Miguel Miguelo el archivo final?",
        options: [
          { text: "En la cámara del atlas bajo la biblioteca vieja", correct: true, feedback: "Caso resuelto. Ese era el escondite final." },
          { text: "En el faro de Galicia", correct: false, feedback: "Ese era solo el primer rastro del caso." },
          { text: "Dentro de una guagua rumbo a Canarias", correct: false, feedback: "Era una pista del sur y las islas, no el escondite final." }
        ]
      }
    ]
  },
  zones: [
    {
      id: "galicia",
      name: "Galicia",
      color: "#6dbb7b",
      mapPosition: { top: "12%", left: "8%" },
      introTitle: "El puerto de las gracias",
      intro:
        "En el faro de Brisamar, Miguel Miguelo cambió carteles, mezcló fichas y dejó una huella muy clara: una forma distinta de dar las gracias.",
      guide: {
        name: "Uxía, guardiana del faro",
        quote:
          "Aquí conviven gallego y castellano. Si ves 'Moitas grazas', ya estás siguiendo una pista atlántica."
      },
      tip:
        "Pista del detective: el gallego es una lengua romance y comparte el territorio con el castellano en Galicia.",
      reward: {
        badge: "Sello Atlántico",
        clue:
          "Fragmento 1. La siguiente nota dice: 'Busca en el norte una lengua oficial que no viene del latín'."
      },
      challenges: [
        {
          id: "g-1",
          type: "matchPairs",
          title: "Gracias en cuatro lenguas",
          prompt: "Empareja cada expresión con la lengua correspondiente.",
          tip: "Si una pista termina en '-gràcies' suele apuntar al catalán; si termina en 'grazas', piensa en Galicia.",
          pairs: [
            { left: "Muchas gracias", right: "Castellano o español" },
            { left: "Moitas grazas", right: "Gallego" },
            { left: "Moltes gràcies", right: "Catalán" },
            { left: "Eskerrik asko", right: "Euskera" }
          ],
          success: "Has ordenado las formas de dar las gracias y recuperado la primera ficha del archivo."
        },
        {
          id: "g-2",
          type: "multipleChoice",
          title: "Galicia bilingüe",
          prompt: "Elige la afirmación correcta sobre Galicia.",
          tip: "En Galicia se trabajan dos lenguas presentes en la vida cotidiana: gallego y castellano.",
          question: "¿Qué opción es correcta?",
          options: [
            {
              text: "En Galicia se hablan gallego y castellano, y el gallego procede del latín.",
              correct: true,
              feedback: "Exacto. Galicia es bilingüe y el gallego es una lengua romance."
            },
            {
              text: "En Galicia solo se habla castellano y el gallego no tiene relación con el latín.",
              correct: false,
              feedback: "No. En Galicia también se habla gallego y el gallego es romance."
            },
            {
              text: "El euskera es la lengua propia de Galicia.",
              correct: false,
              feedback: "No. Esa pista corresponde al País Vasco y a parte de Navarra."
            }
          ]
        },
        {
          id: "g-3",
          type: "classification",
          title: "Lenguas oficiales o vocabulario regional",
          prompt: "Clasifica cada tarjeta según si es una lengua oficial de España o una palabra/expresión regional.",
          tip: "Castellano, catalán, gallego y euskera son lenguas. 'Moitas grazas' es una expresión y 'guagua' es vocabulario regional.",
          categories: [
            { id: "lenguas", label: "Lenguas oficiales", description: "Nombres de lenguas." },
            { id: "vocabulario", label: "Expresiones o palabras", description: "No son nombres de lenguas." }
          ],
          items: [
            { id: "castellano", label: "Castellano", category: "lenguas" },
            { id: "gallego", label: "Gallego", category: "lenguas" },
            { id: "euskera", label: "Euskera", category: "lenguas" },
            { id: "moitas", label: "Moitas grazas", category: "vocabulario" },
            { id: "guagua", label: "guagua", category: "vocabulario" }
          ],
          success: "Muy bien. No todo lo que aparece en una pista es una lengua: a veces es una palabra o una expresión."
        },
        {
          id: "g-4",
          type: "interrogation",
          title: "Interrogatorio del muelle",
          prompt: "Escucha a la testigo y decide qué zona visitó Miguel.",
          tip: "Busca la pista lingüística más clara del diálogo.",
          lines: [
            { speaker: "Marinera Lola", text: "Antes de huir, el sospechoso dijo 'moitas grazas' y escondió una ficha en una caja azul." },
            { speaker: "Marinera Lola", text: "Luego dibujó una concha y escribió la palabra 'faro'." },
            { speaker: "Marinera Lola", text: "Juraría que hablaba de una costa donde conviven gallego y castellano." }
          ],
          options: [
            { text: "Galicia", correct: true, feedback: "Correcto. 'Moitas grazas' y el faro atlántico señalan Galicia." },
            { text: "Cataluña / Comunidad Valenciana / Illes Balears", correct: false, feedback: "En esa ruta esperas ver 'Moltes gràcies'." },
            { text: "América hispana", correct: false, feedback: "Aquí la pista clave es gallega, no americana." }
          ]
        },
        {
          id: "g-5",
          type: "multipleChoice",
          title: "Salida del capítulo",
          prompt: "Miguel deja una nota de despedida. Elige el siguiente destino lógico.",
          tip: "La siguiente pista habla de una lengua oficial que no procede del latín.",
          question: "¿Qué capítulo se desbloquea por esa pista?",
          options: [
            {
              text: "País Vasco / Navarra",
              correct: true,
              feedback: "Sí. La pista siguiente se centra en el euskera, que no procede del latín."
            },
            {
              text: "Andalucía / Canarias",
              correct: false,
              feedback: "Aún no. Esa misión aparecerá más adelante con vocabulario del sur y meses latinos."
            },
            {
              text: "América hispana",
              correct: false,
              feedback: "Todavía falta seguir varias rutas por España antes de cruzar el Atlántico."
            }
          ]
        }
      ]
    },
    {
      id: "vasco-navarra",
      name: "País Vasco / Navarra",
      color: "#58b7cf",
      mapPosition: { top: "10%", left: "36%" },
      introTitle: "La pista que no viene del latín",
      intro:
        "En el caserío de Argiola, Miguel dejó símbolos, mapas y una nota muy clara: 'No todo lo importante en España viene del latín'.",
      guide: {
        name: "Iker, mensajero del valle",
        quote:
          "El euskera es una lengua oficial en el País Vasco y también en la zona vascófona de Navarra. Además, no es una lengua romance."
      },
      tip:
        "Pista del archivo: castellano, gallego y catalán son lenguas romances; el euskera no procede del latín.",
      reward: {
        badge: "Sello del Roble",
        clue:
          "Fragmento 2. La siguiente nota repite una palabra con acento abierto: 'gràcies'."
      },
      challenges: [
        {
          id: "v-1",
          type: "classification",
          title: "Romance o no romance",
          prompt: "Coloca cada lengua en la categoría correcta.",
          tip: "Las lenguas romances proceden del latín.",
          categories: [
            { id: "romance", label: "Lenguas romances", description: "Proceden del latín." },
            { id: "no-romance", label: "No romance", description: "No procede del latín." }
          ],
          items: [
            { id: "cast", label: "Castellano", category: "romance" },
            { id: "gall", label: "Gallego", category: "romance" },
            { id: "cat", label: "Catalán", category: "romance" },
            { id: "eus", label: "Euskera", category: "no-romance" }
          ],
          success: "Perfecto. Ya sabes qué lengua oficial del caso no procede del latín."
        },
        {
          id: "v-2",
          type: "classification",
          title: "Mapa de comunidades bilingües",
          prompt: "Relaciona cada territorio con la lengua propia que se trabaja en él.",
          tip: "Galicia va con gallego; País Vasco y zona vascófona de Navarra con euskera; Cataluña, Comunidad Valenciana e Illes Balears con catalán.",
          categories: [
            { id: "gallego", label: "Gallego", description: "Ruta atlántica." },
            { id: "euskera", label: "Euskera", description: "Ruta vasca." },
            { id: "catalan", label: "Catalán", description: "Ruta mediterránea." }
          ],
          items: [
            { id: "gal", label: "Galicia", category: "gallego" },
            { id: "pv", label: "País Vasco", category: "euskera" },
            { id: "nav", label: "Navarra (zona vascófona)", category: "euskera" },
            { id: "cat2", label: "Cataluña", category: "catalan" },
            { id: "val", label: "Comunidad Valenciana", category: "catalan" },
            { id: "bal", label: "Illes Balears", category: "catalan" }
          ],
          success: "Mapa recompuesto. Las comunidades bilingües vuelven a estar bien señaladas."
        },
        {
          id: "v-3",
          type: "multipleChoice",
          title: "La pista de Navarra",
          prompt: "Elige la afirmación más precisa.",
          tip: "En el juego se trabaja la presencia del euskera en parte de Navarra, no de forma uniforme en toda la comunidad.",
          question: "¿Qué opción resume mejor esta pista?",
          options: [
            {
              text: "El euskera es oficial en el País Vasco y en la zona vascófona de Navarra, y no procede del latín.",
              correct: true,
              feedback: "Correcto. Esa es la idea clave de esta misión."
            },
            {
              text: "El euskera es una lengua romance oficial en toda Navarra.",
              correct: false,
              feedback: "No. El euskera no es romance y aquí se trabaja su presencia en la zona vascófona de Navarra."
            },
            {
              text: "Gallego y euskera son dos nombres de la misma lengua.",
              correct: false,
              feedback: "No. Son lenguas distintas."
            }
          ]
        },
        {
          id: "v-4",
          type: "interrogation",
          title: "Escucha la pista del valle",
          prompt: "¿Qué territorio visitó Miguel Miguelo?",
          tip: "La frase robada da una pista muy fuerte.",
          lines: [
            { speaker: "Leñador Ander", text: "Le escuché decir 'Eskerrik asko' cuando cerró la mochila." },
            { speaker: "Leñador Ander", text: "También repitió que su pista favorita no venía del latín." },
            { speaker: "Leñador Ander", text: "Luego dibujó un roble y una montaña en una servilleta." }
          ],
          options: [
            { text: "País Vasco / Navarra", correct: true, feedback: "Sí. 'Eskerrik asko' y la pista no romance conducen a esta zona." },
            { text: "Galicia", correct: false, feedback: "En Galicia la expresión clave sería 'Moitas grazas'." },
            { text: "Andalucía / Canarias", correct: false, feedback: "Aquí la clave no es sureña, sino vasca." }
          ]
        },
        {
          id: "v-5",
          type: "matchPairs",
          title: "Pistas oficiales",
          prompt: "Empareja territorio y pista lingüística principal.",
          tip: "Recuerda qué lengua guía a cada ruta.",
          pairs: [
            { left: "Galicia", right: "Gallego" },
            { left: "País Vasco", right: "Euskera" },
            { left: "Navarra (zona vascófona)", right: "Euskera" },
            { left: "Cataluña", right: "Catalán" }
          ],
          success: "Muy bien. Has consolidado las asociaciones más importantes del mapa lingüístico."
        }
      ]
    },
    {
      id: "catalan",
      name: "Cataluña / C. Valenciana / Illes Balears",
      color: "#f0a248",
      mapPosition: { top: "16%", left: "66%" },
      introTitle: "La ruta de les gràcies",
      intro:
        "Miguel Miguelo escapó hacia una imprenta escolar junto al mar y mezcló folletos de Cataluña, la Comunidad Valenciana y las Illes Balears.",
      guide: {
        name: "Neus, impresora del barrio",
        quote:
          "Si una pista dice 'Moltes gràcies', estás en la ruta del catalán. Aquí el rastro pasa por costa e islas."
      },
      tip:
        "Pista del detective: en esta aventura el catalán aparece como lengua propia de Cataluña, la Comunidad Valenciana e Illes Balears.",
      reward: {
        badge: "Sello Mediterráneo",
        clue:
          "Fragmento 3. La nueva pista mezcla sol, patio escolar y palabras del sur con un cuaderno de latín."
      },
      challenges: [
        {
          id: "c-1",
          type: "classification",
          title: "Ruta del catalán",
          prompt: "Coloca cada territorio dentro o fuera de la ruta del catalán.",
          tip: "En este juego la ruta incluye Cataluña, Comunidad Valenciana e Illes Balears.",
          categories: [
            { id: "ruta", label: "Dentro de la ruta", description: "Se trabaja el catalán." },
            { id: "fuera", label: "Fuera de la ruta", description: "Pertenece a otra misión." }
          ],
          items: [
            { id: "ct", label: "Cataluña", category: "ruta" },
            { id: "cv", label: "Comunidad Valenciana", category: "ruta" },
            { id: "ib", label: "Illes Balears", category: "ruta" },
            { id: "gl", label: "Galicia", category: "fuera" },
            { id: "pv2", label: "País Vasco", category: "fuera" }
          ],
          success: "Ruta mediterránea ordenada. El mapa ya vuelve a tener sentido."
        },
        {
          id: "c-2",
          type: "multipleChoice",
          title: "Pista del cartel",
          prompt: "Analiza la expresión encontrada en un cartel escolar.",
          tip: "La clave está en la palabra 'gràcies'.",
          question: "Si una nota pone 'Moltes gràcies', ¿qué deducción es mejor?",
          options: [
            {
              text: "Probablemente pertenece a una zona donde se trabaja el catalán.",
              correct: true,
              feedback: "Exacto. Esa expresión guía a la ruta mediterránea del catalán."
            },
            {
              text: "Demuestra que la pista está en Galicia.",
              correct: false,
              feedback: "No. En Galicia la pista sería 'Moitas grazas'."
            },
            {
              text: "Significa que estamos ante euskera.",
              correct: false,
              feedback: "No. En euskera la forma trabajada es 'Eskerrik asko'."
            }
          ]
        },
        {
          id: "c-3",
          type: "matchPairs",
          title: "Territorio y lengua",
          prompt: "Empareja cada territorio con la lengua trabajada como pista principal.",
          tip: "Hay tres tarjetas que comparten la misma lengua.",
          pairs: [
            { left: "Cataluña", right: "Catalán" },
            { left: "Comunidad Valenciana", right: "Catalán" },
            { left: "Illes Balears", right: "Catalán" },
            { left: "Galicia", right: "Gallego" }
          ],
          success: "Perfecto. Has reforzado la ruta mediterránea dentro del mapa general."
        },
        {
          id: "c-4",
          type: "interrogation",
          title: "Repartidor del puerto",
          prompt: "Escucha al repartidor y decide el destino correcto.",
          tip: "No te fijes solo en el mar: escucha bien la expresión clave.",
          lines: [
            { speaker: "Repartidor Tomàs", text: "Miguel dobló un mapa del Mediterráneo y dijo 'Moltes gràcies' antes de irse." },
            { speaker: "Repartidor Tomàs", text: "Llevaba un folleto de Barcelona, otro de Palma y otro de Valencia." },
            { speaker: "Repartidor Tomàs", text: "Después señaló la costa y sonrió como si hubiera dejado tres pistas a la vez." }
          ],
          options: [
            { text: "Cataluña / Comunidad Valenciana / Illes Balears", correct: true, feedback: "Correcto. Todas las pistas apuntan a la ruta del catalán." },
            { text: "Galicia", correct: false, feedback: "La expresión gallega sería distinta." },
            { text: "América hispana", correct: false, feedback: "Aquí la pista es mediterránea, no transatlántica." }
          ]
        },
        {
          id: "c-5",
          type: "multipleChoice",
          title: "Puente narrativo",
          prompt: "Miguel deja una pista para el siguiente capítulo.",
          tip: "La nueva pista menciona sol, patio y un cuaderno con palabras latinas.",
          question: "¿Qué zona viene después?",
          options: [
            {
              text: "Andalucía / Canarias",
              correct: true,
              feedback: "Sí. La historia avanza hacia vocabulario del sur y un laboratorio del latín."
            },
            {
              text: "País Vasco / Navarra",
              correct: false,
              feedback: "Ese capítulo ya quedó atrás."
            },
            {
              text: "Zona de dialectos del norte",
              correct: false,
              feedback: "Todavía no. Antes toca pasar por el sur y las islas."
            }
          ]
        }
      ]
    },
    {
      id: "sur-islas",
      name: "Andalucía / Canarias",
      color: "#e56d68",
      mapPosition: { top: "54%", left: "16%" },
      introTitle: "El taller del sur y las islas",
      intro:
        "En un patio lleno de cajas y cuadernos del laboratorio, Miguel mezcló palabras del sur con papeles sobre los meses que vienen del latín.",
      guide: {
        name: "Sara, encargada del taller",
        quote:
          "Aquí aparecen pistas como 'guagua', muy asociada a Canarias, y otras palabras regionales del sur como 'achancar', 'pipo' o 'palillo'."
      },
      tip:
        "Pista del laboratorio: muchos nombres de meses actuales tienen origen latino, aunque hayan cambiado con el tiempo.",
      reward: {
        badge: "Sello del Sol",
        clue:
          "Fragmento 4. La siguiente nota avisa: 'No confundas lengua oficial con dialecto o variedad del español'."
      },
      challenges: [
        {
          id: "s-1",
          type: "classification",
          title: "Palabras del sur y de las islas",
          prompt: "Ordena estas palabras según la pista regional del juego.",
          tip: "En esta aventura 'guagua' se asocia a Canarias; 'achancar', 'pipo' y 'palillo' aparecen como pistas del sur.",
          categories: [
            { id: "canarias", label: "Canarias", description: "Pistas de las islas." },
            { id: "andalucia", label: "Andalucía / sur", description: "Pistas del sur peninsular." }
          ],
          items: [
            { id: "gua2", label: "guagua", category: "canarias" },
            { id: "ach2", label: "achancar", category: "andalucia" },
            { id: "pip", label: "pipo", category: "andalucia" },
            { id: "pal", label: "palillo", category: "andalucia" }
          ],
          success: "Muy bien. El vocabulario del sur vuelve a estar organizado."
        },
        {
          id: "s-2",
          type: "latinPanel",
          title: "Meses con raíz latina",
          prompt: "Completa la tabla uniendo la forma latina con el mes actual.",
          tip: "Busca parecidos entre las formas latinas y las actuales.",
          rows: [
            { id: "jan", source: "januarius", answer: "enero" },
            { id: "apr", source: "aprilis", answer: "abril" },
            { id: "jun", source: "junius", answer: "junio" },
            { id: "nov", source: "novembris", answer: "noviembre" }
          ],
          options: ["enero", "abril", "junio", "noviembre", "martes", "agosto"],
          success: "Laboratorio superado. Has conectado varias formas latinas con los meses actuales."
        },
        {
          id: "s-3",
          type: "multipleChoice",
          title: "Latín y evolución",
          prompt: "Elige la afirmación mejor explicada.",
          tip: "Las palabras cambian con el tiempo, pero muchas conservan una raíz reconocible.",
          question: "¿Qué idea resume mejor esta prueba?",
          options: [
            {
              text: "Los meses actuales no tienen ninguna relación con el latín.",
              correct: false,
              feedback: "No. Varios nombres actuales proceden del latín."
            },
            {
              text: "Palabras como januarius y aprilis ayudan a explicar el origen latino de enero y abril.",
              correct: true,
              feedback: "Exacto. Esa era la idea del laboratorio."
            },
            {
              text: "novembris se convirtió en jueves.",
              correct: false,
              feedback: "No. novembris es una pista sobre noviembre."
            }
          ]
        },
        {
          id: "s-4",
          type: "interrogation",
          title: "Patio con sol",
          prompt: "Un conductor recuerda lo que dijo Miguel. Elige la zona correcta.",
          tip: "Una sola palabra regional puede delatar el capítulo entero.",
          lines: [
            { speaker: "Conductor Nico", text: "Preguntó dónde pasaba la siguiente guagua y luego señaló un mapa de islas." },
            { speaker: "Conductor Nico", text: "Más tarde soltó otra palabra del taller: alguien había 'achancado' una caja." },
            { speaker: "Conductor Nico", text: "Todo ocurría entre sol, patio y cuadernos con palabras latinas." }
          ],
          options: [
            { text: "Andalucía / Canarias", correct: true, feedback: "Correcto. 'Guagua' y el ambiente del sur encajan con esta misión." },
            { text: "Zona de dialectos del norte", correct: false, feedback: "En el norte esperarías pistas como 'chirimiri'." },
            { text: "Galicia", correct: false, feedback: "Aquí la pista no es atlántica gallega, sino sureña e isleña." }
          ]
        },
        {
          id: "s-5",
          type: "classification",
          title: "Lengua, mes o palabra regional",
          prompt: "Clasifica las tarjetas del taller.",
          tip: "No mezcles categorías: hay nombres de lenguas, nombres de meses y vocabulario regional.",
          categories: [
            { id: "lengua", label: "Lengua", description: "Nombre de lengua." },
            { id: "mes", label: "Mes actual", description: "Nombre de mes." },
            { id: "regional", label: "Palabra regional", description: "Vocabulario de una zona." }
          ],
          items: [
            { id: "cat3", label: "Catalán", category: "lengua" },
            { id: "ene", label: "enero", category: "mes" },
            { id: "nov2", label: "noviembre", category: "mes" },
            { id: "gua3", label: "guagua", category: "regional" },
            { id: "pip2", label: "pipo", category: "regional" }
          ],
          success: "Perfecto. Has separado bien tipos de información distintos dentro del archivo."
        }
      ]
    },
    {
      id: "norte",
      name: "Zona de dialectos del norte",
      color: "#9979d8",
      mapPosition: { top: "54%", left: "45%" },
      introTitle: "La bruma de las variedades",
      intro:
        "Entre lluvia fina, caminos y cuadernos anotados a mano, Miguel dejó palabras regionales y preguntas sobre dialectos y variedades del español.",
      guide: {
        name: "Ada, cronista del camino",
        quote:
          "No toda diferencia crea una lengua nueva. También existen dialectos y variedades del español con vocabulario propio según la zona."
      },
      tip:
        "Pista del detective: en este capítulo trabajamos la diversidad del español en España y distinguimos lengua oficial de variedad o dialecto.",
      reward: {
        badge: "Sello de la Bruma",
        clue:
          "Fragmento 5. La siguiente nota apunta al Atlántico y dice: 'El español cambia también al cruzar el océano'."
      },
      challenges: [
        {
          id: "n-1",
          type: "classification",
          title: "Norte o sur",
          prompt: "Ordena estas palabras según la pista regional del juego.",
          tip: "Aquí se trabajan como norteñas 'chirimiri', 'gurriato' y 'ovallo'; del capítulo del sur recuerdas 'guagua' y 'achancar'.",
          categories: [
            { id: "norte", label: "Norte", description: "Pistas del norte y de sus variedades." },
            { id: "sur", label: "Sur e islas", description: "Pistas de la misión anterior." }
          ],
          items: [
            { id: "chi", label: "chirimiri", category: "norte" },
            { id: "gur", label: "gurriato", category: "norte" },
            { id: "ova", label: "ovallo", category: "norte" },
            { id: "gua4", label: "guagua", category: "sur" },
            { id: "ach4", label: "achancar", category: "sur" }
          ],
          success: "Bien. Las palabras regionales del archivo vuelven a estar en su zona de trabajo."
        },
        {
          id: "n-2",
          type: "latinPanel",
          title: "Días con raíz latina",
          prompt: "Relaciona cada forma latina con el día actual.",
          tip: "Recuerda: lunae, jovis y veneris te ayudan con lunes, jueves y viernes.",
          rows: [
            { id: "lun", source: "lunae dies", answer: "lunes" },
            { id: "jov", source: "jovis dies", answer: "jueves" },
            { id: "ven", source: "veneris dies", answer: "viernes" }
          ],
          options: ["lunes", "jueves", "viernes", "enero", "domingo"],
          success: "Has resuelto otra parte del laboratorio histórico de las palabras."
        },
        {
          id: "n-3",
          type: "multipleChoice",
          title: "Variedad o lengua",
          prompt: "Escoge la mejor explicación.",
          tip: "Una variedad del español no es lo mismo que una lengua oficial distinta.",
          question: "¿Qué idea resume mejor esta misión?",
          options: [
            {
              text: "Toda palabra regional demuestra una lengua oficial nueva.",
              correct: false,
              feedback: "No. También existen variedades y dialectos del español."
            },
            {
              text: "En España hay variedades del español con vocabulario regional además de otras lenguas oficiales.",
              correct: true,
              feedback: "Correcto. Esa es una de las ideas principales del capítulo."
            },
            {
              text: "Las palabras regionales no tienen relación con el español.",
              correct: false,
              feedback: "No. Muchas pertenecen precisamente a variedades del español."
            }
          ]
        },
        {
          id: "n-4",
          type: "interrogation",
          title: "Lluvia fina",
          prompt: "Escucha a la testigo y elige la zona correcta.",
          tip: "Una palabra puede actuar como brújula lingüística.",
          lines: [
            { speaker: "Senderista Vera", text: "Miguel escribió 'chirimiri' en el margen de un mapa mojado." },
            { speaker: "Senderista Vera", text: "Después habló de palabras que cambian según la comarca." },
            { speaker: "Senderista Vera", text: "No parecía buscar una lengua oficial nueva, sino un modo regional de hablar." }
          ],
          options: [
            { text: "Zona de dialectos del norte", correct: true, feedback: "Exacto. La pista trata de variedades del español y vocabulario norteño." },
            { text: "País Vasco / Navarra", correct: false, feedback: "Aquí no se insistía en el euskera, sino en variedades del español." },
            { text: "América hispana", correct: false, feedback: "Todavía no se ha cruzado el océano en esta pista." }
          ]
        },
        {
          id: "n-5",
          type: "classification",
          title: "Archivo del norte",
          prompt: "Separa nombres de lenguas de palabras regionales del cuaderno.",
          tip: "No confundas 'gallego' o 'euskera' con palabras regionales como 'chirimiri' o 'gurriato'.",
          categories: [
            { id: "lenguas2", label: "Nombres de lenguas", description: "Lenguas del caso." },
            { id: "regional2", label: "Palabras regionales", description: "Vocabulario del archivo." }
          ],
          items: [
            { id: "eus2", label: "Euskera", category: "lenguas2" },
            { id: "gal2", label: "Gallego", category: "lenguas2" },
            { id: "chi2", label: "chirimiri", category: "regional2" },
            { id: "gur2", label: "gurriato", category: "regional2" },
            { id: "ova2", label: "ovallo", category: "regional2" }
          ],
          success: "Muy bien. Has separado con precisión lenguas y vocabulario regional."
        }
      ]
    },
    {
      id: "america",
      name: "América hispana",
      color: "#3fb19e",
      mapPosition: { top: "50%", left: "72%" },
      introTitle: "La maleta viajera del español",
      intro:
        "El último gran salto del caso conduce a un archivo lleno de billetes, diccionarios y cartas. El español viaja por América con palabras propias y muy vivas.",
      guide: {
        name: "Camila, corresponsal viajera",
        quote:
          "El español de América comparte base con el de España, pero tiene vocabulario frecuente propio, como 'celular', 'auto', 'jugo', 'panqueque' o 'platicando'."
      },
      tip:
        "Pista del detective: una variedad distinta no es un error. Es otra forma legítima de usar el español.",
      reward: {
        badge: "Sello Transatlántico",
        clue:
          "Fragmento 6. Todas las piezas unidas señalan el escondite final: la cámara del atlas bajo la biblioteca vieja."
      },
      challenges: [
        {
          id: "a-1",
          type: "matchPairs",
          title: "Equivalencias transatlánticas",
          prompt: "Empareja cada palabra frecuente en América con su equivalente habitual en España.",
          tip: "Una misma lengua puede cambiar su vocabulario según el lugar.",
          pairs: [
            { left: "celular", right: "móvil" },
            { left: "auto", right: "coche" },
            { left: "jugo", right: "zumo" },
            { left: "panqueque", right: "tortita" },
            { left: "platicando", right: "charlando" }
          ],
          success: "Buen trabajo. Has conectado dos formas distintas de usar el español."
        },
        {
          id: "a-2",
          type: "classification",
          title: "España o América",
          prompt: "Coloca cada palabra según el uso más habitual que se trabaja en esta actividad.",
          tip: "No son palabras incorrectas: son usos frecuentes en diferentes regiones.",
          categories: [
            { id: "esp", label: "Uso habitual en España", description: "Variedad peninsular." },
            { id: "ame", label: "Uso habitual en América", description: "Variedades americanas." }
          ],
          items: [
            { id: "mov", label: "móvil", category: "esp" },
            { id: "coc", label: "coche", category: "esp" },
            { id: "zum", label: "zumo", category: "esp" },
            { id: "cel", label: "celular", category: "ame" },
            { id: "aut", label: "auto", category: "ame" },
            { id: "jug", label: "jugo", category: "ame" },
            { id: "panq", label: "panqueque", category: "ame" }
          ],
          success: "Clasificación hecha. El mapa del español de América vuelve a estar ordenado."
        },
        {
          id: "a-3",
          type: "multipleChoice",
          title: "Variedad, no error",
          prompt: "Elige la idea más ajustada a esta misión.",
          tip: "El objetivo no es decir que una forma es mejor, sino entender la diversidad del español.",
          question: "¿Cuál de estas afirmaciones es mejor?",
          options: [
            {
              text: "El español de América es un conjunto de variedades del español con vocabulario propio frecuente.",
              correct: true,
              feedback: "Exacto. Esa es la idea central del capítulo americano."
            },
            {
              text: "Si alguien dice 'celular', está hablando mal español.",
              correct: false,
              feedback: "No. 'Celular' es una forma habitual en muchas zonas de América."
            },
            {
              text: "Las palabras de América no tienen relación con el español.",
              correct: false,
              feedback: "No. Forman parte de variedades del mismo idioma."
            }
          ]
        },
        {
          id: "a-4",
          type: "interrogation",
          title: "Entrevista en tránsito",
          prompt: "Escucha a la periodista y detecta la zona correcta.",
          tip: "Si aparecen varias palabras americanas juntas, la pista es muy fuerte.",
          lines: [
            { speaker: "Periodista Violeta", text: "Miguel iba platicando por su celular mientras corría hacia un auto." },
            { speaker: "Periodista Violeta", text: "Compró jugo y un panqueque antes de seguir viaje." },
            { speaker: "Periodista Violeta", text: "Dijo que el español también cambia al cruzar el Atlántico." }
          ],
          options: [
            { text: "América hispana", correct: true, feedback: "Sí. El conjunto de palabras apunta claramente a variedades americanas del español." },
            { text: "Cataluña / C. Valenciana / Illes Balears", correct: false, feedback: "Aquí no aparece ninguna pista del catalán." },
            { text: "Zona de dialectos del norte", correct: false, feedback: "No son palabras norteñas, sino americanas." }
          ]
        },
        {
          id: "a-5",
          type: "multipleChoice",
          title: "Antes del final",
          prompt: "Miguel deja la última nota del viaje. Elige la consecuencia correcta.",
          tip: "Si ya tienes los seis fragmentos del mapa, el siguiente paso no es otra región.",
          question: "¿Qué ocurre al cerrar este capítulo?",
          options: [
            {
              text: "Se desbloquea el escondite final bajo la biblioteca vieja.",
              correct: true,
              feedback: "Exacto. Con los seis sellos ya puedes abrir la cámara del atlas."
            },
            {
              text: "Vuelves al capítulo de Galicia porque el caso se reinicia.",
              correct: false,
              feedback: "No. El caso avanza hacia el reto final."
            },
            {
              text: "Se borra el progreso y empieza todo de nuevo.",
              correct: false,
              feedback: "No. Tu progreso queda guardado."
            }
          ]
        }
      ]
    }
  ]
};

const TOTAL_ZONE_CHALLENGES = countAllZoneChallenges();
const FINAL_CASE_QUESTIONS = GAME_DATA.finalMission.questions.length;

let state = createDefaultState();
let ui = createUiState();
let audioContext = null;

function countAllZoneChallenges() {
  return GAME_DATA.zones.reduce(function (acc, zone) {
    return acc + zone.challenges.length;
  }, 0);
}

function createDefaultState() {
  const zoneProgress = {};
  GAME_DATA.zones.forEach(function (zone) {
    zoneProgress[zone.id] = {
      completed: [],
      order: []
    };
  });

  return {
    version: 2,
    started: false,
    screen: "home",
    introIndex: 0,
    score: 0,
    lives: 5,
    playerName: "Detective Joven",
    currentZoneId: null,
    unlockedZones: [GAME_DATA.zoneOrder[0]],
    completedZones: [],
    badges: [],
    clues: [],
    zoneProgress: zoneProgress,
    finalUnlocked: false,
    finalQuestionIndex: 0,
    finalCompleted: false,
    showInstructions: false,
    lastNarrativeLead: GAME_DATA.chapterLeads.start,
    savedAt: null
  };
}

function createUiState(challenge) {
  const activeChallenge = challenge || null;
  return {
    challengeId: activeChallenge ? activeChallenge.id : null,
    challengeFeedback: null,
    finalFeedback: null,
    resolvedChallengeId: null,
    selectedLeft: null,
    selectedRight: null,
    selectedChip: null,
    placements: {},
    tableAnswers: {},
    optionOrder: activeChallenge && activeChallenge.options ? shuffleArray(activeChallenge.options.map(function (_, index) { return index; })) : [],
    matchRightOrder: activeChallenge && activeChallenge.pairs ? shuffleArray(activeChallenge.pairs.map(function (_, index) { return index; })) : []
  };
}

function getZone(zoneId) {
  return GAME_DATA.zones.find(function (zone) {
    return zone.id === zoneId;
  });
}

function getChallengeById(zone, challengeId) {
  return zone.challenges.find(function (challenge) {
    return challenge.id === challengeId;
  });
}

function ensureZoneOrder(zoneId) {
  const zone = getZone(zoneId);
  const progress = state.zoneProgress[zoneId];
  if (!progress.order || progress.order.length !== zone.challenges.length) {
    progress.order = shuffleArray(zone.challenges.map(function (challenge) {
      return challenge.id;
    }));
  }
}

function getActiveChallenge(zoneId) {
  ensureZoneOrder(zoneId);
  const zone = getZone(zoneId);
  const progress = state.zoneProgress[zoneId];
  const nextId = progress.order.find(function (challengeId) {
    return progress.completed.indexOf(challengeId) === -1;
  });
  return nextId ? getChallengeById(zone, nextId) : null;
}

function resolveCharacter(name) {
  if (name.indexOf("Archivista Vega") > -1) return CHARACTER_DATA.archivist;
  if (name.indexOf("Detective Joven") > -1) return CHARACTER_DATA.detective;
  if (name.indexOf("Miguel Miguelo") > -1) return CHARACTER_DATA.miguel;
  if (name.indexOf("Uxía") > -1) return CHARACTER_DATA.galicia;
  if (name.indexOf("Iker") > -1) return CHARACTER_DATA.vasco;
  if (name.indexOf("Neus") > -1) return CHARACTER_DATA.catalan;
  if (name.indexOf("Sara") > -1) return CHARACTER_DATA.sur;
  if (name.indexOf("Ada") > -1) return CHARACTER_DATA.norte;
  if (name.indexOf("Camila") > -1) return CHARACTER_DATA.america;
  return CHARACTER_DATA.witness;
}

function getZoneCharacter(zoneId) {
  switch (zoneId) {
    case "galicia":
      return CHARACTER_DATA.galicia;
    case "vasco-navarra":
      return CHARACTER_DATA.vasco;
    case "catalan":
      return CHARACTER_DATA.catalan;
    case "sur-islas":
      return CHARACTER_DATA.sur;
    case "norte":
      return CHARACTER_DATA.norte;
    case "america":
      return CHARACTER_DATA.america;
    default:
      return CHARACTER_DATA.witness;
  }
}

function saveState() {
  try {
    state.savedAt = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("No se pudo guardar la partida.", error);
  }
}

function loadState() {
  let raw = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    console.warn("No se pudo acceder al guardado local.", error);
    return;
  }
  if (!raw) return;

  try {
    const parsed = JSON.parse(raw);
    const fresh = createDefaultState();
    if (!parsed || parsed.version !== fresh.version) {
      return;
    }
    state = {
      version: fresh.version,
      started: parsed.started,
      screen: parsed.screen || "home",
      introIndex: typeof parsed.introIndex === "number" ? parsed.introIndex : 0,
      score: typeof parsed.score === "number" ? parsed.score : 0,
      lives: typeof parsed.lives === "number" ? parsed.lives : 5,
      playerName: parsed.playerName || fresh.playerName,
      currentZoneId: parsed.currentZoneId || null,
      unlockedZones: Array.isArray(parsed.unlockedZones) ? parsed.unlockedZones : fresh.unlockedZones,
      completedZones: Array.isArray(parsed.completedZones) ? parsed.completedZones : [],
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
      clues: Array.isArray(parsed.clues) ? parsed.clues : [],
      zoneProgress: Object.assign({}, fresh.zoneProgress, parsed.zoneProgress || {}),
      finalUnlocked: Boolean(parsed.finalUnlocked),
      finalQuestionIndex: typeof parsed.finalQuestionIndex === "number" ? parsed.finalQuestionIndex : 0,
      finalCompleted: Boolean(parsed.finalCompleted),
      showInstructions: false,
      lastNarrativeLead: parsed.lastNarrativeLead || GAME_DATA.chapterLeads.start,
      savedAt: parsed.savedAt || null
    };
  } catch (error) {
    console.warn("No se pudo cargar la partida guardada.", error);
  }
}

function resetGame() {
  state = createDefaultState();
  ui = createUiState();
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn("No se pudo borrar el guardado local.", error);
  }
  showToast("Progreso reiniciado.");
  renderApp();
}

function shuffleArray(items) {
  const array = items.slice();
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }
  return array;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function countCompletedChallenges() {
  return Object.keys(state.zoneProgress).reduce(function (acc, zoneId) {
    return acc + state.zoneProgress[zoneId].completed.length;
  }, 0);
}

function getGlobalProgressPercent() {
  const finished = countCompletedChallenges() + (state.finalCompleted ? 1 : 0);
  return Math.round(finished / (TOTAL_ZONE_CHALLENGES + 1) * 100);
}

function formatLives() {
  const full = Math.max(0, state.lives);
  const empty = Math.max(0, 5 - full);
  return "Vidas " + "●".repeat(full) + "○".repeat(empty);
}

function randomFrom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function playSound(type) {
  try {
    if (!audioContext) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioContext = new AudioContextClass();
    }
    if (audioContext.state === "suspended") {
      audioContext.resume();
    }

    const now = audioContext.currentTime;
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    if (type === "success") {
      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(620, now);
      oscillator.frequency.linearRampToValueAtTime(860, now + 0.15);
    } else {
      oscillator.type = "sawtooth";
      oscillator.frequency.setValueAtTime(220, now);
      oscillator.frequency.linearRampToValueAtTime(170, now + 0.18);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    oscillator.start(now);
    oscillator.stop(now + 0.18);
  } catch (error) {
    console.warn("No se pudo reproducir el sonido.", error);
  }
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(function () {
    toast.classList.add("hidden");
  }, 2200);
}

function startGame() {
  state.started = true;
  state.screen = "intro";
  state.introIndex = 0;
  state.showInstructions = false;
  saveState();
  renderApp();
}

function continueGame() {
  state.started = true;
  state.showInstructions = false;

  if (state.finalCompleted) {
    state.screen = "ending";
  } else if (state.screen === "zone" && state.currentZoneId && state.unlockedZones.indexOf(state.currentZoneId) > -1) {
    state.screen = "zone";
  } else if (state.screen === "intro" && state.introIndex < GAME_DATA.intro.length) {
    state.screen = "intro";
  } else if (state.finalUnlocked && state.finalQuestionIndex >= 0) {
    state.screen = state.screen === "final" ? "final" : "map";
  } else {
    state.screen = "map";
  }

  saveState();
  renderApp();
}

function goToMap() {
  state.screen = "map";
  state.currentZoneId = null;
  state.showInstructions = false;
  ui = createUiState();
  saveState();
  renderApp();
}

function nextIntro() {
  if (state.introIndex < GAME_DATA.intro.length - 1) {
    state.introIndex += 1;
    saveState();
    renderApp();
    return;
  }
  goToMap();
}

function openZone(zoneId) {
  if (state.unlockedZones.indexOf(zoneId) === -1) return;
  state.currentZoneId = zoneId;
  state.screen = "zone";
  state.showInstructions = false;
  ensureZoneOrder(zoneId);
  ui = createUiState(getActiveChallenge(zoneId));
  saveState();
  renderApp();
}

function syncUiWithChallenge(challenge) {
  if (!challenge) {
    if (ui.challengeId) {
      ui = createUiState();
    }
    return;
  }
  if (ui.challengeId !== challenge.id) {
    const previousError = ui.challengeFeedback && ui.challengeFeedback.type === "error" ? ui.challengeFeedback : null;
    ui = createUiState(challenge);
    if (previousError) {
      ui.challengeFeedback = previousError;
    }
  }
}

function loseLife() {
  state.lives = Math.max(0, state.lives - 1);
  if (state.lives === 0) {
    state.lives = 2;
    showToast("Ayuda extra: recuperas 2 vidas para seguir el caso.");
  }
}

function showErrorFeedback(message) {
  ui.challengeFeedback = {
    type: "error",
    title: "Pista confusa",
    text: message
  };
  playSound("error");
  loseLife();
  saveState();
  renderApp();
}

function unlockNextZone(zoneId) {
  const currentIndex = GAME_DATA.zoneOrder.indexOf(zoneId);
  const nextZoneId = GAME_DATA.zoneOrder[currentIndex + 1];
  state.lastNarrativeLead = GAME_DATA.chapterLeads[zoneId] || state.lastNarrativeLead;

  if (nextZoneId && state.unlockedZones.indexOf(nextZoneId) === -1) {
    state.unlockedZones.push(nextZoneId);
    showToast("Nueva ruta desbloqueada: " + getZone(nextZoneId).name);
  }

  if (state.completedZones.length === GAME_DATA.zones.length) {
    state.finalUnlocked = true;
    showToast("Escondite final desbloqueado.");
  }
}

function markChallengeComplete(zoneId, challengeId, successText) {
  const zone = getZone(zoneId);
  const progress = state.zoneProgress[zoneId];
  const challenge = getChallengeById(zone, challengeId);

  if (progress.completed.indexOf(challengeId) === -1) {
    progress.completed.push(challengeId);
    state.score += 110;
  }

  const zoneCompleted = progress.completed.length === zone.challenges.length;
  if (zoneCompleted && state.completedZones.indexOf(zoneId) === -1) {
    state.completedZones.push(zoneId);
    state.badges.push(zone.reward.badge);
    state.clues.push(zone.reward.clue);
    state.score += 260;
    unlockNextZone(zoneId);
  }

  ui.challengeFeedback = {
    type: "success",
    title: zoneCompleted ? "Capítulo completado" : "Prueba superada",
    text: zoneCompleted ? zone.reward.clue : successText
  };
  ui.resolvedChallengeId = challenge.id;

  playSound("success");
  saveState();
  renderApp();
}

function proceedAfterSuccess() {
  const zoneId = state.currentZoneId;
  const active = zoneId ? getActiveChallenge(zoneId) : null;
  if (!active) {
    goToMap();
    return;
  }
  ui = createUiState(active);
  saveState();
  renderApp();
}

function retryCurrentChallenge() {
  const challenge = state.currentZoneId ? getActiveChallenge(state.currentZoneId) : null;
  ui = createUiState(challenge);
  renderApp();
}

function openFinalMission() {
  if (!state.finalUnlocked) return;
  state.screen = "final";
  state.showInstructions = false;
  ui.finalFeedback = null;
  saveState();
  renderApp();
}

function answerFinalQuestion(option) {
  if (option.correct) {
    state.score += 150;
    playSound("success");
    if (state.finalQuestionIndex < FINAL_CASE_QUESTIONS - 1) {
      state.finalQuestionIndex += 1;
      ui.finalFeedback = null;
      showToast(option.feedback);
    } else {
      state.finalCompleted = true;
      state.screen = "ending";
      ui.finalFeedback = null;
    }
  } else {
    ui.finalFeedback = { type: "error", text: option.feedback };
    playSound("error");
    loseLife();
  }
  saveState();
  renderApp();
}

function handlePlayerName(value) {
  const trimmed = value.replace(/\s+/g, " ").trim();
  state.playerName = trimmed || "Detective Joven";
  saveState();
}

function renderCharacterAvatar(character, extraClass) {
  const bonusClass = extraClass || "";
  return `
    <div class="comic-avatar ${bonusClass}" style="--char-accent:${character.accent}; --char-hair:${character.hair}; --char-skin:${character.skin}; --char-outfit:${character.outfit};">
      <div class="comic-avatar-hair"></div>
      ${character.hat ? `<div class="comic-avatar-hat"></div>` : ""}
      <div class="comic-avatar-head"></div>
      <div class="comic-avatar-body"></div>
      ${character.bag ? `<div class="comic-avatar-bag"></div>` : ""}
    </div>
  `;
}

function renderSpeechBubble(character, text, speakerName, side, tone) {
  const bubbleSide = side || character.side || "left";
  const extraTone = tone || "";
  return `
    <div class="comic-line ${bubbleSide === "right" ? "comic-line-right" : "comic-line-left"} ${extraTone}">
      ${bubbleSide === "left" ? renderCharacterAvatar(character) : ""}
      <div class="speech-bubble ${bubbleSide === "right" ? "speech-bubble-right" : "speech-bubble-left"}" style="--bubble-accent:${character.accent};">
        <div class="speech-name">${escapeHtml(speakerName || character.name)}</div>
        <div>${escapeHtml(text)}</div>
      </div>
      ${bubbleSide === "right" ? renderCharacterAvatar(character) : ""}
    </div>
  `;
}

function renderInstructions() {
  return `
    <div class="instructions-overlay">
      <div class="instruction-card">
        <h3 class="section-title">Cómo jugar</h3>
        <p>Abre el mapa, entra en una zona desbloqueada y completa sus cinco pruebas.</p>
        <p>Puedes arrastrar fichas o tocarlas y luego pulsar una categoría para colocarlas.</p>
        <p>El progreso se guarda automáticamente en tu navegador con <code>localStorage</code>.</p>
        <p>Si cierras Safari y vuelves a abrir <code>index.html</code>, podrás continuar la partida guardada.</p>
        <div class="summary-actions">
          <button class="btn-primary" data-action="close-instructions">Cerrar</button>
        </div>
      </div>
    </div>
  `;
}

function renderLayout(mainContent) {
  const hasSave = countCompletedChallenges() > 0 || state.started;
  const badgesMarkup = state.badges.length
    ? state.badges.map(function (badge) {
      return `<span class="badge-chip">${escapeHtml(badge)}</span>`;
    }).join("")
    : `<div class="empty-note">Los sellos regionales aparecerán aquí.</div>`;
  const cluesMarkup = state.clues.length
    ? state.clues.map(function (clue) {
      return `<span class="clue-chip">${escapeHtml(clue)}</span>`;
    }).join("")
    : `<div class="empty-note">Todavía no hay fragmentos del mapa recuperados.</div>`;

  return `
    <div class="shell">
      <div class="main-column">
        <section class="panel">
          <div class="topbar">
            <div class="brand">
              <div class="brand-badge" aria-hidden="true"></div>
              <div>
                <h1>${escapeHtml(GAME_DATA.title)}</h1>
                <p>${escapeHtml(GAME_DATA.subtitle)}</p>
              </div>
            </div>
            <div class="top-stats">
              <div class="stat-pill">Puntos: ${state.score}</div>
              <div class="stat-pill">${formatLives()}</div>
              <div class="stat-pill">Progreso: ${countCompletedChallenges()}/${TOTAL_ZONE_CHALLENGES}</div>
            </div>
          </div>
          <div class="screen">${mainContent}</div>
        </section>
      </div>
      <aside class="panel sidebar">
        <section class="sidebar-section">
          <h3>Cuaderno del caso</h3>
          <div class="progress-wrap">
            <div class="progress-track">
              <div class="progress-fill" style="width:${getGlobalProgressPercent()}%"></div>
            </div>
            <div class="muted">${getGlobalProgressPercent()}% del misterio resuelto</div>
          </div>
          <div class="side-note-card">
            <strong>Siguiente pista</strong>
            <p>${escapeHtml(state.lastNarrativeLead)}</p>
          </div>
        </section>
        <section class="sidebar-section">
          <h3>Sellos regionales</h3>
          <div class="badge-grid">${badgesMarkup}</div>
        </section>
        <section class="sidebar-section">
          <h3>Fragmentos del mapa</h3>
          <div class="mini-list">${cluesMarkup}</div>
        </section>
        <section class="sidebar-section">
          <h3>Acciones rápidas</h3>
          <div class="inline-actions">
            ${hasSave ? `<button class="btn-ghost" data-action="continue">Continuar</button>` : ""}
            <button class="btn-secondary" data-action="instructions">Instrucciones</button>
            <button class="btn-danger" data-action="reset">Reiniciar</button>
          </div>
          <div class="credits">
            Guardado local: ${state.savedAt ? escapeHtml(new Date(state.savedAt).toLocaleString("es-ES")) : "sin guardar aún"}
          </div>
        </section>
      </aside>
    </div>
    ${state.showInstructions ? renderInstructions() : ""}
  `;
}

function renderHome() {
  const hasProgress = countCompletedChallenges() > 0 || state.started;
  return renderLayout(`
    <section class="hero">
      <div class="hero-copy">
        <div class="small-chip">Versión extendida • 6 capítulos • 30 pruebas • final con diploma</div>
        <h2 class="hero-title">Miguel Miguelo y el misterio de las lenguas</h2>
        <p class="hero-subtitle">
          Recorre España y América hispana, resuelve más pistas y descubre cómo conviven lenguas oficiales,
          variedades del español, huellas del latín y vocabulario regional.
        </p>
        <div class="player-card">
          <label for="playerName" class="player-label">Nombre en el carnet de detective</label>
          <input id="playerName" class="player-input" type="text" maxlength="28" value="${escapeHtml(state.playerName)}" placeholder="Escribe tu nombre">
        </div>
        <div class="hero-actions">
          <button class="btn-primary" data-action="start">Jugar</button>
          <button class="btn-secondary" data-action="instructions">Instrucciones</button>
          ${hasProgress ? `<button class="btn-ghost" data-action="continue">Continuar partida</button>` : ""}
          ${hasProgress ? `<button class="btn-danger" data-action="reset">Reiniciar progreso</button>` : ""}
        </div>
        <div class="hero-note">
          <strong>Duración aproximada:</strong> 35 a 50 minutos si se completa entero.
        </div>
        <div class="chapter-preview-grid">
          ${GAME_DATA.zones.map(function (zone, index) {
            return `<div class="chapter-preview"><strong>${index + 1}. ${escapeHtml(zone.name)}</strong><span>${escapeHtml(zone.introTitle)}</span></div>`;
          }).join("")}
        </div>
      </div>
      <div class="hero-stage" aria-hidden="true">
        <div class="sun"></div>
        <div class="board"></div>
        <div class="floating-clue">Archivo</div>
        <div class="suspect">
          <div class="hair"></div>
          <div class="head"></div>
          <div class="body"></div>
          <div class="bag"></div>
        </div>
        <div class="detective">
          <div class="hat"></div>
          <div class="head"></div>
          <div class="body"></div>
        </div>
        <div class="school-floor"></div>
      </div>
    </section>
  `);
}

function renderIntro() {
  return renderLayout(`
    <div class="mission-header">
      <h2 class="screen-title">Introducción del caso</h2>
      <p class="muted">Sigue la escena y descubre cómo empieza la persecución lingüística.</p>
    </div>
    <div class="comic-scene intro-scene">
      <div class="comic-stage-panel">
        ${renderCharacterAvatar(CHARACTER_DATA.archivist, "stage-left")}
        ${renderCharacterAvatar(CHARACTER_DATA.miguel, "stage-center")}
        ${renderCharacterAvatar(CHARACTER_DATA.detective, "stage-right")}
      </div>
    </div>
    <div class="dialogue-strip comic-strip">
      ${GAME_DATA.intro.slice(0, state.introIndex + 1).map(function (line) {
        const character = resolveCharacter(line.speaker);
        return renderSpeechBubble(character, line.text, line.speaker, character.side);
      }).join("")}
    </div>
    <div class="summary-actions" style="margin-top:16px;">
      <button class="btn-primary" data-action="next-intro">${state.introIndex === GAME_DATA.intro.length - 1 ? "Ir al mapa" : "Siguiente diálogo"}</button>
      <button class="btn-ghost" data-action="skip-intro">Saltar introducción</button>
    </div>
  `);
}

function renderMap() {
  const routeNodes = GAME_DATA.zones.map(function (zone, index) {
    const unlocked = state.unlockedZones.indexOf(zone.id) > -1;
    const completed = state.completedZones.indexOf(zone.id) > -1;
    const progress = state.zoneProgress[zone.id].completed.length;

    return `
      <div class="zone-node ${unlocked ? "" : "locked"} ${completed ? "completed" : ""}" style="top:${zone.mapPosition.top}; left:${zone.mapPosition.left};">
        <div class="node-order">${index + 1}</div>
        <h3>${completed ? '<span class="zone-stamp"></span>' : ""}${escapeHtml(zone.name)}</h3>
        <p>${escapeHtml(zone.introTitle)}</p>
        <div class="mini-list" style="margin-bottom:10px;">
          <span class="small-chip">${progress}/${zone.challenges.length} pruebas</span>
          <span class="small-chip">${completed ? "Capítulo cerrado" : unlocked ? "Disponible" : "Bloqueado"}</span>
        </div>
        <button class="${completed ? "btn-ghost" : "btn-primary"}" data-zone-open="${zone.id}" ${unlocked ? "" : "disabled"}>
          ${completed ? "Revisar capítulo" : "Entrar"}
        </button>
      </div>
    `;
  }).join("");

  const chapterCards = GAME_DATA.zones.map(function (zone, index) {
    const completed = state.completedZones.indexOf(zone.id) > -1;
    const unlocked = state.unlockedZones.indexOf(zone.id) > -1;
    return `
      <div class="route-card ${completed ? "route-card-complete" : unlocked ? "route-card-open" : ""}">
        <strong>${index + 1}. ${escapeHtml(zone.name)}</strong>
        <span>${escapeHtml(zone.introTitle)}</span>
      </div>
    `;
  }).join("");

  return renderLayout(`
    <div class="map-header">
      <h2 class="screen-title">Mapa principal del caso</h2>
      <p class="muted">La aventura avanza capítulo a capítulo. Cada región tiene cinco pruebas y una pista final que conecta con la siguiente.</p>
    </div>
    <div class="comic-scene map-scene">
      ${renderSpeechBubble(
        CHARACTER_DATA.archivist,
        state.finalUnlocked ? "Ya tienes todos los fragmentos. La biblioteca vieja guarda el reto definitivo." : state.lastNarrativeLead,
        "Archivista Vega",
        "left"
      )}
      ${renderSpeechBubble(
        CHARACTER_DATA.detective,
        "Revisaré el mapa, las rutas y los sellos. Cada capítulo resuelto me acerca a Miguel Miguelo.",
        state.playerName,
        "right"
      )}
    </div>
    <div class="route-summary">${chapterCards}</div>
    <div class="map-board map-board-upgraded">
      <div class="route-line" style="width:28%; top:18%; left:19%; transform:rotate(-4deg);"></div>
      <div class="route-line" style="width:29%; top:20%; left:47%; transform:rotate(9deg);"></div>
      <div class="route-line" style="width:31%; top:57%; left:22%; transform:rotate(-1deg);"></div>
      <div class="route-line" style="width:26%; top:58%; left:50%; transform:rotate(-2deg);"></div>
      <div class="route-line" style="width:16%; top:73%; left:74%; transform:rotate(16deg);"></div>
      <div class="map-landmark map-landmark-school">Biblioteca</div>
      <div class="map-landmark map-landmark-sea">Atlántico</div>
      <div class="map-landmark map-landmark-med">Mediterráneo</div>
      ${routeNodes}
      <div class="zone-node ${state.finalUnlocked ? "" : "locked"} ${state.finalCompleted ? "completed" : ""}" style="top:74%; left:70%; width:240px;">
        <div class="node-order">F</div>
        <h3>${state.finalCompleted ? '<span class="zone-stamp"></span>' : ""}Escondite final</h3>
        <p>La cámara del atlas bajo la biblioteca vieja.</p>
        <div class="mini-list" style="margin-bottom:10px;">
          <span class="small-chip">${state.finalUnlocked ? "Desbloqueado" : "Necesitas 6 sellos"}</span>
        </div>
        <button class="${state.finalCompleted ? "btn-ghost" : "btn-secondary"}" data-action="final" ${state.finalUnlocked ? "" : "disabled"}>
          ${state.finalCompleted ? "Ver diploma" : "Reto final"}
        </button>
      </div>
    </div>
  `);
}

function renderMission() {
  const zone = getZone(state.currentZoneId);
  if (!zone) return renderMap();

  const activeChallenge = getActiveChallenge(zone.id);
  const showSuccessCard = ui.challengeFeedback && ui.challengeFeedback.type === "success" && ui.resolvedChallengeId;
  if (!showSuccessCard) {
    syncUiWithChallenge(activeChallenge);
  }

  const zoneCompleted = state.completedZones.indexOf(zone.id) > -1 && !activeChallenge;
  const zoneCharacter = getZoneCharacter(zone.id);
  const displayChallenge = showSuccessCard ? getChallengeById(zone, ui.resolvedChallengeId) : activeChallenge;
  const chapterSpeech = showSuccessCard && ui.challengeFeedback ? ui.challengeFeedback.text : zone.guide.quote;

  let missionBody = "";
  if (zoneCompleted) {
    missionBody = `
      <div class="zone-summary">
        <h3 class="section-title">Capítulo completado</h3>
        <p>${escapeHtml(zone.reward.clue)}</p>
        <div class="reward-strip">
          <span class="badge-chip">${escapeHtml(zone.reward.badge)}</span>
          <span class="small-chip">${zone.challenges.length}/${zone.challenges.length} pruebas superadas</span>
        </div>
        <div class="summary-actions">
          <button class="btn-primary" data-action="map">Volver al mapa</button>
          ${state.finalUnlocked ? `<button class="btn-secondary" data-action="final">Abrir reto final</button>` : ""}
        </div>
      </div>
    `;
  } else if (displayChallenge) {
    missionBody = renderChallenge(zone, displayChallenge);
  }

  return renderLayout(`
    <div class="mission-layout">
      <div class="mission-top">
        <section class="zone-banner" style="background: linear-gradient(135deg, rgba(255,255,255,0.98) 0%, ${zone.color}33 100%);">
          <div class="tag">Capítulo ${GAME_DATA.zoneOrder.indexOf(zone.id) + 1}</div>
          <h2 class="zone-title">${escapeHtml(zone.name)}</h2>
          <p>${escapeHtml(zone.intro)}</p>
          <div class="zone-meta">
            <span class="small-chip">${state.zoneProgress[zone.id].completed.length}/${zone.challenges.length} pruebas resueltas</span>
            <span class="small-chip">${escapeHtml(zone.introTitle)}</span>
          </div>
          <div class="chapter-bridge">
            <strong>Historia del capítulo</strong>
            <p>${escapeHtml(state.lastNarrativeLead)}</p>
          </div>
        </section>
        <section class="guide-card">
          <div class="guide-character-card">
            ${renderCharacterAvatar(zoneCharacter)}
            <div>
              <h3 class="guide-name">${escapeHtml(zone.guide.name)}</h3>
              <p class="muted">${escapeHtml(zone.guide.quote)}</p>
            </div>
          </div>
          ${renderSpeechBubble(zoneCharacter, chapterSpeech, zone.guide.name, "left")}
          <div class="tip-box">
            <h4 class="tip-title">Base de orientación</h4>
            <p>${escapeHtml(zone.tip)}</p>
          </div>
        </section>
      </div>
      ${missionBody}
      <div class="mission-actions">
        <button class="btn-ghost" data-action="map">Volver al mapa</button>
      </div>
    </div>
  `);
}

function renderChallenge(zone, challenge) {
  const feedback = ui.challengeFeedback ? `
    <div class="feedback-box show ${ui.challengeFeedback.type}">
      <h4>${escapeHtml(ui.challengeFeedback.title)}</h4>
      <p>${escapeHtml(ui.challengeFeedback.text)}</p>
      ${ui.challengeFeedback.type === "success" ? `
        <div class="summary-actions">
          <button class="btn-primary" data-action="continue-zone">${state.completedZones.indexOf(zone.id) > -1 && !getActiveChallenge(zone.id) ? "Ir al mapa" : "Siguiente prueba"}</button>
        </div>` : ""}
    </div>` : "";

  if (ui.challengeFeedback && ui.challengeFeedback.type === "success") {
    return `
      <section class="challenge-card">
        <div class="challenge-head">
          <h3 class="challenge-title">${escapeHtml(challenge.title)}</h3>
          <p>${escapeHtml(challenge.prompt)}</p>
        </div>
        <div class="challenge-body">
          ${feedback}
          ${state.completedZones.indexOf(zone.id) > -1 && state.zoneProgress[zone.id].completed.length === zone.challenges.length
            ? `<div class="mission-reward"><strong>Recompensa:</strong> ${escapeHtml(zone.reward.badge)}</div>`
            : ""}
        </div>
      </section>
    `;
  }

  let inner = "";
  switch (challenge.type) {
    case "matchPairs":
      inner = renderMatchPairs(challenge);
      break;
    case "multipleChoice":
      inner = renderMultipleChoice(challenge);
      break;
    case "classification":
      inner = renderClassification(challenge);
      break;
    case "latinPanel":
      inner = renderLatinPanel(challenge);
      break;
    case "interrogation":
      inner = renderInterrogation(challenge);
      break;
    default:
      inner = "<p>Tipo de prueba no reconocido.</p>";
  }

  return `
    <section class="challenge-card">
      <div class="challenge-head">
        <div class="reward-strip">
          <span class="tag">Prueba ${state.zoneProgress[zone.id].completed.length + 1}</span>
          <span class="small-chip">${escapeHtml(challenge.type)}</span>
        </div>
        <h3 class="challenge-title">${escapeHtml(challenge.title)}</h3>
        <p>${escapeHtml(challenge.prompt)}</p>
      </div>
      <div class="challenge-body">
        <div class="challenge-comic-row">
          ${renderSpeechBubble(
            CHARACTER_DATA.detective,
            challenge.type === "interrogation"
              ? "Escucharé con atención. Una palabra puede señalar una región entera."
              : "Seguiré esta pista paso a paso: comparar, clasificar y deducir.",
            state.playerName,
            "right"
          )}
        </div>
        ${ui.challengeFeedback && ui.challengeFeedback.type === "error" ? feedback : ""}
        ${inner}
        <div class="challenge-actions">
          <button class="btn-ghost" data-action="retry">Repetir prueba</button>
          <button class="btn-secondary" data-action="map">Volver al mapa</button>
        </div>
      </div>
    </section>
  `;
}

function renderMatchPairs(challenge) {
  const solvedPairs = Object.keys(ui.placements).map(function (key) {
    return { leftId: key, rightId: ui.placements[key] };
  });
  const leftItems = challenge.pairs.map(function (pair, index) {
    return { id: "left-" + index, label: pair.left };
  });
  const order = ui.matchRightOrder.length ? ui.matchRightOrder : challenge.pairs.map(function (_, index) { return index; });
  const rightItems = order.map(function (index) {
    return { id: "right-" + index, label: challenge.pairs[index].right };
  });

  return `
    <div class="tip-box">
      <h4 class="tip-title">Pista del detective</h4>
      <p>${escapeHtml(challenge.tip)}</p>
    </div>
    <div class="match-board">
      <div class="choice-column">
        ${leftItems.map(function (item) {
          const solved = solvedPairs.some(function (pair) { return pair.leftId === item.id; });
          return `
            <button class="choice-btn ${ui.selectedLeft === item.id ? "selected" : ""} ${solved ? "solved" : ""}" data-match-side="left" data-match-id="${item.id}" ${solved ? "disabled" : ""}>
              ${escapeHtml(item.label)}
            </button>`;
        }).join("")}
      </div>
      <div class="center-pairs">
        ${challenge.pairs.map(function (_, index) {
          const done = solvedPairs.some(function (pair) { return pair.leftId === "left-" + index; });
          return `<div class="pair-dot ${done ? "done" : ""}"></div>`;
        }).join("")}
      </div>
      <div class="choice-column">
        ${rightItems.map(function (item) {
          const solved = solvedPairs.some(function (pair) { return pair.rightId === item.id; });
          return `
            <button class="choice-btn ${ui.selectedRight === item.id ? "selected" : ""} ${solved ? "solved" : ""}" data-match-side="right" data-match-id="${item.id}" ${solved ? "disabled" : ""}>
              ${escapeHtml(item.label)}
            </button>`;
        }).join("")}
      </div>
    </div>
  `;
}

function renderMultipleChoice(challenge) {
  const order = ui.optionOrder.length ? ui.optionOrder : challenge.options.map(function (_, index) { return index; });
  return `
    <div class="tip-box">
      <h4 class="tip-title">Pista del detective</h4>
      <p>${escapeHtml(challenge.tip)}</p>
    </div>
    <div class="case-note"><strong>Pregunta:</strong> ${escapeHtml(challenge.question)}</div>
    <div class="options-grid">
      ${order.map(function (optionIndex) {
        return `<button class="option-btn" data-mc-option="${optionIndex}">${escapeHtml(challenge.options[optionIndex].text)}</button>`;
      }).join("")}
    </div>
  `;
}

function renderClassification(challenge) {
  return `
    <div class="tip-box">
      <h4 class="tip-title">Pista del detective</h4>
      <p>${escapeHtml(challenge.tip)}</p>
    </div>
    <div class="classify-layout">
      <div class="drag-bank" data-drop-zone="bank">
        ${challenge.items.filter(function (item) { return !ui.placements[item.id]; }).map(function (item) {
          return `<button class="drag-chip ${ui.selectedChip === item.id ? "selected" : ""}" draggable="true" data-chip-id="${item.id}">${escapeHtml(item.label)}</button>`;
        }).join("") || `<div class="empty-note">No quedan fichas en el banco. Puedes comprobar la clasificación.</div>`}
      </div>
      <div class="drop-grid">
        ${challenge.categories.map(function (category) {
          const placed = challenge.items.filter(function (item) {
            return ui.placements[item.id] === category.id;
          });
          return `
            <div class="drop-zone" data-drop-zone="${category.id}">
              <h4>${escapeHtml(category.label)}</h4>
              <p class="muted">${escapeHtml(category.description)}</p>
              <div class="drop-items">
                ${placed.map(function (item) {
                  return `<button class="drag-chip solved" draggable="true" data-chip-id="${item.id}">${escapeHtml(item.label)}</button>`;
                }).join("")}
              </div>
            </div>`;
        }).join("")}
      </div>
      <div class="challenge-actions">
        <button class="btn-primary" data-action="check-classification">Comprobar clasificación</button>
      </div>
    </div>
  `;
}

function renderLatinPanel(challenge) {
  return `
    <div class="tip-box">
      <h4 class="tip-title">Pista del laboratorio</h4>
      <p>${escapeHtml(challenge.tip)}</p>
    </div>
    <table class="latin-table">
      <thead>
        <tr>
          <th>Forma latina</th>
          <th>Forma actual</th>
        </tr>
      </thead>
      <tbody>
        ${challenge.rows.map(function (row) {
          return `
            <tr>
              <td><strong>${escapeHtml(row.source)}</strong></td>
              <td>
                <select class="latin-select" data-latin-row="${row.id}">
                  <option value="">Selecciona una opción</option>
                  ${challenge.options.map(function (option) {
                    return `<option value="${escapeHtml(option)}" ${ui.tableAnswers[row.id] === option ? "selected" : ""}>${escapeHtml(option)}</option>`;
                  }).join("")}
                </select>
              </td>
            </tr>`;
        }).join("")}
      </tbody>
    </table>
    <div class="challenge-actions">
      <button class="btn-primary" data-action="check-latin">Comprobar panel</button>
    </div>
  `;
}

function renderInterrogation(challenge) {
  return `
    <div class="tip-box">
      <h4 class="tip-title">Pista del detective</h4>
      <p>${escapeHtml(challenge.tip)}</p>
    </div>
    <div class="interrogation-log">
      ${challenge.lines.map(function (line) {
        return renderSpeechBubble(resolveCharacter(line.speaker), line.text, line.speaker, "left", "comic-line-witness");
      }).join("")}
    </div>
    <div class="destination-grid">
      ${challenge.options.map(function (option, index) {
        return `<button class="option-btn" data-interrogation-option="${index}">${escapeHtml(option.text)}</button>`;
      }).join("")}
    </div>
  `;
}

function renderFinal() {
  const question = GAME_DATA.finalMission.questions[state.finalQuestionIndex];
  return renderLayout(`
    <div class="final-board">
      <div class="end-header">
        <h2 class="screen-title">${escapeHtml(GAME_DATA.finalMission.title)}</h2>
        <p>${escapeHtml(GAME_DATA.finalMission.intro)}</p>
      </div>
      <div class="comic-scene final-scene">
        ${renderSpeechBubble(CHARACTER_DATA.miguel, "Si respondes bien, devolveré el archivo entero. Admito que has llegado lejos.", "Miguel Miguelo", "left")}
        ${renderSpeechBubble(CHARACTER_DATA.detective, "Cada capítulo me ha preparado para esta última sala. Vamos a cerrarlo.", state.playerName, "right")}
      </div>
      <div class="library-card">
        <div class="quiz-progress">Reto final ${state.finalQuestionIndex + 1} de ${FINAL_CASE_QUESTIONS}</div>
        <h3 class="section-title">${escapeHtml(question.question)}</h3>
        <div class="final-quiz-grid">
          ${question.options.map(function (option, index) {
            return `<button class="option-btn" data-final-option="${index}">${escapeHtml(option.text)}</button>`;
          }).join("")}
        </div>
        ${ui.finalFeedback ? `<div class="feedback-box show ${ui.finalFeedback.type}" style="margin-top:16px;"><p>${escapeHtml(ui.finalFeedback.text)}</p></div>` : ""}
      </div>
      <div class="challenge-actions">
        <button class="btn-ghost" data-action="map">Volver al mapa</button>
      </div>
    </div>
  `);
}

function renderEnding() {
  return renderLayout(`
    <div class="end-header">
      <h2 class="ending-title">Caso resuelto</h2>
      <p>El archivo ha vuelto a la biblioteca. Miguel Miguelo entrega las palabras robadas y el aula recupera su mapa lingüístico.</p>
    </div>
    <div class="comic-scene ending-scene">
      ${renderSpeechBubble(CHARACTER_DATA.miguel, "Prometo devolver los carteles. La próxima vez haré travesuras menos enredadas.", "Miguel Miguelo", "left")}
      ${renderSpeechBubble(CHARACTER_DATA.archivist, "Enhorabuena. Te has ganado tu diploma y tu carnet de detective lingüístico.", "Archivista Vega", "right")}
    </div>
    <div class="mission-top">
      <div class="final-result-card">
        <h3 class="section-title">Resumen del caso</h3>
        <p><strong>Escondite descubierto:</strong> ${escapeHtml(GAME_DATA.finalMission.hideout)}</p>
        <p><strong>Puntuación final:</strong> ${state.score} puntos</p>
        <p><strong>Sellos conseguidos:</strong> ${state.badges.length} de 6</p>
        <p><strong>Pruebas superadas:</strong> ${countCompletedChallenges()} de ${TOTAL_ZONE_CHALLENGES}</p>
        <div class="summary-actions">
          <button class="btn-primary" data-action="print-diploma">Imprimir diploma</button>
          <button class="btn-secondary" data-action="start-again">Jugar otra vez</button>
        </div>
      </div>
      <div class="diploma-card">
        <div class="diploma-inner">
          <div class="diploma-ribbon">Diploma oficial</div>
          <h3>Detective Lingüístico</h3>
          <p class="diploma-award">Se concede a</p>
          <div class="diploma-name">${escapeHtml(state.playerName)}</div>
          <p>por resolver <strong>Miguel Miguelo y el misterio de las lenguas</strong>, seguir pistas por España y América y recuperar el Archivo Secreto.</p>
          <div class="diploma-row">
            <span>Fecha</span>
            <strong>${escapeHtml(new Date().toLocaleDateString("es-ES"))}</strong>
          </div>
          <div class="diploma-row">
            <span>Sellos</span>
            <strong>${state.badges.length}/6</strong>
          </div>
          <div class="diploma-row">
            <span>Puntuación</span>
            <strong>${state.score}</strong>
          </div>
        </div>
      </div>
    </div>
    <div class="detective-card">
      <div class="detective-card-badge">Carnet</div>
      <div>
        <strong>${escapeHtml(state.playerName)}</strong>
        <p>Especialidad: lenguas oficiales, variedades del español y pistas del latín.</p>
      </div>
    </div>
  `);
}

function renderApp() {
  const app = document.getElementById("app");
  let html = "";

  switch (state.screen) {
    case "home":
      html = renderHome();
      break;
    case "intro":
      html = renderIntro();
      break;
    case "map":
      html = renderMap();
      break;
    case "zone":
      html = renderMission();
      break;
    case "final":
      html = renderFinal();
      break;
    case "ending":
      html = renderEnding();
      break;
    default:
      html = renderHome();
  }

  app.innerHTML = html;
  bindGlobalEvents();
}

function handleMatchSelection(side, id) {
  const zone = getZone(state.currentZoneId);
  const challenge = getActiveChallenge(zone.id);
  if (!challenge) return;

  if (side === "left") ui.selectedLeft = id;
  if (side === "right") ui.selectedRight = id;

  if (ui.selectedLeft && ui.selectedRight) {
    const leftIndex = Number(ui.selectedLeft.split("-")[1]);
    const rightIndex = Number(ui.selectedRight.split("-")[1]);
    if (leftIndex === rightIndex) {
      ui.placements[ui.selectedLeft] = ui.selectedRight;
      ui.selectedLeft = null;
      ui.selectedRight = null;
      playSound("success");

      if (Object.keys(ui.placements).length === challenge.pairs.length) {
        markChallengeComplete(zone.id, challenge.id, challenge.success || "Emparejamiento completado.");
        return;
      }
    } else {
      ui.selectedLeft = null;
      ui.selectedRight = null;
      showErrorFeedback("Esas dos tarjetas no encajan. Revisa bien la lengua, la región o la equivalencia.");
      return;
    }
  }
  renderApp();
}

function handleMultipleChoice(index) {
  const zone = getZone(state.currentZoneId);
  const challenge = getActiveChallenge(zone.id);
  if (!challenge) return;
  const option = challenge.options[index];
  if (option.correct) {
    markChallengeComplete(zone.id, challenge.id, option.feedback);
  } else {
    showErrorFeedback(option.feedback);
  }
}

function handleInterrogation(index) {
  const zone = getZone(state.currentZoneId);
  const challenge = getActiveChallenge(zone.id);
  if (!challenge) return;
  const option = challenge.options[index];
  if (option.correct) {
    markChallengeComplete(zone.id, challenge.id, option.feedback);
  } else {
    showErrorFeedback(option.feedback);
  }
}

function placeChip(chipId, zoneId) {
  if (!chipId) return;
  if (zoneId === "bank") {
    delete ui.placements[chipId];
  } else {
    ui.placements[chipId] = zoneId;
  }
  ui.selectedChip = null;
  renderApp();
}

function checkClassification() {
  const zone = getZone(state.currentZoneId);
  const challenge = getActiveChallenge(zone.id);
  if (!challenge) return;
  const allPlaced = challenge.items.every(function (item) {
    return Boolean(ui.placements[item.id]);
  });
  if (!allPlaced) {
    showErrorFeedback("Todavía quedan fichas sin colocar. Completa el tablero antes de comprobar.");
    return;
  }
  const success = challenge.items.every(function (item) {
    return ui.placements[item.id] === item.category;
  });
  if (success) {
    markChallengeComplete(zone.id, challenge.id, challenge.success || "Clasificación correcta.");
  } else {
    showErrorFeedback("Alguna ficha está en una categoría equivocada. Vuelve a revisar las pistas.");
  }
}

function checkLatinPanel() {
  const zone = getZone(state.currentZoneId);
  const challenge = getActiveChallenge(zone.id);
  if (!challenge) return;
  const allAnswered = challenge.rows.every(function (row) {
    return Boolean(ui.tableAnswers[row.id]);
  });
  if (!allAnswered) {
    showErrorFeedback("Completa todas las filas del panel antes de comprobar.");
    return;
  }
  const success = challenge.rows.every(function (row) {
    return ui.tableAnswers[row.id] === row.answer;
  });
  if (success) {
    markChallengeComplete(zone.id, challenge.id, challenge.success || "Panel resuelto.");
  } else {
    showErrorFeedback("Hay una relación latina incorrecta. Fíjate en los parecidos entre las formas.");
  }
}

function handleDragStart(event) {
  event.dataTransfer.setData("text/plain", event.target.dataset.chipId);
}

function bindGlobalEvents() {
  document.querySelectorAll("[data-action='start']").forEach(function (button) {
    button.addEventListener("click", startGame);
  });
  document.querySelectorAll("[data-action='continue']").forEach(function (button) {
    button.addEventListener("click", continueGame);
  });
  document.querySelectorAll("[data-action='instructions']").forEach(function (button) {
    button.addEventListener("click", function () {
      state.showInstructions = true;
      saveState();
      renderApp();
    });
  });
  document.querySelectorAll("[data-action='close-instructions']").forEach(function (button) {
    button.addEventListener("click", function () {
      state.showInstructions = false;
      saveState();
      renderApp();
    });
  });
  document.querySelectorAll("[data-action='reset']").forEach(function (button) {
    button.addEventListener("click", resetGame);
  });
  document.querySelectorAll("[data-action='next-intro']").forEach(function (button) {
    button.addEventListener("click", nextIntro);
  });
  document.querySelectorAll("[data-action='skip-intro']").forEach(function (button) {
    button.addEventListener("click", goToMap);
  });
  document.querySelectorAll("[data-zone-open]").forEach(function (button) {
    button.addEventListener("click", function () {
      openZone(button.dataset.zoneOpen);
    });
  });
  document.querySelectorAll("[data-action='map']").forEach(function (button) {
    button.addEventListener("click", goToMap);
  });
  document.querySelectorAll("[data-action='retry']").forEach(function (button) {
    button.addEventListener("click", retryCurrentChallenge);
  });
  document.querySelectorAll("[data-action='continue-zone']").forEach(function (button) {
    button.addEventListener("click", proceedAfterSuccess);
  });
  document.querySelectorAll("[data-action='final']").forEach(function (button) {
    button.addEventListener("click", openFinalMission);
  });
  document.querySelectorAll("[data-action='start-again']").forEach(function (button) {
    button.addEventListener("click", function () {
      resetGame();
      startGame();
    });
  });
  document.querySelectorAll("[data-action='print-diploma']").forEach(function (button) {
    button.addEventListener("click", function () {
      window.print();
    });
  });
  document.querySelectorAll("[data-match-side]").forEach(function (button) {
    button.addEventListener("click", function () {
      handleMatchSelection(button.dataset.matchSide, button.dataset.matchId);
    });
  });
  document.querySelectorAll("[data-mc-option]").forEach(function (button) {
    button.addEventListener("click", function () {
      handleMultipleChoice(Number(button.dataset.mcOption));
    });
  });
  document.querySelectorAll("[data-interrogation-option]").forEach(function (button) {
    button.addEventListener("click", function () {
      handleInterrogation(Number(button.dataset.interrogationOption));
    });
  });
  document.querySelectorAll("[data-final-option]").forEach(function (button) {
    button.addEventListener("click", function () {
      const question = GAME_DATA.finalMission.questions[state.finalQuestionIndex];
      answerFinalQuestion(question.options[Number(button.dataset.finalOption)]);
    });
  });
  document.querySelectorAll("[data-chip-id]").forEach(function (chip) {
    chip.addEventListener("click", function () {
      ui.selectedChip = chip.dataset.chipId;
      renderApp();
    });
    chip.addEventListener("dragstart", handleDragStart);
  });
  document.querySelectorAll("[data-drop-zone]").forEach(function (dropZone) {
    dropZone.addEventListener("click", function () {
      if (ui.selectedChip) {
        placeChip(ui.selectedChip, dropZone.dataset.dropZone);
      }
    });
    dropZone.addEventListener("dragover", function (event) {
      event.preventDefault();
      dropZone.classList.add("active-drop");
    });
    dropZone.addEventListener("dragleave", function () {
      dropZone.classList.remove("active-drop");
    });
    dropZone.addEventListener("drop", function (event) {
      event.preventDefault();
      dropZone.classList.remove("active-drop");
      placeChip(event.dataTransfer.getData("text/plain"), dropZone.dataset.dropZone);
    });
  });
  document.querySelectorAll("[data-action='check-classification']").forEach(function (button) {
    button.addEventListener("click", checkClassification);
  });
  document.querySelectorAll("[data-latin-row]").forEach(function (select) {
    select.addEventListener("change", function () {
      ui.tableAnswers[select.dataset.latinRow] = select.value;
    });
  });
  document.querySelectorAll("[data-action='check-latin']").forEach(function (button) {
    button.addEventListener("click", checkLatinPanel);
  });

  const playerInput = document.getElementById("playerName");
  if (playerInput) {
    playerInput.addEventListener("change", function () {
      handlePlayerName(playerInput.value);
    });
    playerInput.addEventListener("blur", function () {
      handlePlayerName(playerInput.value);
    });
  }
}

function init() {
  loadState();
  renderApp();
}

window.addEventListener("beforeunload", saveState);
window.addEventListener("DOMContentLoaded", init);

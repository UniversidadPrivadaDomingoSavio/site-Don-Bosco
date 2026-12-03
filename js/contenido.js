/* CONTENIDO EDITABLE DEL SITIO

   Los encabezados, textos fijos y adornos de los niveles
   están en nuestro-colegio.html.

   NIVELES_COLEGIO contiene únicamente:
   - Cursos.
   - Íconos o números romanos.
   - Materias.
   - Aprendizajes.

   Los aprendizajes son ejemplos de redacción para reemplazar
   por los oficiales.

   Agrega cursos o áreas copiando objetos completos y conservando
   las comas.

   Conserva los id de nivel:
   inicial, primaria, secundaria.

   Usa un id único por curso dentro de cada nivel.
   En aprendizajes puedes agregar tantos textos como necesites.
*/

const NIVELES_COLEGIO = [
  {
    id: "inicial",
    cursos: [
      {
        id: "prekinder",
        nombre: "Prekínder",
        icono: "sol",
        areas: [
          {
            titulo: "Lenguaje y expresión",
            aprendizajes: [
              "Expresar necesidades, emociones e ideas con palabras y escuchar relatos breves con atención.",
            ],
          },
          {
            titulo: "Exploración y pensamiento",
            aprendizajes: [
              "Agrupar objetos por sus características y reconocer formas, colores y cantidades en el juego.",
            ],
          },
          {
            titulo: "Movimiento y creatividad",
            aprendizajes: [
              "Coordinar movimientos y utilizar materiales de dibujo, pintura y modelado para expresarse.",
            ],
          },
          {
            titulo: "Autonomía y convivencia",
            aprendizajes: [
              "Participar en rutinas, cuidar sus pertenencias y compartir con sus compañeros.",
            ],
          },
        ],
      },
      {
        id: "kinder",
        nombre: "Kínder",
        icono: "cometa",
        areas: [
          {
            titulo: "Comunicación y relatos",
            aprendizajes: [
              "Narrar experiencias, reconocer sonidos del lenguaje y explorar distintas formas de escritura.",
            ],
          },
          {
            titulo: "Nociones matemáticas",
            aprendizajes: [
              "Comparar cantidades, continuar secuencias y resolver pequeños desafíos de clasificación y conteo.",
            ],
          },
          {
            titulo: "Entorno y creatividad",
            aprendizajes: [
              "Describir elementos de su entorno y comunicar sus descubrimientos mediante el arte y el juego.",
            ],
          },
          {
            titulo: "Convivencia y autonomía",
            aprendizajes: [
              "Realizar tareas cotidianas con mayor autonomía y respetar acuerdos de convivencia.",
            ],
          },
        ],
      },
    ],
  },

  {
    id: "primaria",
    cursos: [
      {
        id: "primero",
        nombre: "Primero de Primaria",
        icono: "numero",
        numero: "I",
        areas: [
          {
            titulo: "Lenguaje y comunicación",
            aprendizajes: [
              "Leer y escribir palabras y frases sencillas, comprender relatos breves y expresar sus ideas.",
            ],
          },
          {
            titulo: "Matemática",
            aprendizajes: [
              "Contar, comparar cantidades y resolver situaciones sencillas de suma y resta con apoyo concreto.",
            ],
          },
          {
            titulo: "Ciencias naturales",
            aprendizajes: [
              "Reconocer seres vivos y hábitos de higiene, alimentación y cuidado del entorno.",
            ],
          },
          {
            titulo: "Ciencias sociales",
            aprendizajes: [
              "Identificar roles en la familia y la escuela y participar respetando acuerdos de convivencia.",
            ],
          },
        ],
      },

      {
        id: "segundo",
        nombre: "Segundo de Primaria",
        icono: "numero",
        numero: "II",
        areas: [
          {
            titulo: "Lenguaje y comunicación",
            aprendizajes: [
              "Comprender textos breves y escribir pequeños relatos con una secuencia de ideas.",
            ],
          },
          {
            titulo: "Matemática",
            aprendizajes: [
              "Resolver operaciones básicas y explicar estrategias para comparar y organizar cantidades.",
            ],
          },
          {
            titulo: "Ciencias naturales",
            aprendizajes: [
              "Describir características de plantas y animales y practicar hábitos de cuidado de la salud.",
            ],
          },
          {
            titulo: "Ciencias sociales",
            aprendizajes: [
              "Reconocer características de su comunidad y valorar sus costumbres y formas de colaboración.",
            ],
          },
        ],
      },

      {
        id: "tercero",
        nombre: "Tercero de Primaria",
        icono: "numero",
        numero: "III",
        areas: [
          {
            titulo: "Lenguaje y comunicación",
            aprendizajes: [
              "Identificar las ideas principales de un texto y escribir descripciones y relatos organizados.",
            ],
          },
          {
            titulo: "Matemática",
            aprendizajes: [
              "Aplicar operaciones y medidas para resolver problemas cotidianos y explicar sus procedimientos.",
            ],
          },
          {
            titulo: "Ciencias naturales",
            aprendizajes: [
              "Observar fenómenos cercanos, registrar información y proponer acciones de cuidado ambiental.",
            ],
          },
          {
            titulo: "Ciencias sociales",
            aprendizajes: [
              "Describir características de su territorio y reconocer la diversidad cultural de su comunidad.",
            ],
          },
        ],
      },

      {
        id: "cuarto",
        nombre: "Cuarto de Primaria",
        icono: "numero",
        numero: "IV",
        areas: [
          {
            titulo: "Lenguaje y comunicación",
            aprendizajes: [
              "Consultar diferentes textos y organizar información para elaborar escritos y exposiciones breves.",
            ],
          },
          {
            titulo: "Matemática",
            aprendizajes: [
              "Utilizar operaciones, fracciones y medidas en situaciones concretas y reconocer propiedades geométricas.",
            ],
          },
          {
            titulo: "Ciencias naturales",
            aprendizajes: [
              "Explicar relaciones sencillas entre los seres vivos y su ambiente a partir de la observación.",
            ],
          },
          {
            titulo: "Ciencias sociales",
            aprendizajes: [
              "Relacionar acontecimientos históricos con cambios en la vida de las comunidades y sus territorios.",
            ],
          },
        ],
      },

      {
        id: "quinto",
        nombre: "Quinto de Primaria",
        icono: "numero",
        numero: "V",
        areas: [
          {
            titulo: "Lenguaje y comunicación",
            aprendizajes: [
              "Comparar información, expresar opiniones fundamentadas y producir textos con claridad y coherencia.",
            ],
          },
          {
            titulo: "Matemática",
            aprendizajes: [
              "Resolver problemas con fracciones, decimales y medidas e interpretar tablas y gráficos sencillos.",
            ],
          },
          {
            titulo: "Ciencias naturales",
            aprendizajes: [
              "Formular preguntas sobre el ambiente, registrar resultados y comunicar conclusiones de una indagación.",
            ],
          },
          {
            titulo: "Ciencias sociales",
            aprendizajes: [
              "Analizar procesos históricos y reconocer responsabilidades en la participación ciudadana.",
            ],
          },
        ],
      },

      {
        id: "sexto",
        nombre: "Sexto de Primaria",
        icono: "numero",
        numero: "VI",
        areas: [
          {
            titulo: "Lenguaje y comunicación",
            aprendizajes: [
              "Analizar información de distintas fuentes y elaborar textos y presentaciones con argumentos propios.",
            ],
          },
          {
            titulo: "Matemática",
            aprendizajes: [
              "Aplicar proporcionalidad, geometría y lectura de datos para resolver problemas integradores.",
            ],
          },
          {
            titulo: "Ciencias naturales",
            aprendizajes: [
              "Relacionar conocimientos sobre la vida y el ambiente y comunicar resultados de proyectos de investigación.",
            ],
          },
          {
            titulo: "Ciencias sociales",
            aprendizajes: [
              "Interpretar procesos sociales e históricos y proponer acciones responsables para su comunidad.",
            ],
          },
        ],
      },
    ],
  },

  {
    id: "secundaria",
    cursos: [
      {
        id: "primero",
        nombre: "Primero de Secundaria",
        icono: "numero",
        numero: "I",
        areas: [
          {
            titulo: "Lenguaje y comunicación",
            aprendizajes: [
              "Comprender textos de diferentes tipos y comunicar ideas mediante escritos y exposiciones organizadas.",
            ],
          },
          {
            titulo: "Matemática",
            aprendizajes: [
              "Resolver problemas numéricos y geométricos e interpretar expresiones algebraicas sencillas.",
            ],
          },
          {
            titulo: "Ciencias naturales",
            aprendizajes: [
              "Observar fenómenos naturales, formular preguntas y distinguir observaciones de explicaciones.",
            ],
          },
          {
            titulo: "Ciencias sociales",
            aprendizajes: [
              "Ubicar acontecimientos en el tiempo y el espacio y reconocer la diversidad cultural.",
            ],
          },
        ],
      },

      {
        id: "segundo",
        nombre: "Segundo de Secundaria",
        icono: "numero",
        numero: "II",
        areas: [
          {
            titulo: "Lenguaje y comunicación",
            aprendizajes: [
              "Interpretar textos, seleccionar información relevante y expresar opiniones con razones claras.",
            ],
          },
          {
            titulo: "Matemática",
            aprendizajes: [
              "Utilizar relaciones algebraicas y geométricas para resolver problemas y comprobar resultados.",
            ],
          },
          {
            titulo: "Ciencias naturales",
            aprendizajes: [
              "Describir procesos naturales y organizar observaciones en registros, tablas o representaciones.",
            ],
          },
          {
            titulo: "Ciencias sociales",
            aprendizajes: [
              "Comparar procesos históricos y reconocer relaciones entre territorio, cultura y organización social.",
            ],
          },
        ],
      },

      {
        id: "tercero",
        nombre: "Tercero de Secundaria",
        icono: "numero",
        numero: "III",
        areas: [
          {
            titulo: "Lenguaje y comunicación",
            aprendizajes: [
              "Analizar textos y fuentes de información y construir argumentos apoyados en evidencias.",
            ],
          },
          {
            titulo: "Matemática",
            aprendizajes: [
              "Representar situaciones mediante expresiones y relaciones algebraicas y justificar procedimientos.",
            ],
          },
          {
            titulo: "Ciencias naturales",
            aprendizajes: [
              "Relacionar conceptos físicos, químicos y biológicos con fenómenos cotidianos y explicar sus observaciones.",
            ],
          },
          {
            titulo: "Ciencias sociales",
            aprendizajes: [
              "Interpretar acontecimientos históricos considerando distintas perspectivas y sus consecuencias sociales.",
            ],
          },
        ],
      },

      {
        id: "cuarto",
        nombre: "Cuarto de Secundaria",
        icono: "numero",
        numero: "IV",
        areas: [
          {
            titulo: "Lenguaje y comunicación",
            aprendizajes: [
              "Producir textos argumentativos y contrastar fuentes para sostener una postura fundamentada.",
            ],
          },
          {
            titulo: "Matemática",
            aprendizajes: [
              "Interpretar funciones y relaciones geométricas y aplicarlas a la resolución de situaciones concretas.",
            ],
          },
          {
            titulo: "Ciencias naturales",
            aprendizajes: [
              "Utilizar modelos para explicar fenómenos, analizar resultados y reconocer los límites de una conclusión.",
            ],
          },
          {
            titulo: "Ciencias sociales",
            aprendizajes: [
              "Analizar problemas contemporáneos y relacionarlos con procesos históricos, económicos y culturales.",
            ],
          },
        ],
      },

      {
        id: "quinto",
        nombre: "Quinto de Secundaria",
        icono: "numero",
        numero: "V",
        areas: [
          {
            titulo: "Lenguaje y comunicación",
            aprendizajes: [
              "Desarrollar investigaciones documentales y comunicar conclusiones con claridad y sustento.",
            ],
          },
          {
            titulo: "Matemática",
            aprendizajes: [
              "Modelar situaciones, analizar datos y evaluar si los resultados responden al problema planteado.",
            ],
          },
          {
            titulo: "Ciencias naturales",
            aprendizajes: [
              "Integrar conocimientos científicos en una indagación y comunicar procedimientos y resultados.",
            ],
          },
          {
            titulo: "Ciencias sociales",
            aprendizajes: [
              "Evaluar distintas interpretaciones de la realidad social y argumentar propuestas de participación ciudadana.",
            ],
          },
        ],
      },

      {
        id: "sexto",
        nombre: "Sexto de Secundaria",
        icono: "numero",
        numero: "VI",
        areas: [
          {
            titulo: "Lenguaje y comunicación",
            aprendizajes: [
              "Sintetizar información compleja y defender ideas mediante textos y presentaciones bien fundamentados.",
            ],
          },
          {
            titulo: "Matemática",
            aprendizajes: [
              "Seleccionar modelos y estrategias para resolver problemas integradores y justificar sus conclusiones.",
            ],
          },
          {
            titulo: "Ciencias naturales",
            aprendizajes: [
              "Aplicar conocimientos científicos a proyectos y analizar de manera crítica la evidencia disponible.",
            ],
          },
          {
            titulo: "Ciencias sociales",
            aprendizajes: [
              "Relacionar procesos históricos y actuales y formular propuestas responsables para su proyecto de vida y comunidad.",
            ],
          },
        ],
      },
    ],
  },
];

// VIDA ESPIRITUAL: una diapositiva por objeto y sus fotos en "galeria".
// La galería cambia automáticamente al cambiar la diapositiva.

const VIDA_ESPIRITUAL = [
  {
    id: "catequesis",
    titulo: "Catequesis",
    imagen:
      "https://images.unsplash.com/photo-1682795773426-f4e2e3e93288?auto=format&fit=crop&w=1200&q=70",
    galeria: [
      {
        src: "https://images.unsplash.com/photo-1682795773426-f4e2e3e93288?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial 1 de Encuentros de formaciÃ³n",
      },
      {
        src: "https://images.unsplash.com/photo-1771765812031-22653b4c70a6?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial 2 de Encuentros de formaciÃ³n",
      },
      {
        src: "https://images.unsplash.com/photo-1702569802639-9b90f3c21f98?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial 3 de Encuentros de formaciÃ³n",
      },
    ],
  },
  {
    id: "primera-comunion",
    titulo: "Primera Comunión",
    imagen:
      "https://images.unsplash.com/photo-1771765812031-22653b4c70a6?auto=format&fit=crop&w=1200&q=70",
    galeria: [
      {
        src: "https://images.unsplash.com/photo-1771765812031-22653b4c70a6?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial 1 de PreparaciÃ³n",
      },
      {
        src: "https://images.unsplash.com/photo-1702569802639-9b90f3c21f98?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial 2 de PreparaciÃ³n",
      },
      {
        src: "https://images.unsplash.com/photo-1682795773426-f4e2e3e93288?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial 3 de PreparaciÃ³n",
      },
    ],
  },
  {
    id: "bautismo",
    titulo: "Bautismo",
    imagen:
      "https://images.unsplash.com/photo-1702569802639-9b90f3c21f98?auto=format&fit=crop&w=1200&q=70",
    galeria: [
      {
        src: "https://images.unsplash.com/photo-1702569802639-9b90f3c21f98?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial 1 de PreparaciÃ³n",
      },
      {
        src: "https://images.unsplash.com/photo-1682795773426-f4e2e3e93288?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial 2 de PreparaciÃ³n",
      },
      {
        src: "https://images.unsplash.com/photo-1771765812031-22653b4c70a6?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial 3 de PreparaciÃ³n",
      },
    ],
  },
  {
    id: "pastoral-familiar",
    titulo: "Convivencia con padres de familia",
    imagen:
      "https://images.unsplash.com/photo-1682795773426-f4e2e3e93288?auto=format&fit=crop&w=1200&q=70",
    galeria: [
      {
        src: "https://images.unsplash.com/photo-1682795773426-f4e2e3e93288?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial 1 de Encuentro de familias",
      },
      {
        src: "https://images.unsplash.com/photo-1771765812031-22653b4c70a6?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial 2 de Encuentro de familias",
      },
      {
        src: "https://images.unsplash.com/photo-1702569802639-9b90f3c21f98?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial 3 de Encuentro de familias",
      },
    ],
  },
  {
    id: "pastoral-juvenil",
    titulo: "Pastoral juvenil",
    imagen:
      "https://images.unsplash.com/photo-1771765812031-22653b4c70a6?auto=format&fit=crop&w=1200&q=70",
    galeria: [
      {
        src: "https://images.unsplash.com/photo-1771765812031-22653b4c70a6?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial 1 de Encuentros juveniles",
      },
      {
        src: "https://images.unsplash.com/photo-1702569802639-9b90f3c21f98?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial 2 de Encuentros juveniles",
      },
      {
        src: "https://images.unsplash.com/photo-1682795773426-f4e2e3e93288?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial 3 de Encuentros juveniles",
      },
    ],
  },
];

// INICIO: diapositivas de instalaciones.
// No tienen galería inferior.

const INSTALACIONES_INICIO = [
  {
    id: "aulas",
    titulo: "Aulas y laboratorios",
    imagen:
      "https://images.unsplash.com/photo-1771765812031-22653b4c70a6?auto=format&fit=crop&w=1200&q=70",
  },
  {
    id: "biblioteca",
    titulo: "Biblioteca",
    imagen:
      "https://images.unsplash.com/photo-1682795773426-f4e2e3e93288?auto=format&fit=crop&w=1200&q=70",
  },
  {
    id: "canchas",
    titulo: "Canchas y deportes",
    imagen:
      "https://images.unsplash.com/photo-1702569802639-9b90f3c21f98?auto=format&fit=crop&w=1200&q=70",
  },
  {
    id: "patios",
    titulo: "Patios de recreación",
    imagen:
      "https://images.unsplash.com/photo-1682795773426-f4e2e3e93288?auto=format&fit=crop&w=1200&q=70",
  },
];

// INFRAESTRUCTURA: diapositiva y galería por instalación.

const INFRAESTRUCTURA = [
  {
    id: "infra-aulas",
    titulo: "Aulas y laboratorios",
    imagen:
      "https://images.unsplash.com/photo-1771765812031-22653b4c70a6?auto=format&fit=crop&w=1200&q=70",
    galeria: [
      {
        src: "https://images.unsplash.com/photo-1771765812031-22653b4c70a6?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial: Aulas y laboratorios",
      },
      {
        src: "https://images.unsplash.com/photo-1682795773426-f4e2e3e93288?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial adicional: Aulas y laboratorios",
      },
    ],
  },
  {
    id: "infra-biblioteca",
    titulo: "Biblioteca",
    imagen:
      "https://images.unsplash.com/photo-1682795773426-f4e2e3e93288?auto=format&fit=crop&w=1200&q=70",
    galeria: [
      {
        src: "https://images.unsplash.com/photo-1682795773426-f4e2e3e93288?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial: Biblioteca",
      },
      {
        src: "https://images.unsplash.com/photo-1702569802639-9b90f3c21f98?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial adicional: Biblioteca",
      },
    ],
  },
  {
    id: "infra-canchas",
    titulo: "Canchas y deportes",
    imagen:
      "https://images.unsplash.com/photo-1702569802639-9b90f3c21f98?auto=format&fit=crop&w=1200&q=70",
    galeria: [
      {
        src: "https://images.unsplash.com/photo-1702569802639-9b90f3c21f98?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial: Canchas y deportes",
      },
      {
        src: "https://images.unsplash.com/photo-1771765812031-22653b4c70a6?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial adicional: Canchas y deportes",
      },
    ],
  },
  {
    id: "infra-patios",
    titulo: "Patios de recreación",
    imagen:
      "https://images.unsplash.com/photo-1682795773426-f4e2e3e93288?auto=format&fit=crop&w=1200&q=70",
    galeria: [
      {
        src: "https://images.unsplash.com/photo-1682795773426-f4e2e3e93288?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial: Patios de recreación",
      },
      {
        src: "https://images.unsplash.com/photo-1682795773426-f4e2e3e93288?auto=format&fit=crop&w=1200&q=70",
        alt: "Imagen referencial adicional: Patios de recreación",
      },
    ],
  },
];

// VIDA ESCOLAR: tarjetas y ventanas de detalle.
// Los textos y fotografías son ejemplos editables.

const VIDA_ESCOLAR = [
  {
    id: "deportes",
    titulo: "Deportes",
    resumen:
      "La actividad física, el compañerismo y el juego limpio fortalecen la convivencia.",
    descripcion:
      "En los espacios deportivos, cada estudiante puede descubrir habilidades y aprender a trabajar en equipo.",
    imagen:
      "https://images.unsplash.com/photo-1771765812031-22653b4c70a6?auto=format&fit=crop&w=1200&q=70",
    alt: "Imagen referencial de Deportes",
  },
  {
    id: "arte",
    titulo: "Arte",
    resumen:
      "La creatividad encuentra su espacio a través de distintas expresiones artísticas.",
    descripcion:
      "La pintura, el dibujo y otras expresiones invitan a imaginar, crear y compartir.",
    imagen:
      "https://images.unsplash.com/photo-1682795773426-f4e2e3e93288?auto=format&fit=crop&w=1200&q=70",
    alt: "Imagen referencial de Arte",
  },
  {
    id: "cultura",
    titulo: "Cultura",
    resumen: "Celebramos la diversidad y las expresiones de nuestra comunidad.",
    descripcion:
      "Las actividades culturales permiten conocer tradiciones y compartir experiencias.",
    imagen:
      "https://images.unsplash.com/photo-1702569802639-9b90f3c21f98?auto=format&fit=crop&w=1200&q=70",
    alt: "Imagen referencial de Cultura",
  },
  {
    id: "banda",
    titulo: "Banda de música",
    resumen: "La música une a la comunidad y fomenta la disciplina.",
    descripcion:
      "La banda es un espacio para desarrollar habilidades musicales y participar en la vida escolar.",
    imagen:
      "https://images.unsplash.com/photo-1771765812031-22653b4c70a6?auto=format&fit=crop&w=1200&q=70",
    alt: "Imagen referencial de Banda de música",
  },
  {
    id: "danza",
    titulo: "Danza y expresión corporal",
    resumen:
      "El movimiento y la música permiten expresar identidad y creatividad.",
    descripcion:
      "La danza promueve la coordinación, la expresión y el trabajo en equipo.",
    imagen:
      "https://images.unsplash.com/photo-1682795773426-f4e2e3e93288?auto=format&fit=crop&w=1200&q=70",
    alt: "Imagen referencial de Danza y expresión corporal",
  },
  {
    id: "talleres",
    titulo: "Talleres",
    resumen: "Espacios para explorar intereses y desarrollar habilidades.",
    descripcion:
      "Los talleres permiten aprender haciendo, con curiosidad y colaboración.",
    imagen:
      "https://images.unsplash.com/photo-1702569802639-9b90f3c21f98?auto=format&fit=crop&w=1200&q=70",
    alt: "Imagen referencial de Talleres",
  },
];

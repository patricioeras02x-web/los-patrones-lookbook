import type { LookbookItem } from '../types';

interface BagSpec {
  file: string;
  title: string;
  summary: string;
  notes: [string, string];
  aspect: 'portrait' | 'landscape';
  objectPosition?: string;
}

const BAG_SPECS: BagSpec[] = [
  {
    file: 'bolso-01.jpg',
    title: 'Bolso abombado acolchado blanco y negro',
    summary:
      'Silueta curva estructurada en piel acolchada de rombos blanca con vivos, base y etiqueta colgante en negro intenso.',
    notes: [
      'Acolchado geométrico en contraste gráfico con herrajes dorados',
      'Asa superior rígida y correa cruzada desmontable en negro',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-02.jpg',
    title: 'Bolso de hombro acolchado negro con cadena dorada',
    summary:
      'Formato amplio acolchado en rombos de piel negra brillante con cadena metálica dorada y emblema frontal.',
    notes: [
      'Cuerpo suave de gran capacidad pensado para llevar al hombro',
      'Contraste brillante entre cuero negro y eslabones dorados',
    ],
    aspect: 'portrait',
    objectPosition: '50% 34%',
  },
  {
    file: 'bolso-03.jpg',
    title: 'Bolso hobo negro en nylon con cadena',
    summary:
      'Silueta curva minimalista en nylon negro satinado con placa triangular esmaltada, cadena plateada y mini estuche.',
    notes: [
      'Correa ancha tejida con enganche para monedero desmontable',
      'Doble opción de porte: cadena corta plateada o bandolera larga',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-04.jpg',
    title: 'Bolso tote estructurado en piel negra charol',
    summary:
      'Tote rectangular en piel negra de alto brillo con asas superiores finas, hebillas laterales doradas y correa extra.',
    notes: [
      'Acabado charol limpio que realza los bordes estructurados',
      'Cuerpo amplio con base firme y correa desmontable a juego',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-05.jpg',
    title: 'Bolso abombado acolchado negro',
    summary:
      'Diseño curvo en piel negra acolchada con patrón de rombos, pespuntes tonales, herrajes dorados y etiqueta negra.',
    notes: [
      'Cierre superior de doble cremallera en tono dorado cálido',
      'Correa regulable lateral para llevar cruzado o en la mano',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-06.jpg',
    title: 'Bolso cilíndrico marrón monograma multicolor',
    summary:
      'Silueta compacta cilíndrica en lona marrón oscura con motivo floral multicolor y detalles en piel natural clara.',
    notes: [
      'Asas redondeadas, etiqueta lateral y vivos en piel tostada',
      'Formato ligero con correa larga desmontable para porte diario',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-07.jpg',
    title: 'Bolso tote negro monograma en relieve',
    summary:
      'Tote estructurado en piel negra granulada con motivo tonal grabado, cierre de candado dorado y correa cruzada.',
    notes: [
      'Superficie mate grabada con caída limpia y asas cortas rígidas',
      'Base amplia con herrajes dorados discretos en el frente',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-08.jpg',
    title: 'Bolso tote acolchado negro con charm dorado',
    summary:
      'Tote geométrico rígido en piel negra acolchada con pespuntes en rombo, asas altas y colgante metálico dorado.',
    notes: [
      'Estructura vertical definida con borde superior limpio',
      'Correa ancha desmontable para alternar mano y hombro',
    ],
    aspect: 'portrait',
    objectPosition: '50% 46%',
  },
  {
    file: 'bolso-09.jpg',
    title: 'Bolso cilíndrico gris y negro con cadena naranja',
    summary:
      'Bolso compacto en lona gris carbón y negro con monograma tonal, cadena decorativa naranja intenso y correa negra.',
    notes: [
      'Acento gráfico en eslabones naranja flúor sobre base oscura',
      'Asas cortas en piel negra, etiqueta lisa y correa eslabonada',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-10.jpg',
    title: 'Mini baúl rígido marrón monograma y negro',
    summary:
      'Formato caja estructurado en lona marrón con esquinas y herrajes en latón dorado, asa corta y correa fina negra.',
    notes: [
      'Refuerzos perimetrales negros inspirados en maletería clásica',
      'Silueta compacta rígida con cierre frontal metálico',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-11.jpg',
    title: 'Bandolera vertical marrón monograma',
    summary:
      'Bolso cruzado de formato vertical en lona marrón con bolsillo frontal con cremallera y remate superior en piel negra.',
    notes: [
      'Correa ancha regulable pensada para llevar al pecho o cruzado',
      'Distribución compacta con compartimento frontal de acceso rápido',
    ],
    aspect: 'portrait',
    objectPosition: '50% 52%',
  },
  {
    file: 'bolso-12.jpg',
    title: 'Bolso estructurado blanco y gris efecto cocodrilo',
    summary:
      'Bolso cuadrado rígido con relieve degradado en blanco y gris humo, herrajes plateados y correa ancha a juego.',
    notes: [
      'Acabado grabado bicolor que transita de blanco marfil a gris ceniza',
      'Asas arqueadas rígidas con colgante metálico plateado',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-13.jpg',
    title: 'Bolso abombado acolchado rosa pastel',
    summary:
      'Silueta abombada en piel rosa empolvado acolchada en rombos con herrajes dorados, etiqueta tonal y correa larga.',
    notes: [
      'Relieve acolchado suave con pespuntes al tono y brillo sutil',
      'Asa curva de mano y bandolera fina desmontable',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-14.jpg',
    title: 'Bolso hobo gris topo monograma con asa trenzada',
    summary:
      'Silueta holgada en gris topo suave con monograma claro estampado, asa de hombro trenzada y medallón circular.',
    notes: [
      'Cuerpo flexible de textura ligera con caída natural al centro',
      'Detalle de asa anudada y placa colgante a tono',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-15.jpg',
    title: 'Bolso cilíndrico marrón monograma con etiqueta azul',
    summary:
      'Silueta compacta en lona marrón con motivo monograma, asas en piel natural clara, correa roja y etiqueta colgante azul.',
    notes: [
      'Acento cromático en forro de correa rojo y etiqueta tipo tarjeta de viaje',
      'Asas superiores redondeadas con herrajes dorados y cierre de cremallera',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-16.jpg',
    title: 'Bolso tote estructurado negro efecto cocodrilo',
    summary:
      'Tote amplio en piel negra con relieve efecto cocodrilo, bolsillos frontales con solapa, cierres plateados y correa cruzada.',
    notes: [
      'Acabado grabado brillante con asas finas y tiras decorativas frontales',
      'Silueta de gran capacidad con estructura firme y llave colgante tonal',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-17.jpg',
    title: 'Mini bolso bombonera acolchado rosa pastel',
    summary:
      'Formato cubo en piel rosa empolvado acolchada en rombos con cierre de cordón fruncido, bolsillo frontal y logo dorado.',
    notes: [
      'Ojales metálicos dorados con asa corta curva y correa larga desmontable',
      'Proporción compacta y textura mullida de pespuntes geométricos',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-18.jpg',
    title: 'Bolso bowling alargado en piel negra mate',
    summary:
      'Silueta horizontal alargada en piel negra granulada con asas altas curvas, cremallera dorada y etiqueta colgante ancha.',
    notes: [
      'Bolsillo exterior frontal integrado con caída limpia sobre base recta',
      'Doble tirador dorado con llave en piel tonal atada al asa',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-19.jpg',
    title: 'Bolso hobo crema mantequilla en piel suave',
    summary:
      'Diseño curvado en piel lisa tono crema mantequilla con asas redondeadas integradas, cierre superior y placa triangular.',
    notes: [
      'Perfil orgánico de líneas blandas con correa cruzada a juego',
      'Hardware metálico ligero y costuras discretas al tono',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-20.jpg',
    title: 'Bolso tote en tweed negro y blanco con dijes dorados',
    summary:
      'Tote compacto en tejido tweed negro entrelazado con hilo blanco, asas cortas de piel, monedero plano y dijes metálicos.',
    notes: [
      'Contraste textil de entramado rústico combinado con piel lisa negra',
      'Cuelga un amuleto de letras doradas en el arranque del asa',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-21.jpg',
    title: 'Bolso tote de lona crema con franjas negras',
    summary:
      'Tote rectangular en lona gruesa color crema con bandas verticales negras, asas tubulares de piel y bandolera desmontable.',
    notes: [
      'Estructura geométrica rígida con bolsillo plano centrado al frente',
      'Contraste gráfico blanco crema y negro para uso diario',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-22.jpg',
    title: 'Bolso de hombro media luna rosa empolvado',
    summary:
      'Silueta curva minimalista en piel lisa rosa empolvado con asa continua de hombro, cremallera superior y emblema plateado.',
    notes: [
      'Construcción sin costuras visibles que resalta la línea del arco',
      'Interior compacto con tirador largo de piel en el cierre',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-23.jpg',
    title: 'Mochila negra con parches gráficos multicolor',
    summary:
      'Mochila urbana en lona negra cargada de parches bordados en tonos amarillo, rojo, azul celeste y blanco.',
    notes: [
      'Bolsillo frontal con cremallera vista y apliques textiles en relieve',
      'Asa superior de cinta y cuerpo flexible de gran capacidad',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-24.jpg',
    title: 'Mochila negra con parches estilo punk y alien',
    summary:
      'Mochila en lona negra con bolsillo delantero y parches bordados de estética gráfica en rojo, verde neón, azul y blanco.',
    notes: [
      'Combinación de emblemas tipográficos y motivos ilustrados en contraste',
      'Silueta clásica redondeada con cierre superior de doble cursor',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-25.jpg',
    title: 'Bandolera mensajero negra en nylon con doble hebilla',
    summary:
      'Bolso cruzado en nylon negro satinado con solapa frontal, doble hebilla plateada, correa ancha y mini estuche desmontable.',
    notes: [
      'Detalles de ribete en piel negra y emblema triangular esmaltado',
      'Monedero auxiliar enganchado en mosquetón metálico sobre la cinta',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-26.jpg',
    title: 'Mini bolso estructurado frambuesa con asa piel exótica',
    summary:
      'Silueta trapezoidal en piel granulada color frambuesa profundo con asa superior en acabado pitón y cierre frontal plateado.',
    notes: [
      'Combinación de textura granulada cálida con detalle exótico en asa y solapa',
      'Correa ancha desmontable en tono frambuesa a juego',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-27.jpg',
    title: 'Bolso tote bordado floral negro con franja rosa',
    summary:
      'Tote extragrande en tela gruesa negra recorrido por bordados botánicos multicolor y una franja horizontal rosa empolvado.',
    notes: [
      'Tapicería densa con motivos florales en tonos coral, verde y marfil',
      'Asas superiores rígidas a juego y base plana de amplio formato',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-28.jpg',
    title: 'Mini bolso cuadrado negro efecto cocodrilo brillante',
    summary:
      'Bolso arquitectónico en piel negra grabada tipo cocodrilo satinado con fuelle lateral acordeón y correa desmontable.',
    notes: [
      'Asas tubulares cortas con llave colgante tonal y patas metálicas en la base',
      'Línea recta de estética sastre con herrajes plateados discretos',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-29.jpg',
    title: 'Bolso tote negro en rafia tejida con esquinas en piel',
    summary:
      'Tote estructurado en entramado negro mate de inspiración estival con refuerzos en piel lisa en las esquinas y correa cruzada.',
    notes: [
      'Hebillas laterales doradas que permiten ajustar la apertura superior',
      'Contraste sutil entre el tejido tramado artesanal y el acabado liso',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-30.jpg',
    title: 'Bolsa de viaje acolchada negra en nylon',
    summary:
      'Bolsa amplia tipo weekender en nylon negro acolchado en rombos con asas largas de piel, placa metálica y bandolera.',
    notes: [
      'Volumen blando de gran capacidad pensado para escapadas o uso diario',
      'Cremallera superior integral y remates reforzados en piel negra',
    ],
    aspect: 'portrait',
    objectPosition: '50% 45%',
  },
  {
    file: 'bolso-31.jpg',
    title: 'Bolso tote negro en piel saffiano con cantos rojos',
    summary:
      'Silueta trapezoidal en piel negra granulada de textura cruzada con ribetes pintados en rojo carmesí y etiqueta dorada.',
    notes: [
      'Contraste preciso en rojo intenso a lo largo de asas, bordes y correa',
      'Doble opción de porte con asas de mano y bandolera desmontable',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-32.jpg',
    title: 'Bolso tote rojo carmesí en piel saffiano',
    summary:
      'Tote estructurado en piel texturizada rojo carmesí con placa triangular dorada, etiqueta colgante a tono y correa larga.',
    notes: [
      'Acabado mate de grano cruzado que mantiene firme la estructura',
      'Costuras limpias al tono y herrajes dorados discretos en los laterales',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-33.jpg',
    title: 'Bandolera vertical negra en nylon con mini monedero',
    summary:
      'Bolso cruzado compacto en nylon negro satinado con ribete en piel, correa ancha tejida y pequeño estuche desmontable.',
    notes: [
      'Bolsillo frontal con cremallera vista y emblema triangular metálico',
      'Accesorio auxiliar colgado en mosquetón sobre la cinta de hombro',
    ],
    aspect: 'portrait',
    objectPosition: '50% 52%',
  },
  {
    file: 'bolso-34.jpg',
    title: 'Bolso hobo negro cubierto de pedrería plateada',
    summary:
      'Silueta curva negra completamente recubierta de cristales plateados con placa triangular metálica, etiqueta colgante negra y asa de hombro.',
    notes: [
      'Superficie brillante de pedrería uniforme sobre base textil negra',
      'Formato compacto de noche con cremallera superior y perfil flexible',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-35.jpg',
    title: 'Bolso tote estructurado negro en nylon y charol',
    summary:
      'Cuerpo horizontal en nylon negro mate combinado con asa curva y ribetes en piel brillante, placa triangular dorada y etiqueta colgante.',
    notes: [
      'Contraste táctil entre tejido técnico satinado y acabado charol',
      'Asa superior firme y bandolera desmontable con herrajes dorados',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-36.jpg',
    title: 'Bolso tote mediano en jacquard geométrico negro y gris',
    summary:
      'Tote cuadrado en tejido jacquard de rombos y triángulos en negro y gris con asas forradas, etiqueta colgante y placa triangular.',
    notes: [
      'Trama geométrica de aire gráfico con costuras limpias en negro',
      'Silueta vertical equilibrada pensada para uso cotidiano',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-37.jpg',
    title: 'Bolso tote gris topo en piel granulada con pompón amarillo',
    summary:
      'Tote estructurado en piel granulada color gris topo con asas curvas, charm de pelo amarillo y blanco y correa ancha desmontable.',
    notes: [
      'Acento cálido en el pompón colgante que suaviza la línea neutra',
      'Estructura firme con herrajes discretos y opción de porte cruzado',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-38.jpg',
    title: 'Mini bolso solapa en charol negro y jacquard gris',
    summary:
      'Silueta compacta con solapa de charol negro brillante sobre base jacquard geométrico en gris y negro, broche circular dorado y correa.',
    notes: [
      'Combinación de brillo pulido superior con tejido tramado en el cuerpo',
      'Asa corta superior y bandolera larga desmontable con mosquetones dorados',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-39.jpg',
    title: 'Mini bolso bowling acolchado crema mantequilla con detalles negros',
    summary:
      'Diseño compacto en piel acolchada de rombos tono crema mantequilla con asas, vivos y emblema frontal en negro, más cadena entrelazada.',
    notes: [
      'Contraste gráfico suave entre el acolchado crema cálido y el ribete negro',
      'Doble opción de porte con asas de mano y correa de cadena negra',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-40.jpg',
    title: 'Bolso estructurado negro en piel granulada con pompón marrón',
    summary:
      'Silueta firme en piel granulada negra con asas altas curvas, iniciales metálicas doradas al frente, pompón de pelo marrón caramelo y correa.',
    notes: [
      'Detalle táctil en tono caramelo que aporta contraste al cuerpo negro',
      'Perfil clásico de líneas redondeadas con herrajes dorados cálidos',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-41.jpg',
    title: 'Mochila saco bicolor en nylon negro y blanco acolchado',
    summary:
      'Parte superior fruncida en nylon negro con cordón, banda central de charol con emblema plateado y base blanca acolchada en líneas verticales.',
    notes: [
      'División gráfica bicolor realzada por la correa de cadena plateada',
      'Construcción ligera de volumen blando con base estructurada',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-42.jpg',
    title: 'Mini bolso acolchado blanco crema con asa burdeos',
    summary:
      'Silueta trapezoidal en piel granulada blanco crema acolchada en rombos con asa superior rígida burdeos, cierre dorado y cadena trenzada.',
    notes: [
      'Acento profundo color burdeos en el asa que contrasta con el marfil',
      'Cadena dorada entrelazada en piel crema para llevar al hombro o cruzado',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-43.jpg',
    title: 'Mini bolso cubo acolchado beige piedra con cadena dorada',
    summary:
      'Formato bombonera compacto en piel acolchada de rombos color beige piedra con emblema vertical dorado, asa corta y cadena larga.',
    notes: [
      'Volumen estructurado de proporción reducida con hombrera de piel a tono',
      'Pespuntes geométricos finos que resaltan la luz suave del acabado',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-44.jpg',
    title: 'Mini bolso cilíndrico en rafia tejida beige con cuero marrón',
    summary:
      'Cuerpo compacto en rafia natural trenzada con asas, correa y vivos en piel marrón con pespunte blanco y medallón circular decorativo.',
    notes: [
      'Estética artesanal ligera que mezcla fibras naturales y cuero tostado',
      'Formato cilíndrico con cremallera superior y bandolera desmontable',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-45.jpg',
    title: 'Bolso tote estructurado negro mate con llave colgante',
    summary:
      'Tote arquitectónico en piel lisa negra mate con fuelle lateral acordeón, correas de ajuste laterales, llavero tonal y bandolera desmontable.',
    notes: [
      'Geometría recta de aire sastre con asas tubulares y base definida',
      'Herrajes plateados discretos sobre un acabado liso completamente sobrio',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-46.jpg',
    title: 'Bolso tote blanco crema efecto cocodrilo con pochette',
    summary:
      'Silueta rectangular en piel blanco marfil con relieve efecto cocodrilo, acompañada de pochette plano con cremallera, llave y correa a juego.',
    notes: [
      'Acabado grabado tonal luminoso con líneas estructuradas y asas firmes',
      'Incluye estuche auxiliar desmontable en el mismo tono marfil',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-47.jpg',
    title: 'Bolso tote marrón monograma con panel central rojo',
    summary:
      'Tote estructurado en lona marrón con motivo monograma interrumpido por una franja central, asas y correa en piel rojo vivo con emblema dorado.',
    notes: [
      'Contraste cromático nítido entre la base marrón clásica y el rojo intenso',
      'Asas cortas firmes y bandolera fina roja con herrajes dorados',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-48.jpg',
    title: 'Bolso cubo negro en piel granulada con firma dorada',
    summary:
      'Silueta compacta tipo cubo en piel granulada negra con botón superior tonal, firma dorada centrada y correa larga desmontable.',
    notes: [
      'Cuerpo estructurado de bordes limpios y caída arquitectónica compacta',
      'Textura granulada mate que realza el contraste de la tipografía dorada',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-49.jpg',
    title: 'Bolso tote rojo vivo efecto cocodrilo brillante',
    summary:
      'Tote geométrico en piel rojo carmesí con relieve efecto cocodrilo de alto brillo, fuelle lateral acordeón, llavero tonal y correa larga.',
    notes: [
      'Acabado charol grabado que multiplica los reflejos sobre el tono carmesí',
      'Asas rígidas tubulares y correa desmontable en el mismo cuero rojo',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-50.jpg',
    title: 'Bolso cubo negro con paneles laterales jacquard monograma',
    summary:
      'Formato compacto de frente en piel lisa negra con firma dorada y fuelles laterales en lona jacquard beige y azul oscuro con correa negra.',
    notes: [
      'Juego de materiales entre el cuero mate frontal y los laterales tejidos',
      'Cierre superior con lengüeta negra y bandolera desmontable regulable',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-51.jpg',
    title: 'Bolso hobo burdeos granulado con cierre ecuestre dorado',
    summary:
      'Silueta curva en piel granulada color burdeos vino con herraje metálico dorado tipo bocado, estuche plano con cremallera y correa a juego.',
    notes: [
      'Tono vino profundo equilibrado con el brillo cálido del cierre frontal',
      'Acompañado de pochette desmontable en piel granulada del mismo color',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-52.jpg',
    title: 'Mini bolso cubo acolchado negro con cadena dorada',
    summary:
      'Bombonera compacta en piel negra acolchada en rombos con emblema vertical dorado, asa superior curva y correa de cadena dorada.',
    notes: [
      'Silueta ligera fotografiada en porte cruzado sobre tejido denim',
      'Contraste clásico entre cuero acolchado negro y eslabones dorados',
    ],
    aspect: 'portrait',
    objectPosition: '50% 52%',
  },
  {
    file: 'bolso-53.jpg',
    title: 'Bolso hobo de lona blanca con ribete cuero coñac y pochette',
    summary:
      'Diseño de hombro en lona cruda blanca con vivo, correa y monedero plano en piel color coñac con pespunte blanco y cierre vertical dorado.',
    notes: [
      'Estética estival depurada que combina tejido natural y cuero tostado',
      'Cierre central con lengüeta de piel y estuche auxiliar suspendido al asa',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-54.jpg',
    title: 'Bolso tote acolchado negro con solapa y cadena dorada',
    summary:
      'Silueta trapezoidal en piel negra acolchada en rombos con lengüeta frontal, cierre giratorio dorado, asa curva y cadenas trenzadas con hombrera.',
    notes: [
      'Acolchado geométrico de aire clásico realzado por herrajes dorados envejecidos',
      'Asa superior rígida y doble cadena larga entrelazada en piel negra',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-55.jpg',
    title: 'Bolso tote amplio negro acolchado con logo tonal',
    summary:
      'Tote horizontal de gran formato en piel negra con acolchado de rombos superior, bandas horizontales en relieve y gran medallón central tonal.',
    notes: [
      'Estética monocromática limpia con costuras marcadas y volumen generoso',
      'Asas largas finas pensadas para llevar al hombro con comodidad',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-56.jpg',
    title: 'Dúo de bolsos hobo acolchados negros con cadena dorada',
    summary:
      'Dos siluetas media luna presentadas en pareja, confeccionadas en piel negra brillante acolchada en rombos con emblema y cadenas gruesas doradas.',
    notes: [
      'Acabado satinado de efecto charol que potencia la textura del acolchado',
      'Correas de cadena dorada entrelazada en piel negra para porte al hombro',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-57.jpg',
    title: 'Bolso cubo negro en piel saffiano con interior rojo',
    summary:
      'Silueta bucket estructurada en piel negra de grano cruzado con forro interior rojo, placa triangular dorada, etiqueta colgante negra y correa.',
    notes: [
      'Destello interior rojo discreto que contrasta con el exterior negro mate',
      'Asa curva superior y bandolera regulable desmontable con hebillas doradas',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-58.jpg',
    title: 'Bolso cubo rojo burdeos en piel saffiano',
    summary:
      'Formato bucket compacto en piel rojo burdeos de grano cruzado con placa triangular dorada, etiqueta colgante a tono, asa curva y correa larga.',
    notes: [
      'Tono burdeos profundo equilibrado por herrajes dorados pulidos',
      'Estructura firme vertical con base limpia y doble opción de porte',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-59.jpg',
    title: 'Bolso tote estructurado negro en piel granulada con cierre dorado',
    summary:
      'Diseño cuadrado compacto en piel granulada negra con cierre giratorio metálico dorado, asas cortas rígidas y bandolera ancha con hebilla dorada.',
    notes: [
      'Proporción arquitectónica limpia con sutil estampado tipográfico dorado',
      'Correa regulable ancha desmontable que refuerza su carácter urbano',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-60.jpg',
    title: 'Bolso tote estructurado negro con asas efecto cocodrilo',
    summary:
      'Cuerpo en piel granulada negra mate combinado con asas tubulares, etiqueta colgante y correa en acabado efecto cocodrilo brillante con placa dorada.',
    notes: [
      'Juego de texturas monocromático entre grano mate y relieve cocodrilo charol',
      'Silueta trapecio firme con cierre superior y herrajes dorados discretos',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-61.jpg',
    title: 'Mini bolso estructurado negro con herraje floral dorado',
    summary:
      'Silueta trapezoidal compacta en piel granulada negra con emblema frontal dorado, asa curva con aplique floral metálico en el anclaje y correa fina.',
    notes: [
      'Detalle escultórico floral en tono dorado que ilumina el perfil minimalista',
      'Línea depurada de bordes limpios con bandolera desmontable',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-62.jpg',
    title: 'Bolso tote en jacquard beige y azul marino con cordón',
    summary:
      'Tote cuadrado en lona jacquard monograma beige y azul marino con vivos y asas en piel marina con pespunte blanco, ojales dorados y cordón frontal.',
    notes: [
      'Contraste clásico entre trama textil beige y marroquinería azul marino',
      'Cierre superior fruncido con botón metálico dorado grabado',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-63.jpg',
    title: 'Bolso tote estructurado azul cielo en piel saffiano',
    summary:
      'Tote geométrico en piel de grano cruzado azul cielo pastel con cremallera superior dorada, placa triangular a tono, etiqueta colgante y correa.',
    notes: [
      'Color pastel luminoso suavizado por herrajes y cremalleras en tono dorado',
      'Asas superiores redondeadas y bandolera regulable desmontable',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-64.jpg',
    title: 'Mini bolso bombonera negro granulado con cordón y pochette',
    summary:
      'Bombonera compacta en piel granulada negra con cierre de cordón, ojales y placa triangular dorados, asa curva y estuche negro con cremallera.',
    notes: [
      'Incluye mini pouch auxiliar desmontable con cierre metálico dorado',
      'Textura granulada suave que realza los pliegues naturales del fruncido',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-65.jpg',
    title: 'Bolsa de viaje marrón monograma con parches ilustrados',
    summary:
      'Silueta cilíndrica tipo bolsa de viaje en lona marrón monograma decorada con parches gráficos multicolor, asas, etiqueta y correa en piel beige clara.',
    notes: [
      'Estética viajera de inspiración vintage con emblemas y sellos de colores',
      'Amplia capacidad con correa cruzada acolchada y detalles en piel natural',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-66.jpg',
    title: 'Bolso estructurado azul petróleo granulado con pompón rojo',
    summary:
      'Diseño en piel granulada color azul petróleo profundo con logotipo en relieve tonal, asa curva, correa ancha y llavero de pompón rojo con lazo.',
    notes: [
      'Acento vibrante en el pompón carmesí y el lazo de pata de gallo blanco y negro',
      'Dos esferas moteadas colgantes que completan el contraste con el tono petróleo',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-67.jpg',
    title: 'Bolso estructurado blanco marfil granulado con pompón rojo',
    summary:
      'Silueta firme en piel granulada blanco marfil con cantos pintados en negro, logotipo dorado, asa curva, correa ancha y pompón rojo con lazo.',
    notes: [
      'Perfil luminoso delineado por bordes oscuros que acentúan la forma',
      'Charm desmontable con pompón rojo y lazo gráfico de pata de gallo',
    ],
    aspect: 'portrait',
    objectPosition: '50% 48%',
  },
  {
    file: 'bolso-68.jpg',
    title: 'Mini bolso abombado azul cielo texturizado con charm ilustrado',
    summary:
      'Silueta curva en piel azul cielo pastel de relieve acanalado horizontal con emblema multicolor, charm ilustrado colgante, candado dorado y correa.',
    notes: [
      'Combinación lúdica de textura lineal clásica con ilustración pop a color',
      'Asas cortas tubulares, cierre superior con doble cremallera y bandolera fina',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-69.jpg',
    title: 'Bolso bandolera tipo militar azul marino con hebillas',
    summary:
      'Bandolera compacta en piel lisa azul marino profundo con solapa frontal, dos tiras verticales con hebillas metálicas plateadas y correa ancha con letras.',
    notes: [
      'Perfil sobrio de líneas rectas con anagrama sutil grabado en relieve tonal',
      'Correa textil desmontable de inspiración utilitaria en contraste claro',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-70.jpg',
    title: 'Bolso tote negro charol con asa de bambú y correa bicolor',
    summary:
      'Tote estructurado en piel acharolada negra brillante con asa curva de bambú natural, emblema frontal en relieve, herraje dorado y correa verde y roja.',
    notes: [
      'Contraste clásico entre el brillo del charol negro y la calidez del bambú',
      'Correa ancha en lona rayada verde y roja que aporta acento gráfico',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-71.jpg',
    title: 'Bolso tote burdeos charol con asa de bambú y doble correa',
    summary:
      'Tote vertical en charol rojo burdeos brillante con asa arqueada de bambú, logotipo en relieve frontal, correa textil verde y roja y tira de piel a juego.',
    notes: [
      'Acabado esmaltado profundo que resalta la silueta geométrica del bolso',
      'Dos opciones de transporte con bandolera rayada o correa fina burdeos',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-72.jpg',
    title: 'Dúo de bolsos tote blanco crema con asas marrón chocolate',
    summary:
      'Pareja de bolsos tote en dos formatos confeccionados en tono blanco crema con rebordes oscuros, emblema bordado frontal y asas trenzadas en piel marrón.',
    notes: [
      'Dos proporciones complementarias con base estable y contorno acentuado',
      'El tono crema luminoso equilibra el carácter cálido del marrón chocolate',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-73.jpg',
    title: 'Bolso cubo acolchado negro brillante con cadenas doradas',
    summary:
      'Bolso cubo de piel acolchada en rombos negro encerado con cierre superior fruncido, asas entrelazadas en cadena gruesa dorada y pochette plano a juego.',
    notes: [
      'Herrajes dorados de eslabón amplio que contrastan con la piel brillante',
      'Incluye cartera auxiliar plana desmontable en el mismo acabado acolchado',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-74.jpg',
    title: 'Bolso tote blanco marfil con motivo geométrico negro',
    summary:
      'Tote estructurado en tejido blanco marfil estampado con grecas y monogramas negros, marco perimetral a contraste, asas negras y correa regulable.',
    notes: [
      'Diseño gráfico de alto contraste en paleta monocromática marfil y negro',
      'Asas superiores tubulares combinadas con bandolera fina desmontable',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-75.jpg',
    title: 'Bolso tote negro en lona con logotipo blanco y pochette',
    summary:
      'Tote de gran capacidad en lona negra estructurada con logotipo tipográfico blanco frontal, refuerzos de piel negra, estuche plano y correa fina.',
    notes: [
      'Minimalismo urbano marcado por la tipografía limpia sobre base mate negra',
      'Incluye neceser interior con cremallera y bandolera desmontable',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-76.jpg',
    title: 'Bolso bowling en jacquard oblicuo azul marino y beige',
    summary:
      'Silueta abombada en jacquard geométrico beige y azul marino con tiras verticales de piel negra, asas cortas, bandolera regulable y medallón dorado.',
    notes: [
      'Trama textil clásica enmarcada por ribetes estructurados en piel negra',
      'Doble asa redondeada y correa larga pensadas para llevar en mano o cruzado',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-77.jpg',
    title: 'Bolso tote negro acolchado macro-rombos con dijes dorados',
    summary:
      'Bolso tote suave en piel negra con acolchado de rombos amplios, asas curvas rígidas, letras metálicas doradas colgantes y pochette plano acolchado.',
    notes: [
      'Volumen mullido realzado por el pespunte geométrico de gran escala',
      'Incluye estuche auxiliar a juego y herrajes dorados brillantes',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-78.jpg',
    title: 'Bolso tote marrón monograma con asas y correa rojo vivo',
    summary:
      'Tote estructurado en lona marrón monograma con abertura amplia, asas cortas, lengüeta frontal, etiqueta y correa en piel rojo intenso con flor dorada.',
    notes: [
      'Contraste enérgico entre la lona clásica cálida y el rojo carmesí',
      'Adorno floral dorado central y herrajes metálicos pulidos',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-79.jpg',
    title: 'Bolso tote estructurado verde salvia con mini funda colgante',
    summary:
      'Tote trapezoidal en piel de grano cruzado verde salvia apagado con logotipo metálico tonal, asas redondeadas, correa ancha y mini estuche colgante.',
    notes: [
      'Tono verde empolvado de estética serena con ligeros acentos dorados',
      'Correa desmontable de corte ancho que equilibra la estructura rígida',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-80.jpg',
    title: 'Bolso tote estructurado negro en piel de grano cruzado',
    summary:
      'Silueta clásica geométrica en piel negra de grano cruzado con placa triangular dorada, cremallera superior metálica, etiqueta colgante negra y correa.',
    notes: [
      'Acabado firme y atemporal iluminado únicamente por herrajes dorados',
      'Asas superiores tubulares con bandolera larga fina desmontable',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-81.jpg',
    title: 'Bolso cilíndrico negro liso con franjas marrón monograma',
    summary:
      'Mini bolsa cilíndrica en piel negra lisa acentuada por tiras laterales en lona marrón monograma, asas cortas, etiqueta colgante y cadena plateada.',
    notes: [
      'Fusión compacta entre el negro minimalista y la lona clásica en contraste',
      'Cadena lateral de eslabón grueso que aporta un guiño metálico contemporáneo',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-82.jpg',
    title: 'Mini bolso geométrico negro con paneles angulares cosidos',
    summary:
      'Bolso compacto de construcción arquitectónica en piel negra granulada con cortes geométricos en diagonal, asa curva superior y correa regulable.',
    notes: [
      'Líneas asimétricas que generan relieve sin necesidad de ornamentación',
      'Cierre discreto integrado bajo la solapa superior angular',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-83.jpg',
    title: 'Bolsa de viaje negra granulada con monograma en relieve',
    summary:
      'Silueta tipo bolsa de viaje en piel negra granulada con monograma tonal grabado en relieve, tiras verticales de refuerzo y asas superiores redondeadas.',
    notes: [
      'Estética monocromática discreta centrada en el relieve táctil de la piel',
      'Formato amplio y flexible con base reforzada para escapadas urbanas',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-84.jpg',
    title: 'Bolso tote plano en jacquard gris y negro con hebilla plateada',
    summary:
      'Tote vertical de perfil plano en jacquard monograma gris y negro con asas largas de piel negra y tira vertical central rematada en hebilla plateada.',
    notes: [
      'Formato esbelto pensado para llevar cómodamente al hombro o en mano',
      'Trama gris marengo con acentos de cuero liso negro y metal cepillado',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-85.jpg',
    title: 'Bolso estructurado trapezoidal negro con candado dorado',
    summary:
      'Bolso rígido en piel granulada negra con solapa delantera, cierre giratorio con candado dorado, llavero de campana colgante, asa curva y correa.',
    notes: [
      'Proporción clásica refinada realzada por herrajes dorados pulidos',
      'Pespunte fino tonal que acompaña la línea trapezoidal de la base',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-86.jpg',
    title: 'Bolso bowling compacto negro con charm de peluche',
    summary:
      'Bolso alargado de hombro en color negro con tiras verticales de piel lisa, placa triangular metálica, asas largas y llavero de perrito de peluche.',
    notes: [
      'Líneas noventeras depuradas suavizadas por el detalle lúdico del charm',
      'Asas extendidas diseñadas para ajustarse con ligereza bajo el brazo',
    ],
    aspect: 'portrait',
    objectPosition: '50% 42%',
  },
  {
    file: 'bolso-87.jpg',
    title: 'Bolso cubo en jacquard beige y negro con base en piel negra',
    summary:
      'Bolso cubo en tejido jacquard de motivos geométricos beige y negro con base circular y borde superior en piel negra, cierre de cordón y broche dorado.',
    notes: [
      'Contraste entre la riqueza textil del jacquard y la piel negra lisa',
      'Cierre fruncido con pieza metálica dorada y asa curva regulable',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-88.jpg',
    title: 'Bolso bowling compacto en jacquard beige y azul marino',
    summary:
      'Bolso cilíndrico compacto en jacquard beige y azul marino con rebordes de piel oscura, asas cortas redondeadas y bandolera ancha de lona azul marino.',
    notes: [
      'Estudio en plano de la trama clásica en tonos crudo y azul profundo',
      'Bandolera ancha desmontable para llevar cruzado con comodidad diaria',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-89.jpg',
    title: 'Bolso tote estructurado gris topo con correa de emblemas',
    summary:
      'Bolso estructurado en piel granulada color gris topo con asa curva, letras metálicas colgantes y bandolera ancha decorada con tachuelas y emblemas.',
    notes: [
      'Paleta neutra cálida en topo suave con contrastes metálicos en dorado y plata',
      'Correa protagonista con apliques geométricos que renueva el corte clásico',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-90.jpg',
    title: 'Bolso bowling jacquard beige y azul marino en look cruzado',
    summary:
      'Vista editorial en uso del bolso bowling compacto en jacquard beige y azul marino llevado cruzado sobre punto grueso crema con bandolera ancha.',
    notes: [
      'Referencia de escala real sobre silueta de punto claro y vaquero azul',
      'La trama geométrica destaca con nitidez frente a tejidos lisos neutros',
    ],
    aspect: 'portrait',
    objectPosition: '50% 42%',
  },
  {
    file: 'bolso-91.jpg',
    title: 'Bolsa de viaje mediana beige monograma con franja bicolor',
    summary:
      'Bolsa de viaje estructurada en lona beige y marrón monograma con franja central verde y roja, asas, etiqueta y correa en piel marrón oscuro y candado dorado.',
    notes: [
      'Silueta viajera atemporal articulada por la banda rayada verde y roja',
      'Candado dorado central, cierre de doble cremallera y bandolera desmontable',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-92.jpg',
    title: 'Bolso bandolera acolchado blanco marfil en chevron',
    summary:
      'Bandolera en piel suave blanco marfil con acolchado en espiga, solapa frontal con herraje doble G en tono dorado envejecido y correa de cadena y piel.',
    notes: [
      'Volumen mullido con detalle posterior en relieve y bordes delineados a tono',
      'Correa mixta de eslabón dorado y hombrera en piel lisa para mayor comodidad',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-93.jpg',
    title: 'Bolso hobo verde menta pastel con asa de bambú',
    summary:
      'Silueta flexible en piel granulada verde menta suave con asa arqueada de bambú natural, pequeño cierre metálico dorado y correa desmontable verde agua.',
    notes: [
      'Líneas curvas relajadas que contrastan con la estructura rígida del bambú',
      'Tono pastel luminoso equilibrado por herrajes dorados y ribetes oscuros',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-94.jpg',
    title: 'Mini bolso estructurado verde esmeralda con asa efecto serpiente',
    summary:
      'Mini bolso trapezoidal en piel granulada verde esmeralda con asa superior y revestimiento de correa en acabado escamado blanco y negro y broche bicolor.',
    notes: [
      'Combinación audaz entre el verde profundo liso y la textura gráfica de piel',
      'Cierre con iniciales metálicas en dos tonos y bandolera ancha desmontable',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-95.jpg',
    title: 'Bolso tote marrón monograma con asas rojo vivo y pompón',
    summary:
      'Tote clásico en lona marrón monograma con ribetes, tiras y asas finas en piel rojo intenso, pompón de pelo marrón y estuche plano con cadena dorada.',
    notes: [
      'Contraste cálido entre la lona oscura y los detalles en piel rojo carmesí',
      'Incluye pochette auxiliar desmontable y charm de pompón mullido',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-96.jpg',
    title: 'Mini bandolera curva en jacquard gris con solapa azulada',
    summary:
      'Bandolera compacta de perfil curvo en jacquard monograma gris y beige con solapa delantera en piel granulada gris azulado, pespunte claro y hebilla negra.',
    notes: [
      'Cierre utilitario mate en negro que contrasta con el pespunte blanco marcado',
      'Proporción ligera pensada para llevar cruzada o al hombro',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-97.jpg',
    title: 'Pareja de bolsos acolchados beige mantequilla con perla dorada',
    summary:
      'Dúo de bolsos estructurados en piel beige mantequilla acolchada en rombos con asa rígida superior, cadena gruesa dorada y cierre metálico con perla.',
    notes: [
      'Dos formatos complementarios unidos por la misma paleta cálida y suave',
      'La perla central realza el cierre dorado y aporta un guiño clásico',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-98.jpg',
    title: 'Bolso rectangular negro con relieve geométrico y dijes dorados',
    summary:
      'Bolso horizontal estructurado en piel negra grabada con entramado geométrico en relieve, asas cortas, letras metálicas doradas colgantes y cadena fina.',
    notes: [
      'Acabado mate en relieve que aporta profundidad monocromática sin excesos',
      'Doble opción de transporte con correa desmontable de piel y cadena dorada',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-99.jpg',
    title: 'Bolso tote compacto en jacquard azul marino y beige',
    summary:
      'Tote compacto totalmente confeccionado en jacquard oblicuo azul marino y beige con asas trenzadas a juego, dijes dorados colgantes y correa ancha.',
    notes: [
      'La textura tejida recorre cuerpo y asas creando un conjunto uniforme',
      'Bandolera ancha en piel azul marino con detalles metálicos dorados',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-100.jpg',
    title: 'Bolso bandolera acolchado azul grisáceo con cadena dorada',
    summary:
      'Bandolera compacta en piel azul grisáceo empolvado acolchada en rombos con broche metálico dorado central y cadena dorada con hombrera a tono.',
    notes: [
      'Tono frío sereno suavizado por el brillo cálido de los herrajes dorados',
      'Correa regulable de eslabón grueso que permite ajuste al hombro o cruzado',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-101.jpg',
    title: 'Bolso mensajero beige monograma con franja verde y roja',
    summary:
      'Bandolera tipo mensajero en lona beige y marrón monograma con solapa delantera, banda diagonal verde y roja, cierres de hebilla rápida y correa rayada.',
    notes: [
      'Estética funcional con cierres de clip negros y refuerzos en piel marrón',
      'Correa textil ancha a juego pensada para el movimiento diario',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-102.jpg',
    title: 'Bolsa de viaje marrón monograma con flores multicolor',
    summary:
      'Silueta cilíndrica viajera en lona marrón monograma ilustrada con motivos florales alegres a todo color, asas, tiras verticales y correa en piel beige.',
    notes: [
      'Acentos vibrantes multicolor que renuevan el fondo clásico de lona oscura',
      'Incluye etiqueta identificativa y bandolera regulable con pespunte rojo',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-103.jpg',
    title: 'Bolso cubo blanco acolchado con bolsillo frontal',
    summary:
      'Bolso cubo en piel blanca acolchada en rombos con cordón fruncido, bolsillo delantero de solapa con cierre metálico dorado, asa curva y correa fina.',
    notes: [
      'Luminoso acabado blanco realzado por ojales y mosquetones dorados',
      'Formato compacto de doble asa desmontable para llevar en mano o cruzado',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-104.jpg',
    title: 'Bolso bowling compacto en jacquard azul marino con candado',
    summary:
      'Silueta bowling compacta en jacquard oblicuo azul marino y beige con tiras verticales, asas cortas en piel oscura, etiqueta redonda y candado dorado.',
    notes: [
      'Estructura equilibrada con detalles en piel lisa que enmarcan el jacquard',
      'Candado central y medallón colgante dorado como acentos distintivos',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-105.jpg',
    title: 'Mochila gris monograma con estampado espacial ilustrado',
    summary:
      'Mochila de solapa en lona gris y beige monograma decorada con ilustraciones espaciales y personaje cómico multicolor, bolsillos laterales y tiras oscuras.',
    notes: [
      'Diseño lúdico de estilo urbano con correas verticales de cierre rápido',
      'Ribetes y base reforzados en piel marrón oscuro que estructuran la pieza',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-106.jpg',
    title: 'Mochila beige monograma con franja bicolor y correas naranjas',
    summary:
      'Mochila estructurada en lona beige y marrón monograma articulada por una franja central verde y roja, emblema doble G dorado y correas naranja intenso.',
    notes: [
      'Contraste gráfico de energía contemporánea gracias a las hebillas naranjas',
      'Dos bolsillos laterales con solapa y base firme en piel marrón oscuro',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-107.jpg',
    title: 'Bolso de hombro vertical azul acero con mini candado',
    summary:
      'Bolso vertical en piel granulada azul acero con pestaña superior, cierre de mini candado plateado, bolsillo frontal plano y correa larga regulable.',
    notes: [
      'Silueta limpia de líneas suaves pensada para llevar cómodamente al hombro',
      'El azul petróleo apagado se equilibra con hebillas y herrajes plateados',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-108.jpg',
    title: 'Bolso tote vertical en jacquard azul marino con solapa negra',
    summary:
      'Tote vertical estructurado en jacquard oblicuo azul marino y beige con bolsillo delantero de solapa curva en piel granulada negra, asas y correa ancha.',
    notes: [
      'Diálogo gráfico entre la trama tejida clásica y la solapa asimétrica negra',
      'Asas superiores cortas combinadas con bandolera larga desmontable',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-109.jpg',
    title: 'Bolsa compacta marrón monograma con sellos de viaje',
    summary:
      'Bolsa tipo bowling en lona marrón monograma decorada con pegatinas y sellos gráficos de inspiración viajera, asas redondeadas y bandolera en piel beige clara.',
    notes: [
      'Ilustraciones multicolor en estilo collage que aportan frescura vintage',
      'Asas superiores tubulares y correa desmontable con cantos en tono rojo',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-110.jpg',
    title: 'Mini bolso abombado negro texturizado con charm de panda',
    summary:
      'Silueta curva estructurada en piel negra de relieve acanalado con emblema multicolor, llavero colgante de panda sonriente y bandolera fina desmontable.',
    notes: [
      'Base sobria en negro mate animada por acentos gráficos a todo color',
      'Cierre superior con doble cremallera dorada y asas cortas de mano',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-111.jpg',
    title: 'Bolsa de viaje damero verde con etiqueta rosa pastel',
    summary:
      'Bolsa de viaje de gran capacidad en lona a cuadros verde musgo y verde claro con tiras verticales, asas y correa en piel beige natural y etiqueta rosa.',
    notes: [
      'Contraste fresco entre el damero verde empolvado y la piel clara sin teñir',
      'Amplio formato cilíndrico acompañado de bandolera acolchada desmontable',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-112.jpg',
    title: 'Bolso tote rosa acolchado con emblema y asas negras',
    summary:
      'Tote compacto en piel rosa pastel acolchada en rombos con gran emblema entrelazado en piel negra, base reforzada lateral y asas largas tubulares negras.',
    notes: [
      'Choque gráfico entre la dulzura del rosa y el contorno negro nítido',
      'Asas anudadas sobre ojales metálicos oscuros y bolsillo exterior trasero',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-113.jpg',
    title: 'Mini bolso rectangular en jacquard azul marino y beige',
    summary:
      'Bolso tote en formato mini confeccionado en jacquard bordado azul marino y beige con franja tipográfica frontal, asas cortas negras y correa textil ancha.',
    notes: [
      'Geometría depurada que concentra la textura tejida en un formato ligero',
      'Bandolera regulable desmontable en el mismo contraste azul y crudo',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-114.jpg',
    title: 'Bolso tote floral bordado multicolor con pochette',
    summary:
      'Tote estructurado sobre base crema completamente bordado con motivos florales multicolor, banda central beige, asas ribeteadas en negro y estuche plano a juego.',
    notes: [
      'Riqueza textil artesanal que combina verdes, naranjas, lilas y ocres cálidos',
      'Incluye pochette auxiliar con cremallera y la misma cenefa tipográfica',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-115.jpg',
    title: 'Bolso tote en tweed azul marino con pochette azul intenso',
    summary:
      'Tote flexible en tejido tweed azul marino y blanco con trama geométrica en rombos, asas y correa en piel azul eléctrico, dijes dorados y pochette plano.',
    notes: [
      'Textura bouclé con hilos contrastados enmarcada en piel azul vibrante',
      'Incluye cartera auxiliar desmontable y letras metálicas doradas colgantes',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-116.jpg',
    title: 'Bolso tote en tweed negro y blanco con pochette negro',
    summary:
      'Tote de inspiración clásica en tejido tweed negro jaspeado con rombos blancos, asas y correa en piel negra lisa, dijes metálicos dorados y pochette plano.',
    notes: [
      'Combinación monocromática atemporal realzada por herrajes dorados brillantes',
      'Estuche auxiliar interior con cremallera en piel negra a juego',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-117.jpg',
    title: 'Cartera compacta roja acolchada con broche dorado',
    summary:
      'Cartera plegable de mano en piel rojo intenso acolchada en rombos con solapa recta y cierre metálico dorado adornado con perla blanca central.',
    notes: [
      'Formato compacto tipo billetera en tono carmesí vibrante y tacto mullido',
      'El herraje dorado con perla aporta un acento luminoso sobre la piel roja',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-118.jpg',
    title: 'Bolso tote beige acolchado con emblema y asas negras',
    summary:
      'Tote compacto en piel beige arena acolchada en rombos con gran emblema entrelazado en piel negra, esquina inferior reforzada y asas largas tubulares negras.',
    notes: [
      'Contraste nítido entre el cuero arena cálido y los trazos gráficos en negro',
      'Asas anudadas sobre ojales metálicos oscuros y bolsillo exterior trasero',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-119.jpg',
    title: 'Bolso tote negro acolchado con emblema tonal y cadena plateada',
    summary:
      'Tote amplio estructurado en piel negra acolchada en rombos con gran emblema en relieve tonal y asas dobles de cadena plateada entrelazada con hombrera negra.',
    notes: [
      'Estética monocromática de líneas rectas sobre piel de volumen definido',
      'Ojales metálicos plateados y bolsillo posterior con textura acolchada',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-120.jpg',
    title: 'Mochila tipo saco blanca acolchada con base negra',
    summary:
      'Mochila de formato cubo en piel blanca acolchada en rombos con base estructurada negra, cierre fruncido superior, emblema plateado y correas de cadena con piel.',
    notes: [
      'Silueta bicolor depurada que apoya la suavidad blanca sobre una base rígida negra',
      'Ojales metálicos plateados y correas combinadas de eslabón metálico y cuero',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-121.jpg',
    title: 'Trío de bolsos cubo acolchados en negro y marfil con cadena dorada',
    summary:
      'Selección de tres bolsos tipo saco en piel acolchada en rombos —dos negros y uno blanco marfil— rematados con cordón fruncido, cierre y cadenas doradas entrelazadas.',
    notes: [
      'Volumen flexible y base redondeada en acabados brillantes y mates',
      'Los herrajes dorados destacan con luz cálida sobre los tres tonos neutros',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-122.jpg',
    title: 'Mini bolso rectangular negro acolchado con cadena y medalla dorada',
    summary:
      'Bolso compacto de silueta horizontal en piel negra acolchada en rombos con cierre metálico dorado frontal, medalla dorada colgante y cadena entrelazada en piel.',
    notes: [
      'Formato cámara limpio realzado por asas y bandolera de eslabón dorado',
      'Dije ovalado metálico en el lateral que aporta movimiento sutil al conjunto',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-123.jpg',
    title: 'Bolso estructurado negro con relieve floral y cadena dorada',
    summary:
      'Bolso trapezoidal de mano y hombro en piel negra grabada con motivos florales en relieve, asa curva superior rígida, broche dorado y cadena con hombrera negra.',
    notes: [
      'Superficie texturizada tonal inspirada en camelias con acabado satinado suave',
      'Solapa geométrica estructurada equilibrada por el destello metálico dorado',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-124.jpg',
    title: 'Cartera larga negra acolchada con emblema blanco frontal',
    summary:
      'Cartera rectangular con cremallera perimetral en piel negra acolchada en rombos, gran emblema entrelazado en piel blanca al frente y tirador metálico plateado.',
    notes: [
      'Acabado gráfico de alto contraste en formato alargado de mano',
      'Tirador flexible con cadena plateada y pespunte geométrico bien marcado',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-125.jpg',
    title: 'Bolso tote negro acolchado con asa ovalada troquelada',
    summary:
      'Bolso de hombro y mano en piel negra acolchada en rombos con boca superior rígida y asa ovalada integrada, broche metálico dorado y cadena larga con piel negra.',
    notes: [
      'Construcción arquitectónica que funde el asa curva en el propio cuerpo del bolso',
      'Cadena larga dorada para llevarlo cruzado o al hombro con ligereza',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-126.jpg',
    title: 'Pareja de carteras compactas acolchadas en negro y rosa empolvado',
    summary:
      'Dúo de carteras plegables de bolsillo en piel acolchada en rombos —una negra y otra rosa empolvado— con broche metálico dorado y borla colgante de abalorios.',
    notes: [
      'Silueta mullida compacta ideal para llevar en mano o en bolsos pequeños',
      'Detalles de borla artesanal y herrajes dorados que aportan un toque distintivo',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-127.jpg',
    title: 'Bolso bandolera estructurado blanco marfil con cierre dorado',
    summary:
      'Bandolera rectangular de esquinas redondeadas en piel lisa color blanco marfil con solapa limpia, cierre metálico escultórico dorado y correa regulable al tono.',
    notes: [
      'Líneas depuradas de aire minimalista resaltadas por el broche dorado central',
      'Pespunte perimetral discreto sobre piel mate luminosa',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-128.jpg',
    title: 'Bolso estructurado negro en piel granulada con cierre plateado',
    summary:
      'Bolso clásico de solapa trapezoidal en piel granulada negra acolchada en rombos con asa curva rígida superior, broche plateado envejecido y cadena con hombrera ancha.',
    notes: [
      'Textura granulada resistente que potencia el relieve del acolchado diagonal',
      'Combina porte estructurado de mano con bandolera larga desmontable',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-129.jpg',
    title: 'Bolso de hombro de cuadros vichy con solapa negra brillante',
    summary:
      'Bolso estructurado de hombro con cuerpo de tela a cuadros vichy blanco y negro, solapa superior en piel negra brillante, cierre metálico dorado y asa larga lisa.',
    notes: [
      'Mezcla equilibrada de sastrería gráfica vichy y brillo charolado oscuro',
      'El herraje dorado aporta calidez entre el blanco, el negro y el contorno limpio',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-130.jpg',
    title: 'Selección de cinco carteras plegables con broche dorado',
    summary:
      'Composición de cinco carteras compactas con cierre metálico dorado: marrón caramelo lisa, negra lisa, lona monograma oscura, monograma marfil y lona mostaza ribeteada.',
    notes: [
      'Muestra comparativa de texturas en piel lisa y lona estampada de formato bolsillo',
      'El mismo cierre metálico dorado unifica la colección sobre paletas cálidas y neutras',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-131.jpg',
    title: 'Mochila negra acolchada con laterales de malla y cadena plateada',
    summary:
      'Collage editorial de mochila estructurada en piel negra acolchada en rombos con paneles laterales de malla calada, bolsillo frontal con solapa, cadenas y cierre plateado.',
    notes: [
      'Contraposición contemporánea entre cuero acolchado clásico y malla ligera negra',
      'Bolsillo exterior frontal realzado con cadena plateada y herrajes luminosos',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-132.jpg',
    title: 'Bolso tote trapezoidal negro en piel granulada con relieve tonal',
    summary:
      'Tote abierto de silueta acampanada en piel granulada negra con gran emblema en relieve tonal al frente, asas cortas finas, cremallera superior dorada y correa desmontable.',
    notes: [
      'Volumen trapezoidal ligero con cierre superior seguro y ribetes laterales en cuero',
      'Discreto protagonismo del emblema tonal sobre la textura granulada oscura',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-133.jpg',
    title: 'Capazo tote de rafia natural con asas en piel caramelo y pochette',
    summary:
      'Tote amplio en rafia tejida beige natural con emblema frontal y asas largas planas en piel marrón caramelo pespunteada, acompañado de pochette plano a juego.',
    notes: [
      'Tejido natural de aspecto artesanal rematado con cuero cálido de bordes pintados',
      'Incluye estuche auxiliar con correa corta fina en el mismo tono caramelo',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-134.jpg',
    title: 'Bolso bowling alargado negro acolchado con emblema dorado',
    summary:
      'Bolso cilíndrico horizontal en piel granulada negra acolchada en rombos con emblema dorado frontal, asas cortas tubulares y correa desmontable de hombro.',
    notes: [
      'Proporciones alargadas estilizadas con cremallera superior oculta y volumen firme',
      'El tono dorado del logotipo resalta con sobriedad sobre la piel granulada',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-135.jpg',
    title: 'Pareja de mochilas acolchadas en negro y blanco con cadenas plateadas',
    summary:
      'Dúo de mochilas compactas acolchadas en rombos —negra en primer plano y blanca al fondo— con solapa curva, bolsillo frontal con cadena entrelazada y cierre plateado.',
    notes: [
      'Acabado atemporal que contrasta la piel negra satinada con la versión en marfil',
      'Cadenas plateadas y tiradores metálicos que estructuran el bolsillo delantero',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-136.jpg',
    title: 'Mini bolso rectangular beige rosado acolchado con dijes dorados',
    summary:
      'Bolso horizontal compacto en piel color beige rosado empolvado con acolchado geométrico, doble asa curva rígida, bandolera con cadena dorada y dijes metálicos colgantes.',
    notes: [
      'Textura acolchada en rombos con relieve mullido sobre un tono empolvado suave',
      'Dijes de letras doradas suspendidos junto a la base del asa frontal',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-137.jpg',
    title: 'Bolso geométrico negro en piel granulada con doble correa',
    summary:
      'Bolso de mano estructurado de paneles triangulares en piel granulada negra con asa superior curva, acompañado de dos correas intercambiables —una fina y otra ancha tejida—.',
    notes: [
      'Silueta arquitectónica plegada en cuero mate de grano definido',
      'Versatilidad total gracias al juego de bandolera estrecha y cinta textil tipográfica',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-138.jpg',
    title: 'Mini bolso trapezoidal negro recubierto de pedrería plateada',
    summary:
      'Bolso de noche estructurado con asas cortas y correa fina negra, íntegramente cubierto de cristales plateados brillantes y triángulo esmaltado al frente.',
    notes: [
      'Efecto luminoso integral que contrasta los destellos plateados con el ribete negro',
      'Acabado tipo joya en formato compacto con etiqueta colgante de piel',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-139.jpg',
    title: 'Maletín negro en piel grabada con correa tricolor',
    summary:
      'Maletín estructurado rectangular en piel negra con monograma grabado en bajorrelieve, asas tubulares dobles, bandas verticales de cuero liso y correa ancha azul y roja.',
    notes: [
      'Construcción sobria de líneas rectas animada por la bandolera de franjas',
      'Emblema ovalado central y herrajes plateados de perfil discreto',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-140.jpg',
    title: 'Bolso tote negro en tejido bordado con flores en relieve',
    summary:
      'Tote compacto de silueta rígida en lona negra densa adornada con apliques florales bordados en relieve tonal, asas cortas curvas y banda central con tipografía blanca.',
    notes: [
      'Textura botánica tridimensional en negro sobre negro de aire artesanal',
      'Banda horizontal contrastada que aporta foco gráfico al frente',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-141.jpg',
    title: 'Bolso tote azul y blanco en jacquard bordado con mariposas',
    summary:
      'Tote estructurado de lona bordada en tonos azul cobalto y blanco marfil con motivos simétricos de mariposas y flores, asas rígidas y banda tipográfica frontal.',
    notes: [
      'Estampado botánico y de mariposas de inspiración clásica en contraste azul sobre crudo',
      'Asas firmes azules que enmarcan el cuerpo rectangular',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-142.jpg',
    title: 'Bolso bandolera gris acolchado con borde liso y cadena dorada',
    summary:
      'Bolso estructurado de solapa recta en piel gris piedra acolchada en rombos con marco perimetral liso, broche metálico dorado satinado y cadena gruesa con hombrera.',
    notes: [
      'Equilibrio frío-cálido entre el gris neutro mate y los eslabones dorados envejecidos',
      'Correa regulable de piel gris remachada en dorado para llevar al hombro o cruzado',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-143.jpg',
    title: 'Mochila negra acolchada con doble bolsillo frontal y hebillas doradas',
    summary:
      'Mochila estructurada en piel negra acolchada con costura geométrica, solapa superior con broche dorado, cierre de cordón y dos bolsillos delanteros con hebillas metálicas.',
    notes: [
      'Diseño funcional de perfil compactado realzado por acentos dorados brillantes',
      'Pespunte diagonal de relieve profundo en el cuerpo y los bolsillos frontales',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-144.jpg',
    title: 'Bolso estructurado rosa chicle de silueta curva con cadena plateada',
    summary:
      'Bolso de hombro en piel rosa brillante con acabado ligeramente craquelado y pespunte diagonal, base curva escultórica, broche metálico oscuro y doble cadena plateada.',
    notes: [
      'Silueta arquitectónica de inspiración retro suavizada por el rosa vibrante',
      'Eslabones plateados envejecidos que aportan peso visual y contraste',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-145.jpg',
    title: 'Mini bolso estructurado beige crema en piel lisa con broche dorado',
    summary:
      'Bolso trapezoidal compacto en piel lisa color crema con contorno negro fino, asa curva rígida superior, broche geométrico dorado central y correa fina regulable.',
    notes: [
      'Perfil minimalista y ligero resaltado por el filo pintado en contraste oscuro',
      'El herraje dorado aporta un punto focal nítido sobre la superficie mate',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-146.jpg',
    title: 'Bolso tote monograma marrón con bolsillo frontal con cremallera',
    summary:
      'Tote amplio en lona oscura con monograma clásico, asas largas planas en piel natural clara de bordes rojos, bolsillo exterior frontal con cremallera y candado dorado.',
    notes: [
      'Tirador de cremallera en piel natural anudada y placa frontal pespunteada',
      'Formato espacioso de hombro con perfil ligeramente acampanado',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-147.jpg',
    title: 'Mini bolso cúpula en piel charol burdeos grabada en relieve',
    summary:
      'Bolso compacto tipo cúpula en piel charolada color burdeos vino con monograma en relieve, asas cortas curvas, correa desmontable, candado y llaves doradas.',
    notes: [
      'Brillo espejo intenso que realza los relieves del grabado sobre tono granate profundo',
      'Cierre de doble cremallera dorada y portaetiqueta colgante en charol al tono',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-148.jpg',
    title: 'Bolsa de viaje monograma marrón con bandas y correa rojas',
    summary:
      'Bolsa cilíndrica de viaje en lona oscura con monograma clásico estructurada mediante tiras verticales, asas tubulares, portaetiqueta y correa ancha en piel rojo intenso.',
    notes: [
      'Combinación dinámica entre la base clásica marrón y los refuerzos rojos vibrantes',
      'Incluye bandolera regulable con hombrera ancha y abrazadera superior para las asas',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-149.jpg',
    title: 'Trío de bolsos tote bordados con mapas en rojo, negro y blanco',
    summary:
      'Familia de tres bolsos tote en lona bordada blanca con ilustraciones cartográficas negras, detalles en rojo carmesí, franjas laterales y banda tipográfica central.',
    notes: [
      'Riqueza gráfica con estética de mapa y cenefas geométricas a rayas y estrellas',
      'Tres formatos escalonados unidos por el mismo acabado bordado bicolor con toques rojos',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-150.jpg',
    title: 'Mini bolso negro acolchado con asa curva rígida y cadena dorada',
    summary:
      'Bolso compacto trapezoidal en piel negra acolchada en rombos con pequeña solapa frontal de piel lisa, broche metálico dorado, asa curva gruesa y cadena entrelazada.',
    notes: [
      'Proporción miniatura muy estructurada que combina asa de mano y cadena larga',
      'Acabado satinado oscuro que destaca el brillo cálido del herraje dorado',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-151.jpg',
    title: 'Mini bolso de solapa azul marino acolchado con monogramas multicolor',
    summary:
      'Bolso compacto de hombro en tejido azul marino acolchado en rombos estampado con emblemas entrelazados en rosa, naranja, lila y celeste, broche y cadena dorada.',
    notes: [
      'Estampado alegre de tonos pastel y cítricos que ilumina la base azul oscuro',
      'Eslabones dorados entrelazados en piel negra para llevar al hombro o cruzado',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-152.jpg',
    title: 'Bolso saco azul marino acolchado con monogramas multicolor',
    summary:
      'Mini bolso tipo saco en tejido azul marino acolchado en rombos con emblemas multicolor en rosa, naranja, lila y blanco, cierre de cordón metálico y cadena dorada.',
    notes: [
      'Silueta fruncida flexible con ajustador metálico y ojales coloridos',
      'Correa larga de cadena dorada entrelazada con tira de piel naranja cálida',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-153.jpg',
    title: 'Bolso de hombro en rafia tejida beige con cadenas doradas',
    summary:
      'Bolso rectangular de solapa en rafia trenzada beige natural con apliques de piel marrón en las esquinas, emblema vertical dorado central y cadenas gruesas doradas.',
    notes: [
      'Contraste veraniego entre la textura vegetal natural y los eslabones metálicos brillantes',
      'Hombreras planas de piel marrón oscura que completan las cadenas dobles',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-154.jpg',
    title: 'Bolso tote estructurado negro con solapas superpuestas y herrajes dorados',
    summary:
      'Bolso de mano y hombro en piel lisa negra con diseño arquitectónico de solapa asimétrica, bolsillo frontal con cierre giratorio dorado, doble asa curva y llavero de piel.',
    notes: [
      'Geometría escalonada contemporánea con correa larga desmontable para cruzar',
      'Doble broche metálico dorado y etiqueta colgante con anilla vista',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-155.jpg',
    title: 'Bolso tote a cuadros blanco y gris con asas en piel natural',
    summary:
      'Tote estructurado en lona estampada de damero blanco y gris claro con bolsillo frontal con cremallera dorada, placa central y asas largas de piel clara con borde rojo.',
    notes: [
      'Paleta fresca luminosa de aire náutico equilibrada por el filo rojo de las asas',
      'Tirador de cremallera con tiras dobles en piel natural sin tratar',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-156.jpg',
    title: 'Bolso de mano negro acolchado en espiga con candado dorado',
    summary:
      'Bolso compacto de solapa en piel negra acolchada en motivo chevron con trabilla vertical central, emblema vertical dorado, asa superior y dije colgante con candado.',
    notes: [
      'El pespunte en V estiliza el frente y destaca sobre el acabado mate de la piel',
      'Llavero de cadena fina con pequeño candado metálico dorado en el lateral',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-157.jpg',
    title: 'Mini bolso estructurado blanco marfil con asa corta y broche dorado',
    summary:
      'Bolso compacto de bordes redondeados en piel granulada blanco marfil con fuelle lateral acordeón, asa rígida de mano y cierre frontal metálico dorado.',
    notes: [
      'Silueta depurada de mano con línea curva femenina y cuerpo estructurado',
      'El broche dorado central aporta un acento luminoso sobre el cuero crema',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-158.jpg',
    title: 'Bolso saco negro acolchado de piel brillante con cadena y medalla plateada',
    summary:
      'Bolso amplio tipo saco en piel negra brillante acolchada en rombos con boca fruncida, letras frontales metálicas, doble cadena plateada y medalla circular colgante.',
    notes: [
      'Brillo flexible de efecto charol suave con pliegues naturales en la parte superior',
      'Herrajes y moneda circular grabada en acabado plateado pulido',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-159.jpg',
    title: 'Mini bolso estructurado bordado azul marino con dijes dorados',
    summary:
      'Bolso compacto cuadrado en lona bordada azul marino y blanco con motivos florales, banda blanca tipográfica central, asa rígida bordada, correa ancha y dijes dorados.',
    notes: [
      'Contraste nítido entre el bordado botánico índigo y la cenefa central blanca',
      'Incluye bandolera textil ancha a juego y letras metálicas doradas colgantes',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-160.jpg',
    title: 'Mini bolso cámara verde oliva en piel lisa con correa ancha',
    summary:
      'Bolso rectangular compacto con doble cremallera en piel color verde oliva, emblema en relieve tonal, asa superior fina y correa textil ancha al tono.',
    notes: [
      'Tono oliva sobrio con relieve geométrico integrado en el frente',
      'Combina porte de mano minimalista con bandolera tejida desmontable',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-161.jpg',
    title: 'Bolso tote bordado beige con motivos marinos y corales',
    summary:
      'Tote rectangular en lona bordada color beige arena decorada con estrellas de mar, corales rojos, conchas y caballitos de mar, asas rígidas y banda tipográfica central.',
    notes: [
      'Riqueza de ilustraciones marinas en tonos burdeos, azul marino y crema',
      'Cenefa horizontal oscura que enmarca el texto frontal con aire clásico',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-162.jpg',
    title: 'Bolso tote blanco bordado multicolor con franja azul celeste',
    summary:
      'Tote estructurado sobre lona blanca completamente bordada con flores vibrantes y escenas fantásticas en tonos rosas, verdes y azules, atravesado por una banda azul celeste.',
    notes: [
      'Contraste fresco entre el blanco luminoso y la franja azul cielo con tipografía negra',
      'Ribete perimetral negro fino que define con precisión las esquinas rígidas',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-163.jpg',
    title: 'Bolso tote floral bordado blanco con franja rosa empolvado',
    summary:
      'Tote estructurado en lona blanca bordada con flora silvestre, libélulas y abejas multicolor, banda horizontal en rosa pastel y contorno fino en hilo negro.',
    notes: [
      'Composición delicada que mezcla malvas, verdes, ocres y destellos de rosa palo',
      'Asas curvas firmes rematadas con el mismo motivo botánico bordado',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-164.jpg',
    title: 'Mini bolso cámara azul marino en piel granulada con doble cremallera',
    summary:
      'Bolso compacto de silueta rectangular en piel granulada color azul marino profundo, emblema en relieve tonal, asa superior curva y doble cremallera metálica plateada.',
    notes: [
      'Piel suave de grano natural con estructura firme y esquinas redondeadas',
      'Cremalleras paralelas plateadas que aportan brillo discreto sobre el azul oscuro',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-165.jpg',
    title: 'Bolso tote bordado blanco de motivos marinos con franja azul',
    summary:
      'Tote rectangular en lona blanca bordada con fauna y corales marinos en tonos rojos, azulados y verdes, banda horizontal en azul pizarra y contornos en negro.',
    notes: [
      'Variación luminosa sobre fondo crudo que realza el contraste de la franja azul',
      'Detalle minucioso de conchas, estrellas de mar y algas bordadas a hilo denso',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-166.jpg',
    title: 'Bolso tote bordado con mariposas multicolor y franja verde salvia',
    summary:
      'Tote estructurado en lona blanca cubierto de mariposas y flores bordadas en azules, rosas y ocres suaves, rematado con una franja central verde salvia y ribete negro.',
    notes: [
      'Paleta serena que une tonos pastel botánicos con verde salvia empolvado',
      'Asas rígidas bordadas con el mismo motivo de alas y ramas',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-167.jpg',
    title: 'Bolso tote bordado de motivos exóticos con franja crema',
    summary:
      'Tote rígido en lona blanca ilustrado con escenas de selva, aves, tigre y elefante en verdes, azules y dorados suaves, atravesado por una banda beige crema.',
    notes: [
      'Estampado narrativo de gran detalle simétrico alrededor de la cenefa central',
      'Los tonos verde bosque y turquesa resaltan sobre la base clara con ribete negro',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-168.jpg',
    title: 'Mini bolso saco beige crema en piel granulada con pochette negro',
    summary:
      'Bolso cubo compacto en piel granulada color crema con cierre frontal de cordón y triángulo metálico al tono, acompañado de un estuche auxiliar negro con cremallera dorada.',
    notes: [
      'Contrastes limpios entre el cuero marfil suave, los ojales dorados y el neceser negro',
      'Asa curva superior rígida y bandolera regulable para mayor versatilidad',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-169.jpg',
    title: 'Bolso tote negro bordado con motivos florales multicolor',
    summary:
      'Tote estructurado en lona negra densamente bordada con flores silvestres y vegetación en tonos rojos, verdes y malvas, cenefa central negra y texto blanco contrastado.',
    notes: [
      'Fondo oscuro que multiplica la luminosidad de los bordados botánicos en color',
      'Asas firmes completamente bordadas y perfil geométrico nítido',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-170.jpg',
    title: 'Bolso tote bordado blanco con franja amarillo pálido',
    summary:
      'Tote estructurado en lona blanca bordada con figuras míticas, flores y pájaros en tonos rojos, verdes y ocres, enmarcado por una banda central amarillo mantequilla.',
    notes: [
      'Acabado textil denso con motivos botánicos y figurativos de aire ornamental',
      'Franja clara en tono pastel suave delimitada por ribetes negros finos',
    ],
    aspect: 'landscape',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-171.jpg',
    title: 'Bolso de hombro negro acolchado con asa ovalada troquelada',
    summary:
      'Bolso compacto trapezoidal en piel negra acolchada en rombos con asa superior ovalada integrada, emblema dorado central y cadena larga entrelazada en cuero negro.',
    notes: [
      'Toma editorial en ángulo que destaca la geometría limpia del asa troquelada',
      'Cadena larga dorada que permite llevarlo cruzado o al hombro',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-172.jpg',
    title: 'Bolso estructurado negro en piel granulada con detalle efecto cocodrilo',
    summary:
      'Bolso de mano y hombro en piel granulada negra con borde superior y etiqueta colgante grabados en relieve cocodrilo, barra metálica dorada y placa triangular frontal.',
    notes: [
      'Combinación sutil de texturas mate y charolada en una sola silueta negra',
      'Herrajes dorados brillantes que iluminan el cuello estructurado del bolso',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-173.jpg',
    title: 'Bolso estructurado rosa empolvado en piel granulada con herrajes dorados',
    summary:
      'Bolso de mano y hombro en piel granulada rosa palo con ribete superior y etiqueta colgante con textura cocodrilo al tono, barra metálica dorada y placa triangular frontal.',
    notes: [
      'Tono rosa empolvado sereno realzado por los reflejos cálidos del herraje dorado',
      'Correa desmontable de piel al tono y porte firme trapezoidal',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-174.jpg',
    title: 'Mini bolso estructurado negro en piel granulada con monograma blanco',
    summary:
      'Bolso de mano compacto en piel granulada negra con grandes flores e iniciales impresas en blanco crema, cierre frontal metálico dorado, asa curva y correa ancha negra.',
    notes: [
      'Gráfico contraste bicolor suavizado por el brillo cálido del broche central',
      'Incluye llavero campana en piel negra y bandolera ancha desmontable',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-175.jpg',
    title: 'Mini bolso marrón monograma con cadena dorada y asas oscuras',
    summary:
      'Bolso rectangular compacto en lona monograma marrón con laterales en tono caramelo, asas cortas curvas, correa negra de hombro y cadena gruesa dorada decorativa.',
    notes: [
      'Mezcla de lona clásica en dos matices tierra con eslabones dorados entrelazados',
      'Silueta tipo baúl estructurada de porte ligero para día y noche',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
  {
    file: 'bolso-176.jpg',
    title: 'Bolso rectangular negro y gris monograma con correa ancha textil',
    summary:
      'Bolso bandolera estructurado en lona gris antracita con monograma tonal, refuerzos verticales y esquinas en piel negra, portaetiqueta colgante y correa textil ancha.',
    notes: [
      'Estética urbana monocromática en grises oscuros y herrajes metálicos ahumados',
      'Forma geométrica compacta con doble cremallera superior y bandolera regulable',
    ],
    aspect: 'portrait',
    objectPosition: '50% 50%',
  },
];

export const EXTRA_BAG_ITEMS: LookbookItem[] = BAG_SPECS.map((spec, idx) => ({
  id: `bolsos-${String(idx + 1).padStart(3, '0')}-${spec.file.replace('.jpg', '')}`,
  lookNumber: String(idx + 368),
  title: spec.title,
  category: 'bolsos',
  categoryLabel: 'Bolsos',
  summary: spec.summary,
  notes: spec.notes,
  lighting: 'Archivo de bolsos · Los Patrones',
  src: `./assets/aistudio/${spec.file}`,
  alt: `${spec.title} — ${spec.summary}`,
  objectPosition: spec.objectPosition ?? '50% 50%',
  aspect: spec.aspect,
}));

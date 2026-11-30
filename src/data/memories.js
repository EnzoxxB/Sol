
const memories = [
  
  {
    id: 'origin-001',
    chapterId: 'beginning',
    date: '2026-10-10',
    type: 'letter',

    title: 'Cuando todavía no lo sabíamos',
    subtitle: 'El comienzo de nuestra historia',

    description: 'Una pequeña coincidencia en Roblox que terminó convirtiéndose en el comienzo de algo maravilloso.',

    content: `El 10 de octubre de 2026 nuestros caminos se cruzaron por primera vez, en un pequeño mundo de Roblox llamado "Roba un huevo".

    Vos recién estabas comenzando tu aventura en el juego y yo, sin ningún motivo en particular, decidí ayudarte a crecer. No había planes, expectativas ni ninguna intención detrás de aquel gesto. Simplemente vi a alguien que estaba empezando y me nació ayudarla.

    Nunca imaginé que aquella pequeña decisión terminaría significando tanto para mí.

    Poco a poco comenzamos a compartir momentos, conversaciones y risas. Desde el primer día todo fluyó de una manera especial. No hubo que forzar nada, simplemente disfrutábamos de estar ahí, descubriéndonos poco a poco.

    En aquel momento no guardamos fotografías ni capturas. Tampoco imaginábamos que algún día querríamos volver a recordar cada pequeño detalle de aquel encuentro.

    Pero ahora, mirando hacia atrás, entiendo que no necesitábamos conservar pruebas de aquel comienzo para saber lo importante que fue.

    Quién diría que ayudar a alguien en un juego terminaría siendo una de las mejores decisiones de mi vida.

    Porque este universo no nació cuando decidí construirlo. Nació mucho antes, aquel 10 de octubre, cuando dos personas coincidieron sin saber que terminarían encontrando algo tan especial entre ellas.

    Y si pudiera volver a ese día, volvería a hacer exactamente lo mismo. Volvería a acercarme, volvería a ayudarte y volvería a elegir aquel pequeño encuentro que, sin que lo supiéramos, estaba dando comienzo a nuestra historia.`,

    image: '/images/recuerdos/nuestro-primer-encuentro.png',

    song: 'M.A.I - Milo J',
    url: 'https://open.spotify.com/intl-es/track/35fVcEP5pRrxaIICY3DcPe',
    embedUrl: 'https://open.spotify.com/track/35ttE4t8lQZA2vuCYDg4G7',

    location: 'Roba un huevo - Roblox',

    surprise: 'Qué mágico es haber coincidido contigo. Y qué afortunado me siento de haber tomado aquella pequeña decisión que terminó cambiando tantas cosas. Si pudiera volver a empezar, volvería a encontrarte. 💜',

    unlockable: false,
    requiredMemoryIds: []
  },
  {
    id: 'song-001',
    chapterId: 'universe',
    date: '2026-11-05',
    type: 'song',

    title: 'Nuestra canción',
    subtitle: 'Una melodía especial para nosotros',
    description: 'La canción que elegimos como nuestra aquel día tan especial, para ti, Mi Persona Favorita 💜.',

    song: 'Mi Persona Favorita - Rio Roma',
    url: 'https://open.spotify.com/intl-es/track/70fVcEP5pRrxaIICY3DcPe?si=ca5a030603da4b89',
    embedUrl: 'https://open.spotify.com/track/70fVcEP5pRrxaIICY3DcPe',

    image: ''
  },
  {
    id: 'distance-002',
    chapterId: 'distance',
    date: '2026-11-26',
    type: 'image',

    title: 'Un mismo corazón',
    subtitle: 'A miles de kilómetros, pero juntos',

    description: 'Dos manos, dos lugares diferentes y una misma forma de decirnos que estamos cerca.',

    content: '',

    image: '/images/recuerdos/solmano.jpeg',

    song: '',
    url: '',
    embedUrl: '',

    location: '',
    surprise: 'Quizá nuestros cuerpos todavía no puedan encontrarse, pero incluso desde tan lejos encontramos la manera de formar un mismo corazón. 💜',

    unlockable: false,
    requiredMemoryIds: []
  },
  {
    id: 'future-001',
    chapterId: 'future',
    date: '',
    type: 'image',

    title: 'Emma Luna',
    subtitle: 'Un pequeño sueño compartido',

    description: `Emma Luna, nuestra pequeña soñada. Un nombre que nació de imaginar juntos un futuro y que poco a poco se convirtió en una ilusión que nos gusta guardar en el corazón.

A veces nos ponemos a pensar cómo sería, qué rasgos tendría, si heredaría tu sonrisa o alguna de mis ocurrencias, qué cosas le gustarían y cuántas aventuras podríamos compartir con ella.

Es bonito detenernos a imaginar esos pequeños detalles, pensar en cómo sería verla descubrir el mundo y en todas las historias que podríamos contarle algún día.

Todavía no sabemos qué caminos nos esperan ni qué forma tomará nuestro futuro, pero hay algo especial en poder imaginarlo contigo. Porque, entre tantas cosas que soñamos, Emma Luna representa uno de esos pedacitos de futuro que nos hacen sonreír.

Y quién sabe… quizás algún día podamos recordar estas conversaciones y sonreír al pensar en aquella pequeña que, mucho antes de existir, ya tenía un lugar en nuestros sueños. 💜`,

    image: '/images/recuerdos/emma-luna.jpeg',

    content: '',

    song: '',
    url: '',
    embedUrl: '',

    location: '',
    surprise: 'Quizá algún día podamos mirar atrás y recordar que todo comenzó con un sueño que nos atrevimos a imaginar juntos. 💜',

    unlockable: false,
    requiredMemoryIds: []
  },
  {
    id: 'memories-001',
    chapterId: 'memories',
    date: '',
    type: 'image',

    title: 'Nuestra primera serie',
    subtitle: 'One More Time',

    description: 'Nuestra primera serie compartida. Una de esas pequeñas experiencias que hicieron que incluso ver una historia juntos se convirtiera en un recuerdo especial lleno de emociones.',

    content: '',
    image: '/images/recuerdos/one-more-time.jpg',

    song: 'One More Time - One More Time',
    audio: '/audio/one-more-time.mp3', 

    location: '',
    surprise: 'Qué bonito es descubrir historias contigo y convertirlas en parte de la nuestra. 💜',

    unlockable: false,
    requiredMemoryIds: []
  },
  {
    id: 'memories-002',
    chapterId: 'memories',
    date: '2026-11-02',
    type: 'image',

    title: 'Dos artistas, un mismo momento',
    subtitle: 'Nuestro pequeño día de Stitch',

    description: 'El día en que cada uno dibujó su propio Stitch. Dos dibujos diferentes, creados desde lugares distintos, pero compartiendo exactamente el mismo momento.',

    content: '',

    image: '/images/recuerdos/dia-stitch.jpg',

    song: '',
    url: '',
    embedUrl: '',

    location: '',
    surprise: 'Me encanta que podamos convertir algo tan sencillo en un recuerdo tan nuestro. No necesitamos estar en el mismo lugar para crear cosas juntos. 💜',

    unlockable: false,
    requiredMemoryIds: []
  },
  {
    id: 'memories-003',
    chapterId: 'memories',
    date: '2026-11-07',
    type: 'image',

    title: 'Nuestra primera película',
    subtitle: 'Kimi no Na wa',

    description: 'El 7 de noviembre compartimos nuestra primera película. Una historia que vivimos al mismo tiempo, cada uno desde su propio mundo, pero acompañándonos como si estuviéramos juntos. Una película que nos hizo sentir representados en muchos aspectos... ese lazo rojo que nos une, rompiendo la distancia y conectándonos a pesar de todo. Una historia que nos hizo soñar con un futuro en el que podamos compartirlo todo.',

    content: '',
    image: '/images/recuerdos/kimi-no-na-wa.jfif',

    song: 'Sparkle - RADWIMPS',
    url: 'https://open.spotify.com/intl-es/track/1HNvADmPBGAExeyIHkcJtd?si=a442562ec96f49c0',
    embedUrl: 'https://open.spotify.com/track/1HNvADmPBGAExeyIHkcJtd',

    location: '',
    surprise: 'Nuestra primera película juntos. Quizá algún día podamos volver a verla, pero esta vez sentados uno al lado del otro. 💜',

    unlockable: false,
    requiredMemoryIds: []
  },
  {
    id: 'beginning-001',
    chapterId: 'beginning',
    date: '2026-10-25',
    type: 'image',

    title: 'Nuestras primeras llamadas',
    subtitle: 'Siempre encontrando un momento para nosotros',

    description: 'Aquel 26 de octubre, por primera vez hicimos una videollamada. Desde entonces, cada día, a pesar de la distancia, encontramos un momento para vernos y compartir nuestras vidas, aunque sea a través de una pantalla. Un pequeño detalle que nos hizo sentir más cerca y que se convirtió en un recuerdo muy especial.',

    content: '',
    image: '/images/recuerdos/llamadas.jpeg',

    location: '',
    surprise: 'Qué bonito es pensar que, entre tantas llamadas, fuimos construyendo algo que hoy significa tanto para nosotros. 💜',

    unlockable: false,
    requiredMemoryIds: []
  },
  {
    id: 'origin-003',
    chapterId: 'beginning',
    date: '2026-10-28',
    type: 'image',

    title: 'Un día entre risas y videollamadas',
    subtitle: 'Un poquito de tu día, un poquito del mío',

    description: 'El 28 de octubre compartimos un día lleno de pequeños momentos. Entre videollamadas, rutinas de skincare, risas y momentos de tu jornada escolar, comenzamos a compartir esas pequeñas partes de nuestra vida cotidiana.',

    content: `El 28 de octubre compartimos un día lleno de pequeños momentos.

  Hablamos por videollamada durante el día y también volvimos a encontrarnos por la noche.

  Me mostraste parte de tu rutina de skincare, incluyendo esos momentos divertidos con tus mascarillas y tus ocurrencias. También pude acompañarte un poquito en tu día mientras estabas en la escuela.

  Fueron conversaciones sencillas, risas espontáneas y momentos cotidianos que quizás en ese instante parecían insignificantes, pero que hoy me encanta recordar.

  Me gusta pensar que, sin darnos cuenta, estábamos empezando a formar parte de la rutina del otro. Ya no se trataba solamente de encontrar tiempo para jugar o conversar, sino de compartir esas pequeñas partes de nuestra vida que normalmente no mostramos a cualquiera.

  Y aunque estábamos lejos, aquel día pudimos acompañarnos desde la mañana hasta la noche. 💜`,

    image: '/images/recuerdos/28-octubre-videollamadas.jpeg',

    song: '',
    audio: '',

    location: '',
    surprise: 'No necesitábamos hacer nada extraordinario. Me bastaba con compartir un pedacito de tu día para sentirme más cerca de vos. 💜',

    unlockable: false,
    requiredMemoryIds: []
  },
  {
    id: 'distance-002',
    chapterId: 'distance',
    date: '2026-11-13',
    type: 'letter',

    title: 'Un detalle para hacerte sonreír',
    subtitle: 'Aunque esté lejos, quiero acompañarte',

    description: 'Una carta, una flor y unos chocolates. Un pequeño regalo preparado con mucho cariño para acompañarte en un día especial, incluso estando lejos.',

    content: `El 13 de noviembre fue un día especial. Sabía que se acercaba una fecha que podía resultar un poquito difícil para vos: el cumpleaños de tu mamá, un día en el que no podrías estar junto a ella.

  Quería encontrar alguna manera de acompañarte, aunque fuera desde la distancia, y hacerte sentir que no estabas sola.

  Por eso preparé una pequeña sorpresa con ayuda de Tabi. Quise regalarte algo simple que pudieras recordar y que te guste, pero también quería darte algo que tuviera un poquito más de mí: una carta escrita especialmente para ti.

  En ella quise recordarte que siempre puedes contar conmigo, tanto en los días felices como en aquellos en los que las cosas se sienten un poquito más difíciles.

  Y aunque no podía estar físicamente a tu lado para entregarte aquel pequeño regalo, me hizo muy feliz poder formar parte de tu día de alguna manera.

  Quizás para otros haya sido simplemente una flor, unos chocolates de pistacho y una carta. Pero para mí significaba mucho más: era una forma de decirte que, incluso desde lejos, quiero estar presente en tu vida, acompañarte y encontrar pequeñas maneras de hacerte sonreír.

  Ojalá algún día pueda darte flores en persona, sin pantallas de por medio, y acompañarte en esos días especiales estando realmente a tu lado.

  Hasta entonces, quiero seguir encontrando maneras de hacerte sentir querida, incluso a un mundo de distancia. 💜`,

    image: '/images/recuerdos/regalo-13-noviembre.jfif',

    song: '',
    audio: '',

    location: '',
    surprise: 'La distancia no me impide querer estar presente en tus días importantes. Y si puedo regalarte una sonrisa, aunque sea pequeñita, ya habrá valido la pena. Te amo. 💜',

    unlockable: false,
    requiredMemoryIds: []
  },
  {
    id: 'universe-002',
    chapterId: 'universe',
    date: '2026-11-04',
    type: 'letter',

    title: 'Las dos palabras que lo cambiaron todo',
    subtitle: 'El día en que nos dijimos te amo',

    description: 'El 4 de noviembre dejamos de guardar esas palabras y nos animamos a decirlas por primera vez. Una confesión que marcó un momento inolvidable de nuestra historia.',

    content: `A veces la vida nos sorprende, nos bendice, y yo me siento así contigo.

  El 4 de noviembre fue un día muy especial para nosotros. Era el momento de confesarte algo que llevaba dentro y que ya no podía seguir ocultando.

  Desde que llegaste a mi vida me siento una persona nueva, con más ganas de vivir. Has hecho mis días más bonitos y todavía no logro entender cómo algo tan sencillo como recibir un "buen día" tuyo puede acelerar tanto mi corazón.

  Gracias por todo lo que compartimos, por cada momento y por hacerme sentir que juntos formamos un gran equipo. Sé que podemos lograr muchas cosas y construir algo hermoso.

  Así que, sin más, quise decirte desde lo más hondo de mi ser esas tres palabras que significan tanto:

  Te amo.

  Y quiero seguir compartiendo mi vida contigo. Si ahora es tan hermoso lo que estamos viviendo, estoy seguro de que nuestro futuro será mágico.

  Gracias por llegar a mi vida, por compartir tus días conmigo y por convertirte en alguien tan especial.

  Te amo, mi Sol. 💜`,

    image: '/images/recuerdos/nuestro-primer-te-amo.png',

    song: '',
    audio: '',

    location: '',
    surprise: 'Aquella vez te dije que te amaba por primera vez. Hoy, cada vez que vuelvo a esas palabras, siento que siguen representando lo mismo: quiero seguir eligiéndote y construyendo nuestro futuro juntos. 💜',

    unlockable: false,
    requiredMemoryIds: []
  },
  {
    id: 'universe-003',
    chapterId: 'universe',
    date: '2026-11-15',
    type: 'song',

    title: 'Una canción para ti',
    subtitle: 'A un Mundo de Ti — Un pedacito de mí hecho música',

    description: 'El día en que te mostré una canción que había creado especialmente para vos, intentando transformar en música todo aquello que a veces las palabras no alcanzan a expresar.',

    content: `El 15 de noviembre compartí contigo algo que había estado creando con mucho cariño: una canción llamada "A un Mundo de Ti".

  No era una canción cualquiera. Era una manera de poner en música un pedacito de todo lo que significás para mí, de expresar esos sentimientos que nacen incluso cuando nos separan tantos kilómetros.

  Quería que pudieras escucharla y encontrar en ella un poquito de nuestra historia, de lo que vivimos, de lo que sentimos y de todo aquello que todavía soñamos compartir.

  A veces las palabras parecen quedarse cortas para expresar lo que llevamos dentro. Por eso decidí buscar otra manera de hacerlo: escribir, imaginar melodías y convertir todo eso en una canción que pudiera regalarte.

  Ese día no solamente te mostré una composición. Te compartí algo muy mío, algo que había nacido pensando en vos.

  Y quizás eso sea lo más bonito de esta canción: que, aunque la haya creado yo, una parte de su significado siempre va a pertenecerte.

  Porque hay sentimientos que no necesitan estar cerca para hacerse escuchar. Y esta canción es mi manera de decirte que, incluso a un mundo de distancia, siempre encuentro un camino hacia vos. 💜`,

    image: '',
    song: 'A un Mundo de Ti - ARIMETAL',
    url: 'https://open.spotify.com/intl-es/track/3uAsXc3Sm8CeWEuL66GO2r?si=31fd800b2a8e4f67',
    embedUrl: 'https://open.spotify.com/track/3uAsXc3Sm8CeWEuL66GO2r',

    location: '',
    surprise: 'Esta canción nació pensando en vos. Y cada vez que la escuches, quiero que recuerdes que hay un pedacito de mi corazón escondido en ella. Te amo. 💜',

    unlockable: false,
    requiredMemoryIds: []
  },
  {
    id: 'distance-003',
    chapterId: 'distance',
    date: '',
    type: 'image',

    title: 'Hasta que el sueño nos vence',
    subtitle: 'Incluso a la distancia, me gusta terminar el día con vos',

    description: 'Esas conversaciones que se extienden sin darnos cuenta, hasta que el cansancio nos alcanza y terminamos quedándonos dormidos mientras seguimos acompañándonos.',

    content: `Hay noches en las que comenzamos hablando de cualquier cosa y, sin darnos cuenta, las horas pasan.

  Nos contamos cómo estuvo nuestro día, compartimos pensamientos, risas y pequeñas historias. A veces estamos tan cansados que apenas podemos mantener los ojos abiertos, pero seguimos ahí, disfrutando de la compañía del otro.

  Y entonces sucede: el sueño termina ganándonos mientras todavía estamos hablando. Amo que incluso después de un día agotador, encontramos un ratito para nosotros.

  Me gusta pensar que algún día podremos terminar esas conversaciones de otra manera: estando juntos, sin pantallas de por medio, compartiendo el mismo espacio.

  Hasta entonces, seguiré disfrutando de esas pequeñas noches en las que, aunque estemos lejos, podemos acompañarnos hasta que el sueño nos venza. 💜`,

    image: '/images/recuerdos/dormidos.jpeg',

    song: '',
    audio: '',

    location: '',
    surprise: 'Algún día quiero que el cansancio nos encuentre juntos, sin pantallas de por medio. Hasta entonces, me encanta poder terminar mis días compartiendo un ratito con vos. 💜',

    unlockable: false,
    requiredMemoryIds: []
  },
  {
    id: 'memories-playlist-001',
    chapterId: 'memories',
    date: '',
    type: 'playlist',

    title: 'Nuestra banda sonora',
    subtitle: 'SE — Una playlist para los dos',

    description: 'Canciones que fuimos eligiendo para compartir una parte de nosotros y que terminaron convirtiéndose en nuestra pequeña banda sonora.',

    content: `Hay canciones que nos hacen pensar en el otro, que nos recuerdan momentos o que simplemente nos hacen sentir algo especial.

  Esta playlist es un pequeño pedacito de nosotros. Un lugar donde se encuentran nuestros gustos, nuestras emociones y todas esas canciones que queremos compartir.

  Porque, de alguna manera, también estamos construyendo nuestra propia banda sonora. 💜`,

    image: '/images/recuerdos/playlist-se.png',

    spotifyPlaylistUrl: 'https://open.spotify.com/playlist/1qhSoGqyfQqR6dj3FGCbm4',

    spotifyEmbedUrl: 'https://open.spotify.com/embed/playlist/1qhSoGqyfQqR6dj3FGCbm4',

    surprise: 'Ojalá algún día podamos escuchar todas estas canciones juntos, estando uno al lado del otro. 💜',

    unlockable: false,
    requiredMemoryIds: []
  },
  {
    id: 'universe-003',
    chapterId: 'universe',
    date: '2026-11-20',
    type: 'letter',

    title: 'Dos almas, una historia',
    subtitle: 'Dos perspectivas, dos corazones y un mismo deseo',

    description: 'Nuestro primer mes desde que decidimos acercarnos un poquito más. Dos cartas, escritas por separado, que terminaron contando una misma historia.',

    image: '/images/recuerdos/primer-mes.png',
    song: 'Perfect - Ed Sheeran',
    url: 'https://open.spotify.com/intl-es/track/0tgVpDi06FyKpA1z0VMD4v?si=aaedcfd106ee4612',
    embedUrl: 'https://open.spotify.com/track/0tgVpDi06FyKpA1z0VMD4v',

    letters: [
      {
        author: 'Sol ☀️',
        title: 'Con todo mi cariño, tu Sol',
        content: `Mi Enzo hermoso, Hoy se cumple un mes desde que comenzamos a hablar por WhatsApp. Y aunque nuestra historia había empezado antes, entre conversaciones por Roblox, siento que aquel 20 de octubre fue el comienzo de algo todavía más especial entre nosotros.

Me causa mucha ternura pensar en cómo comenzó todo. Quién diría que detrás de una pantalla, entre conversaciones y momentos compartidos, iba a encontrar a alguien que hoy significa tanto para mí.

Este mes ha sido maravilloso, mi amor. Me has hecho sentir tantas cosas bonitas que a veces ni siquiera sé cómo explicarlas.

Durante noviembre te has dedicado a sorprenderme día tras día, a inventar actividades para nosotros, a buscar maneras de conocernos más, de reírnos, de compartir y de seguir construyendo esta conexión tan linda que tenemos.

Y ¿sabes qué es lo que más me emociona? Que no tienes la obligación de hacer nada de eso, pero aun así lo haces. Porque te nace, porque quieres verme feliz y porque también quieres que esto que estamos construyendo sea especial.

Me encanta tu manera de quererme, tu dedicación, tus ocurrencias y esa capacidad que tienes de hacer que algo tan sencillo termine convirtiéndose en un recuerdo precioso.

Me has hecho sentir querida, valorada, escuchada y, sobre todo, importante en tu vida.

También me has permitido conocerte de una manera muy bonita. Hemos compartido risas, conversaciones profundas, momentos románticos, nuestras locuras y hasta esas pequeñas tonterías que solamente nosotros entendemos.

Y me encanta poder ser yo contigo, sin tener que aparentar nada. Poder ser intensa, regalona, juguetona, sensible y romántica. Me gusta que conozcas todas esas versiones de mí y que sigas queriendo descubrir más.

Hay momentos en los que me quedo pensando en lo increíble que es sentir tanto cariño por alguien que todavía no he podido abrazar. Porque sí, mi amor, tengo unas ganas enormes de tenerte cerquita, mirarte a los ojos y poder demostrarte con abrazos y besitos todo lo que hoy intento expresarte con palabras.

Pero mientras llega ese momento, estoy disfrutando muchísimo de nosotros, de nuestras llamadas, nuestros juegos, nuestras conversaciones y de todo lo que hemos ido creando juntos.

Este mes me he sentido feliz, ilusionada, emocionada, enamorada y también agradecida. Agradecida de haberte encontrado, de que nuestras conversaciones no se quedaran solamente en Roblox y de que aquel 20 de octubre nos diera la oportunidad de acercarnos todavía más.

Y quiero que sepas algo, bebé: no necesito que todos nuestros días sean extraordinarios. También quiero los días simples contigo. Esos en los que no tengamos nada preparado, en los que solamente conversemos, nos riamos o nos acompañemos haciendo cualquier cosita.

Porque más allá de todas las actividades maravillosas que has organizado, lo que más me gusta de este mes has sido tú.

Me emociona imaginar el día en que por fin podamos abrazarnos y recordar que todo comenzó con dos personas conversando por Roblox, sin imaginar hasta dónde podían llegar sus sentimientos.

Hoy no celebramos un mes desde que nos conocimos, sino un mes desde que dimos un pasito más en nuestra historia. Y qué bonito ha sido ese pasito, mi amor.

Si pudiera regresar al 20 de octubre, volvería a darte mi WhatsApp, volvería a conversar contigo y volvería a elegir vivir cada uno de estos momentos.

Gracias por este primer mes tan especial, mi Enzo. Gracias por hacerme sonreír tanto y por regalarme una historia que quiero seguir escribiendo contigo.

Te amo muchísimo, mi amor. 💜

Con todo mi cariño, tu Sol. ☀️

P. D.: Y pensar que todo comenzó jugando Roblox… quién diría que mi persona favorita terminaría apareciendo ahí. ❤️`
      },
      {
        author: 'Enzo 💜',
        title: 'Dos almas, una historia',
        content: `20 de noviembre — Nuestro primer mes

Quién diría que una simple partida de Roblox terminaría convirtiéndose en el comienzo de una historia tan bonita.

Todo comenzó casi sin que nos diéramos cuenta. Dos personas detrás de una pantalla, compartiendo conversaciones, momentos y pequeñas ocurrencias, sin imaginar que poco a poco empezarían a ocupar un lugar tan importante en la vida del otro.

Quizás nuestra historia había comenzado mucho antes de aquel 20 de octubre. Quizás nuestras almas ya se conocían de alguna manera, unidas a través del tiempo, esperando la oportunidad de volver a encontrarse. O quizás simplemente tuvimos la suerte de coincidir en el momento indicado. Sea cual sea la respuesta, hay algo en lo que ambos estamos de acuerdo: conocernos ha sido una de las cosas más bonitas que nos ha pasado.

Entre conversaciones por Roblox, risas y momentos compartidos, llegó aquel 20 de octubre. Un día que parecía uno más, pero que terminaría marcando un antes y un después en nuestra historia. Decidimos dar un pasito más, intercambiar nuestros WhatsApp y acercarnos un poquito más a nuestras vidas.

Y qué bonito fue aquel pasito.

Desde entonces comenzamos a descubrir algo que nos sorprende incluso hoy: la manera tan natural en la que conectamos. Las coincidencias, las conversaciones que parecen no terminar nunca, las risas, nuestras locuras y esa sensación de conocernos desde siempre, aunque todavía nos quede tanto por descubrir.

Nos encontramos con alguien con quien podemos ser nosotros mismos. Sin aparentar, sin esconder nuestras personalidades. Podemos ser intensos, sensibles, juguetones, románticos, hacer tonterías y compartir hasta las cosas más pequeñas. Y, de alguna manera, todo encuentra su lugar cuando estamos juntos.

Este primer mes estuvo lleno de emociones. Hubo momentos románticos, conversaciones profundas, juegos, películas, canciones y recuerdos que ya forman parte de nosotros. Aprendimos a conocernos un poquito más cada día y descubrimos que incluso la distancia no puede impedirnos compartir momentos especiales.

Durante noviembre, quisimos convertir cada día en una pequeña oportunidad para sorprendernos. Entre actividades, cartas, dibujos, canciones y ocurrencias, fuimos construyendo algo que no depende de grandes acontecimientos, sino de las ganas que tenemos de compartir nuestra vida.

Porque, aunque una de las partes disfrute preparando sorpresas y buscando nuevas maneras de hacer sonreír al otro, la otra encuentra en esos pequeños gestos una muestra de cariño, dedicación y amor. Y detrás de cada actividad hay algo mucho más importante: dos personas que quieren conocerse, cuidarse y hacer feliz a alguien que se ha vuelto especial.

Pero si algo hemos descubierto durante este tiempo es que no necesitamos que todos nuestros días sean extraordinarios.

También queremos los días sencillos. Esas llamadas en las que simplemente conversamos, nos reímos o nos acompañamos mientras hacemos cualquier cosa. Porque, al final, lo más bonito no es lo que hacemos, sino con quién lo compartimos.

Y aunque todavía nos separen kilómetros, hay algo que ya tenemos muy cerca: el cariño que sentimos, las ganas de estar juntos y la ilusión de todo lo que nos espera.

A veces nos sorprende pensar que podemos sentir tanto por alguien a quien todavía no hemos podido abrazar. Que podemos extrañar unos brazos que aún no nos han rodeado, imaginar una mirada que todavía no hemos tenido frente a frente y soñar con momentos que aún no hemos vivido.

Pero sabemos que ese día llegará.

Llegará el momento de encontrarnos, mirarnos a los ojos, abrazarnos sin tener que despedirnos a través de una pantalla y demostrar con besos y abrazos todo aquello que hoy intentamos expresar con palabras.

Quizás entonces recordemos con una sonrisa que todo comenzó con dos personas jugando Roblox, que después llegaron las conversaciones por WhatsApp y que, sin buscarlo, terminamos encontrando a alguien con quien queremos compartir muchísimo más que un simple momento.

Y si pudiéramos regresar a aquel 20 de octubre, volveríamos a elegirlo. Volveríamos a iniciar aquella conversación, a compartir nuestros números y a descubrir todo lo que estaba esperando por nosotros.

Porque hoy no celebramos simplemente un mes desde que comenzamos a hablar por WhatsApp. Celebramos un mes desde que decidimos acercarnos un poquito más, desde que nuestra historia tomó un nuevo rumbo y desde que empezamos a construir algo que ambos queremos seguir escribiendo.

No sabemos exactamente qué nos espera. Todavía hay lugares por conocer, abrazos pendientes, aventuras por vivir, canciones por dedicar y muchísimos recuerdos que todavía no existen.

Pero sí sabemos algo: queremos descubrirlos juntos.

Quizás nuestras almas se hayan encontrado después de mucho tiempo, quizás el universo haya tenido algo que ver o quizás simplemente haya sido una hermosa casualidad. No necesitamos conocer la respuesta.

Nos basta con saber que, entre tantas personas, coincidimos nosotros.

Y que, desde entonces, el Sol brilla un poquito diferente.

Esta es nuestra historia. Dos perspectivas, dos corazones y un mismo deseo: seguir eligiéndonos mientras escribimos todo lo que todavía nos queda por vivir.

Y esto, mi amor, recién comienza.

Con todo nuestro amor.
Enzo & Sol 💜☀️`
      }
    ],

    surprise: 'Si algo me hace feliz de estas cartas, es saber que los dos sentimos que estamos construyendo algo hermoso. Dos personas, dos maneras de expresar lo que sienten y una misma ilusión por todo lo que viene. Te amo, mi Sol. 💜',

    unlockable: false,
    requiredMemoryIds: []
  }




]

export default memories

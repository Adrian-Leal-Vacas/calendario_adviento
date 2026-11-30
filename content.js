/* ==========================================================
   CALENDARIO DE ADVIENTO · CONTENIDO PERSONALIZABLE

   Edita este array para personalizar los 25 regalos.
   Tipos disponibles: "foto", "audio", "cancion" y "vale".

   RUTAS MULTIMEDIA:
   - Foto:    assets/fotos/dia-01.jpg
   - Audio:   assets/audios/dia-02.mp3
   - Canción: enlace de Spotify/YouTube o archivo local.

   Deja la ruta vacía ("") mientras no tengas el archivo.
   ========================================================== */

window.ADVENT_CONTENT = [
  {
    day: 1,
    type: "foto",
    title: "Un recuerdo para guardar",
    description: "Hay momentos que merecen quedarse para siempre.",
    image: "assets/fotos/dia-01.jpg",
    alt: "Fotografía especial del día 1",
    caption: "Un instante que quiero volver a vivir contigo."
  },
  {
    day: 2,
    type: "audio",
    title: "Una voz para ti",
    description: "Pulsa reproducir y escucha esta pequeña nota de voz.",
    audioSrc: "assets/audios/dia-02.mp3",
    audioLabel: "Una nota de voz hecha especialmente para ti."
  },
  {
    day: 3,
    type: "cancion",
    title: "La banda sonora de nosotros",
    description: "Todas las canciones guardan algo. Esta me recuerda a ti por…",
    songUrl: "https://open.spotify.com/intl-es/track/0tgVpDi06FyKpA1z0VMD4v?si=7352cbd9ee454674",
    audioSrc: "",
    songReason: "Elegí esta canción porque habla de una historia de amor preciosa e irrompible, y siento que eso es exactamente lo que estamos construyendo juntos."
  },
  {
    day: 4,
    type: "vale",
    title: "Un ratito solo para ti",
    description: "Canjeable cuando quieras. Sin prisas y con todo mi cariño.",
    voucherTitle: "Vale por un masaje de pies",
    voucherDetails: "Tú eliges el momento; yo me encargo del resto.",
    voucherCode: "AMOR-04",
    validity: "Canjeable en cualquier momento"
  },
  {
    day: 5,
    type: "foto",
    title: "Un momento especial",
    description: "Una pequeña colección de recuerdos que me encanta compartir contigo.",
    image: "assets/fotos/dia-05.jpg",
    alt: "Fotografía de un momento especial",
    caption: "De esos días que se quedan en la memoria."
  },
  {
    day: 6,
    type: "audio",
    title: "Tengo algo que decirte",
    description: "A veces es más bonito escucharlo directamente.",
    audioSrc: "assets/audios/dia-06.mp3",
    audioLabel: "Escucha el mensaje que he preparado para ti."
  },
  {
    day: 7,
    type: "cancion",
    title: "Una canción para nosotros",
    description: "Puede que al escucharla te acuerdes de este pequeño regalo.",
    songUrl: "https://open.spotify.com/intl-es/track/5R0ww4BVThRuzRbQBGos19?si=9144b8aac0a64d7c",
    audioSrc: "",
    songReason: "Elegí esta canción porque habla de construir un futuro juntos y de cuidarnos en las buenas y en las malas, tal y como hacemos nosotros."
  },
  {
    day: 8,
    type: "vale",
    title: "Una cita pendiente",
    description: "Este vale es una invitación a dedicar tiempo a lo que más importa.",
    voucherTitle: "Vale por una cena juntos",
    voucherDetails: "Elegimos el sitio entre los dos y disfrutamos sin mirar el reloj o cena casera por mí.",
    voucherCode: "CITA-08",
    validity: "A canjear en la fecha que acordemos"
  },
  {
    day: 9,
    type: "foto",
    title: "Sonríe, que te quiero",
    description: "Guarda esta imagen como otro pedacito de nuestra historia.",
    image: "assets/fotos/dia-09.jpg",
    alt: "Fotografía para recordar",
    caption: "Otro recuerdo que me hace sonreír."
  },
  {
    day: 10,
    type: "audio",
    title: "Un mensaje en mitad del día",
    description: "Un pequeño audio para recordarte lo especial que eres.",
    audioSrc: "assets/audios/dia-10.mp3",
    audioLabel: "Mensaje de voz del día 10."
  },
  {
    day: 11,
    type: "cancion",
    title: "Dale al play",
    description: "Hoy el regalo viene acompañado de música.",
    songUrl: "https://open.spotify.com/intl-es/track/3U4isOIWM3VvDubwSI3y7a?si=0b90931109d0489e",
    audioSrc: "",
    songReason: "Elegí esta canción porque habla de querer a la otra persona por completo, tanto en sus virtudes como en sus manías. Eso es exactamente lo que hemos conseguido, y eso que es difícil porque tengo muchas manías e imperfecciones, pero ambos hemos construido algo increíble y maravilloso."
  },
  {
    day: 12,
    type: "vale",
    title: "Hoy te toca elegir",
    description: "Un plan pensado para disfrutar juntos.",
    voucherTitle: "Vale por una tarde a tu gusto",
    voucherDetails: "Tú eliges el plan y yo pongo las ganas de compartirlo.",
    voucherCode: "PLAN-12",
    validity: "Sin fecha de caducidad"
  },
  {
    day: 13,
    type: "foto",
    title: "Nuestro pequeño mundo",
    description: "Una imagen, mil cosas que significan mucho para mí.",
    image: "assets/fotos/dia-13.jpg",
    alt: "Fotografía de nuestro pequeño mundo",
    caption: "Gracias por formar parte de mis días."
  },
  {
    day: 14,
    type: "audio",
    title: "Un susurro navideño",
    description: "Dale al play y disfruta de este detalle.",
    audioSrc: "assets/audios/dia-14.mp3",
    audioLabel: "Audio especial del día 14."
  },
  {
    day: 15,
    type: "cancion",
    title: "La canción de hoy",
    description: "Hay melodías que dicen lo que a veces cuesta poner en palabras.",
    songUrl: "https://open.spotify.com/intl-es/track/0T5iIrXA4p5GsubkhuBIKV?si=c0fc0cb0bae04520",
    audioSrc: "",
    songReason: "Elegí esta canción porque cuenta exactamente lo que me pasó: estaba muy mal y buscaba el amor, pero solo encontraba a gente que buscaba sexo y nada más. Contigo desde el principio fue diferente; me enamoré, me costó enamorarte, pero poco a poco lo fuimos logrando y ahora no me imagino una vida sin ti."
  },
  {
    day: 16,
    type: "vale",
    title: "Un capricho compartido",
    description: "Porque también hay que celebrar las pequeñas cosas.",
    voucherTitle: "Vale por un desayuno especial",
    voucherDetails: "Desayuno preparado con cariño y disfrutado sin prisas.",
    voucherCode: "MIMO-16",
    validity: "Cuando más te apetezca"
  },
  {
    day: 17,
    type: "foto",
    title: "Un instante favorito",
    description: "De todos los recuerdos, este merece tener su propio día.",
    image: "assets/fotos/dia-17.jpg",
    alt: "Fotografía de un instante favorito",
    caption: "Qué suerte coincidir contigo."
  },
  {
    day: 18,
    type: "audio",
    title: "Esto es para escucharlo",
    description: "He guardado unas palabras para este día.",
    audioSrc: "assets/audios/dia-18.mp3",
    audioLabel: "Reproduce aquí la nota de voz."
  },
  {
    day: 19,
    type: "cancion",
    title: "Un recuerdo hecho canción",
    description: "Esta melodía tiene un significado especial.",
    songUrl: "https://open.spotify.com/intl-es/track/6lanRgr6wXibZr8KgzXxBl?si=e0cf8999b11747d4",
    audioSrc: "",
    songReason: "Elegí esta canción porque habla de un amor verdadero, y el nuestro no es solo verdadero: es lo siguiente, un amor que nadie va a poder romper."
  },
  {
    day: 20,
    type: "vale",
    title: "Un plan por descubrir",
    description: "Una excusa perfecta para crear otro recuerdo juntos.",
    voucherTitle: "Vale por una escapada sorpresa",
    voucherDetails: "Preparamos una pequeña aventura y disfrutamos del camino.",
    voucherCode: "JUNTOS-20",
    validity: "Fecha por decidir entre los dos"
  },
  {
    day: 21,
    type: "foto",
    title: "La felicidad está en los detalles",
    description: "Este recuerdo es solo una pequeña forma de decirte cuánto te quiero.",
    image: "assets/fotos/dia-21.jpg",
    alt: "Fotografía de un recuerdo feliz",
    caption: "Un recuerdo para volver a abrir cuando quieras."
  },
  {
    day: 22,
    type: "audio",
    title: "Un último mensaje antes de Navidad",
    description: "Un audio breve, pero preparado con mucho cariño.",
    audioSrc: "assets/audios/dia-22.mp3",
    audioLabel: "Mensaje especial del día 22."
  },
  {
    day: 23,
    type: "cancion",
    title: "Nuestra canción de diciembre",
    description: "Sube un poquito el volumen y disfruta del momento.",
    songUrl: "https://open.spotify.com/intl-es/track/5uCax9HTNlzGybIStD3vDh?si=680c0b9bd400495f",
    audioSrc: "",
    songReason: "Esta canción es diferente a las demás que te he dedicado en este calendario porque cuenta la historia de una pareja desde que se conoce hasta que envejece, y eso es lo que quiero contigo: estar juntos hasta que la muerte nos separe. Pero no va a ser tan fácil deshacerte de mí, porque ni la muerte nos separará. ¡TE AMO MUCHO!"
  },
  {
    day: 24,
    type: "vale",
    title: "Un deseo para compartir",
    description: "Un vale para guardar tiempo para nosotros.",
    voucherTitle: "Vale por una noche especial",
    voucherDetails: "Un plan preparado con cariño para disfrutar juntos.",
    voucherCode: "NAVIDAD-24",
    validity: "A canjear cuando queramos"
  },
  {
    day: 25,
    type: "foto",
    title: "Mi regalo favorito eres tú",
    description: "El mejor regalo de estos 25 días es poder seguir creando recuerdos contigo. Feliz Navidad.",
    image: "assets/fotos/dia-25.jpg",
    alt: "Fotografía especial del día de Navidad",
    caption: "Por muchos diciembres más."
  }
];

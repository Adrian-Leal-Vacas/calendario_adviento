CALENDARIO DE ADVIENTO PERSONALIZADO · FASE 3

ARCHIVOS
- index.html: página principal y estructura del modal.
- styles.css: diseño responsive y estilos para los cuatro tipos de regalo.
- content.js: CONFIGURACIÓN EDITABLE de los 25 contenidos.
- script.js: horarios de desbloqueo, localStorage y renderizado del contenido.
- assets/fotos/: carpeta para las fotografías.
- assets/audios/: carpeta para notas de voz o canciones en archivo local.

CÓMO PROBAR
1. Descomprime el ZIP completo.
2. Mantén index.html, styles.css, content.js y script.js en la misma carpeta.
3. Abre index.html con Chrome o Edge.
4. Pulsa una casilla que ya esté desbloqueada.
5. El modal mostrará el contenido configurado para ese día.

IMPORTANTE: las rutas multimedia de ejemplo están vacías. Hasta que añadas tus propios archivos, verás un recuadro indicando dónde configurarlos. No se incluyen fotografías, grabaciones ni canciones personales.

PERSONALIZAR LOS REGALOS
Abre content.js. Encontrarás un array llamado window.ADVENT_CONTENT con 25 objetos, uno por cada día.
Cada objeto tiene:
- day: número de día (1 a 25).
- type: tipo de contenido: "foto", "audio", "cancion" o "vale".
- title: título que aparece en el modal.
- description: texto o dedicatoria principal.

TIPO FOTO
Campos:
- image: ruta de la foto.
- alt: descripción accesible de la imagen.
- caption: pequeño texto bajo la fotografía.

Ejemplo:
{
  day: 1,
  type: "foto",
  title: "Nuestro recuerdo favorito",
  description: "Este día siempre me hace sonreír.",
  image: "assets/fotos/dia-01.jpg",
  alt: "Los dos durante una escapada",
  caption: "Ojalá repetirlo pronto."
}

Guarda el archivo de imagen dentro de assets/fotos/ y escribe la ruta relativa desde index.html. Se admiten JPG, PNG, WebP y otros formatos que soporte el navegador.

TIPO AUDIO
Campos:
- audioSrc: ruta a un archivo de audio.
- audioLabel: texto que aparece encima del reproductor.

Ejemplo:
{
  day: 2,
  type: "audio",
  title: "Una voz para ti",
  description: "Quería dejarte estas palabras.",
  audioSrc: "assets/audios/dia-02.mp3",
  audioLabel: "Escucha mi nota de voz."
}

Formatos habituales: MP3, M4A, AAC, WAV, OGG y WebM, según compatibilidad del navegador.

TIPO CANCIÓN
Puedes utilizar un enlace normal de Spotify o YouTube, o un archivo de audio local.
Campos:
- songUrl: enlace de Spotify o YouTube. Déjalo vacío si usarás un archivo local.
- audioSrc: opcional; archivo local si no utilizas un enlace integrado.
- songReason: explicación de por qué has elegido esa canción.

Ejemplo con Spotify o YouTube:
{
  day: 3,
  type: "cancion",
  title: "Nuestra canción",
  description: "Hay canciones que tienen su propia historia.",
  songUrl: "https://open.spotify.com/track/ID_DE_LA_CANCION",
  audioSrc: "",
  songReason: "La elegí porque me recuerda a nuestro viaje."
}

El reproductor integrado reconoce enlaces de Spotify (canción, álbum, playlist, episodio o programa) y enlaces habituales de YouTube (youtube.com/watch, youtu.be, shorts y live). Para Spotify o YouTube, el dispositivo necesita conexión a Internet y el proveedor puede aplicar sus propias restricciones de reproducción.

Ejemplo con archivo local:
{
  day: 3,
  type: "cancion",
  title: "Nuestra canción",
  description: "Esta canción me recuerda a ti.",
  songUrl: "",
  audioSrc: "assets/audios/nuestra-cancion.mp3",
  songReason: "La elegí por lo que vivimos cuando la escuchamos."
}

TIPO VALE / CUPÓN
Campos:
- voucherTitle: texto principal del vale.
- voucherDetails: condiciones o explicación.
- voucherCode: código decorativo.
- validity: cuándo se puede canjear.

Ejemplo:
{
  day: 4,
  type: "vale",
  title: "Un ratito para ti",
  description: "Un detalle que puedes canjear cuando quieras.",
  voucherTitle: "Vale por una cena juntos",
  voucherDetails: "Tú eliges el sitio y yo invito.",
  voucherCode: "CENA-04",
  validity: "Canjeable cuando quieras"
}

CAMBIAR EL TIPO DE UN DÍA
Basta con cambiar su campo type y sustituir los campos correspondientes. Por ejemplo, type: "foto" puede cambiarse a type: "vale". Mantén un objeto por día y no repitas el mismo número day.

HORARIOS DE DESBLOQUEO
Los horarios de prueba continúan en el array DAY_SCHEDULE de script.js. Para establecer los días reales, cambia unlockAt sin modificar el contenido de content.js.
Formato: YYYY-MM-DDTHH:MM:SS
Ejemplo: "2026-12-01T01:00:00".
Las fechas se interpretan con la hora local del dispositivo.

REINICIAR EL PROGRESO
Abre la página con ?reset-progress=1 al final de la dirección, por ejemplo:
index.html?reset-progress=1
Esto borra solamente el estado de regalos abiertos guardado en localStorage. No cambia los horarios ni el contenido.

PRIVACIDAD Y MULTIMEDIA
Esta aplicación es frontend estático. El contenido y las rutas de archivos que se suban al mismo sitio serán accesibles para quien pueda acceder a ellos directamente. La protección con Cloudflare Pages + Cloudflare Access se configurará al final del proyecto, tal como acordamos. No publiques todavía fotografías o audios privados en un alojamiento público.

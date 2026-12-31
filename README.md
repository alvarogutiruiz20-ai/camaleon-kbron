# Camaleón Kbron

Juego de preguntas anónimas para el móvil, con dos modos: amigos y familia. Es una sola página web, sin cuentas ni servidores propios, y también una app de Android.

## Cómo se usa
- **Con internet:** quien crea la partida abre la web o la app y enseña el QR. Los demás entran con el navegador, sin instalar nada.
- **Sin internet:** con la app de Android, en «crear partida» se activa jugar sin internet. Los demás se conectan a la misma wifi (o a la que comparte ese móvil) y escanean el QR.

En modo amigos se contesta en voz alta: las preguntas salen clavadas en la pared y nadie puede leerlas. Al tocar una nota se abre, y desde ese momento toca contestarla: los demás la leen y ya pueden darle a ¡MIENTE! Mientras no se haya contestado ninguna, al abrir una nota se puede acusar a quien la ha escrito. En los ajustes se puede activar contestar por escrito.

Los ajustes se cambian en la sala. Sin guardar valen para esa partida; con «Guardar cambios» se quedan en ese móvil para las siguientes.

Para ver quién empieza, un revólver con un hueco por jugador y una sola bala va pasando de móvil en móvil: cada uno dispara en el suyo, tocando cualquier parte de la pantalla, y los demás ven que se está eligiendo turno. A quien le toque la bala, empieza a responder. Si alguien tarda 25 segundos, se dispara solo, y si ha perdido la conexión, pasa al siguiente. Se puede apagar en los ajustes.

El botón ¡MIENTE! desbloquea la repregunta: si lo pulsa el 80 % o más, hay que decir la verdad y contestar además una repregunta anónima. Pasa dos veces por ronda como mucho, y se cambia en los ajustes. También se puede elegir que el detalle se pregunte en persona, de viva voz, en vez de escribirlo en la aplicación.

En modo familia se pueden escribir preguntas propias para «¿Quién ha dicho eso?», antes de crear la partida o en la sala. Se quedan guardadas en el móvil que lleva la partida y salen también en las siguientes, hasta que se quiten de la lista. En los ajustes se puede hacer que no salgan.

Las preguntas y las fotos van cifradas y no se guarda nada al cerrar la partida, salvo esas preguntas propias del modo familia. El móvil que crea la partida es el que la lleva, así que no puede cerrarse del todo mientras se juega.

La música suena solo en el móvil que crea la partida, para que no se pisen unos a otros. El altavoz de arriba cambia entre todo, solo efectos y nada.

## Qué hay aquí
- `index.html`: el juego entero en un solo archivo. Es el que lleva la app. `manifest.json` e `icono.png`: para ponerlo en la pantalla de inicio.
- `web/`: el mismo juego con las imágenes aparte, para que la web abra enseguida. Es lo que se publica (en GitHub va en la raíz).
- `fuente/`: el código. Se cambia ahí y se monta con `python3 fuente/build.py`.
  - `familia.js`: preguntas y palabras del modo familia.
  - `mesa.js`: las reglas. `pantallas.js`: los textos y las pantallas. `estilo.css`: el aspecto.
  - `guia.js`: «Cómo se juega». `GUIA` son las láminas del juego base y `MAS`, los desplegables con lo demás.
  - `sonido.js`: los sonidos. `musica.js`: las siete músicas, compuestas para el juego y tocadas al momento. `gracia.js`: astillas, papeles que vuelan, la mosca, la rodadora y qué música toca en cada pantalla. `ruleta.js`: el revólver y su tambor. `escena.js`: el camaleón, el polígrafo y las fotos que se queman.
  - `android/apk.sh`: monta la app de Android (hay que subir `VERSION` cada vez).
  - `pruebas/`: partidas simuladas con varios móviles.

## Cómo se conecta
Por dos servidores públicos y gratuitos de mensajes (EMQX y HiveMQ). La clave va en el enlace y no pasa por ellos. No tienen garantía: si un día fallan los dos, sigue funcionando el modo sin internet de la app.

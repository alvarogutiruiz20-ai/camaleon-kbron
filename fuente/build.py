"""Monta index.html a partir de esta carpeta.  Uso: python build.py
Las preguntas y palabras del modo familia están en familia.js."""
import base64, os
AQUI = os.path.dirname(os.path.abspath(__file__))
def texto(*p): return open(os.path.join(AQUI, *p), encoding='utf8').read()
def dato(tipo, *p): return 'data:%s;base64,%s' % (tipo, base64.b64encode(open(os.path.join(AQUI, *p), 'rb').read()).decode())
def foto(n): return dato('image/webp', 'arte', n + '.webp')
css = texto('estilo.css').replace('%%RYE%%', dato('font/woff2', 'tipografias', 'rye-latin-400-normal.woff2')).replace('%%ELITE%%', dato('font/woff2', 'tipografias', 'special-elite-latin-400-normal.woff2'))
# Las imágenes que se repiten van una sola vez, como variables
rep = ['tabla', 'papel', 'papeles', 'clavos']
css = ':root{' + ''.join('--%s:url(%s);' % (n, foto(n)) for n in rep) + '}\n' + css
for n in rep: css = css.replace('url(%%' + n.upper() + '%%)', 'var(--' + n + ')')
for n in ['saloon', 'puertas', 'sinfoto', 'silueta']: css = css.replace('%%' + n.upper() + '%%', foto(n))
js = 'const ARTE=' + '{' + ','.join('%s:"%s"' % (n, foto(n)) for n in ['mesa', 'atlas', 'risa', 'pie', 'sinfoto', 'silueta', 'revolver', 'martillo', 'gatillo']) + '};\n'
js += '\n'.join(texto(n) for n in ['base.js', 'sonido.js', 'musica.js', 'escena.js', 'ruleta.js', 'familia.js', 'mesa.js', 'pantallas.js', 'gracia.js', 'juego.js'])
html = texto('src.html')
for k, v in {'CSS': css, 'MQTT': texto('librerias', 'mqtt.min.js'), 'QR': texto('librerias', 'qrcode.js'), 'JS': js, **{n.upper(): foto(n) for n in ['poli', 'caja', 'brasa', 'tapa']}}.items(): html = html.replace('%%' + k + '%%', v)
salida = os.path.join(AQUI, '..', 'index.html')
open(salida, 'w', encoding='utf8', newline='\n').write(html)
print('Listo:', os.path.normpath(salida), len(html))

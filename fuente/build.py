"""Monta el juego a partir de esta carpeta.  Uso: python build.py
Saca dos versiones iguales por dentro:
  ../index.html   todo en un solo archivo. Es la que lleva la app y la que sirve por wifi, sin internet.
  ../web/         la página y las imágenes aparte, para que la web abra enseguida. Es la que se publica.
Las preguntas y palabras del modo familia están en familia.js."""
import base64, hashlib, json, os
AQUI = os.path.dirname(os.path.abspath(__file__)); RAIZ = os.path.normpath(os.path.join(AQUI, '..'))
def texto(*p): return open(os.path.join(AQUI, *p), encoding='utf8').read()
def bytes_(*p): return open(os.path.join(AQUI, *p), 'rb').read()
REP = ['tabla', 'papel', 'papeles', 'clavos']  # las que se repiten van una sola vez, como variables
JS = ['base.js', 'sonido.js', 'musica.js', 'escena.js', 'ruleta.js', 'familia.js', 'mesa.js', 'pantallas.js', 'guia.js', 'gracia.js', 'juego.js']

def monta(web):
    usados = {}
    def dato(tipo, *p):
        b = bytes_(*p)
        if not web: return 'data:%s;base64,%s' % (tipo, base64.b64encode(b).decode())
        n, e = os.path.splitext(p[-1]); r = 'arte/%s.%s%s' % (n.split('-latin')[0], hashlib.sha256(b).hexdigest()[:8], e); usados[r] = b; return r
    foto = lambda n: dato('image/webp', 'arte', n + '.webp')
    rye, elite = dato('font/woff2', 'tipografias', 'rye-latin-400-normal.woff2'), dato('font/woff2', 'tipografias', 'special-elite-latin-400-normal.woff2')
    css = ':root{' + ''.join('--%s:url(%s);' % (n, foto(n)) for n in REP) + '}\n' + texto('estilo.css').replace('%%RYE%%', rye).replace('%%ELITE%%', elite)
    for n in REP: css = css.replace('url(%%' + n.upper() + '%%)', 'var(--' + n + ')')
    for n in ['saloon', 'saloonfam', 'puertas', 'sinfoto', 'silueta']: css = css.replace('%%' + n.upper() + '%%', foto(n))
    js = 'const ARTE={' + ','.join('%s:"%s"' % (n, foto(n)) for n in ['mesa', 'atlas', 'risa', 'pie', 'sinfoto', 'silueta', 'revolver', 'martillo', 'gatillo']) + '};\n'
    piezas = {n.upper(): foto(n) for n in ['poli', 'caja', 'brasa', 'tapa']}
    antes = [foto(n) for n in ['saloon', 'tabla']]
    js += 'const LUEGO=%s;\n' % json.dumps([r for r in usados if r.endswith('.webp') and r not in antes])
    js += '\n'.join(texto(n) for n in JS)
    previo = ''.join('<link rel="preload" as="font" type="font/woff2" crossorigin href="%s">' % f for f in (rye, elite)) + ''.join('<link rel="preload" as="image" href="%s">' % f for f in antes) if web else ''
    html = texto('src.html')
    if web:
        for n in piezas: html = html.replace('src="%%' + n + '%%"', 'data-src="%%' + n + '%%"')  # la máquina no hace falta para la portada
    for k, v in {'PREVIO': previo, 'CSS': css, 'MQTT': '<script async src="%s"></script>' % dato('text/javascript', 'librerias', 'mqtt.min.js') if web else '<script>%s</script>' % texto('librerias', 'mqtt.min.js'), 'QR': texto('librerias', 'qrcode.js'), 'JS': js, **piezas}.items(): html = html.replace('%%' + k + '%%', v)
    return html, usados

def escribe(ruta, b):
    os.makedirs(os.path.dirname(ruta), exist_ok=True); open(ruta, 'wb').write(b)

solo, _ = monta(False); escribe(os.path.join(RAIZ, 'index.html'), solo.encode())
web, usados = monta(True); W = os.path.join(RAIZ, 'web'); escribe(os.path.join(W, 'index.html'), web.encode())
for r, b in usados.items():
    if not os.path.exists(os.path.join(W, r)): escribe(os.path.join(W, r), b)
for f in os.listdir(os.path.join(W, 'arte')):  # versiones viejas de una imagen que ya no se usan
    if 'arte/' + f not in usados: os.remove(os.path.join(W, 'arte', f))
print('Listo:', RAIZ, 'un archivo', len(solo) // 1024, 'KB · web', len(web) // 1024, 'KB +', sum(map(len, usados.values())) // 1024, 'KB aparte')

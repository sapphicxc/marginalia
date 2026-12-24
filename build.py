#!/usr/bin/env python3
from pathlib import Path
import base64
ROOT=Path(__file__).resolve().parent
def build(pwa):
 s=(ROOT/'src/shell.html').read_text()
 for tag,path in [('__PDF_MODULE__','vendor/pdf.min.mjs'),('__PDF_WORKER__','vendor/pdf.worker.min.mjs'),('__CATALOG__','src/catalog.js'),('__EDITORIAL__','src/editorial.js'),('__EPUB__','src/epub.js'),('__APP__','src/core.js'),('__INTELLIGENCE__','src/intelligence.js'),('__COMPANION__','src/companion.js'),('__LIBRARIAN__','src/librarian.js'),('__EDITORIAL_CSS__','src/editorial.css'),('__VERSE__','src/verse.js'),('__EDITION__','src/edition.js'),('__STABLE__','src/stable.js'),('__DICTIONARY__','src/dictionary.js'),('__ANDROID__','src/android.js')]:
  content=(ROOT/path).read_text()
  assert '</script' not in content.lower(),path
  s=s.replace(tag,content,1)
 fonts=[]
 for family,filename,style,weight in [('Cormorant','CormorantGaramond_400Regular.ttf','normal',400),('Cormorant','CormorantGaramond_400Regular_Italic.ttf','italic',400),('Cormorant','CormorantGaramond_700Bold.ttf','normal',700),('Lora','Lora_400Regular.ttf','normal',400),('Lora','Lora_400Regular_Italic.ttf','italic',400),('Lora','Lora_700Bold.ttf','normal',700),('Merriweather','Merriweather_400Regular.ttf','normal',400)]:
  raw=base64.b64encode((ROOT/'vendor/fonts'/filename).read_bytes()).decode()
  fonts.append(f"@font-face{{font-family:{family};font-style:{style};font-weight:{weight};font-display:swap;src:url(data:font/ttf;base64,{raw}) format('truetype')}}")
 s=s.replace('__READER2__',(ROOT/'src/reader2.js').read_text().replace('ANTHOLOGY_DATA',(ROOT/'src/anthology.json').read_text())).replace('</style>',(ROOT/'src/reader2.css').read_text()+'</style>',1)
 s=s.replace('</style>',''.join(fonts)+'</style>',1)
 s=s.replace('__PWA_LINK__','<link rel="manifest" href="manifest.webmanifest">' if pwa else '')
 s=s.replace('__PWA_REGISTER__',"if('serviceWorker' in navigator && location.protocol!=='file:') navigator.serviceWorker.register('./sw.js').catch(console.warn);" if pwa else '')
 s=s.replace('</head>','<!-- PDF.js license: '+(ROOT/'vendor/PDFJS-LICENSE.txt').read_text().replace('--','—')+' -->\n</head>')
 return s
(ROOT/'index.html').write_text(build(True))
(ROOT/'Marginalia.html').write_text(build(False))
print('Built Marginalia 2.0.0')

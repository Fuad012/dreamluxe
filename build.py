d='/home/claude/dream/'
css=open(d+'src/styles.css').read(); app=open(d+'src/app.js').read()
html=f'''<title>Dreamluxe</title>
<meta name="claude:viewport-fit-sides" content="cover">
<meta name="description" content="Classic luxury apartments, executive car rentals with police escort, and nationwide services.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600&family=Manrope:wght@400;500;600&family=Playfair+Display:ital,wght@0,500;0,600;1,500&display=swap">
<style>
{css}
</style>
<div id="nav" class="nav"></div>
<div id="drawer" class="drawer"></div>
<main id="app"></main>
<a class="fab" href="https://wa.me/message/SDJQHAFSVJO7B1" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><svg class="ic" viewBox="0 0 24 24"><path d="M20 12a8 8 0 01-11.800 7L4 20l1.200-4A8 8 0 1120 12z"/><path d="M9.200 8.800c-.3 1.600 1.500 4.300 4 5.200l1.500-1.200-1.600-1-.9.600c-.7-.3-1.300-.9-1.600-1.600l.6-.9-1-1.600z"/></svg></a>
<script>
{app}
</script>
'''
open(d+'index.html','w').write(html)
open(d+'test.html','w').write('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>:root{color-scheme:dark}body{margin:0}</style></head><body>'+html+'</body></html>')

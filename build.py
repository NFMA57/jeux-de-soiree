#!/usr/bin/env python3
"""Assemble src/ en un seul fichier : index.html."""
import pathlib
d=pathlib.Path(__file__).parent;s=d/'src'
js='\n'.join((s/f).read_text() for f in ['qrcode.js','data.js','net.js','games.js','art.js','app.js']).replace('</script','<\\/script')

(d/'index.html').write_text((s/'page.html').read_text().replace('/*SCRIPTS*/','(()=>{\n'+js+'\n})();'))

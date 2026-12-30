"""Genera el PDF de una cotización web servida en local.
Uso: python3 cotizacion-a-pdf.py <url> <salida.pdf> [carpeta con node_modules/@fontsource] [nombre del cliente]
La carpeta de fuentes solo hace falta si no hay acceso a Google Fonts. Requiere playwright."""
import base64, glob, re, sys
from playwright.sync_api import sync_playwright

NOMBRES = {"cormorant-garamond": "Cormorant Garamond", "inter": "Inter", "syne": "Syne"}

def fuentes(base):
    css = ""
    for pk, fam in NOMBRES.items():
        for f in glob.glob(f"{base}/node_modules/@fontsource/{pk}/files/{pk}-latin-*.woff2"):
            m = re.search(r"-latin-(\d+)-(normal|italic)", f)
            if m:
                d = base64.b64encode(open(f, "rb").read()).decode()
                css += f"@font-face{{font-family:'{fam}';font-weight:{m[1]};font-style:{m[2]};src:url(data:font/woff2;base64,{d})}}"
    return css + ".bodas-root{--font-cormorant:'Cormorant Garamond'!important;--font-inter:Inter!important;--font-boda:'Cormorant Garamond',serif!important;--font-body:Inter,sans-serif!important}.font-title{font-family:Syne!important}"

if __name__ == "__main__":
    url, out = sys.argv[1:3]
    with sync_playwright() as p:
        b = p.chromium.launch()
        g = b.new_page(viewport={"width": 816, "height": 1056})
        g.goto(url, timeout=90000)
        if len(sys.argv) > 3:
            g.add_style_tag(content=fuentes(sys.argv[3]))
        if len(sys.argv) > 4:
            g.evaluate("""n => { const d = document.querySelector('[data-cliente]');
                d.textContent = 'Preparada para'; d.nextElementSibling.textContent = n; }""", sys.argv[4])
        g.emulate_media(media="print")
        g.wait_for_timeout(2500)
        g.evaluate("document.fonts.ready")
        g.pdf(path=out, width="8.5in", height="11in", print_background=True)
        b.close()

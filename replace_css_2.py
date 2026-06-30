import os
import re

filepath = r"c:\Users\bougr\Desktop\porfolio\style.css"

with open(filepath, "r", encoding="utf-8") as f:
    css = f.read()

# 1. Rimuovi la griglia di sfondo
grid_text = """    background-size: 40px 40px;
    background-image: 
        linear-gradient(to right, rgba(139, 0, 0, 0.08) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(139, 0, 0, 0.08) 1px, transparent 1px);"""

css = css.replace(grid_text, "")
css = css.replace("    /* Griglia tecnica (carta millimetrata) */\n", "")

# Se la sintassi sopra non matcha esattamente per via degli spazi, uso il fallback con regex
if grid_text not in css:
    css = re.sub(r'background-size:\s*40px 40px;', '', css)
    css = re.sub(r'background-image:\s*linear-gradient[^{}]*;', '', css)

# 2. Sostituisci tutto il giallo con il rosso (case-insensitive)
css = re.sub(r'(?i)#f5c518', '#8B0000', css)

# Sostituisci anche le variabili se c'è
css = css.replace("--accent-orange: #8B0000;", "--accent-orange: #8B0000; /* Precedentemente Giallo, ora Rosso */")

# 3. Testo headline hero: change #8B0000 back to #FFFFFF just for .hero-title
hero_title_block = """.hero-title {
    font-family: 'JetBrains Mono', monospace;
    font-size: 4rem;
    font-weight: 700;
    color: #8B0000;"""

hero_title_new = """.hero-title {
    font-family: 'JetBrains Mono', monospace;
    font-size: 4rem;
    font-weight: 700;
    color: #FFFFFF;"""

css = css.replace(hero_title_block, hero_title_new)

with open(filepath, "w", encoding="utf-8") as f:
    f.write(css)

print("Updates applied")

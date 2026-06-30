import os

filepath = r"c:\Users\bougr\Desktop\porfolio\style.css"

with open(filepath, "r", encoding="utf-8") as f:
    css = f.read()

# 1. Global hex replacements
hex_replacements = {
    '#0A0F1E': '#0A0A0A',
    '#1A2744': '#1A0000',
    '#00C2FF': '#8B0000',
    '#FF6B35': '#F5C518',
    '#E8EDF5': '#FFFFFF',
    '#6B7FA3': '#9A8A8A'
}

for old, new in hex_replacements.items():
    css = css.replace(old, new)
    css = css.replace(old.lower(), new)

# 2. Specific Overrides

# STATUS BAR
css = css.replace(
    "background-color: var(--bg-primary);\n    color: var(--accent-cyan);",
    "background-color: var(--bg-primary);\n    color: var(--accent-orange);"
)
css = css.replace(
    ".status-indicator {\n    animation: blink",
    ".status-indicator {\n    color: var(--accent-cyan);\n    animation: blink"
)

# NAVBAR
css = css.replace(
    ".logo {\n    font-family: var(--font-mono);\n    font-size: 1.5rem;\n    font-weight: 700;\n    color: var(--text-primary);",
    ".logo {\n    font-family: var(--font-mono);\n    font-size: 1.5rem;\n    font-weight: 700;\n    color: var(--accent-orange);"
)
css = css.replace(
    ".nav-links a {\n    color: var(--text-muted);",
    ".nav-links a {\n    color: var(--text-primary);"
)
css = css.replace(
    ".nav-links a:hover {\n    color: var(--accent-cyan);",
    ".nav-links a:hover {\n    color: var(--accent-orange);"
)

# HERO
css = css.replace(
    ".hero-title {\n    font-family: 'JetBrains Mono', monospace;\n    font-size: 4rem;\n    font-weight: 700;\n    color: #FFFFFF;",
    ".hero-title {\n    font-family: 'JetBrains Mono', monospace;\n    font-size: 4rem;\n    font-weight: 700;\n    color: #F5C518;"
)
css = css.replace(
    ".btn-primary {\n    background: #8B0000;\n    color: #0A0A0A;",
    ".btn-primary {\n    background: #8B0000;\n    color: #FFFFFF;"
)
css = css.replace(
    "rgba(255, 255, 255, 0.07)",
    "rgba(139, 0, 0, 0.08)"
)

# ABOUT
css = css.replace(
    ".stat-number {\n    font-family: 'JetBrains Mono', monospace;\n    font-weight: 700;\n    font-size: 3rem;\n    color: #8B0000;",
    ".stat-number {\n    font-family: 'JetBrains Mono', monospace;\n    font-weight: 700;\n    font-size: 3rem;\n    color: #F5C518;"
)
css = css.replace(
    "rgba(255, 255, 255, 0.08)",
    "rgba(139, 0, 0, 0.2)"
)

# TECH STACK
css = css.replace(
    "rgba(0, 194, 255, 0.15)",
    "rgba(139, 0, 0, 0.2)"
)
css = css.replace(
    "rgba(0, 194, 255, 0.5)",
    "rgba(139, 0, 0, 0.5)"
)
css = css.replace(
    "rgba(0, 194, 255, 0.1)",
    "rgba(139, 0, 0, 0.15)"
)

# EXPERIENCE
css = css.replace(
    '.timeline-list li::before {\n    content: "→";\n    position: absolute;\n    left: 0;\n    color: #8B0000;',
    '.timeline-list li::before {\n    content: "→";\n    position: absolute;\n    left: 0;\n    color: #F5C518;'
)
css = css.replace(
    ".st-keyword { color: #8B0000; }",
    ".st-keyword { color: #F5C518; }"
)
css = css.replace(
    ".st-value { color: #F5C518; }",
    ".st-value { color: #8B0000; }"
)
css = css.replace(
    "width: 2px;\n    background-color: rgba(0, 194, 255, 0.2);",
    "width: 2px;\n    background-color: rgba(139, 0, 0, 0.3);"
)

# CONTACT
css = css.replace(
    ".btn-contact-cyan:hover {\n    background-color: #8B0000;\n    color: #0A0A0A;\n}",
    ".btn-contact-cyan:hover {\n    background-color: #8B0000;\n    color: #FFFFFF;\n}"
)

with open(filepath, "w", encoding="utf-8") as f:
    f.write(css)

print("Done")

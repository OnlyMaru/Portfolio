import re

with open(r'c:\Users\bougr\Desktop\porfolio\index.html', 'r', encoding='utf-8') as f:
    html = f.read()

html = re.sub(
    r'<span class="copyable" data-copy="marouanebougrich@gmail\.com">[^<]+</span>',
    '<span class="copyable" data-copy="marouanebougrich@gmail.com">📧 marouanebougrich@gmail.com</span>',
    html
)
html = re.sub(
    r'<span class="copyable" data-copy="\+39 345 057 8305">[^<]+</span>',
    '<span class="copyable" data-copy="+39 345 057 8305">📞 +39 345 057 8305</span>',
    html
)

with open(r'c:\Users\bougr\Desktop\porfolio\index.html', 'w', encoding='utf-8') as f:
    f.write(html)

print('Done')

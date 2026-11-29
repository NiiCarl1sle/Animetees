#!/usr/bin/env python3
"""Anime Tees static site builder.

Reads templates from src/pages/*.html, injects the shared header, footer and
dialogs from src/partials/, wraps them in the common <head> and script tags, and
writes the finished pages to the project root. It also exports each UI icon in
js/icons.js as a standalone SVG to assets/icons/ui/.

Usage:  python3 tools/build.py
"""
import glob, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src')
read = lambda *p: open(os.path.join(*p), encoding='utf-8').read()

HEAD = '''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta name="theme-color" content="#1a1a17">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:image" content="assets/img/look-finals.webp">
<link rel="icon" href="assets/icons/favicon.svg" type="image/svg+xml">
<link rel="icon" href="assets/icons/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="assets/icons/apple-touch-icon.png">
<link rel="manifest" href="site.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@300;500&family=Inter:wght@300;400;500;600&family=Noto+Sans+JP:wght@400;700&family=Playfair+Display:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/tokens.css"><link rel="stylesheet" href="css/base.css"><link rel="stylesheet" href="css/layout.css"><link rel="stylesheet" href="css/components.css"><link rel="stylesheet" href="css/pages.css">
</head>
<body data-nav="{nav}">
'''
TAIL = '''
<script src="js/icons.js"></script>
<script src="js/data.js"></script>
<script src="js/cart.js"></script>
<script src="js/app.js"></script>
{page_js}</body>
</html>
'''

partials = {n: read(SRC, 'partials', n + '.html') for n in ('header', 'footer', 'dialogs')}
for path in sorted(glob.glob(os.path.join(SRC, 'pages', '*.html'))):
    text = read(path)
    meta, body = text.split('-->', 1)
    m = dict(kv.split('=', 1) for kv in meta.replace('<!--', '').strip().split('|'))
    for k, v in partials.items():
        body = body.replace('{{%s}}' % k, v)
    js = '' if m['js'] == 'none' else '<script src="js/pages/%s.js"></script>\n' % m['js']
    out = HEAD.format(title=m['title'], desc=m['desc'], nav=m['nav']) + body.strip() + '\n' + TAIL.format(page_js=js)
    name = os.path.basename(path)
    open(os.path.join(ROOT, name), 'w', encoding='utf-8').write(out)
    print('built', name)

# export icons as standalone SVG files
icons = read(ROOT, 'js', 'icons.js')
for name, d in re.findall(r"^\s+(\w+): '(.*?)',?$", icons, re.M):
    svg = ('<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" '
           'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">%s</svg>\n' % d)
    open(os.path.join(ROOT, 'assets', 'icons', 'ui', name + '.svg'), 'w').write(svg)
print('exported icons')

"""Check guide pages for the basics in docs/guide-page-checklist.md.

Usage: python scripts/seo_check.py watch [kindle ...]
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sitemap = (ROOT / "sitemap.xml").read_text()
llms = (ROOT / "llms.txt").read_text()
failed = False

for slug in sys.argv[1:] or ["watch"]:
    html = (ROOT / slug / "index.html").read_text()
    url = f"https://sripathi.one/{slug}/"
    problems = []
    title = re.search(r"<title>(.*?)</title>", html, re.S)
    desc = re.search(r'<meta name="description" content="([^"]*)"', html)
    if not title or len(title.group(1)) > 60:
        problems.append("title missing or over 60 chars")
    if not desc or not 120 <= len(desc.group(1)) <= 160:
        problems.append("description missing or not 120-160 chars")
    if f'rel="canonical" href="{url}"' not in html:
        problems.append("canonical missing or wrong")
    for tag in ("og:title", "og:description", "og:image", "twitter:card"):
        if tag not in html:
            problems.append(f"{tag} missing")
    if 'name="robots" content="noindex' in html:
        problems.append("page is noindex")
    if len(re.findall(r"<h1[\s>]", html)) != 1:
        problems.append("needs exactly one h1")
    if "Short answer" not in html:
        problems.append("no Short answer box")
    types = set()
    for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S):
        try:
            data = json.loads(block)
        except json.JSONDecodeError as e:
            problems.append(f"JSON-LD does not parse: {e}")
            continue
        for node in data.get("@graph", [data]):
            types.add(node.get("@type"))
            if node.get("@type") == "FAQPage":
                for q in node["mainEntity"]:
                    if f"<summary>{q['name']}</summary>" not in html.replace("&amp;", "&"):
                        problems.append(f"FAQ not visible: {q['name']}")
    for need in ("Article", "FAQPage", "BreadcrumbList"):
        if need not in types:
            problems.append(f"JSON-LD {need} missing")
    for img in re.findall(r"<img [^>]*>", html):
        if "alt=" not in img or "width=" not in img:
            problems.append(f"img without alt/width: {img[:60]}")
    if url not in sitemap:
        problems.append("not in sitemap.xml")
    if url not in llms:
        problems.append("not in llms.txt")
    print(f"{slug}: " + ("OK" if not problems else "\n  - " + "\n  - ".join(problems)))
    failed |= bool(problems)

sys.exit(1 if failed else 0)

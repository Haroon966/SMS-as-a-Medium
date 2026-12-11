#!/usr/bin/env python3
"""Render every research file (reports/SUMMARY.md and findings/*.md) into site/research/*.html.

The website shows the full text of each finding, so this keeps the site and the
Markdown in step. Run after changing any findings file:

    python3 scripts/build_research_pages.py
"""
import html
import re
from pathlib import Path

import markdown

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "site" / "research"


def title_of(text: str, fallback: str) -> str:
    m = re.search(r"^#\s+(.+)$", text, re.M)
    return m.group(1).strip() if m else fallback


def sources():
    files = [ROOT / "reports" / "SUMMARY.md"] + sorted((ROOT / "findings").glob("*.md"))
    for f in files:
        text = f.read_text(encoding="utf-8")
        if "<!-- site: exclude -->" in text:
            continue  # out-of-scope files stay in the repo but not on the site
        slug = "summary" if f.parent.name == "reports" else f.stem
        yield slug, f.relative_to(ROOT).as_posix(), title_of(text, f.stem), text


def fix_links(body: str) -> str:
    # links between research files point at their HTML pages
    body = re.sub(r'href="(?:\.\./)?findings/([\w-]+)\.md"', r'href="\1.html"', body)
    body = re.sub(r'href="(?:\.\./)?reports/SUMMARY\.md"', 'href="summary.html"', body)
    # external links open in a new tab; wrap tables so wide ones scroll
    body = re.sub(r'<a href="(https?://[^"]+)"', r'<a href="\1" rel="noopener" target="_blank"', body)
    body = body.replace("<table>", '<div class="table-scroll"><table class="compact">').replace("</table>", "</table></div>")
    return body


def page(title, nav, body, src):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)} | Research files</title>
<link rel="stylesheet" href="../style.css">
</head>
<body>
<header class="site-header">
  <div class="container header-inner">
    <a class="site-title" href="../index.html">Lesson Plans by SMS</a>
    <span class="site-meta">Full research file · <code>{html.escape(src)}</code></span>
  </div>
</header>
<div class="container layout">
<nav class="toc" aria-label="Research files">
  <details class="toc-box" open>
  <summary class="toc-title">Research files</summary>
  <ol>
    <li><a href="../index.html">← Back to the explainer</a></li>
{nav}
  </ol>
  </details>
</nav>
<main class="content doc">
{body}
<p class="note">Rendered from <code>{html.escape(src)}</code>. Every factual claim links to its source;
claims marked unverified still need checking. Prices and policies are as of the date in the file.</p>
</main>
</div>
</body>
</html>
"""


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    items = list(sources())
    md = markdown.Markdown(extensions=["tables", "fenced_code", "sane_lists", "toc"])
    index_rows = []
    for slug, src, title, text in items:
        nav = "\n".join(
            f'    <li><a href="{s}.html"{" class=\"active\"" if s == slug else ""}>{html.escape(t)}</a></li>'
            for s, _, t, _ in items
        )
        body = fix_links(md.reset().convert(text))
        (OUT / f"{slug}.html").write_text(page(title, nav, body, src), encoding="utf-8")
        index_rows.append((slug, title, src))
    nav = "\n".join(f'    <li><a href="{s}.html">{html.escape(t)}</a></li>' for s, t, _ in index_rows)
    rows = "\n".join(
        f'<tr><td><a href="{s}.html">{html.escape(t)}</a></td><td><code>{html.escape(p)}</code></td></tr>'
        for s, t, p in index_rows
    )
    body = f"""<h1>Research files</h1>
<p class="lead">The complete research behind the explainer, one page per file, with every source link.</p>
<div class="table-scroll"><table class="compact"><thead><tr><th>File</th><th>Source</th></tr></thead>
<tbody>
{rows}
</tbody></table></div>"""
    (OUT / "index.html").write_text(page("Research files", nav, body, "findings/ and reports/"), encoding="utf-8")
    print(f"wrote {len(index_rows) + 1} pages to {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""
Henter Moby Dick (Project Gutenberg #2701) og bygger summaries.js med
korte uddrag (første afsnit) pr. kapitel. Teksten er public domain.
Kilde: https://www.gutenberg.org/ebooks/2701
"""
from __future__ import annotations

import pathlib
import re
import urllib.request

URL = "https://www.gutenberg.org/files/2701/2701-0.txt"
ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "summaries.js"
MAX_EXCERPT = 550  # tegn — ca. 3–5 sætninger


def fetch_text() -> str:
    req = urllib.request.Request(
        URL,
        headers={"User-Agent": "MobyDickApp/1.0 (educational; +https://github.com/janusmoos/moby-dick-app)"},
    )
    with urllib.request.urlopen(req, timeout=120) as r:
        return r.read().decode("utf-8", errors="replace")


def split_chapters(raw: str) -> list[tuple[int, str, str]]:
    start = raw.find("*** START OF THE PROJECT GUTENBERG EBOOK")
    end = raw.rfind("*** END OF THE PROJECT GUTENBERG EBOOK")
    if start == -1 or end == -1:
        raise SystemExit("Kunne ikke finde Gutenberg-markører")
    body = raw[start:end]
    # Indholdsfortegnelsen gentager "CHAPTER N." — start ved andet forekomst af kap. 1
    marker = "CHAPTER 1. Loomings."
    first = body.find(marker)
    if first == -1:
        raise SystemExit("Mangler kapitel 1-markør")
    second = body.find(marker, first + 1)
    if second != -1:
        body = body[second:]

    lines = body.splitlines()
    out: list[tuple[int, str, str]] = []
    i = 0
    n_lines = len(lines)

    while i < n_lines:
        head = re.match(r"^CHAPTER\s+(\d+)\.\s*(.*)$", lines[i])
        if not head:
            i += 1
            continue
        num = int(head.group(1))
        title_bits: list[str] = []
        if head.group(2).strip():
            title_bits.append(head.group(2).strip())
        i += 1
        # Titler kan fortsætte på næste linje indtil første tomme linje
        while i < n_lines and lines[i].strip():
            if re.match(r"^CHAPTER\s+\d+\.", lines[i]):
                break
            title_bits.append(lines[i].strip())
            i += 1
        title = " ".join(title_bits).rstrip(".")
        while i < n_lines and not lines[i].strip():
            i += 1
        start_c = i
        while i < n_lines:
            if re.match(r"^CHAPTER\s+\d+\.", lines[i]):
                break
            i += 1
        chapter_lines = lines[start_c:i]
        chapter_text = " ".join(x.strip() for x in chapter_lines if x.strip())
        chapter_text = re.sub(r"\s+", " ", chapter_text)
        out.append((num, title, chapter_text))
    return out


def excerpt(text: str, limit: int) -> str:
    text = text.strip()
    if len(text) <= limit:
        return text
    cut = text[:limit]
    last = max(cut.rfind(". "), cut.rfind("? "), cut.rfind("! "))
    if last > limit // 2:
        return cut[: last + 1].strip()
    return cut.rsplit(" ", 1)[0] + "…"


def js_escape(s: str) -> str:
    return (
        s.replace("\\", "\\\\")
        .replace('"', '\\"')
        .replace("\n", " ")
        .replace("\r", "")
    )


def main() -> None:
    raw = fetch_text()
    chapters = split_chapters(raw)
    lines = [
        "/**",
        " * Kapiteluddrag fra Herman Melville: Moby-Dick (1851).",
        " * Kilde: Project Gutenberg eBook #2701 — public domain.",
        " * https://www.gutenberg.org/ebooks/2701",
        " * Uddrag er forkortede citater fra kapitlernes begyndelse (ikke fuld tekst).",
        " */",
        "",
        "export const CHAPTER_SUMMARIES = [",
    ]
    for num, title, full in chapters:
        ex = excerpt(full, MAX_EXCERPT)
        lines.append(
            f'  {{ n: {num}, title: "{js_escape(title)}", excerpt: "{js_escape(ex)}" }},'
        )
    lines.append("];")
    lines.append("")
    text = "\n".join(lines)
    OUT.write_text(text, encoding="utf-8")
    print(f"Skrev {OUT} med {len(chapters)} kapitler.")


if __name__ == "__main__":
    main()

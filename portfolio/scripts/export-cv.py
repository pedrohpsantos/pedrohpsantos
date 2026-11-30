"""Export and verify both public résumés from a local production preview."""

import argparse
from collections import Counter
import json
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
import unicodedata
from urllib.parse import urlsplit

from pypdf import PdfReader


ROOT = Path(__file__).resolve().parents[1]
OUTPUTS = {
    "pt": ("/curriculo/", "Curriculo_Pedro_Henrique_Pereira_Santos.pdf"),
    "en": ("/en/resume/", "Resume_Pedro_Henrique_Pereira_Santos.pdf"),
}


def compact(text: str) -> str:
    # PDF glyph extraction can introduce a space inside a word or a soft hyphen.
    # Inter Tight also maps its apostrophe glyph to U+02BC in the PDF's Unicode map.
    normalized = unicodedata.normalize("NFKC", text).translate(
        str.maketrans({"\u02bc": "’", "\u00ad": None, "\u200b": None, "\ufeff": None})
    )
    return "".join(char for char in normalized if not char.isspace())


def source_models() -> dict:
    result = subprocess.run(
        ["node", "scripts/gen-docs.mjs", "--expected-cv"], cwd=ROOT,
        check=True, capture_output=True, encoding="utf-8",
    )
    return json.loads(result.stdout)


def validate_pdf(path: Path, expected: dict) -> None:
    reader = PdfReader(path, strict=True)
    if len(reader.pages) != 1:
        raise ValueError(f"{path.name}: esperada 1 página; obtidas {len(reader.pages)}.")
    raw = " ".join(page.extract_text() or "" for page in reader.pages)
    # ATS parsers read the raw text: the full name must come out with its spaces, not glued together.
    if expected["name"] not in " ".join(raw.split()):
        raise ValueError(f"{path.name}: o nome não aparece com espaços no texto extraído.")
    text = compact(raw)
    fragments = [compact(value) for value in expected["text"] if value.strip()]
    for phrase, fragment in zip((value for value in expected["text"] if value.strip()), fragments):
        if fragment not in text:
            raise ValueError(f"{path.name}: trecho ausente ou alterado: {phrase[:75]!r}.")
    if Counter(text) != Counter("".join(fragments)):
        raise ValueError(f"{path.name}: o texto extraído contém conteúdo extra ou repetido.")
    links = set()
    for page in reader.pages:
        for annotation in page.get("/Annots", []):
            action = annotation.get_object().get("/A", {})
            if url := action.get("/URI"):
                links.add(str(url))
    if links != set(expected["urls"]):
        raise ValueError(f"{path.name}: os links incorporados divergem dos dados de contato e projetos.")


def export_pdfs(base_url: str, models: dict) -> None:
    from playwright.sync_api import sync_playwright

    parsed = urlsplit(base_url)
    if parsed.scheme not in {"http", "https"} or parsed.hostname not in {"localhost", "127.0.0.1", "::1"}:
        raise ValueError("Use a URL de uma prévia local do portfólio.")
    public = ROOT / "public"
    with TemporaryDirectory(prefix="curriculos-", dir=public) as directory:
        staging = Path(directory)
        with sync_playwright() as pw:
            with pw.chromium.launch() as browser:
                page = browser.new_page(reduced_motion="reduce", viewport={"width": 1280, "height": 900})
                page.emulate_media(media="print")
                for language, (route, filename) in OUTPUTS.items():
                    response = page.goto(base_url.rstrip("/") + route, wait_until="networkidle")
                    if response is None or not response.ok:
                        raise RuntimeError(f"Não foi possível abrir {route} na prévia de produção.")
                    doc = page.locator(".cv-document")
                    doc.wait_for(state="visible")
                    page.evaluate("document.fonts.ready")
                    page.pdf(path=staging / filename, format="A4", prefer_css_page_size=True,
                             print_background=True, display_header_footer=False, tagged=True)
                    validate_pdf(staging / filename, models[language])
        # Publish only after both files pass. On an I/O failure, restore the original pair.
        replaced = []
        try:
            for _, filename in OUTPUTS.values():
                target = public / filename
                backup = staging / (filename + ".bak")
                if target.exists():
                    backup.write_bytes(target.read_bytes())
                (staging / filename).replace(target)
                replaced.append((target, backup))
        except OSError:
            for target, backup in reversed(replaced):
                if backup.exists():
                    backup.replace(target)
                else:
                    target.unlink(missing_ok=True)
            raise


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--base-url", default="http://127.0.0.1:4173")
    parser.add_argument("--check", action="store_true", help="Verify the existing PDFs without a server or browser.")
    args = parser.parse_args()
    models = source_models()
    if args.check:
        for language, (_, filename) in OUTPUTS.items():
            validate_pdf(ROOT / "public" / filename, models[language])
    else:
        export_pdfs(args.base_url, models)
    print("PT/EN: conteúdo, quantidade de páginas e links dos PDFs conferidos.")


if __name__ == "__main__":
    main()

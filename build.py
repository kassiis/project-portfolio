"""Build static pages from trusted, hand-edited project data. No network or third-party packages."""
from pathlib import Path
from html import escape
import json

root = Path(__file__).resolve().parent
projects = json.loads((root / "data/projects.json").read_text(encoding="utf-8-sig"))["projects"]


def card(project):
    # The demo is reviewed local HTML. All other fields are ordinary text.
    p = {k: escape(v) for k, v in project.items() if isinstance(v, str)}
    demo = project["demo"]
    figure = f'<figure>{demo}</figure>' if demo else ''
    return f"""<article id="{p['slug']}" data-category="{p['category']}">
    <header><h3>{p['name']}</h3><small>{p['language']}</small></header>
    <h4>{p['title']}</h4>
    <p>{p['description']}</p>
{figure}
    <details><summary>Read the case study</summary>
      <h5>Design choices</h5><p>{p['design']}</p>
      <h5>What I checked</h5><p>{p['validation']}</p>
      <h5>Limits</h5><p>{p['limits']}</p>
    </details>
    <a href="{p['url']}">Source on GitHub ↗</a>
    </article>"""


def render(name, **parts):
    html = (root / f"{name}.template").read_text(encoding="utf-8-sig")
    for key, value in parts.items():
        html = html.replace("{{" + key + "}}", value)
    (root / f"{name}.html").write_text(html, encoding="utf-8")


render("index", featured="\n".join(card(p) for p in projects if p["featured"]),
       more="\n".join(card(p) for p in projects if not p["featured"]),
       filters="".join(f'<button aria-pressed="{str(c == "All").lower()}">{escape(c)}</button>'
                       for c in ["All"] + sorted({p["category"] for p in projects})))
render("resume", work="\n".join(f'<h2><a href="{escape(p["url"])}">{escape(p["name"])}</a> · {escape(p["language"])}</h2><p>{escape(p["description"])}</p>' for p in projects if p["featured"]))

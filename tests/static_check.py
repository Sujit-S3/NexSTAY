"""Catch broken HTML fragments, duplicate IDs and missing local assets."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
from collections import Counter
import re
ROOT = Path(__file__).resolve().parents[1]
class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.refs = [], []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        for key in ("href", "src"):
            if key in attrs:
                self.refs.append(attrs[key])
page = Page()
page.feed((ROOT / "index.html").read_text())
assert not [name for name, count in Counter(page.ids).items() if count > 1], "duplicate ids"
for value in page.refs:
    target = urlsplit(value)
    if value.startswith("#") and len(value) > 1:
        assert target.fragment in page.ids, value
    elif not target.scheme and not target.netloc and target.path:
        assert (ROOT / target.path).is_file(), value
for filename in re.findall(r"""assets/[^'"\s]+""", (ROOT / "js/main.js").read_text()):
    assert (ROOT / filename).is_file(), filename
print("HTML fragments, IDs and assets verified.")

html = (ROOT / "index.html").read_text()
assert '<meta name="robots" content="noindex, follow">' in html
assert "No real listings, reservations, or payments." in html
assert 'name="email"' not in html  # Fail closed if JavaScript does not load.

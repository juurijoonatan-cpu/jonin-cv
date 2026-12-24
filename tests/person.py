"""A throwaway copy of the site with an invented person and a code made on the spot. Nothing here touches content/, v/ or .pass."""
import functools, http.server, json, os, pathlib, random, shutil, struct, subprocess, tempfile, threading, zlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
CHROME = "/usr/bin/google-chrome"
ARGS = ["--use-angle=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist", "--enable-unsafe-swiftshader",
        "--no-proxy-server", "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"]  # nothing leaves this machine, whatever a test does


def png(w, h, rgb):
    row = b"\0" + bytes(rgb) * w
    chunk = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d))
    return b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(row * h)) + chunk(b"IEND", b"")


T = "Invented sentence number %d about nothing in particular."
SITE = {
    "name": "Testi Henkilö",
    "hero": {"title": "Testi H.", "lines": ["Invented person", "Made for tests"], "intro": T % 1, "photo": "photo", "photoAlt": "A flat colour", "note": "off work"},
    "role": {"title": "Test role", "company": "Example Ltd", "logo": "tvo", "body": [T % 2, T % 3 + " " + T % 8]},
    "abroad": {"title": "Some years away", "lead": "Three towns", "body": T % 4,
               "cities": [{"name": "Oslo", "lat": 59.91, "lon": 10.75}, {"name": "Lyon", "lat": 45.76, "lon": 4.84}, {"name": "Bonn", "lat": 50.73, "lon": 7.1}],
               "legs": [{"year": "2001", "to": "Lyon", "who": "Example A"}, {"year": "2003", "to": "Bonn", "who": "Example B"}, {"year": "2005", "to": "Oslo", "who": "Example C"}],
               "studiedTitle": "Studied", "studied": [["Oslo", "Norway", "Course, School", "", [59.91, 10.75]], ["Lyon", "France", "Another course", "imd", [45.76, 4.84]]]},
    "priorities": {"title": "Three things", "items": [{"art": k, "title": k.title(), "body": T % 5} for k in ("shore", "flight", "coins")]},
    "track": {"title": "Earlier", "rows": [["2001–2003", "Tester", "Example Ltd", ["nokia"]]]},
    "ai": {"name": "AI", "beats": [{"h": "First words."}, {"count": [0, 100], "p": "Counted words."}, {"h": "Third words."}, {"h": "Last words."}]},
    "outside": {"title": "Outside", "items": [{"title": "Thing", "body": T % 6}]},
    "contact": {"title": "Contact", "reply": "Replies some day.", "email": "test@example.com", "linkedin": ["Profile", "https://example.com/"], "location": "Nowhere", "cv": "The CV"},
    "credit": ["Made by ", "Nobody", "https://example.com/", "."],
    "mailKey": "00000000-0000-0000-0000-000000000000",
}
CV = {
    "name": "Testi Henkilö", "title": ["Test", "person"], "under": [T % 7], "portrait": "photo.png", "availability": ["Never"],
    "contact": [["Email", "test@example.com", "mailto:test@example.com"]],
    "summary": {"title": "Summary", "lead": T % 8, "body": T % 9}, "projects": {"title": "Projects", "items": [["1", "Thing", T % 10]]},
    "expertise": {"title": "Expertise", "items": ["Testing"]},
    "experience": {"title": "Experience", "roles": [{"dates": "2001–2003", "titles": ["Tester"], "company": "Example Ltd", "stat": ["1", "thing"], "bullets": [T % 11]}]},
    "education": {"title": "Education", "schools": [["2000", "Degree", "School"]], "execTitle": "More", "exec": [["2004", "Course", "School"]]},
    "boards": {"title": "Boards", "roles": [{"dates": "2006", "titles": ["Member"], "company": "Example Club"}]},
    "tools": {"title": "Tools", "blocks": [["Tool", "Hammer"]], "languages": [["Esperanto", "Some"]]}, "pdf": "cv.pdf", "pdfName": "test.pdf",
}


def run(at, *cmd, ok=True, env=None):
    e = {k: v for k, v in os.environ.items() if k != "SITE_PASS"}
    e.update(env or {})
    r = subprocess.run(cmd, cwd=at, capture_output=True, text=True, env=e)
    if ok and r.returncode:
        raise SystemExit(f"{' '.join(map(str, cmd))} failed:\n{r.stdout}{r.stderr}")
    return r


class Copy:
    """with Copy() as c: c.url, c.code, c.at"""

    def __enter__(self):
        self.tmp = tempfile.mkdtemp(prefix="jj-test-")
        self.at = pathlib.Path(self.tmp) / "site"
        self.at.mkdir()
        for n in ("src", "tools"):
            shutil.copytree(ROOT / n, self.at / n)
        for n in ("build.mjs", "package.json"):
            shutil.copy(ROOT / n, self.at / n)
        files = self.at / "content" / "files"
        files.mkdir(parents=True)
        (self.at / "content/site.json").write_text(json.dumps(SITE))
        (self.at / "content/cv.json").write_text(json.dumps(CV))
        (files / "photo.png").write_bytes(png(110, 100, (120, 150, 165)))
        (files / "cv.pdf").write_bytes(b"%PDF-1.4\n%invented\n")
        run(self.at, "node", "tools/vault.mjs", "new")
        self.code = (self.at / ".pass").read_text().strip()
        run(self.at, "node", "build.mjs")
        self.hits = []
        hits = self.hits

        class H(http.server.SimpleHTTPRequestHandler):
            def log_message(self, *a):
                hits.append(self.path)

        self.srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(self.at)))
        threading.Thread(target=self.srv.serve_forever, daemon=True).start()
        self.url = f"http://127.0.0.1:{self.srv.server_port}/"
        return self

    def __exit__(self, *a):
        self.srv.shutdown()
        shutil.rmtree(self.tmp, ignore_errors=True)


def wrong(code):
    """A code of the same shape that is not the right one"""
    while True:
        c = "-".join("".join(random.choice("abcdefghjkmnpqrstuvwxyz") for _ in range(4)) for _ in range(3))
        if c != code:
            return c

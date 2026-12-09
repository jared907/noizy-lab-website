"""Serve the local portfolio, excluding repository metadata and source originals."""

from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
PUBLIC_FILES = {
    "/", "/index.html", "/ads.txt", "/style.css", "/portfolio.js", "/icons.svg",
    "/fonts/barlow-condensed-semibold.ttf", "/fonts/OFL.txt",
    "/photos/noizy-lab-wordmark.png", "/photos/ppwhiteonblack.png", "/photos/tuner-empire.jpg",
    "/photos/hot-import-nights.jpg", "/photos/rx7-transformation.jpg",
    "/photos/nsx-1440.jpg", "/photos/nsx-800.jpg",
    "/photos/rx7-800.jpg", "/photos/mr2-800.jpg",
    "/products/car-show-board-builder.jpg", "/products/taystbud.png",
}


class PreviewHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def send_head(self):
        if self.headers.get("Host") not in {"localhost:8765", "127.0.0.1:8765"}:
            self.send_error(HTTPStatus.BAD_REQUEST)
            return None
        if self.path.split("?", 1)[0] not in PUBLIC_FILES:
            self.send_error(HTTPStatus.NOT_FOUND)
            return None
        return super().send_head()

    def end_headers(self):
        self.send_header("Content-Security-Policy", "frame-ancestors 'none'")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 8765), PreviewHandler) as server:
        server.serve_forever()

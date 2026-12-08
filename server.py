"""Local Wishwell server with media upload, HTTP Range video streaming, and site-config lock."""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import mimetypes
import os
import pathlib
import re
import subprocess
import sys
import time

BASE_DIR = pathlib.Path(__file__).resolve().parent
CONFIG_PATH = BASE_DIR / "site-config.js"
MEDIA_DIR = BASE_DIR / "media"
MAX_PUBLISH_BYTES = 12 * 1024 * 1024
MAX_MEDIA_BYTES = 250 * 1024 * 1024

ALLOWED_SLOT_RE = re.compile(r"^(script|letters|modern|golden|storybook)-\d+$")
ALLOWED_EXTS = {".mp4", ".webm", ".mov", ".m4v", ".ogg", ".jpg", ".jpeg", ".png", ".webp"}

# Ensure modern video MIME types are always registered on Windows
mimetypes.add_type("video/mp4", ".mp4")
mimetypes.add_type("video/mp4", ".m4v")
mimetypes.add_type("video/webm", ".webm")
mimetypes.add_type("video/quicktime", ".mov")


def strip_audio_if_possible(video_path: pathlib.Path):
    """Remove audio tracks from last-slide book videos when imageio_ffmpeg is available."""
    try:
        import imageio_ffmpeg
        ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        return
    tmp = video_path.with_suffix(f".silent{video_path.suffix}")
    try:
        res = subprocess.run(
            [ffmpeg_exe, "-y", "-i", str(video_path), "-c:v", "copy", "-an", "-movflags", "+faststart", str(tmp)],
            capture_output=True,
            timeout=30,
        )
        if res.returncode == 0 and tmp.exists() and tmp.stat().st_size > 0:
            os.replace(tmp, video_path)
    except Exception:
        pass
    finally:
        if tmp.exists():
            try:
                tmp.unlink()
            except OSError:
                pass


def is_already_locked() -> bool:
    if not CONFIG_PATH.exists():
        return False
    text = CONFIG_PATH.read_text(encoding="utf-8", errors="ignore").strip()
    if not text or text == "window.WISHWELL_SITE_CONFIG = null;":
        return False
    prefix = "window.WISHWELL_SITE_CONFIG ="
    if not text.startswith(prefix):
        return False
    payload = text[len(prefix):].rstrip("; \r\n")
    try:
        parsed = json.loads(payload)
        return isinstance(parsed, dict) and bool(parsed.get("locked"))
    except ValueError:
        return False


class WishwellHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        self.send_header("Accept-Ranges", "bytes")
        super().end_headers()

    def _send_json(self, status_code: int, body: dict):
        encoded = json.dumps(body).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(encoded)))
        self.end_headers()
        self.wfile.write(encoded)

    def do_GET(self):
        range_header = self.headers.get("Range")
        clean_path = self.path.split("?", 1)[0]
        if range_header and clean_path != "/":
            fs_path = pathlib.Path(self.translate_path(clean_path))
            if fs_path.is_file():
                self._serve_byte_range(fs_path, range_header)
                return
        super().do_GET()

    def _serve_byte_range(self, fs_path: pathlib.Path, range_header: str):
        file_size = fs_path.stat().st_size
        match = re.match(r"bytes=(\d*)-(\d*)", range_header.strip())
        if not match:
            super().do_GET()
            return

        start_str, end_str = match.groups()
        start = int(start_str) if start_str else 0
        end = int(end_str) if end_str else file_size - 1
        end = min(end, file_size - 1)

        if start > end or start >= file_size:
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{file_size}")
            self.end_headers()
            return

        chunk_len = end - start + 1
        ctype = self.guess_type(str(fs_path))
        self.send_response(206)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Range", f"bytes {start}-{end}/{file_size}")
        self.send_header("Content-Length", str(chunk_len))
        self.end_headers()

        with fs_path.open("rb") as fh:
            fh.seek(start)
            remaining = chunk_len
            while remaining > 0:
                buf = fh.read(min(65536, remaining))
                if not buf:
                    break
                self.wfile.write(buf)
                remaining -= len(buf)

    def do_POST(self):
        if self.path == "/api/publish":
            self._handle_publish()
            return
        if self.path == "/api/upload-media":
            self._handle_upload_media()
            return
        self._send_json(404, {"ok": False, "error": "Not found"})

    def _handle_upload_media(self):
        if is_already_locked():
            self._send_json(403, {"ok": False, "error": "Website is locked."})
            return

        slot_key = (self.headers.get("X-Slot-Key") or "").strip()
        ext = (self.headers.get("X-File-Ext") or ".mp4").strip().lower()
        if not ALLOWED_SLOT_RE.match(slot_key):
            self._send_json(400, {"ok": False, "error": "Invalid slot key"})
            return
        if ext not in ALLOWED_EXTS:
            self._send_json(400, {"ok": False, "error": "Unsupported media type"})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_json(400, {"ok": False, "error": "Invalid Content-Length"})
            return

        if length <= 0 or length > MAX_MEDIA_BYTES:
            self._send_json(400, {"ok": False, "error": "Media file exceeds 250 MB limit"})
            return

        MEDIA_DIR.mkdir(parents=True, exist_ok=True)
        # Clean up any older uploaded media for the same slot key to avoid orphan files
        for existing in MEDIA_DIR.glob(f"{slot_key}-*"):
            try:
                existing.unlink()
            except OSError:
                pass

        filename = f"{slot_key}-{int(time.time() * 1000)}{ext}"
        dest = MEDIA_DIR / filename

        remaining = length
        with dest.open("wb") as out:
            while remaining > 0:
                chunk = self.rfile.read(min(65536, remaining))
                if not chunk:
                    break
                out.write(chunk)
                remaining -= len(chunk)

        if slot_key.startswith("storybook-") and ext in {".mp4", ".webm", ".mov", ".m4v"}:
            strip_audio_if_possible(dest)

        self._send_json(200, {"ok": True, "url": f"media/{filename}"})

    def _handle_publish(self):
        if is_already_locked():
            self._send_json(
                403,
                {"ok": False, "error": "Website is already locked and cannot be modified."},
            )
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self._send_json(400, {"ok": False, "error": "Invalid Content-Length"})
            return

        if length <= 0 or length > MAX_PUBLISH_BYTES:
            self._send_json(400, {"ok": False, "error": "Payload size out of bounds"})
            return

        raw = self.rfile.read(length)
        try:
            data = json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            self._send_json(400, {"ok": False, "error": "Invalid JSON payload"})
            return

        if not isinstance(data, dict):
            self._send_json(400, {"ok": False, "error": "Config must be an object"})
            return

        data["locked"] = True
        js_output = "window.WISHWELL_SITE_CONFIG = " + json.dumps(data, ensure_ascii=False) + ";\n"
        CONFIG_PATH.write_text(js_output, encoding="utf-8")
        self._send_json(200, {"ok": True, "locked": True})


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    bind_host = os.environ.get("WISHWELL_HOST", "127.0.0.1")
    server = ThreadingHTTPServer((bind_host, port), WishwellHandler)
    print(f"Serving Wishwell on http://{bind_host}:{port}", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()

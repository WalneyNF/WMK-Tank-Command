"""Servidor local WMK: apenas localhost, sem dependencias externas."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import functools
import threading
import webbrowser

def main():
    root = Path(__file__).resolve().parent
    if not (root / "index.html").is_file():
        raise SystemExit("Extraia o projeto completo antes de iniciar.")
    handler = functools.partial(SimpleHTTPRequestHandler, directory=str(root))
    SimpleHTTPRequestHandler.extensions_map.update({".mjs": "text/javascript", ".js": "text/javascript"})
    for port in range(8000, 8100):
        try:
            server = ThreadingHTTPServer(("127.0.0.1", port), handler)
            break
        except OSError:
            continue
    else:
        raise SystemExit("Nenhuma porta livre entre 8000 e 8099.")
    url = f"http://127.0.0.1:{port}/index.html"
    print(f"WMK Tank Command: {url}", flush=True)
    print("Mantenha esta janela aberta. Ctrl+C encerra o servidor.", flush=True)
    try:
        threading.Thread(target=webbrowser.open, args=(url,), daemon=True).start()
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor encerrado.")
    finally:
        server.server_close()

if __name__ == "__main__":
    main()

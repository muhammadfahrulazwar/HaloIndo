"""Standard-library checks for static distribution and scoped offline assets."""
from pathlib import Path
import json,re,http.server,threading,functools,urllib.request
root=Path(__file__).resolve().parents[1]
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=root));threading.Thread(target=srv.serve_forever,daemon=True).start()
try:
    base=f'http://127.0.0.1:{srv.server_port}/';html=(root/'index.html').read_text();sw=(root/'sw.js').read_text();manifest=json.loads((root/'manifest.webmanifest').read_text())
    assert manifest['scope']==manifest['start_url']=='./'
    assert manifest['name']=='Halo Indo — Learn Indonesian' and manifest['short_name']=='Halo Indo'
    assert '<title>Halo Indo — Learn Indonesian</title>' in html
    assert 'haloindo-v0.4.0' in sw
    assets=re.search(r'const ASSETS=\[(.*?)\];',sw).group(1)
    files=re.findall(r"'([^']+)'",assets)
    assert './' in files and './index.html' in files
    for asset in files:
        with urllib.request.urlopen(base+asset) as r: assert r.status==200 and r.read(),asset
    for asset in re.findall(r'(?:src|href)="([^"#]+)"',html):
        assert (root/asset).exists(),asset
    assert all('./'+f in files for f in ['src/app.js','src/progress.js','src/curriculum.js','src/a1-more.js','src/a2.js','src/audio-manifest-a2.js','styles.css'])
    print(f'PASS manifest scope and HTTP 200 for {len(files)} offline assets; HTML references resolve')
finally:srv.shutdown()

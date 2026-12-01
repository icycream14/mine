from pathlib import Path
import hashlib, re
root = Path(__file__).resolve().parent.parent / 'dist'
html = (root / 'index.html').read_text()
for filename in ['game.js', 'style.css', 'character-rig.js', 'rig-manifest.js', 'reference2483-art.js', 'reference-art.js', 'reference-art.css', 'pixel-art.js', 'equipment-art.js']:
    source = root / filename
    digest = hashlib.sha256(source.read_bytes()).hexdigest()[:10]
    target = source.stem + '.' + digest + source.suffix
    # A release contains one immutable copy of each runtime source.  Keeping every
    # historical fingerprint silently bloats the mobile download/archive and makes
    # it harder to prove which bytes are the release candidate.
    fingerprint = re.compile(
        '^' + re.escape(source.stem) + r'\.[0-9a-f]{8,64}' +
        re.escape(source.suffix) + '$'
    )
    for candidate in root.iterdir():
        if candidate.is_file() and candidate.name != target and fingerprint.fullmatch(candidate.name):
            candidate.unlink()
    (root / target).write_bytes(source.read_bytes())
    html = re.sub(r'"' + re.escape(source.stem) + r'(?:\.[0-9a-f]{8,64})?' + re.escape(source.suffix) + r'"', '"' + target + '"', html)
(root / 'index.html').write_text(html)
print('Asset references synchronized')

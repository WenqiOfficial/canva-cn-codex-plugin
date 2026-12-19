"""Build deterministic, self-contained release archives from the verified checkout."""
import base64
import hashlib
import json
from pathlib import Path, PurePosixPath
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

root = Path(__file__).resolve().parent.parent
lock = json.loads((root / "upstream.lock.json").read_bytes())
version = lock["version"]
out = root / "dist" / ("v" + version)
out.mkdir(parents=True, exist_ok=True)
expected = set(lock["sources"]) | set(lock["extensions"])
common = {name: (root / name).read_bytes() for name in ("LICENSE", "NOTICE")}
checks = []


def bundle(name, entries, prefix="canva-cn", modes=None):
    target = out / (name + ".zip")
    with ZipFile(target, "w") as archive:
        for rel, data in sorted(entries.items()):
            path = PurePosixPath(rel)
            if path.is_absolute() or ".." in path.parts or "\\" in rel or ":" in rel:
                raise ValueError("Invalid archive path " + rel)
            info = ZipInfo(prefix + "/" + rel)
            info.create_system = 3
            info.external_attr = int((modes or {}).get(rel, "100644"), 8) << 16
            archive.writestr(info, data, compress_type=ZIP_DEFLATED)
    with ZipFile(target) as archive:
        if archive.testzip() or len(archive.namelist()) != len(entries):
            raise ValueError("Archive failed integrity check")
        if modes is None:
            skills = [p.split("/")[-2] for p in archive.namelist() if p.endswith("/SKILL.md")]
            if set(skills) != expected or len(skills) != len(expected):
                raise ValueError("Unexpected skill inventory in " + name)
    digest = hashlib.sha256(target.read_bytes()).hexdigest()
    checks.append(digest + "  " + target.name)
    print(target.name, len(entries), "files")


def folder(directory, prefix=""):
    source = root / directory
    return {prefix + f.relative_to(source).as_posix(): f.read_bytes()
            for f in source.rglob("*") if f.is_file() and not f.is_symlink()}


def metadata(*paths):
    return {p: (root / p).read_bytes() for p in paths}


codex = folder("plugins/canva-cn", "plugins/canva-cn/")
bundle("canva-cn-codex-plugin-v" + version, {
    **codex, **common, **metadata(".agents/plugins/marketplace.json", "README.md", "upstream.lock.json")
})
for client in ("claude", "antigravity"):
    bundle("canva-cn-" + client + "-v" + version, {
        **folder("plugins/canva-cn-" + client), **common
    })
# Expand the workspace link so Cursor works on Windows even without symlink support.
bundle("canva-cn-cursor-v" + version, {
    **folder("plugins/canva-cn-cursor/skills", ".cursor/skills/"),
    **common, **metadata(".cursor/mcp.json", ".cursor/README.md")
})
bundle("canva-cn-agent-skills-v" + version, {
    **folder("plugins/canva-cn/skills", "skills/"), **common,
    "mcp.json": (root / "plugins/canva-cn-antigravity/mcp.json").read_bytes(),
    "README.md": (root / "docs/agent-skills.md").read_bytes()
})

# Use the locked blobs directly so archive content cannot be changed by Git filters or autocrlf.
snapshot = json.loads((root / lock["snapshot"]["path"]).read_bytes())
source = {}
modes = {}
for path, entry in snapshot["files"].items():
    blob = snapshot["blobs"][entry["oid"]]
    data = ("\n".join(blob["lines"]).encode() if "lines" in blob else base64.b64decode(blob["base64"], validate=True))
    if hashlib.sha1(b"blob %d\0" % len(data) + data).hexdigest() != entry["oid"]:
        raise ValueError("Upstream blob mismatch for " + path)
    source[path], modes[path] = data, entry["mode"]
bundle("canva-skills-upstream-" + lock["revision"], source, "canva-skills", modes)
(out / "SHA256SUMS").write_bytes(("\n".join(checks) + "\n").encode())

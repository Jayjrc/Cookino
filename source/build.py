"""Joins the parts in source/page and source/code into index.html.
Run it from anywhere:  python3 source/build.py
Check only, change nothing:  python3 source/build.py --check"""
import pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parent / "index.html"

page = sorted((HERE / "page").glob("*.html"))
# the folders in source/code are only for finding things. The numbers give the order
code = sorted((HERE / "code").rglob("*.js"), key=lambda p: p.name)
# the last page part closes the game, so all the code goes before it
parts = page[:-1] + code + page[-1:]
text = "".join(p.read_text(encoding="utf-8") for p in parts)

if "--check" in sys.argv:
    same = OUT.read_text(encoding="utf-8") == text
    print("index.html matches the parts" if same else "index.html is different from the parts. Run: python3 source/build.py")
    sys.exit(0 if same else 1)

with open(OUT, "w", encoding="utf-8", newline="\n") as f:
    f.write(text)
print(f"index.html is ready: {len(parts)} parts, {len(text) // 1024} KB")

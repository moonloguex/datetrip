"""Recreate the compact UI font. Build and tests use the checked-in WOFF2."""
from pathlib import Path
from fontTools import subset
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parents[1] / "client"
source = root.parent / "fonts/PretendardVariable.woff2"
target = root / "assets/DateTripUI.woff2"
font = TTFont(source, recalcTimestamp=False)
options = subset.Options()
options.name_IDs = ["*"]
options.name_languages = ["*"]
options.name_legacy = True
characters = {ord(c) for filename in ["index.html", "app.js", "maps.js", "style.css"]
              for c in (root / filename).read_text(encoding="utf-8")}
characters.update(range(32, 127))
characters.update(map(ord, "“”‘’–—·…→×＋"))
cmap = font.getBestCmap()
selected = characters.intersection(cmap)
subsetter = subset.Subsetter(options=options)
subsetter.populate(unicodes=selected)
subsetter.subset(font)
# Give the derivative its own family, unique ID and PostScript names.
names = {1:"DateTrip UI", 3:"1.0;DateTripUI-Regular", 4:"DateTrip UI Regular",
         6:"DateTripUI-Regular", 16:"DateTrip UI", 21:"DateTrip UI", 25:"DateTripUI"}
for record in font["name"].names:
    if record.nameID in names:
        record.string = names[record.nameID].encode(record.getEncoding())
    elif record.nameID > 255 and "Pretendard" in record.toUnicode():
        record.string = record.toUnicode().replace("Pretendard", "DateTripUI").encode(record.getEncoding())
font.flavor = "woff2"
font.save(target)
out = TTFont(target)
assert selected.issubset(out.getBestCmap()) and "fvar" in out
assert not any("Pretendard" in n.toUnicode() for n in out["name"].names if n.nameID in names)
print("Original and UI font bytes:",source.stat().st_size,target.stat().st_size)
print("UI glyph coverage:",len(selected),"characters. System fallback:",sorted(chr(x) for x in characters-set(cmap) if x>31))

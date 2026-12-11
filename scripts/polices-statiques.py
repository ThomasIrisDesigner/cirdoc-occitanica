"""Fabrique les polices statiques du site (public/integration/fonts/).

Sources : google/fonts, dossiers ofl/bricolagegrotesque et ofl/sourceserif4
(fichiers variables BricolageGrotesque[opsz,wdth,wght].ttf, SourceSerif4[opsz,wght].ttf,
SourceSerif4-Italic[opsz,wght].ttf). Une coupe par graisse et par taille optique,
sous-ensemble latin étendu (occitan, français, catalan).

Usage : python scripts/polices-statiques.py <dossier des sources> public/integration/fonts
Demande fonttools et brotli (pip install fonttools brotli).
"""
import sys, os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools import subset

SRC = sys.argv[1]; OUT = sys.argv[2]
UNICODES = "U+0020-007E,U+00A0-024F,U+02BC,U+02C6,U+02DA,U+02DC,U+0300-0301,U+0308,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2715"
WNAME = {400: "Regular", 500: "Medium", 600: "SemiBold", 700: "Bold", 800: "ExtraBold"}
CUTS = [
  ("BricolageGrotesque[opsz,wdth,wght].ttf", "Bricolage Grotesque 14pt", "BricolageGrotesque-14pt", {"opsz": 14, "wdth": 100}, [400, 500, 600, 700], False),
  ("BricolageGrotesque[opsz,wdth,wght].ttf", "Bricolage Grotesque 36pt", "BricolageGrotesque-36pt", {"opsz": 36, "wdth": 100}, [600, 700, 800], False),
  ("SourceSerif4[opsz,wght].ttf", "Source Serif 4 13pt", "SourceSerif4-13pt", {"opsz": 13}, [400], False),
  ("SourceSerif4[opsz,wght].ttf", "Source Serif 4 18pt", "SourceSerif4-18pt", {"opsz": 18}, [400, 600, 700], False),
  ("SourceSerif4-Italic[opsz,wght].ttf", "Source Serif 4 18pt", "SourceSerif4-18pt", {"opsz": 18}, [400], True),
  ("SourceSerif4[opsz,wght].ttf", "Source Serif 4 24pt", "SourceSerif4-24pt", {"opsz": 24}, [400], False),
  ("SourceSerif4[opsz,wght].ttf", "Source Serif 4 30pt", "SourceSerif4-30pt", {"opsz": 30}, [600, 700], False),
]
for src, family, stem, axes, weights, italic in CUTS:
    for w in weights:
        f = TTFont(os.path.join(SRC, src))
        inst = instantiateVariableFont(f, dict(axes, wght=w), updateFontNames=False)
        style = ("Italic" if w == 400 else WNAME[w] + "Italic") if italic else WNAME[w]
        name = inst["name"]
        for rec in list(name.names):
            if rec.nameID in (16, 17, 21, 22, 25): name.removeNames(nameID=rec.nameID)
        name.setName(family, 1, 3, 1, 0x409); name.setName(style, 2, 3, 1, 0x409)
        name.setName(f"{family} {style}", 4, 3, 1, 0x409); name.setName(f"{stem}-{style}", 6, 3, 1, 0x409)
        inst["OS/2"].usWeightClass = w
        opts = subset.Options(); opts.flavor = "woff2"; opts.layout_features = ["*"]; opts.name_IDs = ["*"]; opts.notdef_outline = True
        sub = subset.Subsetter(opts); sub.populate(unicodes=subset.parse_unicodes(UNICODES)); sub.subset(inst)
        path = os.path.join(OUT, f"{stem}-{style}.woff2")
        inst.flavor = "woff2"; inst.save(path)
        print(os.path.basename(path), os.path.getsize(path)//1024, "Ko")

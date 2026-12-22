"""Validate the bundled CC-BY 4.0 OEWN WNDB dictionary before packing an APK."""
import sys, zipfile
from pathlib import PurePosixPath
p=sys.argv[1]
with zipfile.ZipFile(p) as z:
    entries={PurePosixPath(x).name:x for x in z.namelist()}
    for pos in ("noun","verb","adj","adv"):
        for prefix in ("index.","data."):
            assert prefix+pos in entries, "Missing WordNet "+prefix+pos
    idx=z.read(entries["index.noun"]).decode("utf-8")
    line=next(x for x in idx.splitlines() if x.startswith("book "))
    parts=line.split()
    offset=int(parts[6+int(parts[3])])
    data=z.read(entries["data.noun"])
    sense=data[offset:].split(b"\n",1)[0]
    assert b"|" in sense and int(sense.split()[0]) == offset, "WordNet byte offset check failed"
    assert z.testzip() is None
print("Validated WordNet archive and a real noun definition.")

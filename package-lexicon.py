"""Pack the pinned WNDB files byte-for-byte, including their original licence."""
from pathlib import Path
import sys,zipfile
with zipfile.ZipFile(sys.argv[1],"w",zipfile.ZIP_DEFLATED) as z:
 for p in ("noun","verb","adj","adv"):
  for kind in ("index.","data."):
   f=Path(sys.argv[2])/(kind+p)
   z.write(f,f.name)

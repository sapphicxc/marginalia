#!/usr/bin/env python3
"""Resize Marginalia's original wax seal icon for Android and PWA.
The 512px master icon is already bundled. Optional: Pillow is needed to regenerate derivatives.
"""
from PIL import Image
from pathlib import Path
root=Path(__file__).resolve().parent
im=Image.open(root/'icon-512.png').convert('RGB').resize((192,192),Image.Resampling.LANCZOS)
im.save(root/'icon-192.png',optimize=True)
(root/'android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png').write_bytes((root/'icon-192.png').read_bytes())

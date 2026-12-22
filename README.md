# Marginalia 1.4

An offline-first personal library and reading companion, intentionally sapphic, queer and curious. No subscription is necessary for reading, the library, daily excerpts, poetry, or saved words.

## PC
Run `python build.py` (Python 3, standard library only) and open Marginalia.html. For optional local model access, use Start-Windows.bat or `python serve.py`, then open the local address shown; Ollama must be running. Browser data is origin-specific, so export a backup before switching browser, paths or server.

## Android
The Android app uses the same built-in reader in a Java WebView shell with native file picking, Android Back and native export. See [BUILD-ANDROID.md](BUILD-ANDROID.md). No Android Studio required when using GitHub Actions. The APK must be built and tested on a device before treating it as stable.

## Data ownership
Books, notes, reading position and saved passages are local to each device. Use Settings backups to migrate them. Your private GitHub repository should contain only source and assets, never your imported books or signing key.

## Maintenance
See [MAINTAINING.md](MAINTAINING.md) for the folder map, AI boundaries, test and migration advice. The source is editable without a ChatGPT account. Third-party PDF.js and font license texts are under vendor/.

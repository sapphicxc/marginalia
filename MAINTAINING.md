# Maintain Marginalia independently

## Source layout
- src/shell.html + editorial.css: interface and themes.
- core.js, epub.js, stable.js, edition.js: reader, navigation, importing, PDF/EPUB, storage.
- catalog.js, editorial.js, companion.js, librarian.js, intelligence.js: reading recommendations, snippets and metadata, optional local AI.
- verse.js: selected poems, poem discovery and interpretation.
- dictionary.js: integrated word lookup, offline WordNet installer and API fallback.
- android.js: native bridge for Android file export and Back.
- vendor/: bundled PDF.js, fonts and license files.
- build.py: creates a self-contained desktop HTML plus a PWA index.
- serve.py: optional local PC server and Ollama connector.
- android/: native Android wrapper; .github/workflows/: reproducible APK build.

## AI
The core reader does not require AI. Ollama is optional on PC; it is not bundled into the APK, and PC Ollama is not automatically reachable by the phone. Online metadata and dictionary services are optional and external. AI-generated literary interpretation is not a verified historical source; do not treat generated quotations as evidence. Preserve this distinction when extending the app. Discover/Wander is deferred rather than expanded in this release.

## Portability and privacy
Preserve application ID org.marginalia.reader and the signing key. Desktop browser and Android WebView keep their own storage; no automatic cloud sync. IndexedDB contains books/indexes; localStorage holds settings and progress. Export through Settings and keep originals. WordNet pack has its own IndexedDB and can be reinstalled. Do not put private reading history, books, passwords or keys in GitHub. No patient data belongs here. Backups are unencrypted files; keep securely.

## Testing
For Node tests install npm dev dependency xml-js (npm install), then npm test. For browser smoke testing install Playwright separately; see tests/browser-smoke.cjs. Python 3 rebuild is dependency-free. Android device testing remains necessary. Future developers or AI assistants can modify this entire project with ordinary tools: a text editor, Python, Git, and Android build tools. Preserve third-party licenses and source notices.

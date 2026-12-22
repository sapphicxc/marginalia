# Build and install Marginalia on Android

The repository may be public. Never upload any private keys, passwords, libraries or reading data. **Public Actions artifacts are not private storage.**

## First test build (GitHub)
1. Open the repository's Actions tab; enable Actions if prompted.
2. Choose **Build Marginalia APK** and **Run workflow**, branch main. Leave **Build stable release** unchecked.
3. When the job passes, download **Marginalia-Android** and extract Marginalia.apk. Transfer it to your phone and install using your file manager. Grant install permission only to that trusted file manager if prompted.
4. This is a separate preview app (application ID org.marginalia.reader.preview). Its temporary debug signing key can change between builds. Do not rely on it for permanent library storage. Back up before reinstalling or migrating.

## Permanent signed release
Create a private PKCS12 keystore on your own computer with JDK keytool, alias marginalia, RSA 2048, validity 10000, and a strong password. Keep the .p12 and password offline. Encode the file as base64 on your machine and enter it directly into GitHub repository Settings → Secrets and variables → Actions as MARGINALIA_SIGNING_KEY. Enter the password as MARGINALIA_SIGNING_PASSWORD. Never commit or chat either secret. Then run the workflow with **Build stable release** checked. The release uses org.marginalia.reader without the preview suffix. Retain the signing key and increase versionCode for future updates; the APK can be public but the key must remain private. Export your preview library before migrating. 
## Local build alternative
JDK 17, Gradle 8.10.2, Android SDK platform 35/build-tools 35.0.0. Set ANDROID_HOME and local SDK path. Run python build.py, create android/app/src/main/assets, copy Marginalia.html there as index.html, then cd android and gradle :app:assembleDebug. Debug builds use a different key; don't mix them with the signed release. A signed release uses MARGINALIA_KEYSTORE_PATH and MARGINALIA_KEYSTORE_PASSWORD as environment variables, with alias marginalia.

## Moving your library
On PC use Settings to export a backup. On phone use Settings import backup, or transfer the original EPUB/PDF files and notes/progress backup. A full backup may be large and memory-intensive (native export currently caps at 512 MiB); for large libraries prefer notes/progress plus original files. Install the WordNet dictionary separately. Test a small sample backup before migrating the whole library.

## First device test
Import an EPUB and PDF; turn pages, switch reading theme, use Back to close dialog then exit reader; check word lookup; save a bookmark and restart; export and reimport a small backup. Test split-screen/rotation. No device-side build or runtime test is implied by a successful compile.

# YOGESH DCA PRO (starter)

This is an original starter implementation inspired by the broad learning features discussed from the supplied APK. It does not copy the APK's proprietary source code, artwork, or exact UI.

## Run in Termux
```bash
pkg update -y
pkg install nodejs-lts git unzip -y
cd ~
unzip YOGESH-DCA-PRO.zip
cd YOGESH-DCA-PRO
npm install
npm run dev
```

Open the local URL shown by Vite in your mobile browser.

## Android setup
```bash
npx cap add android
npm run build
npx cap sync android
```
Build the APK using Android Studio or a GitHub Actions Android build workflow.

## Important
The AI Tutor is currently a demo UI. Do not put a Gemini API key in frontend JavaScript. Add a small backend that keeps the key secret before enabling live AI responses. The 14-day curriculum, exact lesson text, quiz bank, progress rules, and audio asset still need to be implemented and tested in later steps.

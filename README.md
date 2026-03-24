# AI Voice Assistant

Production-ready mobile app-style voice assistant web app.

## Features
- Modern glassmorphism/neon UI (mobile-first)
- Web Speech API (voice → text → action/speech)
- Commands: YouTube, weather, Google search fallback
- Smooth animations & loading states
- Vercel deployment ready
- APK/WebView compatible

## Quick Start
1. Open `index.html` in browser (HTTPS required for mic)
2. Tap mic button & grant microphone permission
3. Speak commands like:
   - "open youtube"
   - "open youtube and play song name"
   - "weather"
   - Any question → Google search

## Deployment
```
npm i -g vercel
vercel --prod
```

## APK Conversion
Use Android WebView to wrap as native app.

## Browser Support
- Chrome, Safari, Firefox (HTTPS required for microphone)

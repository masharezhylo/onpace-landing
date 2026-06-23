# Onpace — Landing Page

The marketing landing page for **Onpace**, a swim-coaching app that pairs swimmers
with a certified coach and a training program built on sports science.

Built as a standalone web project with **Vite + React + [react-native-web](https://necolas.github.io/react-native-web/)**,
so the page shares the exact React Native component code used in the Onpace app
(phone mockups, theme, animations) while shipping as a normal static website.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # static build → dist/
npm run preview    # serve the production build
```

## How the RN code runs on the web

`vite.config.ts` aliases the native-only deps to web equivalents:

| Native import | Web alias |
| --- | --- |
| `react-native` | `react-native-web` |
| `lucide-react-native` | `lucide-react` |
| `expo-linear-gradient` | `src/shims/expo-linear-gradient.tsx` (CSS `linear-gradient`) |

Fonts (Inter Tight + Instrument Serif) load via Google Fonts in `index.html`,
where `@font-face … src: local(...)` aliases map the Expo-style family names
(e.g. `InterTight_700Bold`) onto the loaded families — no source changes needed.

## Structure

```
src/
  screens/LandingScreen.tsx   # the whole page (hero, sections, comparison, reviews, CTA, footer)
  components/PhoneMockup.tsx   # iPhone frame wrapper for the in-app previews
  hooks/useFloat.ts           # bobbing animation for the floating cards
  theme/colors.ts             # brand palette (navy / blue / aqua)
  shims/expo-linear-gradient.tsx
  App.tsx / main.tsx          # mount via AppRegistry (RNW)
```

## TODO before launch

- Point `APP_STORE_URL` in `src/screens/LandingScreen.tsx` at the real App Store listing.
- Swap the placeholder stock photos (Unsplash / pravatar URLs) for real brand assets.

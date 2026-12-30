# Happy New Year 2027 | GiftifyMe248

An interactive, five-scene New Year greeting: a magic door, a 3D gift box, a character
parade, a fireworks show and a farewell with WhatsApp sharing. No backend, no forms.

## Install

Needs [Node.js](https://nodejs.org) 20.19 or newer (22 LTS recommended).

```bash
npm install
```

## Run locally

```bash
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

To try it on your phone on the same Wi-Fi: `npm run dev -- --host`, then open the "Network" address.

## Deploy to Vercel

**From GitHub (easiest)**
1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New > Project** and import it.
3. Keep the detected Vite settings and press **Deploy**.

**From your terminal**
```bash
npx vercel          # preview deployment (asks you to log in the first time)
npx vercel --prod   # live site
```

**After the first deploy**
- The WhatsApp button shares whatever address the site is opened on.
- The link-preview image uses your Vercel production domain automatically.
- Using a custom domain? Add the environment variable `VITE_SITE_URL=https://yourdomain.com`
  in Vercel (Settings > Environment Variables) and redeploy.
- Share the production address, not a preview deployment address (previews can require a login).

## Structure

```
public/            favicon, touch icon, link-preview image
src/
  App.jsx          scene order and transitions
  share.js         WhatsApp message (edit the greeting here)
  assets/          castle silhouette
  audio/sound.js   music and sound effects
  characters/      bunny, teddy, penguin, fairy (SVG)
  components/      sky, door, gift box, fireworks, star heart, dove letter, fairy helper
  effects/         canvas drawing and firework physics
  scenes/          Entrance, GiftScene, Parade, Celebration, Finale
  styles/          CSS
```

## Customise

| Change | Where |
| --- | --- |
| Text on a screen | `src/scenes/*.jsx` |
| WhatsApp message | `src/share.js` |
| The dove's letter | `src/components/DoveLetter.jsx` |
| Colours | variables at the top of `src/styles/base.css` |
| Firework types and order | `TYPES` in `src/effects/fireworks.js` |
| Music | `MELODY`, `BASS`, `CHORDS` in `src/audio/sound.js` |

## Notes

- **Sound** is generated in the browser (Web Audio), so there are no audio files or licences.
  Firework bangs have a crack, deep boom, echo and crackle. It starts only after "ENTER THE MAGIC"; the top-right button mutes everything and is remembered.
  A phone's silent switch or media volume can still keep it quiet.
- **Fonts** (Berkshire Swash, Fredoka, Lilita One; SIL Open Font License) are bundled, not loaded from a CDN.
- **3D** is done with CSS transforms and shaded SVG, which keeps the download small. Three.js is not used.
- **Reduced motion**: visitors who ask their device for less motion get a calmer version.

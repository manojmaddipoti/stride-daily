# RecompHQ — Mobile CrossFit, Running, Rucking & Nutrition PWA

Personal daily coach built for **6'2", 203 lbs, Age 36** body recomposition (belly & flank fat loss + V-taper muscle gain), strictly **no beef, pork, or turkey**.

## Option A — Permanent Mobile Access Anywhere (Recommended: Free Cloud PWA, 30 Seconds)
Because **RecompHQ** is a zero-backend Progressive Web App (`index.html`, `styles.css`, `data.js`, `app.js`, `manifest.json`, `sw.js`), hosting it once gives you an HTTPS URL you can add permanently to your **iPhone Home Screen**:

1. **Netlify Drop (No CLI needed, 30 seconds)**:
   - Open https://app.netlify.com/drop on your Mac.
   - Drag and drop this entire `recomp-coach` folder onto the page.
   - Open the generated `https://....netlify.app` link in **Safari on your iPhone** -> tap **Share** -> **Add to Home Screen**.
2. **Cloudflare Pages / GitHub Pages**:
   - Push this folder to a private/public GitHub repo and enable GitHub Pages, or run `npx wrangler pages deploy . --project-name recomphq`.

## Option B — Instant Home Wi-Fi Preview Right Now
Run inside this folder:
```bash
python3 -m http.server 8765 --bind 0.0.0.0
```
Then open `http://localhost:8765` on your Mac or `http://<YOUR_MAC_WIFI_IP>:8765` on your iPhone.

## Updating Your Plan Later
All meals, Vitamix shakes, workouts, official CrossFit video links, and grocery items live in [`data.js`](./data.js). Set this folder (`/Users/manojmaddipoti/.gemini/antigravity/scratch/recomp-coach`) as your active workspace anytime you want to tweak meals or add new CrossFit cycles!

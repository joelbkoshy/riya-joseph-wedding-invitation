# Riya---Joseph-Wedding-Invitation

Single-page React (Vite) invitation with a live wedding countdown and "A Thousand Years" playing in the background.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Push this `wedding-invitation` folder to a GitHub repository.
2. In Vercel, click **Add New â†’ Project**, import the repo (set the root directory to `wedding-invitation` if it is a subfolder).
3. Vercel auto-detects Vite (build: `npm run build`, output: `dist`). Click **Deploy**.

Or from this folder with the Vercel CLI: `npx vercel --prod`.

## Notes

- Song file: `public/a-thousand-years.mp3`. Browsers block autoplay with sound, so the music starts on the first tap (e.g. **Open Invitation**). The floating â™ª button plays or pauses it.
- Countdown target: 21 January 2027, 11:30 AM IST (`WEDDING_DATE` in `src/App.jsx`).

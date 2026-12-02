# Sana & Haseeb — Wedding Invitation

A premium, mobile-first wedding reception invitation for **Sana Rana** and **Haseeb Ahmed Khan**.

**Reception:** Sunday, 20 December 2026 · Lunch 1:00 PM – 4:00 PM · Veranda by Noir, Multan

## Features

- Animated sealed envelope opening experience
- Editorial hero with luxury typography
- Live countdown (visitor local time)
- Reception card + venue directions
- Real scannable & downloadable Google Maps QR code
- WhatsApp RSVP (disabled until a number is configured)
- Add-to-calendar (`.ics` download)
- Optional ambient music after first interaction
- Web Share API with clipboard fallback
- Reduced-motion & keyboard accessibility support
- GitHub Pages ready (HashRouter + Actions deploy)

## Stack

React · Vite · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide React · qrcode.react

## Quick start

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

```bash
npm run build
npm run preview
```

## Configuration

All event content lives in one file:

[`src/config/wedding.ts`](src/config/wedding.ts)

### WhatsApp RSVP

RSVP stays safely disabled until you set a number:

```ts
whatsappNumber: '923001234567', // country code + number, digits only
```

Leave it as `''` to keep the RSVP form disabled with a clear notice.

### Background music

1. Add a royalty-free track at `public/audio/wedding-ambiance.mp3`
2. Or change `music.src` in the config
3. Music starts only after the guest opens the invitation
4. If the file is missing, the player hides itself

### Repository name / base path

Vite `base` must match your GitHub Pages project path.

- Default in `vite.config.ts`: `/sana-haseeb-wedding/`
- GitHub Actions sets `VITE_BASE_PATH` automatically from the repository name

If your repo name differs and you are building locally for Pages:

```bash
# PowerShell
$env:VITE_BASE_PATH="/your-repo-name/"; npm run build

# bash
VITE_BASE_PATH=/your-repo-name/ npm run build
```

For a user/organization root site (`username.github.io`), use:

```bash
VITE_BASE_PATH=/ npm run build
```

## GitHub Pages deployment

1. Create a GitHub repository (suggested name: `sana-haseeb-wedding`)
2. Push this project to the `main` branch
3. In the repository: **Settings → Pages → Build and deployment**
   - Source: **GitHub Actions**
4. Push to `main` (or run the **Deploy to GitHub Pages** workflow manually)
5. Site URL will be:
   `https://<username>.github.io/<repository-name>/`

The workflow file is [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

Routing uses `HashRouter` so deep links work on GitHub Pages without a custom server.

## Project structure

```
src/
  config/wedding.ts      # Single source of event truth
  components/            # OpeningEnvelope, Hero, Countdown, RSVP, …
  hooks/                 # Countdown + reduced-motion
  utils/                 # ICS, share, WhatsApp, asset URLs
public/
  audio/                 # Optional music file
  favicon.svg
  og-image.svg
```

## Accessibility notes

- Skip link to main content
- Focus-visible gold outlines
- `prefers-reduced-motion` disables particle motion and shortens transitions
- QR code includes an accessible title
- Countdown exposes a polite live region

## License

Private invitation project — created for Sana Rana & Haseeb Ahmed Khan.

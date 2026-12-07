# Heaven Waves Multimedia — Corporate Website

A separate React/Vite corporate website starter. It does not contain or modify the Heaven Waves TV & Radio application.

## Run locally
1. Install Node.js LTS.
2. Open this folder in PowerShell.
3. Run `npm install`
4. Run `npm run dev`

## Production build
Run `npm run build`; deploy the generated `dist/` directory to the corporate domain.

## Broadcasting handoff
Set `VITE_BROADCASTING_URL` in the corporate site's deployment environment to the confirmed, existing production URL of the separate TV & Radio platform. Until that URL is configured, the Broadcasting actions scroll to the explanatory section rather than guessing an address.

## Important boundaries
- Keep this project in its own directory/repository and deployment.
- Do not copy these styles or components into the TV & Radio application.
- The corporate logo supplied by the owner is stored at `public/assets/heaven-waves-multimedia-logo.png`.
- EduSpry is shown only as a portfolio showcase.
- Contact details and company claims should be owner-confirmed before public launch.
